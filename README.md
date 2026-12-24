# Vishvaas Vasudeva Rao - Portfolio

A modern, responsive portfolio website showcasing my expertise in Quality Engineering, Test Automation, and Software Development.

## Production

[Live portfolio](https://vishvaasportfolio.netlify.app/) · [Live Git commit](https://vishvaasportfolio.netlify.app/version.txt) · [Netlify deploy history](https://app.netlify.com/projects/vishvaasportfolio/deploys)

Netlify builds the live site from [`prod`](https://github.com/Vishvaas02/vishvaas_portfolio/tree/prod). Each push to `prod` runs `npm run build:production` and publishes the static `out/` directory on success. Keep the unfinished redesign on `main` and `feature/qa-sdet-portfolio`.

For a production update, start from a clean working tree and run `git switch prod` followed by `git pull --ff-only origin prod`. Edit and commit only the changes ready for release. Run `npm ci` and `npm run build:production`, then `git push origin prod`. To verify the release, compare the live Git commit above with `git rev-parse prod`.

The [last manual deployment](https://app.netlify.com/projects/vishvaasportfolio/deploys/6b2c815547a24369e038bedd) is tagged `netlify/6b2c815547a24369e038bedd` at `622c3ec`. The [September 2025 upload](https://app.netlify.com/projects/vishvaasportfolio/deploys/68bcd0c9e720ec0defc20d74) predates version tracking. Its homepage and contact page matched the text and links built from `bee5425`.

## Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) - React framework with App Router
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Animations:** [Framer Motion](https://www.framer.com/motion/) - Production-ready motion library
- **Icons:** [Lucide React](https://lucide.dev/) - Beautiful & consistent icon toolkit
- **UI Components:** [Radix UI](https://www.radix-ui.com/) - Low-level UI primitives
- **Theme:** [next-themes](https://github.com/pacocoursey/next-themes) - Dark/light mode support
- **Language:** TypeScript for type safety
- **Deployment:** Netlify continuous deployment from `prod`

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

1. [**Multi-Agent LLM for Reducing Unsheltered Homelessness**](https://dl.acm.org/doi/10.1145/3772673.3772682) - ACMLC 2025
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

