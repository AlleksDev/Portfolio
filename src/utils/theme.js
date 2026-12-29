export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  // La barra del navegador móvil toma el color de la cabecera.
  document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#FFFFFF' : '#100F12'
}
