import { Link } from 'react-router-dom'
import { levels, toneOf, techSkillsCategories, patternsAndArchitectures, softSkills } from '../../../data/skills'
import { projectsUsing } from '../../../utils/projectsUsing'
import art from '../../../assets/relieve/pliegue-horizontal.webp'
import PatternArt from '../../atoms/PatternArt'
import { useReveal } from '../../../hooks/useReveal'
import Icon from '../../atoms/Icon'
import TechIcon from '../../atoms/TechIcon/TechIcon'
import './SkillsPage.css'

export default function SkillsPage() {
  const patterns = useReveal('skills-page-patterns')
  return (
    <div className="skills-page wrap">
      <title>Habilidades — Alejandro Mendoza · Alleks</title>
      <img className="page-art" src={art} width="1000" height="420" alt="" />
      <Link to="/#skills" className="text-link to-work">
        <Icon name="arrow" className="back" size={18} /> Volver al inicio
      </Link>
      <h1>Habilidades<span className="period">.</span></h1>
      <nav className="page-index" aria-label="En esta página">
        <Link to="/skills#tech">Tecnologías</Link>
        <Link to="/skills#patterns">Patrones y arquitectura</Link>
        <Link to="/skills#team">Forma de trabajar</Link>
      </nav>

      <section id="tech" tabIndex={-1} aria-labelledby="tech-title">
        <h2 id="tech-title">Tecnologías</h2>
        <div className="tech-table">
          {techSkillsCategories.map(({ title, icon, tools }) => (
            <div className="tech-row" key={title}>
              <h3><Icon name={icon} size={20} />{title}</h3>
              <dl>
                {levels.map(level => {
                  const list = tools.filter(tool => tool.level === level)
                  return list.length > 0 && (
                    <div key={level} className={toneOf[level]}>
                      <dt>{level}</dt>
                      <dd><ul className="tools">{list.map(({ name, icon }) =>
                        <li key={name}><TechIcon name={icon} />{name}</li>)}</ul></dd>
                    </div>
                  )
                })}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section id="patterns" tabIndex={-1} aria-labelledby="patterns-title">
        <h2 id="patterns-title">Patrones y arquitectura</h2>
        <ul className="pattern-grid" ref={patterns}>
          {patternsAndArchitectures.map(({ title, desc, art, match }) => (
            <li key={title}>
              <div className="pattern-panel"><PatternArt name={art} /></div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <p className="used-in">{projectsUsing(match).map(({ id, title }) =>
                <Link key={id} to={'/project/' + id}>{title}</Link>)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="team" tabIndex={-1} aria-labelledby="team-title">
        <h2 id="team-title">Forma de trabajar</h2>
        <dl className="team-list">
          {softSkills.map(({ title, desc }) => <div key={title}><dt>{title}</dt><dd>{desc}</dd></div>)}
        </dl>
      </section>
    </div>
  )
}
