import './ProjectCard.css'

const phoneShots = {
  sebwave: [1, 0, 3],
  cineradar: [1, 0, 3],
  splitmeet: [2, 4, 7],
  scoreup: [4, 1, 5],
}

function Artwork({ project, small }) {
  const { id, title, images, type } = project
  const shots = phoneShots[id]
  if (!images.length) return <span className="type-cover">{small ? title.split(' ').map(word => word[0]).join('') : title}</span>
  if (shots) return shots.map(index =>
    <img key={index} className="phone" src={images[index]} loading="lazy" alt="" />)

  return <img loading="lazy" alt="" className={type === 'illustration' ? 'game' : 'screen'}
    src={images[id === 'crehor' ? 1 : 0]} />
}

export default function Cover({ project, small }) {
  return (
    <div className={'cover ' + project.id} style={{ '--project-color': project.color }} aria-hidden="true">
      <Artwork project={project} small={small} />
    </div>
  )
}
