import { Link } from 'react-router-dom'
import { techSkillsCategories, patternsAndArchitectures, toneOf } from '../../../data/skills'
import { projectsUsing } from '../../../utils/projectsUsing'
import { useReveal } from '../../../hooks/useReveal'
import Icon from '../../atoms/Icon'
import TechIcon from '../../atoms/TechIcon/TechIcon'
import PatternArt from '../../atoms/PatternArt'
import './SkillsSection.css'

export default function SkillsSection() {
  const stack = useReveal('stack')
  const patterns = useReveal('patterns')
  return (
    <section id="skills" className="block" tabIndex={-1} aria-labelledby="stack">
      <div className="wrap">
        <div className="section-head">
          <h2 id="stack">Habilidades<span className="period">.</span></h2>
          <p className="legend"><span className="tone-high">Avanzado</span><span className="tone-mid">Medio</span></p>
          <Link className="text-link" to="/skills">
            Ver niveles y detalle <Icon name="arrow" size={18} />
          </Link>
        </div>
        <div className="stack" ref={stack}>
          {techSkillsCategories.map(({ title, icon, tools }) => (
            <div key={title}>
              <h3><Icon name={icon} size={20} />{title}</h3>
              <ul className="tools">
                {tools.filter(({ level }) => level !== 'Principiante').map(({ name, icon, level }) =>
                  <li key={name} className={toneOf[level]}><TechIcon name={icon} />{name}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <h3 className="patterns-title">Patrones y arquitectura</h3>
        <ul className="patterns-brief" ref={patterns}>
          {patternsAndArchitectures.map(({ title, art, match }) => {
            const count = projectsUsing(match).length
            return (
              <li key={title}>
                <Link className="pattern-panel" to="/skills#patterns">
                  <PatternArt name={art} />
                  <strong>{title}</strong>
                  <span>{count} {count === 1 ? 'proyecto' : 'proyectos'}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
