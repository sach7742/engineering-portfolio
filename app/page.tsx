import { Contact } from '@/components/sections/contact'
import { Credentials } from '@/components/sections/credentials'
import { Ecosystem } from '@/components/sections/ecosystem'
import { Experience } from '@/components/sections/experience'
import { FutureResearch } from '@/components/sections/future-research'
import { Hero } from '@/components/sections/hero'
import { Journey } from '@/components/sections/journey'
import { Projects } from '@/components/sections/projects'
import { Publications } from '@/components/sections/publications'
import { RecruiterMode } from '@/components/sections/recruiter-mode'
import { Robotics } from '@/components/sections/robotics'

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
        <Hero />
        <RecruiterMode />
        <Journey />
        <Ecosystem />
        <Projects />
        <Robotics />
        <FutureResearch />
        <Experience />
        <Publications />
        <Credentials />
        <Contact />
      </main>
  )
}
