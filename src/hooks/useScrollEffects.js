import { useEffect } from 'react'

export default function useScrollEffects() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const progress = document.getElementById('scroll-progress')
    const updateProgress = () => {
      const height = document.documentElement
      const maxScroll = height.scrollHeight - height.clientHeight
      const scrolled = maxScroll > 0 ? height.scrollTop / maxScroll : 0
      if (progress) progress.style.width = `${scrolled * 100}%`
    }

    const reveals = document.querySelectorAll('[data-reveal], [data-stagger], .label, #heroTitle')
    let revealObserver
    if ('IntersectionObserver' in window && !reduce) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('in')
          if (entry.target.hasAttribute('data-stagger')) {
            Array.from(entry.target.children).forEach((child, index) => {
              child.style.transitionDelay = `${index * 60}ms`
            })
          }
          revealObserver.unobserve(entry.target)
        })
      }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' })
      reveals.forEach((element) => revealObserver.observe(element))
    } else {
      reveals.forEach((element) => element.classList.add('in'))
    }
    requestAnimationFrame(() => document.getElementById('heroTitle')?.classList.add('in'))

    const counters = document.querySelectorAll('[data-count]')
    let counterObserver
    if ('IntersectionObserver' in window && !reduce) {
      counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const element = entry.target
          const target = Number.parseInt(element.dataset.count, 10)
          const start = performance.now()
          const duration = 1400
          const tick = (now) => {
            const raw = Math.min((now - start) / duration, 1)
            const eased = 1 - (1 - raw) ** 3
            element.textContent = String(Math.round(target * eased))
            if (raw < 1) requestAnimationFrame(tick)
            else element.textContent = `${target}+`
          }
          requestAnimationFrame(tick)
          counterObserver.unobserve(element)
        })
      }, { threshold: 0.4 })
      counters.forEach((counter) => counterObserver.observe(counter))
    } else {
      counters.forEach((counter) => { counter.textContent = `${counter.dataset.count}+` })
    }

    const parallaxElements = document.querySelectorAll('[data-parallax]')
    let parallaxTicking = false
    const updateParallax = () => {
      parallaxElements.forEach((element) => {
        const speed = Number.parseFloat(element.dataset.parallax) || 0.1
        element.style.translate = `0 ${window.scrollY * speed}px`
      })
      parallaxTicking = false
    }
    const onParallax = () => {
      if (!reduce && !parallaxTicking) {
        requestAnimationFrame(updateParallax)
        parallaxTicking = true
      }
    }

    const canHover = window.matchMedia('(hover: hover)').matches
    const magnetics = document.querySelectorAll('[data-magnetic], .magnetic')
    const cleanupMagnetic = []
    if (!reduce && canHover) {
      magnetics.forEach((element) => {
        const move = (event) => {
          const rect = element.getBoundingClientRect()
          const x = event.clientX - rect.left - rect.width / 2
          const y = event.clientY - rect.top - rect.height / 2
          element.style.translate = `${x * 0.25}px ${y * 0.25}px`
        }
        const leave = () => { element.style.translate = '' }
        element.addEventListener('mousemove', move)
        element.addEventListener('mouseleave', leave)
        cleanupMagnetic.push(() => {
          element.removeEventListener('mousemove', move)
          element.removeEventListener('mouseleave', leave)
        })
      })
    }

    const anchors = document.querySelectorAll('a[href^="#"]')
    const onAnchor = (event) => {
      const target = event.currentTarget.getAttribute('href')
      if (target?.length > 1) {
        const element = document.querySelector(target)
        if (element) {
          event.preventDefault()
          element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
        }
      }
    }
    anchors.forEach((anchor) => anchor.addEventListener('click', onAnchor))
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('scroll', onParallax, { passive: true })
    updateProgress()

    return () => {
      revealObserver?.disconnect()
      counterObserver?.disconnect()
      cleanupMagnetic.forEach((cleanup) => cleanup())
      anchors.forEach((anchor) => anchor.removeEventListener('click', onAnchor))
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('scroll', onParallax)
    }
  }, [])
}
