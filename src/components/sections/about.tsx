import { ChevronRight, Download } from 'lucide-react'
import { Runner } from './runner'

export function About() {
  return <section id="about">
    <div className="hero">
      <div className="silk" aria-hidden="true"/>
      <div className="intro">
        <h1>Vishvaas Vasudeva Rao</h1>
        <div className="specialty">Software QA Engineer/ SDET</div>
        <p>I build test automation and CI/CD pipelines at Radian Group, where I use AI to repair broken UI tests.</p>
        <div className="actions">
          <a className="btn primary" href="#experience">View experience <ChevronRight aria-hidden="true" size={18}/></a>
          <a className="btn secondary" href="/Vishvaas-Resume.pdf" download>Resume <Download aria-hidden="true" size={17}/></a>
        </div>
      </div>
      <Runner/>
    </div>
    <div className="wrap metrics">
      {[
        ['40','less time validating releases'],
        ['60','less manual work validating data'],
        ['20','less test maintenance'],
      ].map(([n,label]) => <div key={n}><strong>{n}%</strong>{label}</div>)}
    </div>
  </section>
}
