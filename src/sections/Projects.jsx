import { useRef } from 'react'
import useHorizontalScroll from '../hooks/useHorizontalScroll'
import { useLanguage } from '../i18n/LanguageContext'

export default function Projects() {
  const wrapRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const { t } = useLanguage()
  useHorizontalScroll(wrapRef, viewportRef, trackRef, 'hscrollProgressFill', 'projectScrollCounter', t.projects.items.length)

  return (
    <section className="hscroll-wrap" id="projects" ref={wrapRef}>
      <div className="hscroll-sticky">
        <div className="hscroll-header">
          <div>
            <span className="label" data-reveal>{t.projects.label}</span>
            <h2 className="display" data-reveal>{t.projects.title}</h2>
          </div>
        </div>
        <div className="hscroll-viewport" ref={viewportRef}>
          <div className="hscroll-track" ref={trackRef}>
            {t.projects.items.map(([category, title, copy, tags], index) => (
              <article className="hproject" data-reveal="scale" key={index}>
                <span className="mono">{category}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <div className="project-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
        <div className="hscroll-footer">
          <span className="mono" id="projectScrollCounter">01 / {String(t.projects.items.length).padStart(2, '0')}</span>
          <div className="hscroll-progress" aria-hidden="true">
            <div className="hscroll-progress-fill" id="hscrollProgressFill" />
          </div>
          <span className="hscroll-footer-hint">{t.projects.hint}</span>
        </div>
      </div>
    </section>
  )
}
