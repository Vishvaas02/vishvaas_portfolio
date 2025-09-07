import React from 'react'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Vishvaas Vasudeva Rao - Quality Engineering & Automation Specialist',
  description: 'Portfolio of Vishvaas Vasudeva Rao, a Quality Engineering & Automation Specialist with expertise in test automation, web UI design, and AI-driven testing.',
  keywords: ['Quality Engineering', 'Test Automation', 'Web UI Design', 'Software Testing', 'AI Testing'],
  authors: [{ name: 'Vishvaas Vasudeva Rao' }],
  openGraph: {
    title: 'Vishvaas Vasudeva Rao - Quality Engineering & Automation Specialist',
    description: 'Portfolio of Vishvaas Vasudeva Rao, showcasing expertise in quality engineering, test automation, and AI-driven testing solutions.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-background antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <main className="relative flex min-h-screen flex-col">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
} 