# Vishvaas Vasudeva Rao - Portfolio

A modern, responsive portfolio website showcasing my expertise in Quality Engineering, Test Automation, and Software Development.

## Live Demo

[View Live Portfolio](https://vishvaas-portfolio.netlify.app) 

## Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) - React framework with App Router
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Animations:** [Framer Motion](https://www.framer.com/motion/) - Production-ready motion library
- **Icons:** [Lucide React](https://lucide.dev/) - Beautiful & consistent icon toolkit
- **UI Components:** [Radix UI](https://www.radix-ui.com/) - Low-level UI primitives
- **Theme:** [next-themes](https://github.com/pacocoursey/next-themes) - Dark/light mode support
- **Language:** TypeScript for type safety
- **Deployment:** Netlify with CI/CD

## Features

- **Dark/Light Mode** - Toggle between themes
- **Fully Responsive** - Optimized for all device sizes
- **Fast Performance** - Static site generation with Next.js
- **Smooth Animations** - Framer Motion powered transitions
- **Contact Form** - Netlify Forms integration
- **SEO Optimized** - Meta tags and structured data
- **Accessible** - WCAG compliant design

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── contact/           # Contact page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/
│   ├── sections/          # Page sections
│   │   ├── about.tsx      # About section
│   │   ├── contact.tsx    # Contact section
│   │   ├── experience.tsx # Experience section
│   │   ├── projects.tsx   # Projects section
│   │   └── skills.tsx     # Skills section
│   └── ui/                # Reusable UI components
│       ├── mobile-menu.tsx
│       ├── navigation.tsx
│       └── theme-toggle.tsx
└── lib/                   # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Vishvaas02/vishvaas_portfolio.git
   cd vishvaas_portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Unit tests

Run `npm test` for a single pass or `npm run test:watch` to rerun affected tests as you edit.
To run just the contact form tests, use `npm test -- tests/contact.test.tsx`.

Vitest and React Testing Library render the components in jsdom. No development server is required.
The tests mock contact submissions and simulate viewport widths. Use the browser to check actual layout and motion.

## About Me

I'm a **Quality Engineering & Automation Specialist** with a Master's degree in Engineering from San Jose State University. My expertise spans:

- **Test Automation** - Selenium, Playwright, Appium, PyTest
- **CI/CD & DevOps** - Jenkins, GitHub Actions, Docker, Azure DevOps
- **Programming** - Python, JavaScript, Java, C/C++
- **Frontend Development** - React, Next.js, Tailwind CSS
- **AI & Machine Learning** - OpenAI API, LangChain, XGBoost

## Professional Experience

- **SDET** at Radian Group (Jun 2025 - Present)
- **Quality Engineering Intern** at Affinity Solutions (Jun 2024 - Aug 2024)
- **Software QA Engineer** at Cognizant (Mar 2021 - Aug 2023)

## Featured Projects

1. **Multi-Agent LLM for Reducing Unsheltered Homelessness** - ACMLC 2025
2. **Restaurant Recommender Android App** - Location-based recommendations
3. **AI-Powered Content Generation Platform** - Automated social media content
4. **Streamlining Splitwise UI/UX Transformation** - User experience redesign

## Contact

- **Email:** [vishvaasgv@gmail.com](mailto:vishvaasgv@gmail.com)
- **LinkedIn:** [linkedin.com/in/vishvaasv](https://www.linkedin.com/in/vishvaasv/)
- **GitHub:** [github.com/Vishvaas02](https://github.com/Vishvaas02)

## Customization

To customize this portfolio for your own use:

1. **Update personal information** in the component files
2. **Modify the color scheme** in `tailwind.config.js`
3. **Add your own projects** in `src/components/sections/projects.tsx`
4. **Update skills** in `src/components/sections/skills.tsx`
5. **Configure contact form** in Netlify dashboard


---

**Star this repository** if you found it helpful!

