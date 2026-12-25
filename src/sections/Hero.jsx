import portrait from '../assets/fotoatmin.jpeg'
import { useLanguage } from '../i18n/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="label" data-reveal>{t.hero.label}</span>
            <h1 id="heroTitle">
              {t.hero.title.map((line) => <span className="line" key={line}><span>{line}</span></span>)}
            </h1>
            <p className="hero-sub" data-reveal>
              {t.hero.subtitle}
            </p>
            <a href="#intro" className="btn btn-pink magnetic" data-magnetic>{t.hero.button}</a>
          </div>
          <div className="hero-card" data-reveal="scale" data-parallax="0.15">
            <div className="mono">{t.hero.figure}</div>
            <div className="hero-photo-frame">
              <img className="hero-portrait" src={portrait} alt={t.hero.portraitAlt} />
            </div>
            <div className="hero-card-meta">
              <div className="hero-card-art">{t.hero.art}</div>
              <div className="mono">{t.hero.location}</div>
            </div>
            <div className="mono">{t.hero.caption}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
