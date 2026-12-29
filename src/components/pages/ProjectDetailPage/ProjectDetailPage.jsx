import { Link, useParams } from 'react-router-dom'
import Icon from '../../atoms/Icon'
import ProjectGallery from '../../molecules/ProjectGallery/ProjectGallery'
import projects from '../../../data/projects'
import './ProjectDetailPage.css'

const types = { web: 'Web', mobile: 'Móvil', illustration: 'Ilustración' }

export default function ProjectDetailPage() {
  const { id } = useParams()
  const index = projects.findIndex(item => item.id === id)
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  const back = <Link to="/#projects" className="text-link to-work">
    <Icon name="arrow" className="back" size={18} /> Volver a proyectos
  </Link>

  if (!project) return (
    <section className="block wrap">
      <h1>Proyecto no encontrado</h1>
      {back}
    </section>
  )

  return (
    <article className="case wrap">
      <title>{project.title + ' — Alejandro Mendoza · Alleks'}</title>
      {back}
      <div className="case-head">
        <div>
          <h1>{project.title}<span className="period">.</span></h1>
          <p className="case-meta"><strong>{types[project.type]}</strong>{project.tags.join(' · ')}</p>
        </div>
        <div>
          <p className="case-lead">{project.description}</p>
          <div className="case-actions">
            {project.github && <a href={project.github} className="text-link" target="_blank" rel="noreferrer">
              <Icon name="github" /> GitHub <Icon name="external" size={16} />
            </a>}
            {project.demo && <a href={project.demo} className="action primary" target="_blank" rel="noreferrer">
              Ver demo <Icon name="external" size={18} />
            </a>}
          </div>
        </div>
      </div>
      <div className="case-grid">
        <div className="case-visual">
          {project.images.length
            ? <ProjectGallery project={project} key={id} />
            : <div className={'cover ' + id} style={{ '--project-color': project.color }} aria-hidden="true">
                <span className="type-cover">{project.title}</span>
              </div>}
        </div>
        <div className="case-notes">
          <h2>El reto</h2>
          <p>{project.problem}</p>
          <h2>Mi aportación</h2>
          <p>{project.myJob}</p>
          <h2>Características</h2>
          <ul>{project.mainFeatures.map(item => <li key={item}>{item}</li>)}</ul>
          <h2>Herramientas</h2>
          <ul className="terms">{project.technologies.map(item => <li key={item}>{item}</li>)}</ul>
          <h2>Diseño y arquitectura</h2>
          <ul className="terms">{project.designPatterns.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
      <Link to={'/project/' + next.id} className="next-case block">
        <h2><span><span className="next-label">Siguiente:</span> {next.title}</span> <Icon name="arrow" /></h2>
      </Link>
    </article>
  )
}
