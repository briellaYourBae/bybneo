import { useLanguage } from '../i18n/LanguageContext'

export default function Stats() {
  const { t } = useLanguage()
  const values = ['20', '100', '5', '3']

  return (
    <section className="section" id="stats">
      <div className="container">
        <span className="label" data-reveal>{t.stats.label}</span>
        <h2 className="display section-title" data-reveal>{t.stats.title}</h2>
        <div className="stats" data-stagger>
          {t.stats.items.map((label, index) => (
            <div className="stat" key={index}>
              <div className="num" data-count={values[index]}>0</div>
              <p>{label}</p>
            </div>
          ))}
        </div>
        <p className="stats-note">{t.stats.note}</p>
      </div>
    </section>
  )
}
