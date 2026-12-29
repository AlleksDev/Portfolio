import { flushSync } from 'react-dom'

/**
 * Aplica un cambio de estado con una View Transition. `kind` queda en <html data-transition>
 * para que el CSS decida qué se anima. Con teclado o sin soporte, el cambio es inmediato.
 */
export function transition(kind, event, update) {
  // Un clic hecho con el teclado llega con detail 0.
  if (!document.startViewTransition || event.detail === 0) return update()
  const root = document.documentElement
  root.dataset.transition = kind
  const run = document.startViewTransition(() => flushSync(update))
  // Un cambio nuevo interrumpe al anterior: solo el último limpia la marca.
  transition.current = run
  const clear = () => { if (transition.current === run) delete root.dataset.transition }
  run.finished.then(clear, clear)
  run.ready.catch(() => {})
}
