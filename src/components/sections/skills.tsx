"use client"
import { motion } from "framer-motion"
import { useState } from "react"
import { MonitorCheck, GitBranch, Cloud, Code2, Gauge, BrainCircuit } from "lucide-react"

const groups = [
  ['Test automation', 'Selenium, Playwright, Appium, Pytest, WebdriverIO, Cucumber, UFT'],
  ['Development & CI/CD', 'Git, CI/CD, Jenkins, GitHub Actions, GitLab CI/CD, Docker'],
  ['AWS cloud services', 'Amazon S3, Amazon EC2, AWS Glue'],
  ['Languages & databases', 'Python, JavaScript, Java, C#, C, MySQL, MongoDB'],
  ['API, load & accessibility', 'Postman, JMeter, NVDA, WCAG testing'],
  ['AI & test management', 'Ollama, cloud LLM APIs, Jira, Azure Boards, qTest'],
]

const icons = [MonitorCheck, GitBranch, Cloud, Code2, Gauge, BrainCircuit]
const filters = [
  { name: 'All', items: [0,1,2,3,4,5] },
  { name: 'Testing', items: [0,4,5] },
  { name: 'DevOps', items: [1,2] },
  { name: 'Code', items: [3] },
]

export function Skills() {
  const [filter, setFilter] = useState(filters[0])
  return <section id="skills" className="tinted"><div className="wrap block-section">
    <div className="skill-heading">
      <h2>Skills</h2>
      <div className="segments" role="group" aria-label="Filter skills">
        {filters.map(option => <button key={option.name} aria-pressed={filter === option}
          onClick={() => setFilter(option)}>
          {filter === option && <motion.span className="selection" layoutId="skill-selection"
            transition={{type:"spring", stiffness:460, damping:36}} />}
          {option.name}
        </button>)}
      </div>
    </div>
    <div className="skill-grid" aria-live="polite">{filter.items.map(i => {
      const [name, tools] = groups[i]
      const Icon = icons[i]
      return <motion.div layout="position" transition={{type:"spring", stiffness:350, damping:34}} key={name}><Icon size={30}/><h3>{name}</h3><p>{tools}</p></motion.div>
    })}</div>
  </div></section>
}
