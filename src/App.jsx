import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { useTheme } from './hooks/useTheme.js'
import ScrollProgress from './components/ScrollProgress.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import MoreWork from './components/MoreWork.jsx'
import TrainingLog from './components/TrainingLog.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const { theme, toggle } = useTheme()
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#about"
          className="fixed left-4 top-[-100px] z-[70] rounded-full bg-accent px-4 py-2 font-medium text-[#06121a] focus:top-4"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Navbar theme={theme} onToggleTheme={toggle} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <MoreWork />
          <TrainingLog />
          <Education />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
