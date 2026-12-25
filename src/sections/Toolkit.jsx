import { useLanguage } from '../i18n/LanguageContext'

const tools = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'PHP', 'MySQL', 'Git', 'Laravel', 'React', 'Tailwind', 'Node.js']

export default function Toolkit() {
  const { t } = useLanguage()

  return (
    <section className="section" id="toolkit">
      <div className="container">
        <span className="label" data-reveal>{t.toolkit.label}</span>
        <h2 className="display section-title" data-reveal>{t.toolkit.title}</h2>
        <p className="toolkit-copy" data-reveal>
          {t.toolkit.copy} {t.toolkit.exploring} Next.js &amp; motion.
        </p>
        <div className="tags" data-stagger>
          {tools.map((tool) => <span className="tag" key={tool}>{tool}</span>)}
        </div>
      </div>
    </section>
  )
}
