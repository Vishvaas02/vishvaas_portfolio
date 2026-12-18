const groups = [
  ['Test automation', 'Selenium, Playwright, Appium, Pytest, WebdriverIO, Cucumber, UFT'],
  ['Development & CI/CD', 'Git, CI/CD, Jenkins, GitHub Actions, GitLab CI/CD, Docker'],
  ['AWS cloud services', 'Amazon S3, Amazon EC2, AWS Glue'],
  ['Languages & databases', 'Python, JavaScript, Java, C#, C, MySQL, MongoDB'],
  ['API, load & accessibility', 'Postman, JMeter, NVDA, WCAG testing'],
  ['AI & test management', 'Ollama, cloud LLM APIs, Jira, Azure Boards, qTest'],
]

export function Skills() {
  return <section id="skills" className="tinted"><div className="wrap block-section">
    <h2>Skills<span>.</span></h2>
    <div className="skill-grid">{groups.map(([name, tools]) =>
      <div key={name}><h3>{name}</h3><p>{tools}</p></div>)}</div>
  </div></section>
}
