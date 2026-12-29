const drawings = {
  arrow: <path d="M4 12h16m-7-7 7 7-7 7" />,
  external: <path d="M5 19 19 5M6 5h13v13" />,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />,
  pause: <path d="M8.5 6v12m7-12v12" strokeWidth="3.4" />,
  play: <path d="M7 4v16l12-8Z" fill="currentColor" />,
  close: <path d="m5 5 14 14M5 19 19 5" />,
  expand: <path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6" />,
  menu: <path d="M2 8h20M2 16h20" />,
  sun: <><circle cx="12" cy="12" r="4.5" /><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5m0-15.6-1.5 1.5M5.7 18.3l-1.5 1.5" /></>,
  moon: <path d="M20.8 13A9 9 0 1 1 11 3.2a7 7 0 0 0 9.8 9.8Z" />,
  copy: <><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h1" /></>,
  check: <path d="m4 12 5 5L20 6" />,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.75" /></>,
  // Iconos de la propuesta 04 del kit de marca.
  window: <path d="M3 4h18v16H3zM3 9h18M9 9v11" />,
  data: <path d="M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0" />,
  code: <path d="M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18" />,
  pen: <path d="M3 3l5 15 9-1 1-9zM3 3l7.5 7.5M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M11 21l10-10" />,
  terminal: <path d="M4 5l7 7-7 7m9 0h8" />,
  signal: <path d="M2 12h4l3-9 6 18 3-9h4" />,
  trophy: <path d="M7 3h10v6a5 5 0 0 1-10 0ZM7 5H3v1a4 4 0 0 0 4 4m10-5h4v1a4 4 0 0 1-4 4m-5 4v4m-4 3h8" />,
  plus: <path d="M12 4v16M4 12h16" />,
  github: <path fill="currentColor" stroke="none" d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.23 1.84 1.23 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.52 11.52 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.13 3.18a4.66 4.66 0 0 1 1.23 3.22c0 4.61-2.82 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.82.57A12 12 0 0 0 12 0Z" />,
  linkedin: <path fill="currentColor" stroke="none" fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM4.3 9.2h3.3v10.4H4.3ZM6 4a1.9 1.9 0 1 1 0 3.8A1.9 1.9 0 0 1 6 4Zm4 5.2h3.1v1.4a3.5 3.5 0 0 1 3.2-1.7c3.4 0 3.9 2.1 3.9 4.9v5.8H17v-5.2c0-1.3-.03-2.9-1.8-2.9s-2 1.4-2 2.8v5.3H10Z" />,
}

// Con `swap` el icono nuevo aparece con un gesto breve cuando cambia el estado del botón.
export default function Icon({ name, size = 20, className, swap }) {
  return (
    <svg key={swap && name} aria-hidden="true" data-icon={name} className={swap ? 'swap' : className} width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {drawings[name]}
    </svg>
  )
}
