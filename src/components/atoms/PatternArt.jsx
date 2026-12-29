// Un esquema por patrón, trazado con las láminas repetidas de Relieve Vivo.
const range = n => Array.from({ length: n }, (_, i) => i)
const hexagon = r => range(6).map(i => {
  const a = Math.PI / 3 * i
  return (60 + r * Math.cos(a)).toFixed(1) + ',' + (36 + r * Math.sin(a)).toFixed(1)
}).join(' ')
const ring = (x, y, n, rx, ry, step, tilt = 0) => range(n).map(i =>
  <ellipse key={i} cx={x} cy={y} rx={rx - i * step} ry={ry - i * step}
    transform={`rotate(${tilt} ${x} ${y})`} />)

const drawings = {
  // Capas concéntricas: las dependencias apuntan al núcleo.
  clean: <>
    {ring(60, 36, 5, 46, 31, 6.5, -14)}
    <circle className="dot" cx="60" cy="36" r="5" />
    <path className="hot" d="M108 36H70m7-5-7 5 7 5" />
  </>,
  // Dominio al centro, puertos en las caras.
  hexagonal: <>
    {[33, 27, 21].map(r => <polygon key={r} points={hexagon(r)} />)}
    <polygon className="hot" points={hexagon(12)} />
    <path d="M6 36h21M93 36h21M31 4l13 7M89 4 76 11M31 68l13-7M89 68l-13-7" />
    {[[6, 36], [114, 36], [31, 4], [89, 4], [31, 68], [89, 68]].map(([x, y]) =>
      <circle key={x + '-' + y} className="dot" cx={x} cy={y} r="3" />)}
  </>,
  // Un emisor, la cola y dos consumidores.
  events: <>
    <circle className="dot" cx="10" cy="36" r="6" />
    <path className="hot" d="M20 36h11m53-3 16-15M84 39l16 15" />
    {range(8).map(i => <ellipse key={i} cx={39 + i * 5.6} cy="36" rx="6" ry="21" />)}
    <circle cx="107" cy="14" r="8" /><circle cx="107" cy="58" r="8" />
  </>,
  // Modelo, modelo de vista y vista, con enlace en ambos sentidos.
  mvvm: <>
    {ring(18, 36, 3, 15, 24, 4)}{ring(102, 36, 3, 15, 24, 4)}
    <g className="hot">{ring(60, 36, 4, 15, 28, 3.5)}</g>
    <path d="M35 31h9m-4-4 4 4-4 4M85 41h-9m4-4-4 4 4 4" />
  </>,
  // Tres responsabilidades en ciclo.
  mvc: <>
    {ring(60, 14, 3, 17, 12, 3.6)}{ring(24, 56, 3, 17, 12, 3.6)}{ring(96, 56, 3, 17, 12, 3.6)}
    <path className="hot" d="M42 22 29 38m0-8v8h8M46 57h28m-6-5 6 5-6 5M91 39 79 23m1 8-1-8 8 0" />
  </>,
  // Una pieza que se repite y otra que la produce.
  patterns: <>
    <rect className="hot" x="6" y="21" width="30" height="30" rx="5" />
    <circle className="dot" cx="21" cy="36" r="5" />
    <path d="M42 36h12m-5-5 5 5-5 5" />
    {range(6).map(i => <rect key={i} x={63 + i * 4} y={12 + i * 3.6} width="30" height="30" rx="5" />)}
  </>,
}

export default function PatternArt({ name }) {
  return (
    <svg className="pattern-art" viewBox="0 0 120 72" fill="none" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {drawings[name]}
    </svg>
  )
}
