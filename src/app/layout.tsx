import { Reveals } from "@/components/ui/reveals"
import React from 'react'
import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'


export const metadata: Metadata = {
  title: 'Vishvaas Vasudeva Rao - Software QA Engineer/ SDET',
  description: 'Portfolio of Vishvaas Vasudeva Rao, a Software QA Engineer/ SDET with expertise in test automation, API testing, and CI/CD.',
  keywords: ['Quality Engineering', 'Test Automation', 'Web UI Design', 'Software Testing', 'AI Testing'],
  authors: [{ name: 'Vishvaas Vasudeva Rao' }],
  openGraph: {
    title: 'Vishvaas Vasudeva Rao - Software QA Engineer/ SDET',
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
      <body className={`min-h-screen bg-background antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <main className="relative flex min-h-screen flex-col">
            <Reveals />
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
} 