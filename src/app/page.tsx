import { Navigation } from '@/components/ui/navigation'
import { About } from '@/components/sections/about'
import { Skills } from '@/components/sections/skills'
import { Experience } from '@/components/sections/experience'
import { Projects } from '@/components/sections/projects'
import { Contact } from '@/components/sections/contact'

export default function Home() {
  return <>
    <Navigation />
    <About />
    <Experience />
    <Skills />
    <Projects />
    <Contact />
  </>
}
