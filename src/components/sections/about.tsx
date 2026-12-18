import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { Runner } from './runner'

export function About() {
  return <section id="about">
    <div className="wrap hero">
      <div>
        <div className="eyebrow">Software QA Engineer &nbsp;/&nbsp; SDET</div>
        <h1>Vishvaas<br/>Vasudeva Rao<span>.</span></h1>
        <p>I build test automation frameworks and CI/CD pipelines at Radian Group. I use AI to repair broken UI tests when the page changes.</p>
        <div className="actions">
          <a className="btn solid" href="#experience">View experience <ArrowDown size={17}/></a>
          <a className="btn" href="/Vishvaas-Resume.pdf" download><Download size={17}/> Resume</a>
        </div>
        <div className="social">
          <MapPin size={16}/> San Jose, CA
          <a href="https://github.com/Vishvaas02" aria-label="GitHub"><Github/></a>
          <a href="https://www.linkedin.com/in/vishvaasv/" aria-label="LinkedIn"><Linkedin/></a>
          <a href="mailto:vishvaasgv@gmail.com" aria-label="Email Vishvaas"><Mail/></a>
        </div>
      </div>
      <Runner/>
    </div>
    <div className="impact"><div className="wrap metrics">
      {[
        ['40','less time validating releases'],
        ['60','less manual work validating data'],
        ['20','less test maintenance'],
      ].map(([n,label]) => <div key={n}><strong>{n}<span>%</span></strong>{label}</div>)}
    </div></div>
  </section>
}
