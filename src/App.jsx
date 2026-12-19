import { useState } from 'react'
import { site, sections } from './data/portfolio.js'
import { usePalette } from './hooks/usePalette.js'
import { useInteractions } from './hooks/useInteractions.js'
import { useScrollState } from './hooks/useActiveSection.js'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import ProjectDialog from './components/ProjectDialog.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Journey from './components/Journey.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Dock from './components/Dock.jsx'

const ids = [sections.projects.id, sections.skills.id, sections.journey.id, sections.about.id, sections.contact.id]

export default function App() {
  const { palette, next } = usePalette(site.defaultPalette)
  const { active, pastHero } = useScrollState(ids)
  const [detail, setDetail] = useState(null)
  const [paused, setPaused] = useState(false)
  const reduced = useInteractions(paused)
  const still = paused || reduced
  function openProject(project, source) {
    setDetail({ project, source })
  }

  return (
    <>
      <a className="skip" href={`#${sections.projects.id}`}>Skip to work</a>
      <div className="grain" aria-hidden="true" />

      <Hero palette={palette} onPalette={next} onOpen={openProject}
        paused={still || !!detail} reduced={reduced} toggle={() => setPaused(!paused)} />
      <Marquee />
      <main>
        <Projects onOpen={openProject} paused={still || !!detail} />
        <Skills />
        <Journey />
        <About />
      </main>
      <Contact />
      <Dock active={active} visible={pastHero} onNextPalette={next} />
      {detail && <ProjectDialog {...detail} still={still} onClose={() => setDetail(null)} />}
    </>
  )
}
