import { useLanguage } from '../i18n/LanguageContext'

export default function Intro() {
  const { t } = useLanguage()

  return (
    <section className="section" id="intro">
      <div className="container">
        <span className="label" data-reveal>{t.intro.label}</span>
        <h2 className="display intro-title" data-reveal>
          {t.intro.title} <span className="highlight">{t.intro.accent}</span>
        </h2>
        <div className="grid-2" data-stagger>
          <div className="card card-yellow intro-copy">
            <p>{t.intro.firstLead} <strong>BrieLLa</strong>{t.intro.firstAfter}</p>
            <p className="intro-second">{t.intro.second}</p>
          </div>
          <div className="card">
            <div className="mono quick-facts">{t.intro.facts}</div>
            <p><strong>{t.intro.currently}</strong> {t.intro.currentValue}</p>
            <p><strong>{t.intro.based}</strong> Indonesia 🇮🇩</p>
            <p><strong>{t.intro.mantra}</strong> {t.intro.mantraValue}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
