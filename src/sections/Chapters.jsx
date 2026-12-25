import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

export default function Chapters() {
  const wrapRef = useRef(null)
  const [active, setActive] = useState(0)
  const [revealed, setRevealed] = useState([])
  const { t } = useLanguage()
  const chapters = t.chapters.slides

  useEffect(() => {
    const wrap = wrapRef.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobileLayout = window.matchMedia('(max-width: 600px)')
    if (!wrap) return
    const slides = Array.from(wrap.querySelectorAll('.chapter-slide'))

    const revealSlides = (indexes) => {
      setRevealed((current) => {
        const newIndexes = indexes.filter((index) => !current.includes(index))
        return newIndexes.length ? [...current, ...newIndexes] : current
      })
    }

    const update = () => {
      const fill = document.getElementById('chapterPinProgressFill')
      if (mobileLayout.matches) {
        const trigger = window.innerHeight * 0.45
        if (reduceMotion.matches) {
          revealSlides(slides.map((_, index) => index))
        } else {
          const visibleSlides = []
          slides.forEach((slide, index) => {
            const rect = slide.getBoundingClientRect()
            if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
              visibleSlides.push(index)
            }
          })
          revealSlides(visibleSlides)
        }
        const index = slides.findIndex((slide) => {
          const rect = slide.getBoundingClientRect()
          return rect.top <= trigger && rect.bottom > trigger
        })
        if (index >= 0) {
          setActive(index)
          if (fill) fill.style.width = `${((index + 1) / slides.length) * 100}%`
        }
        return
      }
      if (reduceMotion.matches) {
        setActive(0)
        if (fill) fill.style.width = '0%'
        return
      }
      const rect = wrap.getBoundingClientRect()
      const total = wrap.offsetHeight - window.innerHeight
      const scrolled = Math.min(Math.max(-rect.top, 0), total)
      const progress = total > 0 ? scrolled / total : 0
      setActive(Math.min(Math.floor(progress * slides.length), slides.length - 1))
      if (fill) fill.style.width = `${progress * 100}%`
    }

    const setupMobileReveals = () => {
      if (reduceMotion.matches) {
        revealSlides(slides.map((_, index) => index))
      }
    }

    const resize = () => {
      setupMobileReveals()
      if (mobileLayout.matches || reduceMotion.matches) {
        wrap.style.height = 'auto'
      } else {
        const scrollLength = window.innerHeight * (slides.length - 1) * 0.8
        wrap.style.height = `${window.innerHeight + scrollLength}px`
      }
      update()
    }

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', resize)
    mobileLayout.addEventListener('change', resize)
    reduceMotion.addEventListener('change', resize)
    resize()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', resize)
      mobileLayout.removeEventListener('change', resize)
      reduceMotion.removeEventListener('change', resize)
    }
  }, [])

  return (
    <section className="chapters-pinned-wrap" id="chapters" ref={wrapRef}>
      <div className="chapters-pinned-sticky">
        <div className="chapters-pinned-header">
          <div>
            <span className="label" data-reveal>{t.chapters.label}</span>
            <h2 className="display" data-reveal>{t.chapters.title}</h2>
          </div>
          <div className="chapter-counter">{String(active + 1).padStart(2, '0')} / 06</div>
        </div>
        <div className="chapter-stack">
          {chapters.map(([title, copy], index) => (
            <article className={`chapter-slide ${active === index ? 'active' : ''} ${revealed.includes(index) ? 'mobile-in' : ''}`} key={index}>
              <div className="chapter-num">{String(index + 1).padStart(2, '0')}</div>
              <div><h3>{title}</h3><p>{copy}</p></div>
            </article>
          ))}
        </div>
        <div className="chapter-pin-progress" aria-hidden="true">
          <div className="chapter-pin-progress-fill" id="chapterPinProgressFill" />
        </div>
      </div>
    </section>
  )
}
