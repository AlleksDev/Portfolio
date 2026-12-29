import { useEffect, useRef, useState } from 'react'
import Icon from '../../atoms/Icon'
import { createFold } from './fold'
import poster from '../../../assets/relieve/pliegue.webp'

const reduced = '(prefers-reduced-motion: reduce)'

export default function Relief() {
  const canvas = useRef(null)
  const fold = useRef(null)
  const [paused, setPaused] = useState(() => matchMedia(reduced).matches)
  const [visible, setVisible] = useState(true)
  const [fallback, setFallback] = useState(false)
  const label = paused ? 'Reproducir animación' : 'Pausar animación'

  useEffect(() => {
    const element = canvas.current
    const motion = matchMedia(reduced)
    fold.current = createFold(element, { still: motion.matches, onStill: () => setPaused(true), onFail: () => setFallback(true) })
    if (!fold.current) return
    let inView = true
    const update = () => setVisible(inView && !document.hidden)
    const preference = () => setPaused(motion.matches)
    const lost = () => setFallback(true)
    const point = event => {
      if (event.pointerType === 'mouse') fold.current.point(event.clientX / innerWidth * 2 - 1, event.clientY / innerHeight * 2 - 1)
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      update()
    }, { rootMargin: '-80px 0px 0px' })
    observer.observe(element)
    document.addEventListener('visibilitychange', update)
    motion.addEventListener('change', preference)
    element.addEventListener('webglcontextlost', lost)
    window.addEventListener('pointermove', point, { passive: true })
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
      motion.removeEventListener('change', preference)
      element.removeEventListener('webglcontextlost', lost)
      window.removeEventListener('pointermove', point)
      fold.current.dispose()
      fold.current = null
    }
  }, [])

  useEffect(() => {
    fold.current?.play(!paused && visible && !fallback)
    if (paused) fold.current?.settle()
  }, [paused, visible, fallback])

  return (
    <div className="relief">
      {fallback
        ? <img src={poster} alt="" />
        : <>
            <canvas ref={canvas} aria-hidden="true" />
            <button className="round relief-control" onClick={() => setPaused(!paused)} title={label} aria-label={label}>
              <Icon name={paused ? 'play' : 'pause'} size={16} swap />
            </button>
          </>}
    </div>
  )
}
