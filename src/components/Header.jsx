import { useEffect, useRef, useState } from 'react'
import { profile, sections } from '../data/portfolio.js'
import { useScrollFrame } from '../hooks/useScrollFrame.js'

const onPage = ['top', sections.work.id, sections.story.id, sections.contact.id]

export default function Header({ theme, onTheme, onSkills }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  const button = useRef(null)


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

  const section = (id, label) => (
    <li key={id}>
      <a href={'#' + id} aria-current={active === id ? 'true' : undefined}
        onClick={() => setOpen(false)}>{label}</a>
    </li>
  )

  return (
    <header className="header">
      <a className="logo" href="#top" onClick={() => setOpen(false)}>{profile.displayName}<span>.</span></a>
      <nav id="menu" className={open ? 'is-open' : undefined} aria-label="Main">
        <ul>
          {section('top', 'Home')}
          {section(sections.work.id, 'Projects')}
          <li><button onClick={() => { setOpen(false); onSkills() }} aria-haspopup="dialog">Skills</button></li>
          {section(sections.story.id, sections.story.nav)}
          {section(sections.contact.id, sections.contact.nav)}
          <li className="menu-theme"><button onClick={onTheme}>{theme === 'dark' ? 'Lights on' : 'Lights off'}</button></li>
        </ul>
      </nav>
      <a className="available" href="#contact" onClick={() => setOpen(false)}><i className="dot" />Open to work</a>
      <button ref={button} className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'}
        aria-controls="menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
    </header>
  )
}
