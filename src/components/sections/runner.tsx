'use client'

import { useEffect, useState } from 'react'
import { Check, X, Play, Terminal, Loader2 } from 'lucide-react'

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
  useEffect(() => {
    if (results.length === tests.length) return
    const timer = window.setTimeout(() => {
      const index = results.length
      const passed = tests[index][1]()
      setResults([...results, passed])
    }, run ? 240 : 80)
    return () => window.clearTimeout(timer)
  }, [results, run])
  const passed = results.filter(Boolean).length
  const done = results.length === tests.length
  return <div className="runner">
    <div className="window"><i/><i/><i/><span>portfolio.spec.ts</span></div>
    <div className="suite">
      <div className="command"><Terminal size={18}/> Portfolio smoke tests</div>
      {tests.map(([label], i) => <div key={label} className="result">
        {results[i] === undefined ? <Loader2 className="animate-spin"/> : results[i] ? <Check/> : <X color="#ff8989"/>}
        {label}
      </div>)}
      <div className="track"><div style={{width: (100*passed/tests.length)+'%'}}/></div>
      <div className="report">
        <span role="status">{done ? passed+' / '+tests.length+' passed' : 'Running…'}</span>
        <button disabled={!done} onClick={() => {setResults([]);setRun(run+1)}}><Play size={13} fill="currentColor"/>Run tests</button>
      </div>
    </div>
  </div>
}
