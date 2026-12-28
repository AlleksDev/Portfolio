import { techSkillsCategories, softSkills, patternsAndArchitectures } from '../../../data/skills'
import Icon from '../../atoms/Icon'
import './SkillsSection.css'

const groups = [
  { title: 'Tecnologías y herramientas', rows: techSkillsCategories },
  { title: 'Patrones y arquitectura', rows: patternsAndArchitectures },
  { title: 'Habilidades de equipo', rows: softSkills },
]

export default function SkillsSection() {
  return (
    <section id="skills" className="skills wrap" tabIndex={-1}>
      <h3>Habilidades</h3>
      <div>
        {groups.map(({ title, rows }) => (
          <details key={title}>
            <summary>{title}<Icon name="plus" /></summary>
            <ul>{rows.map(row => (
              <li key={row.title}>
                <strong>{row.title}</strong>
                {row.levels ? (
                  <dl>{row.levels.map(({ level, tools }) =>
                    <div key={level}><dt>{level}</dt><dd>{tools.join(' · ')}</dd></div>)}
                  </dl>
                ) : <p>{row.desc}</p>}
              </li>
            ))}</ul>
          </details>
        ))}
      </div>
    </section>
  )
}
