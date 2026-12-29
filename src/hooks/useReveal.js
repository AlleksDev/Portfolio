import { useLayoutEffect, useRef } from 'react'

const seen = new Set()

/**
 * Escalona la entrada de los hijos directos la primera vez que el bloque aparece en pantalla.
 * No se repite al volver a la página y, sin JavaScript, el contenido se ve completo.
 */
export function useReveal(id) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const element = ref.current
    if (seen.has(id)) return
    let timer
    const clear = () => { delete element.dataset.reveal }
    element.dataset.reveal = 'wait'
    const observer = new IntersectionObserver(([entry]) => {
      // Si ya quedó arriba (un enlace directo o un salto), se muestra sin animar.
      const passed = entry.boundingClientRect.bottom < 0
      if (!entry.isIntersecting && !passed) return
      observer.disconnect()
      seen.add(id)
      if (passed) return clear()
      element.dataset.reveal = 'in'
      timer = setTimeout(clear, 1000)
    }, { rootMargin: '0px 0px -10%' })
    observer.observe(element)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
      clear()
    }
  }, [id])

  return ref
}
