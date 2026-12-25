import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

const links = [
  'intro',
  'chapters',
  'journey',
  'toolkit',
  'projects',
  'certificates',
  'contact',
]

function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <button
      className="language-toggle"
      type="button"
      aria-label={language === 'en' ? t.language.switchToIndonesian : t.language.switchToEnglish}
      onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
    >
      <span className={language === 'en' ? 'selected' : ''}>EN</span>
      <span aria-hidden="true">/</span>
      <span className={language === 'id' ? 'selected' : ''}>ID</span>
    </button>
  )
}

export default function Navbar() {
  const { t } = useLanguage()
  const [active, setActive] = useState(null)
  const [mobileScrolled, setMobileScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const mobileLayout = window.matchMedia('(max-width: 600px)')
    let ticking = false
    const update = () => {
      const scrolledOnMobile = mobileLayout.matches && window.scrollY > 120
      setMobileScrolled(scrolledOnMobile)
      if (!scrolledOnMobile) setMenuOpen(false)

      const trigger = window.innerHeight * 0.35
      let current = null
      if (window.scrollY < 80) current = null
      else {
        for (const id of links) {
          const section = document.getElementById(id)
          if (!section) continue
          const rect = section.getBoundingClientRect()
          if (rect.top <= trigger && rect.bottom > trigger) current = id
        }
        if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2) current = 'contact'
      }
      setActive(current)
      ticking = false
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update)
        ticking = true
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('keydown', onKeyDown)
    mobileLayout.addEventListener('change', update)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', update)
      window.removeEventListener('keydown', onKeyDown)
      mobileLayout.removeEventListener('change', update)
    }
  }, [])

  return (
    <>
    <header className={mobileScrolled ? 'mobile-scrolled' : ''} aria-hidden={mobileScrolled}>
      <div className="header-inner">
        <a className="logo" href="#intro" data-magnetic aria-label="Briella home">B®</a>
        <nav className="nav" aria-label={t.nav.mainLabel}>
          {links.map((id) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setMenuOpen(false)}>{t.nav[id]}</a>
          ))}
        </nav>
        <LanguageToggle />
      </div>
    </header>
    {mobileScrolled && (
      <div className={`mobile-menu-fab ${menuOpen ? 'menu-open' : ''}`}>
        <div className="mobile-menu-panel" id="mobile-navigation" hidden={!menuOpen}>
          <div className="mobile-menu-panel-top">
            <span className="mono">{t.nav.menuTitle}</span>
            <LanguageToggle />
          </div>
          <nav className="mobile-floating-nav" aria-label={t.nav.mobileLabel}>
            {links.map((id) => (
              <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setMenuOpen(false)}>{t.nav[id]}</a>
            ))}
          </nav>
        </div>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-toggle-icon" aria-hidden="true"><span /><span /><span /></span>
        </button>
      </div>
    )}
    </>
  )
}
