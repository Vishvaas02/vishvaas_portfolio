import { Plus } from 'lucide-react'

const roles = [
  {
    company: 'Radian Group', title: 'Software Development Engineer in Test',
    dates: 'Jun 2025 – Present',
    points: [
      'I maintain a Selenium and Python framework built around page objects. When a UI locator breaks, Ollama and cloud language models help repair it, cutting test maintenance by 20%.',
      'I moved smoke and regression suites into GitHub Actions, reducing release validation time by 40%. Python scripts for data extraction and validation cut manual effort by 60%.',
    ],
  },
  {
    company: 'Affinity Solutions', title: 'Quality Engineering Intern',
    dates: 'Jun 2024 – Aug 2024',
    points: [
      'I built a modular Pytest and Selenium framework that increased automated coverage by 35% and ran the regression suite in Jenkins.',
      'I tested across browsers and used Appium for mobile workflows. Working with engineers on defect tracking helped reduce repeat issues by 20%.',
    ],
  },
  {
    company: 'Cognizant', title: 'Software QA Engineer',
    dates: 'Mar 2021 – Aug 2023',
    points: [
      'I integrated Selenium and C# regression tests with GitLab CI/CD, cutting manual effort by 55%. I also automated API request chains with Postman and JavaScript.',
      'I led system integration testing for a healthcare NLP project. Design reviews and risk assessments helped reduce post-release defects by 30%. I also tested accessibility with NVDA and load performance with JMeter.',
    ],
  },
]

export function Experience() {
  return <section id="experience" className="wrap block-section">
    <h2>Experience</h2>
    {roles.map((role, index) => <details className="job" open={index === 0} key={role.company}>
      <summary>
        <span>{role.company}<small>{role.dates}</small></span>
        <span>{role.title}</span>
        <span className="job-toggle" aria-hidden="true">
          <Plus size={22} />
        </span>
      </summary>
      <div>{role.points.map(point => <p key={point}>{point}</p>)}</div>
    </details>)}
  </section>
}
