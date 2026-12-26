import { useEffect, useRef } from 'react'
import { projects, rooms } from '../data/portfolio.js'
import { external, isSet } from '../lib/utils.js'
import { useScrollFrame } from '../hooks/useScrollFrame.js'
import { ExternalIcon, GitHubIcon, RightIcon } from './Icons.jsx'
import Artwork from './Artwork.jsx'

// Real screenshots sit in a laptop. Illustrations are framed as posters so nobody mistakes them for the product.
function Shot({ project }) {
  if (!isSet(project.image)) return <div className="poster"><Artwork project={project} /></div>
  return (
    <div className="laptop">
      <div className="laptop-screen"><Artwork project={project} /></div>
      <div className="laptop-base" />
    </div>
  )
}

function ProjectCard({ project: p, onOpen }) {
  return (
    <li className="card">
      <article>
        <div className="card-copy">
          <p className="card-kind">
            <b style={{ background: p.color }} aria-hidden="true">{p.title[0]}</b>{p.subtitle}
          </p>
          <h2>{p.title}</h2>
          <p className="card-text">{p.summary}</p>
          <ul className="chips" aria-label="Built with">{p.stack.slice(0, 5).map(s => <li key={s}>{s}</li>)}</ul>
          <div className="card-links">
            <button className="pill pill-accent" aria-haspopup="dialog" onClick={e => onOpen(p, e.currentTarget)}>
              Case study<span className="sr-only">: {p.title}</span>
            </button>
            {isSet(p.live) && <a className="pill pill-ghost" href={p.live} {...external}><ExternalIcon />Live demo<span className="sr-only"> of {p.title}</span></a>}
            {isSet(p.github) && <a className="pill pill-ghost" href={p.github} {...external}><GitHubIcon />Code<span className="sr-only"> for {p.title}</span></a>}
          </div>
        </div>
        <Shot project={p} />
      </article>
    </li>
  )
}

export default function Room({ room, reduced, onOpen, onBack, onRoom }) {
  const list = useRef(null)
  const heading = useRef(null)
  const items = projects.filter(p => p.room === room.id)
  const next = rooms[(rooms.indexOf(room) + 1) % rooms.length]

  useEffect(() => { heading.current.focus({ preventScroll: true }) }, [])

  // Cards pin one after another. A pinned card shrinks and dims as the next one covers it.
  useScrollFrame(() => {
    const cards = [...list.current.children]
    cards.forEach((card, i) => {
      const height = card.offsetHeight
      const pin = 78 + i * 14
      // Cards taller than the screen scroll to their end before they pin.
      card.style.setProperty('--pin', Math.min(pin, innerHeight - height - 84) + 'px')
      const over = cards[i + 1]?.getBoundingClientRect().top
      const covered = over === undefined ? 0 : Math.min(1, Math.max(0, 1 - (over - pin) / height))
      card.firstChild.style.setProperty('--covered', reduced ? 0 : covered.toFixed(3))
    })
  })

  return (
    <div className="room" style={{ '--door': room.color }}>
      <header className="room-head">
        <h1 ref={heading} tabIndex={-1}>{room.nav}</h1>
        <p>{room.intro}</p>
      </header>
      <ol className="cards" ref={list}>
        {items.map(p => <ProjectCard key={p.title} project={p} onOpen={onOpen} />)}
      </ol>
      <a className="next-door" href={'#/' + next.id} onClick={e => { e.preventDefault(); onRoom(next) }}>
        <span>Next door</span>{next.nav} <RightIcon />
      </a>
      <button className="back-btn" onClick={onBack}><RightIcon />Back to the doors</button>
    </div>
  )
}
