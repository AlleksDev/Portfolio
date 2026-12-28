import Header from '../../organisms/Header/Header'
import Footer from '../../organisms/Footer/Footer'
import { Link, useLocation } from 'react-router-dom'

export default function MainLayout({ children }) {
  const { pathname } = useLocation()
  return (
    <>
      <Link className="skip" to={pathname + '#content'}>Saltar al contenido</Link>
      <Header />
      <main id="content" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  )
}
