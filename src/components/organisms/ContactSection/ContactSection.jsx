import { useEffect, useState } from 'react'
import { profile } from '../../../data/profile'
import Icon from '../../atoms/Icon'
import SocialLinks from '../../molecules/SocialLinks/SocialLinks'
import ContactFold from './ContactFold'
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
      <ContactFold />
      <div className="wrap">
        <h2>Hablemos<span className="period">.</span></h2>
        <p className="contact-lead">¿Tienes un proyecto o una vacante? Escríbeme a</p>
        <a className="mail" href={'mailto:' + profile.email}>{profile.email}</a>
        <div className="mail-row">
          <a className="action primary" href={'mailto:' + profile.email}>
            Escribir correo <Icon name="external" size={18} />
          </a>
          <button className="action" onClick={copyEmail}>
            <Icon name={feedback === 'Correo copiado' ? 'check' : 'copy'} size={18} /> Copiar correo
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
