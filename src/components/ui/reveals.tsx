'use client'

import { useEffect } from 'react'

// Keep the server-rendered content visible until a section enters the viewport.
export function Reveals() {
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
      visible.forEach(({ target }, index) => {
        observer.unobserve(target)
        if (preference.matches || target.contains(document.activeElement)) return
        target.animate([
          { opacity: 0, translate: '0 16px' },
          { opacity: 1, translate: '0 0' },
        ], {
          duration: 590,
          easing: 'cubic-bezier(.22, 1, .36, 1)',
          delay: Math.min(index, 3) * 55,
          fill: 'backwards',
        })
      })
    }, { rootMargin: '0px 0px -3% 0px' })

    document.querySelectorAll(
      '.metrics > div, .block-section h2, .job, .skill-grid > *, .role, #contact .max-w-xl, #contact h2'
    ).forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return null
}
