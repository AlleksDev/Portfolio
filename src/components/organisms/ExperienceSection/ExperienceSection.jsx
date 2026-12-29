import { Link } from 'react-router-dom'
import experiences from '../../../data/experiences'
import projects from '../../../data/projects'
import Cover from '../../molecules/ProjectCard/Cover'
import { useReveal } from '../../../hooks/useReveal'
import Icon from '../../atoms/Icon'
import './ExperienceSection.css'

export default function ExperienceSection() {
  const history = useReveal('experience')
  return (
    <section id="experience" tabIndex={-1} aria-labelledby="career" className="block">
      <div className="wrap">
        <div className="section-head"><h2 id="career">Experiencia<span className="period">.</span></h2></div>
        <div className="history" ref={history}>
          {experiences.map(({ title, date, role, award, desc, project }) => (
            <details key={project} name="experience">
              <summary>
                <Cover small project={projects.find(({ id }) => id === project)} />
                <span className="entry">
                  <strong>{title}</strong>
                  <span>{role}</span>
                </span>
                {award && <span className="award"><Icon name="trophy" size={18} />{award}</span>}
                <span className={date.includes('Actualidad') ? 'date current' : 'date'}>{date}</span>
                <Icon name="plus" size={20} />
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
