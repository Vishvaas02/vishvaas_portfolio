import React from 'react'
import { motion } from 'framer-motion'

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
          className="space-y-8"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-3xl font-bold text-center text-gray-900 dark:text-white"
          >
            About Me
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
            className="prose dark:prose-invert max-w-none"
          >
                <p className="text-lg text-gray-600 dark:text-gray-300">
        I am a Quality Engineering & Automation Specialist with a Master’s degree in Engineering from San Jose State University, 
                  where I focused on Human-Computer Interaction, Web UI Design, and Cybersecurity. I also hold a Bachelor’s in Information 
                  Science & Engineering from JSS Science & Technology University, which gave me a strong foundation in software engineering 
                  and problem-solving principles.
                </p>

                <p className="text-lg text-gray-600 dark:text-gray-300 mt-4">
                  My passion lies in advancing software quality through automation and AI. I design and implement scalable test automation 
                  frameworks, integrate AI-driven testing solutions, and champion user-centric quality assurance practices to deliver reliable, 
                  high-performing products. With experience spanning web, mobile, and enterprise platforms, I thrive at the intersection of 
                  engineering precision and emerging technologies.
                </p>

            <div className="mt-8 space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Education</h3>
              <ul className="space-y-4">
                <motion.li 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm"
                >
                  <h4 className="font-semibold">Master of Science in Engineering</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">San Jose State University | CGPA: 3.92/4.0</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Aug 2023 - May 2025</p>
                </motion.li>
                <motion.li 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm"
                >
                  <h4 className="font-semibold">Bachelor of Engineering in Information Science & Engineering</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">JSS Science & Technology University | CGPA: 3.64/4.0</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Aug 2017 - Aug 2021</p>
                </motion.li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
} 