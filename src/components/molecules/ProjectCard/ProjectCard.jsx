import { Link } from 'react-router-dom'
import Icon from '../../atoms/Icon'
import './ProjectCard.css'

const phoneShots = {
  sebwave: [1, 0, 3],
  cineradar: [1, 0, 3],
  splitmeet: [2, 4, 7],
  scoreup: [4, 1, 5],
}

function Cover({ project }) {
  const { id, title, images, type } = project
  const shots = phoneShots[id]
  if (!images.length) return <span className="type-cover">{title}</span>
  if (shots) return shots.map(index =>
    <img key={index} className="phone" src={images[index]} loading="lazy" alt="" />)

  return <img loading="lazy" alt="" className={type === 'illustration' ? 'game' : 'screen'}
    src={images[id === 'crehor' ? 1 : 0]} />
}

export default function ProjectCard({ project }) {
  return (
    <Link className="work" to={'/project/' + project.id}>
      <div className={'cover ' + project.id} style={{ '--project-color': project.color }} aria-hidden="true">
        <Cover project={project} />
      </div>
      <div className="work-info">
        <div>
          <h3>{project.title}</h3>
          <p>{project.shortDescription}</p>
        </div>
        <Icon name="external" size={27} />
      </div>
    </Link>
  )
}
