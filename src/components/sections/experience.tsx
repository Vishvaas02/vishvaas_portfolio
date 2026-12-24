'use client'

import React from 'react'
import { motion } from 'framer-motion'

const professionalExperiences = [
  {
    title: 'Software Development Engineer in Test (SDET)',
    company: 'Radian Group',
    location: 'Franklin, TN',
    period: 'Jun 2025 - Present',
    description: [
      'Built a reusable Selenium framework in Python using the Page Object Model. Wrote end-to-end tests in Playwright and TypeScript for pricing approvals, exports and CRM workflows.',
      'Built self-healing UI tests with Ollama and cloud LLM APIs to repair broken locators, cutting maintenance by 20%. Fine-tuned Qwen2.5-Coder with LoRA to prototype an assistant that suggests replacement selectors.',
      'Optimized GitHub Actions pipelines for smoke and regression testing, reducing release validation time by 40%. Recreated CI environments in Docker and validated test suites in Jenkins.',
      'Tested web applications and REST APIs manually and with automation. Covered role-based access, concurrent updates and failed requests in functional, integration, exploratory and negative tests.',
      'Built a Deal Portal reporting pipeline with AWS Glue and Amazon S3, including reconciliation, rollback and failure recovery. Blocked delivery when expected deals were missing, even if every exported row passed validation.',
      'Automated data extraction and validation in Python, reducing manual effort by 60%. Used SQL to reconcile backend records with dashboard totals and CSV exports. A sample of 2026 validation reports covered 270,000+ input rows.',
      'Managed defect triage and resolution in Azure DevOps and Linear. Worked with developers to identify the causes of production issues and assess release risks.'
    ]
  },
  {
    title: 'Quality Engineering Intern',
    company: 'Affinity Solutions',
    location: 'San Jose, CA',
    period: 'Jun 2024 - Aug 2024',
    description: [
      'Expanded automated test coverage by 35% with a modular Python framework using pytest and Selenium. Integrated regression suites into Jenkins to test new builds.',
      'Automated cross-browser tests for web applications with Selenium and mobile app tests with Appium.',
      'Worked with cross-functional teams to prioritize regression scenarios and tracked recurring defects in Jira and Confluence, helping reduce repeat defects by 20%.'
    ]
  },
  {
    title: 'Software QA Engineer',
    company: 'Cognizant',
    location: 'Bangalore, India',
    period: 'Mar 2021 - Aug 2023',
    description: [
      'Served as the sole system integration testing (SIT) lead for a healthcare NLP project. Led design reviews and risk assessments that helped reduce post-release defects by 30%.',
      'Built a C# and Selenium regression suite and integrated it into GitLab CI/CD, reducing manual testing effort by 55%.',
      'Scripted end-to-end API tests in Postman with JavaScript to chain requests across endpoints and validate responses.',
      'Automated clinical coding workflows with Playwright and managed regression testing for pharmacy benefit applications using RxClaim, Salesforce, qTest and UFT.',
      'Ran JMeter load tests to measure response times and identify performance bottlenecks under heavy traffic.',
      'Tested web applications with the NVDA screen reader and documented accessibility issues against WCAG criteria.'
    ]
  }
]

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 'some' }}
          className="space-y-12"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-4xl font-semibold text-center text-gray-900 dark:text-white tracking-tight"
          >
            Professional Experience
          </motion.h2>

          <div className="space-y-8">
            {professionalExperiences.map((experience, index) => (
              <motion.div
                key={`${experience.company}-${experience.period}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: false, amount: 'some' }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {experience.title}
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400">{experience.company}</p>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mt-2 md:mt-0">
                    <span>{experience.location}</span>
                    <span className="mx-2">•</span>
                    <span>{experience.period}</span>
                  </div>
                </div>
                <ul className="list-disc list-outside ml-4 space-y-1.5 text-gray-600 dark:text-gray-300">
                  {experience.description.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5, delay: 0.1 * i }}
                      viewport={{ once: false, amount: 0.3 }}
                      className="text-sm pl-1"
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
