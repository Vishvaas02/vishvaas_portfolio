import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'Coordinating homelessness services',
    detail: 'I combined XGBoost predictions with a Neo4j knowledge graph and LangGraph agents to match people with housing, food, medical care and employment resources.',
    label: 'Accepted at ACMLC 2025',
  },
  {
    title: 'Splitwise usability study',
    detail: 'I redesigned the expense flow in Figma. In usability tests, participants made 30% fewer errors and satisfaction scores rose 45%.',
    label: 'Read the case study',
    href: 'https://www.notion.so/vishvaasvasudevarao/Streamlining-Splitwise-6df934e0334647e485ded0c1b859c92a',
  },
  {
    title: 'AI content editor',
    detail: 'I built an Angular and Node.js editor that uses the OpenAI API to draft posts and preview formatting across social platforms.',
    label: 'View source on GitHub',
    href: 'https://github.com/Vishvaas02/CMPE-280-Final-Project',
  },
]

export function Projects() {
  return <section id="projects" className="wrap block-section">
    <h2>Selected projects<span>.</span></h2>
    <div className="skill-grid">{projects.map(project =>
      <article key={project.title}><h3>{project.title}</h3><p>{project.detail}</p>
        {project.href ? <a href={project.href}>{project.label} <ArrowUpRight size={16}/></a> : <small>{project.label}</small>}
      </article>)}</div>
    <h2 className="education">Education<span>.</span></h2>
    <div className="role"><h3>San Jose State University</h3><p>MS in Engineering, Applied AI &amp; Software Systems · 2025 · GPA 3.9/4.0</p></div>
    <div className="role"><h3>JSS Science &amp; Technology University</h3><p>BE in Information Science &amp; Engineering · 2021 · GPA 3.6/4.0</p></div>
  </section>
}
