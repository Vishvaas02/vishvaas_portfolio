'use client'

import React from 'react'
import { Navigation } from '@/components/ui/navigation'
import { About } from '@/components/sections/about'
import { Skills } from '@/components/sections/skills'
import { Experience } from '@/components/sections/experience'
import { Projects } from '@/components/sections/projects'
import { Contact } from '@/components/sections/contact'
import { motion } from 'framer-motion'
import { Download } from 'lucide-react'

export default function Home() {
  return (
    <>
      <Navigation />
      <div className="pt-16">
        <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8 max-w-4xl mx-auto p-4"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-7xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 tracking-tight"
            >
              Vishvaas Vasudeva Rao
            </motion.h1>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 font-medium"
            >
              Software Quality Engineering & Automation Specialist
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
            >
              Crafting robust test automation solutions and enhancing software quality through innovative approaches in AI-driven testing and user experience optimization.
            </motion.p>
            <a
              href="/Vishvaas-Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
            >
              <Download size={18} aria-hidden="true" />
              Download résumé
            </a>
          </motion.div>
        </section>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </div>
    </>
  )
}
