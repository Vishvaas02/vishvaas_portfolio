'use client'

import React from 'react'
import { motion } from 'framer-motion'

const professionalExperiences = [
  {
    title: 'SDET',
    company: 'Radian Group',
    location: 'Franklin, TN, USA',
    period: 'Jun 2025 - Present',
    description: [
      'Architect and maintain a Selenium-Python automation framework (POM) to strengthen test coverage and reusability.',
      'Implement and optimize CI/CD pipelines with GitHub Actions, reducing release validation time by 40%.',
      'Direct and mentor the QA team, enforcing automation standards and ensuring alignment with project objectives.',
      'Oversee and resolve Azure DevOps (ADO) defects, accelerating turnaround on critical issues.',
      'Automate and streamline data extraction and validation workflows with Python, cutting manual effort by 60%.'
    ]
  },
  {
    title: 'Quality Engineering Intern',
    company: 'Affinity Solutions',
    location: 'San Jose, CA, USA',
    period: 'Jun 2024 - Aug 2024',
    description: [
      'Engineered a modular PyTest-Selenium test automation framework, enhancing scalability and boosting test coverage by 35%.',
      'Integrated Python test suites into Jenkins CI/CD pipelines, automating regression testing and accelerating deployments by 40%.',
      'Leveraged data-driven testing approaches with Pandas and NumPy for API testing, achieving 95% test automation coverage and 100% consistency across desktop and mobile platforms.',
      'Identified recurring defects and drove resolution efforts by leveraging Jira for tracking and Confluence for documenting standardized test case analysis workflows.',
      'Collaborated with cross-functional teams to define test strategies, develop test plans, and automate test cases, ensuring clear requirements, expanded coverage, and faster defect resolution.'
    ]
  },
  {
    title: 'Software QA Engineer',
    company: 'Cognizant',
    location: 'Bengaluru, India',
    period: 'Mar 2021 - Aug 2023',
    description: [
      'Developed and implemented a scalable Selenium C# automation suite, integrating with GitLab CI/CD to automate regression testing and reduce manual effort by 55%.',
      'Optimized API testing with Postman and JavaScript, validating endpoints, automating request chaining, and strengthening security protocols.',
      'Orchestrated Humana\'s Clinical Code Repository (CCR) project from inception, implementing Playwright with JavaScript for end-to-end testing, optimizing UI functionality, and elevating web application performance',
      'Spearheaded Humana\'s Natural Language Processing (NLP) project as the sole SIT resource, leading design review, risk assessment, and test strategy development.',
      'Implemented test management solutions for CVS Caremark using EZtest, EZquery, SFDC, and Restium, minimizing defect leakage.'
    ]
  },
  {
    title: 'Software Engineer Intern',
    company: 'Computer Paradise',
    location: 'Mysore, India',
    period: 'May 2020 - Aug 2020',
    description: [
      'Developed and built test scenarios and test cases for B2C and B2B retail platforms, validating core functionalities.',
      'Collaborated in pair programming to refactor UI components, ensuring seamless cross-browser compatibility and improved site performance.',
      'Rebalanced and debugged React components, ensuring seamless cross-browser compatibility and improved site performance.'
    ]
  }
]

const campusInvolvement = [
  {
    title: "Food Service Worker",
    company: "Dining Commons, San Jose State University",
    location: "San Jose, CA",
    period: "February 2024 - Present",
    description: [
      "Provide excellent customer service to diverse student population.",
      "Maintain high standards of food safety and cleanliness.",
      "Collaborate effectively with team members during peak service hours.",
      "Successfully balance work responsibilities with academic commitments."
    ],
    skills: ["Team Collaboration", "Time Management", "Customer Service", "Communication"]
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
                viewport={{ once: false, amount: 0.3 }}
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

          <div className="pt-12">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
              Campus Involvement
            </h2>
            <div className="space-y-8">
              {campusInvolvement.map((experience, index) => (
                <motion.div
                  key={`${experience.company}-${experience.period}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: false, amount: 0.3 }}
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
                  <div className="mt-4 flex flex-wrap gap-2">
                    {experience.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-sm bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 