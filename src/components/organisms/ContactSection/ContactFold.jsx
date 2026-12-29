import { useEffect, useRef, useState } from 'react'
import { contactView, createFold } from '../HeroSection/fold'
import poster from '../../../assets/relieve/pliegue.webp'

/** Se despliega una vez al llegar a la sección y queda fijo, así no necesita control de pausa. */
export default function ContactFold() {
  const canvas = useRef(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const element = canvas.current
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const lost = () => setFallback(true)
    const fold = createFold(element, { view: contactView, once: true, still, onFail: lost })
    if (!fold) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (!still) fold.play(true)
    }, { threshold: .35 })
    observer.observe(element)
    element.addEventListener('webglcontextlost', lost)
    return () => {
      observer.disconnect()
      element.removeEventListener('webglcontextlost', lost)
      fold.dispose()
    }
  }, [])

  return (
    <div className="contact-fold" aria-hidden="true">
      {fallback ? <img src={poster} alt="" /> : <canvas ref={canvas} />}
    </div>
  )
}
