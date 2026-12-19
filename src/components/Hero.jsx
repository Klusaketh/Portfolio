import { useEffect, useRef, useState } from 'react'
import { contact, hero, profile, projects, sections } from '../data/portfolio.js'
import { asset, external, isSet } from '../lib/utils.js'
import { ArrowIcon, PlaybackIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx'
import Artwork from './Artwork.jsx'

const navItems = [sections.projects, sections.skills, sections.journey, sections.about]

function Orbit({ paused, onOpen }) {
  const ring = useRef(null)
  const phase = useRef(-.45)
  useEffect(() => {
    const node = ring.current
    const cards = Array.from(node.children)
    let frame, previous, visible = false
    let hover = node.matches(':hover') && matchMedia('(hover:hover)').matches
    let focus = !!node.querySelector(':focus-visible')
    let rx, ry, headRadius
    function measure() {
      rx = node.clientWidth / 2
      ry = node.clientHeight / 2
      headRadius = node.parentNode.querySelector('.person').clientHeight * .25
      draw()
    }
    function draw() {
      cards.forEach((card, i) => {
        const a = phase.current + i * 2 * Math.PI / cards.length
        const x = Math.sin(a), z = Math.cos(a)
        const dx = x * rx
        const dy = (z - x * .09 - .22 * x * x) * ry
        const scale = .84 + .16 * z
        card.style.transform = 'translate3d(calc(-50% + ' + dx + 'px),calc(-50% + ' + dy +
          'px),0) perspective(850px) rotateZ(' + x * 10 + 'deg) rotateY(' + x * -38 +
          'deg) scale(' + scale + ')'
        card.style.zIndex = Math.round(30 + z * 22)
        card.style.opacity = .83 + .17 * z
        card.style.pointerEvents = z < 0 && Math.abs(dx) < headRadius ? 'none' : 'auto'
      })
    }
    function tick(now) {
      if (previous) phase.current += Math.min(now - previous, 50) * .000165
      previous = now
      draw()
      frame = requestAnimationFrame(tick)
    }
    function sync() {
      cancelAnimationFrame(frame)
      previous = null
      if (visible && !paused && !hover && !focus) frame = requestAnimationFrame(tick)
    }
    const view = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync() })
    const size = new ResizeObserver(measure)
    const events = new AbortController()
    const on = (target, name, fn) => target.addEventListener(name, fn, { signal: events.signal })
    for (const card of cards) {
      on(card, 'pointerenter', e => { if (e.pointerType === 'mouse') { hover = true; sync() } })
      on(card, 'pointerleave', () => { hover = false; sync() })
    }
    on(node, 'focusin', e => { focus = e.target.matches(':focus-visible'); sync() })
    on(node, 'pointerdown', () => { focus = true; sync() })
    on(window, 'pointerup', () => { focus = false; sync() })
    on(window, 'pointercancel', () => { focus = false; sync() })
    on(node, 'focusout', () => { focus = false; sync() })
    measure()
    view.observe(node)
    size.observe(node)
    return () => {
      cancelAnimationFrame(frame)
      events.abort()
      view.disconnect()
      size.disconnect()
    }
  }, [paused])
  return (
    <div className="orbit" ref={ring}>
      {projects.map(p => (
        <button type="button" key={p.title} className="orbiter" onClick={e => onOpen(p, e.currentTarget)}
          aria-label={'View ' + p.title} aria-haspopup="dialog">
          <span className="tile"><Artwork project={p} /></span>
        </button>
      ))}
    </div>
  )
}

export default function Hero({ palette, onPalette, paused, reduced, toggle, onOpen }) {
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  useEffect(() => {
    if (!open) return
    function close(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        menu.current.focus()
      }
      if (e.type === 'pointerdown' && !e.target.closest('.nav')) setOpen(false)
    }
    window.addEventListener('keydown', close)
    window.addEventListener('pointerdown', close)
    return () => {
      window.removeEventListener('keydown', close)
      window.removeEventListener('pointerdown', close)
    }
  }, [open])

  return (
    <header className="hero" id="top">
      <nav className="nav" aria-label="Main" onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}>
        <a href="#top" className="logo" onClick={() => setOpen(false)}>
          <span className="brand-ring" aria-hidden="true" />
          {profile.displayName}
        </a>
        <div className="nav-right">
          <button type="button" className="circle palette" onClick={onPalette}
            aria-label={'Switch theme, current theme ' + palette} title={'Theme: ' + palette}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M21 14.3A9.6 9.6 0 0 1 9.7 3 9.5 9.5 0 1 0 21 14.3Z"/>
            </svg>
          </button>
          <a className="pill pill-accent" href={'#' + sections.contact.id} onClick={() => setOpen(false)}>
            {sections.contact.nav} <span aria-hidden="true"><ArrowIcon /></span>
          </a>
          <button ref={menu} type="button" className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'}
            aria-controls="navLinks" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
        <ul id="navLinks" className={'nav-links' + (open ? ' is-open' : '')}>
          {navItems.map(s => <li key={s.id}><a href={'#' + s.id} onClick={() => setOpen(false)}>{s.nav}</a></li>)}
        </ul>
      </nav>
      <div className="scene">
        <div className="giant" aria-hidden="true">
          <svg viewBox="0 0 1000 145" preserveAspectRatio="none">
            <defs>
              <linearGradient id="silver" x2="0" y2="1">
                <stop stopColor="var(--silver-top)" />
                <stop offset="1" stopColor="var(--silver-bottom)" />
              </linearGradient>
            </defs>
            <text x="0" y="142" textLength="993" lengthAdjust="spacingAndGlyphs" fill="url(#silver)">{profile.giantWord}</text>
          </svg>
        </div>
        <div className="tracks" aria-hidden="true"><i /><i /><i /><i /></div>
        <img draggable="false" className="person" src={asset(isSet(profile.photo) ? profile.photo : 'me.svg')}
          alt={isSet(profile.photo) ? 'Portrait of ' + profile.displayName : ''} fetchPriority="high" />
        <Orbit onOpen={onOpen} paused={paused} />
      </div>
      <div className="intro">
        <span className="status"><i className="dot pulse" />{hero.stats[0].value}</span>
        <h1><span className="sr-only">{profile.name}, </span>{hero.role[0]}<br />{hero.role.slice(1).join(' ')}</h1>
      </div>
      <a className="explore" href={'#' + sections.projects.id}>View work <span aria-hidden="true">↓</span></a>
      <div className="social">
        {isSet(profile.resumePdf) && <a href={asset(profile.resumePdf)} className="circle" aria-label="Resume" {...external}><DownloadIcon /></a>}
        {isSet(contact.linkedin) && <a href={contact.linkedin} className="circle" aria-label="LinkedIn" {...external}><LinkedInIcon /></a>}
        {isSet(contact.github) && <a href={contact.github} className="circle" aria-label="GitHub" {...external}><GitHubIcon /></a>}
        {!reduced && <button type="button" className="circle playback" aria-label={paused ? 'Resume motion' : 'Pause motion'} onClick={toggle}>
          <PlaybackIcon paused={paused} />
        </button>}
      </div>
    </header>
  )
}
