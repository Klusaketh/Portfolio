import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { rooms, sections, site } from './data/portfolio.js'
import { useTheme } from './hooks/useTheme.js'
import { useReducedMotion } from './hooks/useReducedMotion.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Doors from './components/Doors.jsx'
import Story from './components/Story.jsx'
import Contact from './components/Contact.jsx'
import Room from './components/Room.jsx'
import AbilityCard from './components/AbilityCard.jsx'
import ProjectIndex from './components/ProjectIndex.jsx'
import ProjectDialog from './components/ProjectDialog.jsx'
import Dock from './components/Dock.jsx'
import PullCord from './components/PullCord.jsx'

// Rooms live at #/room-id, so every page works on static hosting and can be shared.
function readRoom() {
  const id = location.hash.startsWith('#/') ? location.hash.slice(2) : ''
  return rooms.find(r => r.id === id) || null
}

export default function App() {
  const reduced = useReducedMotion()
  const [theme, nextTheme] = useTheme()
  // section: where to land on the home page. from: the room we just left, so its door can close behind us.
  const [view, setView] = useState(() => ({ room: readRoom(), section: null, from: null }))
  const [detail, setDetail] = useState(null)
  const [indexOpen, setIndexOpen] = useState(false)
  const [card, setCard] = useState(false)
  const curtain = useRef(null)
  const busy = useRef(false)
  const current = useRef(view)
  current.current = view

  const fade = useCallback(async (to, duration = 260) => {
    const el = curtain.current
    const from = getComputedStyle(el).opacity
    el.style.opacity = to
    if (!reduced) await el.animate([{ opacity: from }, { opacity: to }], { duration, easing: 'ease' }).finished.catch(() => {})
  }, [reduced])

  const show = useCallback(async (next, { url, covered = false } = {}) => {
    if (busy.current) return
    busy.current = true
    try {
      setDetail(null)
      setCard(false)
      setIndexOpen(false)
      if (!covered) await fade(1)
      if (url) history.pushState(null, '', url)
      setView(next)
      await new Promise(done => setTimeout(done, 40))
      await fade(0, 420)
    } finally {
      busy.current = false
    }
  }, [fade])

  const goRoom = useCallback((room, options) => {
    if (current.current.room?.id === room.id) return window.scrollTo({ top: 0 })
    return show({ room, section: null, from: null }, { url: '#/' + room.id, ...options })
  }, [show])

  const goSection = useCallback(id => {
    const { room } = current.current
    if (!room || id === sections.contact.id) {
      if (!room) history.pushState(null, '', '#' + id)
      document.getElementById(id)?.scrollIntoView()
      return
    }
    show({ room: null, section: id, from: id === sections.work.id ? room.id : null }, { url: '#' + id })
  }, [show])

  useEffect(() => {
    function sync() {
      const room = readRoom()
      const before = current.current.room
      setDetail(null)
      setCard(false)
      setIndexOpen(false)
      if (room?.id === before?.id) return
      setView({ room, section: room ? null : location.hash.slice(1) || sections.work.id, from: null })
    }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const first = useRef(true)
  useLayoutEffect(() => {
    document.title = view.room ? view.room.nav + ' | Saketh' : site.title
    if (first.current) {
      first.current = false
      if (!view.room && location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
      return
    }
    if (view.room) window.scrollTo({ top: 0, behavior: 'instant' })
    else document.getElementById(view.section)?.scrollIntoView({ behavior: 'instant' })
  }, [view])

  const openProject = (project, source) => setDetail({ project, source })

  return (
    <>
      <a className="skip" href="#main" onClick={e => {
        e.preventDefault()
        document.getElementById('main').focus()
      }}>Skip to content</a>
      <Header onSection={goSection} />
      <PullCord theme={theme} onPull={nextTheme} reduced={reduced} />
      <Dock room={view.room} theme={theme} onNext={nextTheme} onRoom={goRoom}
        onSection={goSection} onSkills={() => setCard(true)} />
      <span role="status" className="sr-only">Current theme: {theme}</span>
      <main id="main" tabIndex={-1}>
        {view.room ? (
          <Room key={view.room.id} room={view.room} reduced={reduced} onOpen={openProject}
            onBack={() => goSection(sections.work.id)} onRoom={goRoom} />
        ) : (
          <>
            <Hero onProjects={() => setIndexOpen(true)} reduced={reduced} onSection={goSection} onSkills={() => setCard(true)} />
            <Doors reduced={reduced} from={view.from} fade={fade} onEnter={room => goRoom(room, { covered: true })} />
            <Story />
          </>
        )}
      </main>
      <Contact inRoom={!!view.room} onRoom={goRoom} onSection={goSection} onSkills={() => setCard(true)} />
      <div className="curtain" ref={curtain} aria-hidden="true" />
      {card && <AbilityCard reduced={reduced} onClose={() => setCard(false)} />}
      {indexOpen && <ProjectIndex onOpen={openProject} onClose={() => setIndexOpen(false)} />}
      {detail && <ProjectDialog {...detail} still={reduced} onClose={() => setDetail(null)} />}
    </>
  )
}
