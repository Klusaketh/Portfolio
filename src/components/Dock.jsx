import { useLayoutEffect, useRef, useState } from 'react'
import { rooms, sections } from '../data/portfolio.js'
import { useScrollFrame } from '../hooks/useScrollFrame.js'
import { RightIcon } from './Icons.jsx'

const pageSections = [sections.work.id, sections.story.id, sections.contact.id]

export default function Dock({ room, theme, onNext, onSection, onRoom, onSkills }) {
  const [shown, setShown] = useState(false)
  const [active, setActive] = useState('top')
  const [overflow, setOverflow] = useState(false)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const track = useRef(null)

  function measureTrack() {
    const el = track.current
    // Allow for the arrow itself when measuring available space.
    const extra = el.nextElementSibling.offsetWidth
    setOverflow(el.scrollWidth > el.clientWidth + extra + 2)
    setAtStart(el.scrollLeft < 2)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2)
  }

  function measurePage() {
    setShown(!!room || scrollY > 64)
    let id = room?.id || 'top'
    for (const key of pageSections) {
      const section = document.getElementById(key)
      if (section && section.getBoundingClientRect().top < innerHeight * .45) id = key
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) id = sections.contact.id
    setActive(id)
    measureTrack()
  }

  useScrollFrame(measurePage)
  useLayoutEffect(measurePage, [room])

  // Reveal the active link horizontally without moving the document.
  useLayoutEffect(() => {
    const rail = track.current
    const link = rail.querySelector('[aria-current]')
    if (!link) rail.scrollLeft = 0
    else if (link.offsetLeft < rail.scrollLeft || link.offsetLeft + link.offsetWidth > rail.scrollLeft + rail.clientWidth) {
      rail.scrollLeft = link.offsetLeft - (rail.clientWidth - link.offsetWidth) / 2
    }
    measureTrack()
  }, [active])

  function go(e, action) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    action()
  }

  return (
    <nav className={'dock' + (shown ? ' is-visible' : '')} aria-label="Quick navigation">
      <a className="dock-home" href="#top" aria-label="Home" title="Home" onClick={e => go(e, () => onSection('top'))}>
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10 12 3l9 7v11h-6v-7H9v7H3z" />
        </svg>
      </a>
      <div className="dock-track" data-start={atStart} data-end={atEnd} ref={track} onScroll={measureTrack}>
        <a href="#work" aria-current={active === sections.work.id || undefined}
          onClick={e => go(e, () => onSection(sections.work.id))}>Doors</a>
        <button onClick={onSkills} aria-haspopup="dialog">Skills</button>
        {[sections.story, sections.contact].map(s =>
          <a key={s.id} href={'#' + s.id} aria-current={active === s.id || undefined}
            onClick={e => go(e, () => onSection(s.id))}>{s.nav}</a>
        )}
        {rooms.map(r =>
          <a key={r.id} href={'#/' + r.id} aria-current={active === r.id ? 'page' : undefined}
            onClick={e => go(e, () => onRoom(r))}>{r.nav}</a>
        )}
      </div>
      <button className="dock-more" hidden={!overflow} aria-label={atEnd ? 'First navigation links' : 'More navigation links'}
        onClick={() => {
          const el = track.current
          el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + el.clientWidth - 64 })
        }}>
        <RightIcon style={{ transform: atEnd ? 'rotate(180deg)' : undefined }} />
      </button>
      <button className="dock-palette" aria-label={'Next colour palette, current theme ' + theme}
        title={'Next colour · ' + theme} onClick={onNext}><span className="spectrum" /></button>
    </nav>
  )
}
