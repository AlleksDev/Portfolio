import { useReveal } from '../../../hooks/useReveal'
import { transition } from '../../../utils/transition'
import ProjectCard from '../../molecules/ProjectCard/ProjectCard'
import projects from '../../../data/projects'
import './ProjectsSection.css'

const featured = ['vixel-1', 'sebwave', 'notaria-178', 'videojuego-2d', 'geova', 'splitmeet']
const categories = {
  featured: 'Destacados',
  web: 'Web',
  mobile: 'Móvil',
  illustration: 'Ilustración',
  all: 'Todos',
}

const select = category => category === 'featured'
  ? featured.map(id => projects.find(project => project.id === id))
  : projects.filter(project => category === 'all' || project.type === category)

export default function ProjectsSection({ category, onCategory }) {
  const selection = select(category)
  const grid = useReveal('projects')

  function filter(event, value) {
    if (value === category) return
    transition('filter', event, () => {
      onCategory(value)
      grid.current.scrollLeft = 0
    })
  }

  return (
    <section id="projects" className="block" tabIndex={-1} aria-labelledby="work">
      <div className="wrap">
        <div className="section-head">
          <h2 id="work">Proyectos<span className="period">.</span></h2>
          <div className="filters" role="group" aria-label="Filtrar proyectos">
            {Object.entries(categories).map(([value, label]) =>
              <button type="button" key={value} aria-pressed={category === value}
                onClick={event => filter(event, value)}>
                {label} <span className="count">{select(value).length}</span>
              </button>)}
          </div>
        </div>
        <p className="sr-only" role="status">{selection.length} proyectos en {categories[category]}</p>
        <div className="work-grid" ref={grid}>
          {selection.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  )
}
