import { useLayoutEffect, useState } from 'react'
import { useTheme } from './hooks/useTheme.js'
import { useReducedMotion } from './hooks/useReducedMotion.js'
import Header from './components/Header.jsx'
import PullCord from './components/PullCord.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Story from './components/Story.jsx'
import Contact from './components/Contact.jsx'
import AbilityCard from './components/AbilityCard.jsx'
import ProjectDialog from './components/ProjectDialog.jsx'
import ToTop from './components/ToTop.jsx'

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const reduced = useReducedMotion()
  const [detail, setDetail] = useState(null)
  const [skills, setSkills] = useState(false)
  const showSkills = () => setSkills(true)

  useLayoutEffect(() => {
    // Preserve previously shared category links.
    function jump() {
      const hash = location.hash
      if (hash.startsWith('#/')) history.replaceState(null, '', '#work')
      if (hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }
    jump()
    const legacy = () => { if (location.hash.startsWith('#/')) jump() }
    window.addEventListener('hashchange', legacy)
    return () => window.removeEventListener('hashchange', legacy)
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header theme={theme} onTheme={toggleTheme} onSkills={showSkills} />
      <PullCord theme={theme} onPull={toggleTheme} reduced={reduced} />
      <main id="main" tabIndex={-1}>
        <Hero reduced={reduced} />
        <Projects onOpen={(project, source) => setDetail({ project, source })} />
        <Story />
      </main>
      <Contact onSkills={showSkills} />
      <ToTop />
      {skills && <AbilityCard reduced={reduced} onClose={() => setSkills(false)} />}
      {detail && <ProjectDialog {...detail} still={reduced} onClose={() => setDetail(null)} />}
    </>
  )
}
