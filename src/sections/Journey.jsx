import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

export default function Journey() {
  const sectionRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const { t } = useLanguage()
  const colors = ['', 'card-blue', 'card-pink', 'card-green', 'card-yellow', 'card-lav']

  useEffect(() => {
    const update = () => {
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const total = rect.height + window.innerHeight * 0.4
      const scrolled = window.innerHeight * 0.9 - rect.top
      setProgress(Math.min(Math.max(scrolled / total, 0), 1))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const milestones = t.journey.milestones
  const activeIndex = Math.min(Math.floor(progress * milestones.length), milestones.length - 1)
  return (
    <section className="section" id="journey" ref={sectionRef}>
      <div className="container">
        <span className="label" data-reveal>{t.journey.label}</span>
        <h2 className="display section-title" data-reveal>{t.journey.title}</h2>
        <div className="journey-head" data-reveal>
          <div className="journey-progress-wrap">
            <div className="journey-progress-bar" aria-hidden="true">
              <div className="journey-progress-fill" style={{ width: `${progress * 100}%` }} />
            </div>
            <div className="journey-progress-text">{Math.round(progress * 100)}%</div>
            <div className="journey-counter">{String(activeIndex + 1).padStart(2, '0')} / 06</div>
          </div>
        </div>
        <div className="journey-timeline">
          <div className="journey-timeline-fill" style={{ height: `${progress * 100}%` }} />
          {milestones.map(([label, title, copy], index) => (
            <div className={`journey-item ${index <= activeIndex ? 'in' : ''}`} key={index}>
              <div className="dot">{String(index + 1).padStart(2, '0')}</div>
              <div className={`card milestone ${colors[index]}`}><span className="mono">{label}</span><h3>{title}</h3><p>{copy}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
