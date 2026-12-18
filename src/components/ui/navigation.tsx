'use client'

import { useState } from 'react'
import { Moon, Sun, Menu, X, ArrowUpRight } from 'lucide-react'
import { useTheme } from 'next-themes'

export function Navigation() {
  const [open, setOpen] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  return <header className="mast" onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
    <div className="wrap bar">
      <a href="/#about" className="brand" onClick={() => setOpen(false)}>VVR<span>.</span></a>
      <nav id="sections" className={open ? 'expanded' : ''}>
        {['About','Experience','Skills','Projects'].map(name =>
          <a key={name} href={'/#'+name.toLowerCase()} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <button aria-label="Toggle theme" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
        <Moon className="dark:hidden" size={19}/><Sun className="hidden dark:block" size={19}/>
      </button>
      <a className="btn solid" href="/#contact" onClick={() => setOpen(false)}>Contact <ArrowUpRight size={16}/></a>
      <button className="menu" aria-label="Menu" aria-expanded={open} aria-controls="sections" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}
