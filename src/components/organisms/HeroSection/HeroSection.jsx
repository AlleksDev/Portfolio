import { Link } from 'react-router-dom'
import { profile } from '../../../data/profile'
import Icon from '../../atoms/Icon'
import SocialLinks from '../../molecules/SocialLinks/SocialLinks'
import Relief from './Relief'
import './HeroSection.css'

export default function HeroSection() {
  return (
    <section id="hero" className="hero" tabIndex={-1} aria-labelledby="name">
      <div className="hero-copy">
        <p className="availability mono">Disponible para trabajar</p>
        <h1 id="name">Alejandro<br />Mendoza<span className="period">.</span></h1>
        <p className="intro"><strong>Desarrollador fullstack y diseñador UI/UX.</strong>{' '}
          Combino código, ilustración e inteligencia artificial.</p>
        <div className="hero-actions">
          <Link className="action primary" to="/#projects">
            Ver proyectos <Icon name="arrow" className="down" size={19} />
          </Link>
          <a className="text-link" href={profile.cv} download="Alejandro-Mendoza-CV.pdf">
            Descargar CV <Icon name="download" size={18} />
          </a>
        </div>
      </div>
      <div className="hero-base">
        <SocialLinks />
        <span className="place"><Icon name="pin" size={17} />{profile.location}</span>
      </div>
      <Relief />
    </section>
  )
}
