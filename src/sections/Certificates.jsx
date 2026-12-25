import { useRef } from 'react'
import useHorizontalScroll from '../hooks/useHorizontalScroll'
import { useLanguage } from '../i18n/LanguageContext'

export default function Certificates() {
  const wrapRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const { t } = useLanguage()
  useHorizontalScroll(wrapRef, viewportRef, trackRef, 'certificateProgressFill', 'certificateScrollCounter', t.certificates.items.length)

  return (
    <section className="hscroll-wrap" id="certificates" ref={wrapRef}>
      <div className="hscroll-sticky">
        <div className="hscroll-header">
          <div>
            <span className="label" data-reveal>{t.certificates.label}</span>
            <h2 className="display section-title" data-reveal>{t.certificates.title}</h2>
            <p className="certificate-intro" data-reveal>{t.certificates.intro}</p>
          </div>
        </div>
        <div className="hscroll-viewport" ref={viewportRef}>
          <div className="hscroll-track certificate-track" ref={trackRef}>
            {t.certificates.items.map(([title, category], index) => (
              <article className="hproject certificate-project" data-reveal="scale" key={index}>
                <span className="mono">Archive / {String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{category}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="hscroll-footer">
          <span className="mono" id="certificateScrollCounter">01 / {String(t.certificates.items.length).padStart(2, '0')}</span>
          <div className="hscroll-progress" aria-hidden="true">
            <div className="hscroll-progress-fill" id="certificateProgressFill" />
          </div>
          <span className="hscroll-footer-hint">{t.certificates.hint}</span>
        </div>
      </div>
    </section>
  )
}
