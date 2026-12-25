import { useEffect } from 'react'

export default function useHorizontalScroll(wrapRef, viewportRef, trackRef, progressId, counterId, itemCount) {
  useEffect(() => {
    const wrap = wrapRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!wrap || !viewport || !track) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobileLayout = window.matchMedia('(max-width: 600px)')
    let scrollDistance = 0
    let wrapHeight = 0

    const updateProgress = (progress) => {
      const fill = document.getElementById(progressId)
      if (fill) fill.style.width = `${progress * 100}%`
      const counter = document.getElementById(counterId)
      if (counter && itemCount > 0) {
        const currentItem = Math.min(Math.floor(progress * itemCount) + 1, itemCount)
        counter.textContent = `${String(currentItem).padStart(2, '0')} / ${String(itemCount).padStart(2, '0')}`
      }
    }

    const update = () => {
      if (reduceMotion.matches) {
        track.style.transform = 'none'
        const maxScroll = Math.max(track.scrollWidth - viewport.clientWidth, 0)
        updateProgress(maxScroll > 0 ? viewport.scrollLeft / maxScroll : 0)
        return
      }

      const rect = wrap.getBoundingClientRect()
      const totalScroll = wrapHeight - window.innerHeight
      const scrolled = Math.min(Math.max(-rect.top, 0), totalScroll)
      const progress = totalScroll > 0 ? scrolled / totalScroll : 0
      if (mobileLayout.matches) {
        const horizontalOffset = viewport.scrollLeft
        const verticalOffset = Math.min(progress * scrollDistance, Math.max(scrollDistance - horizontalOffset, 0))
        track.style.transform = `translateX(${-verticalOffset}px)`
        updateProgress(scrollDistance > 0 ? (verticalOffset + horizontalOffset) / scrollDistance : 0)
      } else {
        track.style.transform = `translateX(${-progress * scrollDistance}px)`
        updateProgress(progress)
      }
    }

    const configure = () => {
      if (reduceMotion.matches) {
        wrap.style.height = 'auto'
        scrollDistance = Math.max(track.scrollWidth - viewport.clientWidth, 0)
      } else if (mobileLayout.matches) {
        scrollDistance = Math.max(track.scrollWidth - viewport.clientWidth, 0)
        wrapHeight = scrollDistance + window.innerHeight
        wrap.style.height = `${wrapHeight}px`
      } else {
        scrollDistance = Math.max(track.scrollWidth - window.innerWidth + 48, 0)
        wrapHeight = scrollDistance + window.innerHeight
        wrap.style.height = `${wrapHeight}px`
      }
      update()
    }

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', configure)
    viewport.addEventListener('scroll', update, { passive: true })
    mobileLayout.addEventListener('change', configure)
    reduceMotion.addEventListener('change', configure)
    configure()

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', configure)
      viewport.removeEventListener('scroll', update)
      mobileLayout.removeEventListener('change', configure)
      reduceMotion.removeEventListener('change', configure)
    }
  }, [counterId, itemCount, progressId, trackRef, viewportRef, wrapRef])
}
