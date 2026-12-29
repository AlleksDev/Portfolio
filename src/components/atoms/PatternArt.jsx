// Un esquema por patrón. Lienzo de 160 × 100 con la figura en 65 de alto, centrada en (80, 50).
// Estructura en 2.2, detalle en 1.5 y un único elemento en rojo: la pieza que define el patrón.
// Siempre se muestran sobre un panel oscuro (.pattern-panel).
const drawings = {
  // Capas concéntricas abiertas: la dependencia entra hacia el núcleo.
  clean: {
    structure: <path d="M96.2 23.1A31.4 31.4 0 1 0 106.9 33.8" />,
    detail: <>
      <path d="M85.5 29.3A21.4 21.4 0 1 0 100.7 44.5" />
      <path d="M108 22 91 39m0-7v7h7" />
    </>,
    accent: <circle cx="80" cy="50" r="9" />,
  },
  // El dominio al centro y un adaptador conectado a cada puerto.
  hexagonal: {
    structure: <path d="M80 18.6 107.2 34.3V65.7L80 81.4 52.8 65.7V34.3Z" />,
    detail: <>
      <path d="M69.6 50H41M90.4 50H119M80 38V28M80 62V72" />
      <path d="M31 45h10v10H31zM119 45h10v10h-10z" />
      <path d="M76 28h8M76 72h8" />
    </>,
    accent: <path d="M80 38 90.4 44V56L80 62 69.6 56V44Z" />,
  },
  // Dos emisores publican en el canal; tres consumidores reaccionan al evento.
  events: {
    structure: <path d="M26 50H68M92 50H134m-6-6 6 6-6 6" />,
    detail: <>
      <path d="M44 18.4h16v12H44zM100 18.4h16v12h-16z" />
      <path d="M52 30.4V44m-4-4 4 4 4-4M108 30.4V44m-4-4 4 4 4-4" />
      <path d="M40 56V75m-4-4 4 4 4-4M80 66v9m-4-4 4 4 4-4M120 60V75m-4-4 4 4 4-4" />
      <path d="M32 81.6h16M72 81.6h16M112 81.6h16" />
    </>,
    accent: <path d="M80 39 91 50 80 61 69 50Z" />,
  },
  // Vista y modelo solo se comunican a través del modelo de vista.
  mvvm: {
    structure: <>
      <rect x="22" y="29" width="28" height="42" rx="5" />
      <rect x="110" y="29" width="28" height="42" rx="5" />
    </>,
    detail: <>
      <path d="M22 39h28M29 48h14M29 55h9" />
      <path d="M117 40h14M117 50h14M117 60h14" />
      <path d="M53.5 44H63m-3.5-3.5L63 44l-3.5 3.5M63 56h-9.5m3.5-3.5L53.5 56l3.5 3.5" />
      <path d="M97 44h9.5M103 40.5l3.5 3.5-3.5 3.5M106.5 56H97m3.5-3.5L97 56l3.5 3.5" />
    </>,
    accent: <rect x="67" y="18.6" width="26" height="62.8" rx="6" />,
  },
  // El controlador dirige; el modelo actualiza la vista.
  mvc: {
    structure: <>
      <rect x="34" y="59.4" width="30" height="22" rx="4" />
      <rect x="96" y="59.4" width="30" height="22" rx="4" />
    </>,
    detail: <>
      <path d="M34 66.4h30M104 67h14M104 74h14" />
      <path d="M69 45.5 59 55.5m0-6.5v6.5h6.5M91 45.5 101 55.5m-6.5 0h6.5V49" />
      <path d="M91 70.4H69m5-5-5 5 5 5" />
    </>,
    accent: <rect x="65" y="18.6" width="30" height="22" rx="4" />,
  },
  // Piezas reutilizables y la que se coloca en su lugar.
  patterns: {
    structure: <>
      <rect x="48.6" y="18.6" width="28" height="28" rx="5" />
      <rect x="48.6" y="53.4" width="28" height="28" rx="5" />
      <rect x="83.4" y="53.4" width="28" height="28" rx="5" />
    </>,
    detail: <>
      <path d="M58.6 32.6h8M62.6 28.6v8" />
      <path d="M56.6 63.4h12M56.6 71.4h12" />
      <path d="M92.4 72.4 102.4 62.4" />
    </>,
    accent: <rect x="85.9" y="21.1" width="23" height="23" rx="5" transform="rotate(12 97.4 32.6)" />,
  },
}

export default function PatternArt({ name }) {
  const { structure, detail, accent } = drawings[name]
  const fill = name + '-luz'
  return (
    <svg className="pattern-art" viewBox="0 0 160 100" fill="none" stroke="#fff"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FF2E3E" stopOpacity=".5" />
          <stop offset="1" stopColor="#FF2E3E" stopOpacity=".1" />
        </linearGradient>
      </defs>
      <g id={name + '-detalle'} strokeWidth="1.5" strokeOpacity=".72">{detail}</g>
      <g id={name + '-estructura'} strokeWidth="2.2">{structure}</g>
      <g id={name + '-acento'} strokeWidth="2.2" stroke="#FF2E3E" fill={`url(#${fill})`}>{accent}</g>
    </svg>
  )
}
