import { Link } from 'react-router-dom'
import white from '../../../assets/relieve/alleks-ink.svg'
import Icon from '../../atoms/Icon'
import { profile } from '../../../data/profile'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="ink">
      <div className="wrap">
        <img alt="Alleks" src={white} width="108" height="25" />
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <Link className="round" to="/#hero" aria-label="Volver al inicio"><Icon name="arrow" className="up" /></Link>
      </div>
    </footer>
  )
}
