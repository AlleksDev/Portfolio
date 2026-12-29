import { lazy, Suspense, useLayoutEffect, useState, useRef } from 'react'
import { HashRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import HomePage from './components/pages/HomePage/HomePage'
import SkillsPage from './components/pages/SkillsPage/SkillsPage'
import MainLayout from './components/templates/MainLayout/MainLayout'

const ProjectDetailPage = lazy(() => import('./components/pages/ProjectDetailPage/ProjectDetailPage'))

// `enter` se fija al montar: moverse entre secciones de la misma página no debe reanimarla.
function Page({ enter, children }) {
  const [animate] = useState(enter)
  return <div className={animate ? 'page page-enter' : 'page'}>{children}</div>
}

function Portfolio() {
  const { hash, pathname, key } = useLocation()
  const navigation = useNavigationType()
  const [category, setCategory] = useState('featured')
  const positions = useRef(new Map())

  useLayoutEffect(() => {
    // Una URL escrita directamente puede compartir la clave "default" con otra sección.
    const saved = positions.current.get(key + hash)
    if (navigation === 'POP' && pathname === '/' && saved !== undefined) {
      window.scrollTo(0, saved)
      return
    }
    const target = document.getElementById(hash.slice(1)) || document.querySelector('main')
    const animate = navigation === 'PUSH' && hash && !matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: animate ? 'smooth' : 'instant' })
    if (key !== 'default') target.focus({ preventScroll: true })
  }, [hash, key, navigation, pathname])

  useLayoutEffect(() => {
    const saved = positions.current
    if (pathname === '/') return () => { saved.set(key + hash, window.scrollY) }
  }, [pathname, key, hash])

  return (
    <MainLayout>
      <Suspense fallback={<div className="wrap block" role="status">Cargando proyecto…</div>}>
        <Page key={pathname} enter={navigation === 'PUSH'}>
        <Routes>
          <Route path="/" element={<HomePage category={category} onCategory={setCategory} />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/project/:id" element={<ProjectDetailPage />} />
          <Route path="*" element={<ProjectDetailPage />} />
        </Routes>
        </Page>
      </Suspense>
    </MainLayout>
  )
}

export default function App() {
  return <HashRouter><Portfolio /></HashRouter>
}
