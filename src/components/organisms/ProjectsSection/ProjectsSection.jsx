import ProjectCard from '../../molecules/ProjectCard/ProjectCard'
import projects from '../../../data/projects'
import './ProjectsSection.css'

const featured = ['vixel-1', 'sebwave', 'notaria-178', 'videojuego-2d']
const categories = {
  featured: 'Destacados',
  web: 'Web',
  mobile: 'Móvil',
  illustration: 'Ilustración',
  all: 'Todos',
}

export default function ProjectsSection({ category, onCategory }) {
  const selection = category === 'featured'
    ? featured.map(id => projects.find(project => project.id === id))
    : projects.filter(project => category === 'all' || project.type === category)

  return (
    <section id="projects" className="block" tabIndex={-1} aria-labelledby="work">
      <div className="wrap">
        <p className="mono label">01 / Portafolio</p>
        <div className="projects-heading">
          <h2 id="work">Proyectos<span className="period">.</span></h2>
          <div className="filters" role="group" aria-label="Filtrar proyectos">
            {Object.entries(categories).map(([value, label]) =>
              <button type="button" key={value} aria-pressed={category === value}
                onClick={() => onCategory(value)}>
                {label}
              </button>)}
          </div>
        </div>
        <p className="sr-only" role="status">{selection.length} proyectos en {categories[category]}</p>
        <div className="work-grid">
          {selection.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  )
}
