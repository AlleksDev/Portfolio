import { Link } from 'react-router-dom'
import Icon from '../../atoms/Icon'
import Cover from './Cover'

export default function ProjectCard({ project }) {
  return (
    <Link className="work" to={'/project/' + project.id} style={{ '--card': 'card-' + project.id }}>
      <Cover project={project} />
      <div className="work-info">
        <div>
          <h3>{project.title}</h3>
          <p>{project.shortDescription}</p>
        </div>
        <Icon name="external" size={20} />
      </div>
    </Link>
  )
}
