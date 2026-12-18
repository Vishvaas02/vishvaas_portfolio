'use client'

import { motion, useSpring, useReducedMotion } from "framer-motion"
import { useEffect, useState } from 'react'
import { Check, X, Play, Loader2 } from 'lucide-react'

const tests = [
  ['Page has one main heading', () => document.querySelectorAll('h1').length === 1],
  ['Navigation targets exist', () => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('nav a'))
    return links.length > 0 && links.every(a => !!document.getElementById(a.hash.slice(1)))
  }],
  ['Contact fields have labels', () => {
    const fields = Array.from(document.querySelectorAll<HTMLInputElement>('#contact [required]'))
    return fields.length > 0 && fields.every(field => field.labels?.length)
  }],
  ['Layout fits the viewport', () => document.documentElement.scrollWidth <= window.innerWidth],
] as const

export function Runner() {
  const [results, setResults] = useState<boolean[]>([])
  const [run, setRun] = useState(0)
  const reduced = useReducedMotion()
  const glint = useSpring(0, { stiffness: 135, damping: 23, mass: 0.8 })
  useEffect(() => {
    if (results.length === tests.length) return
    const timer = window.setTimeout(() => {
      const index = results.length
      const passed = tests[index][1]()
      setResults([...results, passed])
    }, reduced ? 0 : !run && !results.length ? 490 : 220)
    return () => window.clearTimeout(timer)
  }, [results, run, reduced])
  const passed = results.filter(Boolean).length
  const done = results.length === tests.length
  return <div className="runner" onPointerLeave={() => glint.set(0)} onPointerMove={event => {
    if (event.pointerType !== "mouse" || reduced) return
    const { left, width } = event.currentTarget.getBoundingClientRect()
    glint.set(event.clientX - left - width * .16)
  }}>
    <motion.div aria-hidden="true" className="reflection" style={{x: glint}}/>
    <div className="window"><i/><i/><i/><span>Portfolio smoke tests</span></div>
    <div className="suite">
      <div className="report">
        <div className="test-ring">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="45" />
            <circle cx="50" cy="50" r="45" pathLength="100" strokeDasharray="100"
              strokeDashoffset={100 - 100 * passed / tests.length}/>
          </svg>
          <div role="status"><strong key={passed}>{passed}/{tests.length}</strong>{done ? 'Passed' : 'Running'}</div>
        </div>
        <button disabled={!done} onClick={() => {setResults([]);setRun(run+1)}}>
          <Play size={12} fill="currentColor"/>Run tests
        </button>
      </div>
      <div className="checks">
        {tests.map(([label], i) => <div key={label} className="result">
          {results[i] === undefined ? <Loader2 aria-label="Pending" className={results.length === i ? "animate-spin" : "queued"}/> :
            results[i] ? <Check aria-label="Passed" className="pass"/> : <X aria-label="Failed" className="fail"/>}
          {label}
        </div>)}
      </div>
    </div>
  </div>
}
