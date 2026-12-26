import { useEffect, useRef, useState } from 'react'
import { profile, rooms, sections } from '../data/portfolio.js'
import { useLocalTime } from '../hooks/useLocalTime.js'
import { useScrollFrame } from '../hooks/useScrollFrame.js'
import ThemePicker from './ThemePicker.jsx'

const onPage = ['top', sections.work.id, sections.story.id, sections.contact.id]

export default function Header({ room, theme, onTheme, onRoom, onSection, onSkills }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  const button = useRef(null)
  const { time, date } = useLocalTime()

  useScrollFrame(() => {
    let found = 'top'
    for (const id of onPage) {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top < innerHeight * .4) found = id
    }
    setActive(found)
  })

  useEffect(() => {
    if (!open) return
    function close(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current.focus()
      }
      if (e.type === 'pointerdown' && !e.target.closest('.header')) setOpen(false)
    }
    window.addEventListener('keydown', close)
    window.addEventListener('pointerdown', close)
    return () => {
      window.removeEventListener('keydown', close)
      window.removeEventListener('pointerdown', close)
    }
  }, [open])

  function go(e, action) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    setOpen(false)
    action()
  }
  const section = (id, label) => (
    <li key={id}>
      <a href={'#' + id} aria-current={!room && active === id ? 'true' : undefined}
        onClick={e => go(e, () => onSection(id))}>{label}</a>
    </li>
  )

  return (
    <header className="header">
      <a className="logo" href="#top" onClick={e => go(e, () => onSection('top'))}>{profile.displayName}</a>
      <nav id="menu" className={open ? 'is-open' : undefined} aria-label="Main">
        <ul>
          {section('top', 'Home')}
          {rooms.map(r => (
            <li key={r.id}>
              <a href={'#/' + r.id} aria-current={room?.id === r.id ? 'page' : undefined}
                onClick={e => go(e, () => onRoom(r))}>{r.nav}</a>
            </li>
          ))}
          <li><button onClick={() => { setOpen(false); onSkills() }} aria-haspopup="dialog">Skills</button></li>
          {section(sections.story.id, sections.story.nav)}
          {section(sections.contact.id, sections.contact.nav)}
        </ul>
      </nav>
      <p className="clock-chip"><span>My time</span> <b>{time}</b> <span className="clock-date">{date}</span></p>
      <ThemePicker theme={theme} onTheme={onTheme} closeMenu={() => setOpen(false)} />
      <button ref={button} className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'}
        aria-controls="menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
    </header>
  )
}
