import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from '../../atoms/Icon'
import white from '../../../assets/relieve/alleks-ink.svg'
import black from '../../../assets/relieve/alleks-paper.svg'
import { transition } from '../../../utils/transition'
import { applyTheme } from '../../../utils/theme'
import './Navbar.css'

const sections = {
  hero: 'Inicio',
  projects: 'Proyectos',
  about: 'Sobre mí',
  skills: 'Habilidades',
  experience: 'Experiencia',
  contact: 'Hablemos',
}

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const [active, setActive] = useState('hero')
  const menuButton = useRef(null)
  const dark = theme === 'dark'
  const current = pathname === '/' ? active : pathname === '/skills' ? 'skills' : 'projects'
  const changeTheme = 'Activar modo ' + (dark ? 'claro' : 'oscuro')

  useEffect(() => {
    if (pathname !== '/') return
    const elements = Object.keys(sections).map(id => document.getElementById(id))
    const update = () => {
      const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      const visible = elements.findLast(el => el?.getBoundingClientRect().top <= innerHeight * .32)
      setActive(end ? 'contact' : visible?.id || 'hero')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const dismiss = e => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current.focus()
      }
      if (e.type === 'pointerdown' && !e.target.closest('.nav')) setOpen(false)
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [open])

  function toggleTheme(event) {
    const next = dark ? 'light' : 'dark'
    transition('theme', event, () => {
      applyTheme(next)
      setTheme(next)
    })
    try {
      localStorage.setItem('portfolio-theme', next)
    } catch {
      // El cambio también se aplica sin almacenamiento.
    }
  }

  return (
    <nav className="nav wrap" aria-label="Principal"
      onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
      <Link className="signature" to="/#hero" aria-label="Alleks, inicio" onClick={() => setOpen(false)}>
        <img src={dark ? white : black} width="132" height="30" alt="Alleks" />
      </Link>
      <button className="menu-toggle" ref={menuButton} aria-controls="nav-links" aria-expanded={open}
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
        <Icon name={open ? 'close' : 'menu'} size={25} swap />
      </button>
      <div id="nav-links" className={open ? 'nav-links open' : 'nav-links'}>
        {Object.entries(sections).map(([id, label]) =>
          <Link key={id} to={'/#' + id} onClick={() => setOpen(false)}
            aria-current={current === id ? 'location' : undefined}>{label}</Link>)}
      </div>
      <div className="nav-end">
        <button className="theme-toggle" aria-label={changeTheme} title={changeTheme} onClick={toggleTheme}>
          <Icon name={dark ? 'sun' : 'moon'} swap />
        </button>
        <Link className="action nav-contact" to="/#contact" aria-current={current === 'contact' ? 'location' : undefined} onClick={() => setOpen(false)}>
          Hablemos <Icon name="external" size={17} />
        </Link>
      </div>
    </nav>
  )
}
