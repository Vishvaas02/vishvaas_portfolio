'use client'

import { motion, useReducedMotion, useSpring } from 'framer-motion'
import type { ComponentPropsWithoutRef } from 'react'

const returnSpring = { stiffness: 340, damping: 30, mass: 0.7 }

export function GlassLink({ children, className = '', ...props }: ComponentPropsWithoutRef<'a'>) {
  const reduced = useReducedMotion()
  const x = useSpring(0, returnSpring)
  const y = useSpring(0, returnSpring)
  const light = useSpring(0, { stiffness: 220, damping: 25, mass: 0.55 })

  function reset() {
    x.set(0)
    y.set(0)
    light.set(0)
  }

  // Measure the stationary link so the moving surface can't retrigger hover.
  return (
    <a {...props} className={'glass-link ' + className}
      onPointerMove={event => {
        if (reduced || event.pointerType !== 'mouse') return
        const rect = event.currentTarget.getBoundingClientRect()
        const offset = event.clientX - rect.left - rect.width / 2
        x.set(offset * 0.045)
        y.set((event.clientY - rect.top - rect.height / 2) * 0.065)
        light.set(offset * 0.88)
      }}
      onPointerLeave={reset} onPointerCancel={reset} onBlur={reset}>
      <motion.span className="btn" style={{ x, y }}>
        <motion.span className="gloss" aria-hidden="true" style={{ x: light }} />
        {children}
      </motion.span>
    </a>
  )
}
