import { useEffect } from 'react'

/**
 * Fades [data-reveal] blocks in as they enter the screen and out as they leave.
 * Content is visible by default, so it still shows without JavaScript and to crawlers.
 */
export function useReveal(key: string) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('out', !e.isIntersecting)),
      { rootMargin: '-8% 0px -8% 0px' },
    )
    const els = document.querySelectorAll('[data-reveal]')
    els.forEach((el) => { el.classList.add('reveal'); io.observe(el) })
    return () => {
      io.disconnect()
      els.forEach((el) => el.classList.remove('reveal', 'out'))
    }
  }, [key])
}
