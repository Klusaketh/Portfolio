import { useEffect, useRef, useState } from 'react'
import { contact, hero, profile, sections } from '../data/portfolio.js'
import { asset, external, isSet } from '../lib/utils.js'
import { ArrowIcon, PlaybackIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx'

const navItems = [sections.projects, sections.skills, sections.journey, sections.about]

export default function Hero({ palette, onPalette, paused, reduced, toggle }) {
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
        <img draggable="false" className="person" src={asset(isSet(profile.photo) ? profile.photo : 'me.svg')}
          alt={isSet(profile.photo) ? 'Portrait of ' + profile.displayName : ''} fetchPriority="high" />
      </div>
      <div className="intro">
        <span className="status"><i className="dot pulse" />{hero.stats[0].value}</span>
        <h1><span className="sr-only">{profile.name}, </span>{hero.role[0]}<br />{hero.role.slice(1).join(' ')}</h1>
      </div>
      <p className="hero-summary">{profile.tagline}</p>
      <a className="explore" href={'#' + sections.projects.id}>View projects <span aria-hidden="true">↓</span></a>
      <div className="social">
        {isSet(profile.resumePdf) && <a href={asset(profile.resumePdf)} className="circle" aria-label="Download resume" download><DownloadIcon /></a>}
        {isSet(contact.linkedin) && <a href={contact.linkedin} className="circle" aria-label="LinkedIn" {...external}><LinkedInIcon /></a>}
        {isSet(contact.github) && <a href={contact.github} className="circle" aria-label="GitHub" {...external}><GitHubIcon /></a>}
        {!reduced && <button type="button" className="circle playback" aria-label={paused ? 'Resume motion' : 'Pause motion'} onClick={toggle}>
          <PlaybackIcon paused={paused} />
        </button>}
      </div>
    </header>
  )
}
