import { site, sections } from './data/portfolio.js'
import { usePalette } from './hooks/usePalette.js'
import { useInteractions } from './hooks/useInteractions.js'
import { useScrollState } from './hooks/useActiveSection.js'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Journey from './components/Journey.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Dock from './components/Dock.jsx'

const ids = [sections.projects.id, sections.skills.id, sections.journey.id, sections.about.id, sections.contact.id]

export default function App() {
  const { palette, choose, next } = usePalette(site.defaultPalette)
  const { active, pastHero } = useScrollState(ids)
  useInteractions()

  return (
    <>
      <a className="skip" href={`#${sections.projects.id}`}>Skip to work</a>
      <div className="grain" aria-hidden="true" />
      <div className="cursor" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />

      <Hero palette={palette} onPalette={choose} />
      <Marquee />
      <main>
        <Projects />
        <Skills />
        <Journey />
        <About />
      </main>
      <Contact />
      <Dock active={active} visible={pastHero} onNextPalette={next} />
    </>
  )
}
