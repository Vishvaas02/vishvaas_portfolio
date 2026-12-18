'use client'

import { useState, useEffect } from 'react'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { useTheme } from 'next-themes'

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"))
    const update = () => {
      const current = sections.filter(section => section.getBoundingClientRect().top <= 100).pop()
      setActive(current?.id ?? "")
    }
    update()
    window.addEventListener("scroll", update, {passive:true})
    return () => window.removeEventListener("scroll", update)
  }, [])
  const { resolvedTheme, setTheme } = useTheme()
  return <header className="mast" onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
    <div className="wrap bar">
      <a href="/#about" className="brand" onClick={() => setOpen(false)}>VVR</a>
      <nav id="sections" className={open ? 'expanded' : ''}>
        {['About','Experience','Skills','Projects'].map(name =>
          <a aria-current={active === name.toLowerCase() ? "location" : undefined} key={name} href={'/#'+name.toLowerCase()} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <button aria-label="Toggle theme" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
        <Moon className="dark:hidden" size={19}/><Sun className="hidden dark:block" size={19}/>
      </button>
      <a className="btn solid" href="/#contact" onClick={() => setOpen(false)}>Contact</a>
      <button className="menu" aria-label="Menu" aria-expanded={open} aria-controls="sections" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}
