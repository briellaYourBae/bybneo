import { resumeLink, socialLinks } from '../data/links'
import { useLanguage } from '../i18n/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()

  return (
    <section className="contact" id="contact">
      <div className="container">
        <span className="label contact-label" data-reveal>{t.contact.label}</span>
        <h2 data-reveal>{t.contact.title} <span>{t.contact.accent}</span></h2>
        <p className="contact-copy" data-reveal>
          {t.contact.copy}
        </p>
        <div className="contact-actions" data-reveal>
          <a href={resumeLink} className="btn btn-pink magnetic" data-magnetic target="_blank" rel="noopener noreferrer">{t.contact.cv}</a>
          <nav className="contact-socials" aria-label={t.contact.socialLabel}>
            {socialLinks.map(({ label, href }) => (
              <a href={href} key={label} target="_blank" rel="noopener noreferrer">{label} ↗</a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  )
}
