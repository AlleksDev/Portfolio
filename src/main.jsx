import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { applyTheme } from './utils/theme'
import App from './App.jsx'

let theme = 'dark'
try {
  if (localStorage.getItem('portfolio-theme') === 'light') theme = 'light'
} catch {
  // Una sesión privada puede bloquear la persistencia del tema.
}
applyTheme(theme)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
