import { useRef, useState } from 'react'
import Icon from '../../atoms/Icon'
import './ProjectGallery.css'

function Slide({ src, alt }) {
  const [error, setError] = useState(false)
  if (error) return (
    <div className="slide-error" role="status">
      <p>No se pudo cargar esta captura.</p>
      <button className="text-link" onClick={() => setError(false)}>Reintentar</button>
    </div>
  )
  return <img src={src} alt={alt} onError={() => setError(true)} />
}

export default function ProjectGallery({ project }) {
  const { images, title, type, color } = project
  const [index, setIndex] = useState(0)
  const modal = useRef(null)
  const pointer = useRef(null)
  const count = images.length
  const [from, setFrom] = useState()
  // Con el teclado el cambio es inmediato; al tocar o deslizar, la captura entra desde su lado.
  const move = (delta, animate = true) => {
    setFrom(animate ? (delta > 0 ? 'next' : 'previous') : undefined)
    setIndex(current => (current + delta + count) % count)
  }
  const alt = title + ', captura ' + (index + 1) + ' de ' + count

  function navigate(event) {
    if (event.key === 'ArrowRight') move(1, false)
    if (event.key === 'ArrowLeft') move(-1, false)
  }

  function expand() {
    if (!modal.current.open) modal.current.showModal()
  }

  // Tras un deslizamiento rápido, algunos navegadores omiten el siguiente clic táctil.
  function expandOnRelease(event) {
    if (event.pointerType !== 'touch' || !event.isPrimary) return
    const releasedOver = document.elementFromPoint(event.clientX, event.clientY)
    if (event.currentTarget.contains(releasedOver)) expand()
  }

  function swipe(event) {
    if (!pointer.current) return
    const dx = event.clientX - pointer.current.x
    const dy = event.clientY - pointer.current.y
    if (Math.abs(dx) > Math.max(42, Math.abs(dy))) move(dx < 0 ? 1 : -1)
    pointer.current = null
  }

  const slide = <div className="slide" data-from={from}
    onPointerDown={e => { pointer.current = { x: e.clientX, y: e.clientY } }}
    onPointerCancel={() => { pointer.current = null }}
    onPointerUp={swipe}>
    <Slide key={index} src={images[index]} alt={alt} />
  </div>

  const controls = count > 1 && (
    <div className="slide-nav">
      <button aria-label="Captura anterior" className="round" onClick={() => move(-1)}>
        <Icon name="arrow" className="back" />
      </button>
      <span className="mono" role="status" aria-atomic="true"><span className="sr-only">Captura </span>{index + 1} / {count}</span>
      <button aria-label="Captura siguiente" className="round" onClick={() => move(1)}>
        <Icon name="arrow" />
      </button>
    </div>
  )

  return (
    <section className={'gallery ' + type} aria-label={'Galería de ' + title}
      style={{ '--project-color': color }} onKeyDown={navigate}>
      {slide}
      <div className="gallery-actions">
        {controls}
        <button className="round" onClick={expand} onPointerUp={expandOnRelease} aria-label="Ampliar captura">
          <Icon name="expand" />
        </button>
      </div>
      <dialog className="lightbox ink" ref={modal} aria-label={title}>
        {slide}
        <div className="gallery-actions">
          {controls}
          <button className="round" onClick={() => modal.current.close()} aria-label="Cerrar vista ampliada">
            <Icon name="close" />
          </button>
        </div>
      </dialog>
    </section>
  )
}
