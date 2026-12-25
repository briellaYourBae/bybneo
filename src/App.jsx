import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Intro from './sections/Intro'
import Chapters from './sections/Chapters'
import Journey from './sections/Journey'
import Toolkit from './sections/Toolkit'
import Projects from './sections/Projects'
import Certificates from './sections/Certificates'
import Stats from './sections/Stats'
import Contact from './sections/Contact'
import useScrollEffects from './hooks/useScrollEffects'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext'

export default function App() {
  return (
    <LanguageProvider>
      <Portfolio />
    </LanguageProvider>
  )
}

function Portfolio() {
  useScrollEffects()
  const { t } = useLanguage()
  const tickerRef = useRef(null)
  const tickerCopyRef = useRef(null)
  const [tickerCopies, setTickerCopies] = useState(5)

  useEffect(() => {
    const ticker = tickerRef.current
    const copy = tickerCopyRef.current
    if (!ticker || !copy) return

    const updateCopies = () => {
      const copyWidth = copy.getBoundingClientRect().width
      if (!copyWidth) return
      const requiredCopies = Math.max(2, Math.ceil(ticker.clientWidth / copyWidth) + 1)
      setTickerCopies((current) => current === requiredCopies ? current : requiredCopies)
    }

    updateCopies()
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(updateCopies) : null
    resizeObserver?.observe(ticker)
    resizeObserver?.observe(copy)
    window.addEventListener('resize', updateCopies)
    return () => {
      resizeObserver?.disconnect()
      window.removeEventListener('resize', updateCopies)
    }
  }, [])

  return (
    <>
      <div id="scroll-progress" aria-hidden="true" />
      <div className="ticker" aria-hidden="true" ref={tickerRef}>
        <div className="ticker-track" style={{ '--ticker-loop-distance': `-${100 / tickerCopies}%` }}>
          {Array.from({ length: tickerCopies }, (_, index) => (
            <span className="ticker-copy" key={index} ref={index === 0 ? tickerCopyRef : null}>{t.ticker}</span>
          ))}
        </div>
      </div>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Chapters />
        <Journey />
        <Toolkit />
        <Projects />
        <Certificates />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
