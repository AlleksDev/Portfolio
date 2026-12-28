import { profile } from '../../../data/profile'
import Icon from '../../atoms/Icon'
import './SocialLinks.css'

export default function SocialLinks() {
  return (
    <div className="social-links">
      {['GitHub', 'LinkedIn'].map(name =>
        <a className="text-link" key={name} href={profile[name.toLowerCase()]} target="_blank" rel="noreferrer">
          <Icon name={name.toLowerCase()} size={19} />{name}<Icon name="external" size={14} />
        </a>)}
    </div>
  )
}
