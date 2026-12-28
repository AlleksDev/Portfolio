import { Link } from 'react-router-dom'
import experiences from '../../../data/experiences'
import Icon from '../../atoms/Icon'
import './ExperienceSection.css'

export default function ExperienceSection() {
  return (
    <section id="experience" tabIndex={-1} aria-labelledby="career" className="block">
      <div className="wrap">
        <p className="mono label">03 / Trayectoria</p>
        <h2 id="career">Experiencia<span className="period">.</span></h2>
        <div className="history">
          {experiences.map(({ title, date, role, desc, project }) => (
            <details key={project} name="experience">
              <summary>
                <span className="mono">{date}</span>
                <strong>{title}</strong>
                <span>{role}</span>
                <Icon name="plus" size={25} />
              </summary>
              <div>
                <p>{desc}</p>
                <Link className="text-link" to={'/project/' + project}>
                  Ver proyecto <Icon name="external" size={17} />
                </Link>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
