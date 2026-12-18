'use client'

import { GlassLink } from "./glass-link"
import { motion } from "framer-motion"
import { useState, useEffect } from 'react'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { useTheme } from 'next-themes'

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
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
      <nav onPointerLeave={() => setHovered(null)} id="sections" className={open ? 'expanded' : ''}>
        {['About','Experience','Skills','Projects'].map(name =>
          <a onPointerEnter={e => { if (e.pointerType === "mouse") setHovered(name) }} aria-current={active === name.toLowerCase() ? "location" : undefined} key={name} href={'/#'+name.toLowerCase()} onClick={() => setOpen(false)}>
            {hovered === name && <motion.span className="nav-glass" layoutId="nav-glass"
              initial={{opacity:0}} animate={{opacity:1}}
              transition={{type:"spring", stiffness:480, damping:37}}/>}
            {name}
          </a>)}
      </nav>
      <button aria-label="Toggle theme" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
        <Moon className="dark:hidden" size={19}/><Sun className="hidden dark:block" size={19}/>
      </button>
      <GlassLink className="primary" href="/#contact" onClick={() => setOpen(false)}>Contact</GlassLink>
      <button className="menu" aria-label="Menu" aria-expanded={open} aria-controls="sections" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}
