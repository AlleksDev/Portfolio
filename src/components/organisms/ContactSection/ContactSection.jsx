import { useEffect, useState } from 'react'
import { profile } from '../../../data/profile'
import Icon from '../../atoms/Icon'
import SocialLinks from '../../molecules/SocialLinks/SocialLinks'
import './ContactSection.css'

export default function ContactSection() {
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    if (!feedback) return
    const timeout = setTimeout(() => setFeedback(''), 3000)
    return () => clearTimeout(timeout)
  }, [feedback])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setFeedback('Correo copiado')
    } catch {
      setFeedback('Selecciona la dirección para copiarla manualmente.')
    }
  }

  return (
    <section className="contact block ink" id="contact" tabIndex={-1}>
      <div className="wrap">
        <p className="mono label">04 / Contacto</p>
        <h2>Hablemos<span className="period">.</span></h2>
        <div className="mail-row">
          <a href={'mailto:' + profile.email}>{profile.email}<Icon name="external" size={36} /></a>
          <button className="round" aria-label="Copiar correo" title="Copiar correo" onClick={copyEmail}>
            <Icon name={feedback === 'Correo copiado' ? 'check' : 'copy'} />
          </button>
          <span role="status">{feedback}</span>
        </div>
        <div className="contacts">
          <a className="text-link" href={'tel:' + profile.phone}>+52 961 387 3172</a>
          <SocialLinks />
        </div>
      </div>
    </section>
  )
}
