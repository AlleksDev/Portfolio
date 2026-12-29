import profilePic from '../../../assets/img/me.webp'
import { useReveal } from '../../../hooks/useReveal'
import Icon from '../../atoms/Icon'
import { profile } from '../../../data/profile'
import './AboutSection.css'

export default function AboutSection() {
  const about = useReveal('about')
  return (
    <section id="about" className="block" tabIndex={-1} aria-labelledby="bio">
      <div className="about wrap" ref={about}>
        <figure className="portrait">
          <img width="720" height="720" src={profilePic} alt="Retrato de Alejandro Mendoza" loading="lazy" />
          <figcaption><Icon name="pin" size={16} />{profile.location}</figcaption>
        </figure>
        <div>
          <h2 id="bio">Soy Alleks<span className="period">.</span></h2>
          <p className="statement">Dibujo interfaces en movimiento y escribo el código que les da forma.</p>
          <p>Me llamo Alejandro Ismael Mendoza Ruiz y estudio Ingeniería en Software en México. He diseñado desde los personajes de un videojuego educativo hasta una aplicación que muestra el tráfico de la ciudad en tiempo real.</p>
          <p>Me estoy especializando en procesamiento del lenguaje natural (NLP), modelos de lenguaje (LLM) y minería de datos. Me interesa visualizar cómo cambia el sentido de una palabra según su contexto.</p>
          <a className="text-link" href={profile.cv} target="_blank" rel="noreferrer">Ver mi CV <Icon name="external" size={18} /></a>
        </div>
      </div>
    </section>
  )
}
