import { useEffect, useRef, useState } from 'react'
import Icon from '../../atoms/Icon'

// Geometría de Relieve Vivo (04). Las secciones se superponen de atrás hacia delante.
const slices = Array.from({ length: 208 }, (_, i) => {
  const t = i / 207
  const a = t * Math.PI * 2
  const x = 950 - t * 140 + Math.sin(a * 1.26 + 1.85) * 156
  const y = -166 + t * 815
  const tilt = -23 + 54 * Math.cos(a * 1.29 + .55)

  return (
    <g key={i} transform={`translate(${x} ${y}) rotate(${tilt})`}>
      <ellipse rx={205 + Math.cos(a * 2.1) * 55} ry={72 + Math.sin(a * 1.7) * 24}
        style={{ animationDelay: -t * 13.5 + 's' }} />
    </g>
  )
})

export default function Relief() {
  const frame = useRef(null)
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(true)
  const label = paused ? 'Reproducir animación' : 'Pausar animación'

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let inView = true
    const update = () => setVisible(inView && !document.hidden)
    const preference = () => setPaused(motion.matches)
    // La franja tapada por la cabecera fija no debe mantener activo el pliegue.
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      update()
    }, { rootMargin: '-100px 0px 0px' })
    observer.observe(frame.current)
    document.addEventListener('visibilitychange', update)
    motion.addEventListener('change', preference)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
      motion.removeEventListener('change', preference)
    }
  }, [])

  return (
    <figure className="relief" ref={frame}>
      <svg className="fold" viewBox="535 0 665 460" preserveAspectRatio="none" aria-hidden="true"
        data-paused={paused || !visible}>
        <defs>
          <linearGradient id="edge" x1="0" x2="1" y1=".23" y2=".66">
            <stop stopColor="var(--brand-deep)" />
            <stop offset=".18" stopColor="var(--brand-red)" />
            <stop offset=".36" stopColor="var(--brand-tint)" />
            <stop offset=".46" stopColor="var(--brand-red)" />
            <stop offset=".68" stopColor="var(--brand-deep)" />
            <stop offset="1" stopColor="var(--brand-red)" />
          </linearGradient>
          <radialGradient id="shade" cx=".3" cy=".27" r=".85">
            <stop stopColor="var(--brand-red)" />
            <stop offset=".47" stopColor="var(--brand-deep)" />
            <stop offset=".88" stopColor="#300512" />
            <stop offset="1" stopColor="var(--brand-ink)" />
          </radialGradient>
        </defs>
        <g fill="url(#shade)" stroke="url(#edge)" strokeWidth="1.8">{slices}</g>
      </svg>
      <figcaption className="relief-control mono">
        <span>Fig. 01</span><i />Relieve vivo
        <button className="round" onClick={() => setPaused(!paused)} title={label} aria-label={label}>
          <Icon name={paused ? 'play' : 'pause'} size={18} />
        </button>
      </figcaption>
    </figure>
  )
}
