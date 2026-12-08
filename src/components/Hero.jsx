import { useEffect, useState } from 'react'
import { contact, hero, profile, sections } from '../data/portfolio.js'
import { asset, external, isSet } from '../lib/utils.js'
import { PALETTES } from '../hooks/usePalette.js'
import { DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx'

const navItems = [sections.projects, sections.skills, sections.journey, sections.about]

export default function Hero({ palette, onPalette }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const photo = isSet(profile.photo) ? asset(profile.photo) : asset('me.svg')

  return (
    <header className="hero" id="top">
      <nav className="nav" aria-label="Main">
        <a href="#top" className="logo">
          <span className="logo-mark" aria-hidden="true">{profile.displayName.charAt(0)}</span>
          <span className="logo-text">{profile.displayName.toLowerCase()}</span>
          <span className="sr-only">, back to top</span>
        </a>

        <ul className={`nav-links${open ? ' is-open' : ''}`} id="navLinks">
          {navItems.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} onClick={() => setOpen(false)}>{s.nav}</a>
            </li>
          ))}
          <li className="nav-only-menu">
            <a href={`#${sections.contact.id}`} onClick={() => setOpen(false)}>{sections.contact.nav}</a>
          </li>
        </ul>

        <div className="nav-right">
          <div className="palettes" role="group" aria-label="Colour palette">
            {PALETTES.map((p) => (
              <button
                key={p}
                type="button"
                className={`palette-dot${palette === p ? ' is-active' : ''}`}
                data-set-palette={p}
                aria-label={`${p[0].toUpperCase()}${p.slice(1)} palette`}
                aria-pressed={palette === p}
                onClick={() => onPalette(p)}
              />
            ))}
          </div>
          <a href={`#${sections.contact.id}`} className="pill pill-accent magnetic">Let's Connect</a>
          <button
            type="button"
            className="menu-btn"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="navLinks"
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span />
          </button>
        </div>
      </nav>

      <div className="hero-left intro" style={{ '--d': 3 }}>
        <p className="hero-name">{profile.name}</p>
        <p className="eyebrow-title">
          {hero.eyebrow.map((line, i) => (
            <span key={line}>{line}{i < hero.eyebrow.length - 1 && <br />}</span>
          ))}
        </p>
        <p className="muted">{profile.tagline}</p>
        <div className="hero-actions">
          <a href={`#${sections.projects.id}`} className="pill pill-accent magnetic">View my work</a>
          {isSet(profile.resumePdf) && (
            <a href={asset(profile.resumePdf)} className="pill pill-glass magnetic" {...external}>
              <DownloadIcon /> Resume
            </a>
          )}
        </div>
      </div>

      <div className="hero-right intro" style={{ '--d': 4 }}>
        <h1 className="hero-role">
          <span className="sr-only">{profile.name}, </span>
          {hero.role.map((line, i) => (
            <span key={line}>{line}{i < hero.role.length - 1 && <br />}</span>
          ))}
        </h1>
        <p className="muted">
          {hero.roleNote} <strong>{profile.statusChip}.</strong>
        </p>
      </div>

      {/* Giant word that sits BEHIND the person */}
      <div className="giant" aria-hidden="true" data-depth="-0.02" data-scroll="0.28">
        {[...profile.giantWord].map((ch, i) => (
          <span key={i} style={{ '--i': i }}>{ch}</span>
        ))}
      </div>

      <img
        className="person"
        src={photo}
        alt={isSet(profile.photo) ? `Portrait of ${profile.displayName}` : ''}
        data-depth="0.015"
        data-scroll="0.08"
        fetchPriority="high"
      />

      <div className="stats intro" style={{ '--d': 6 }}>
        {hero.stats.map((s, i) => (
          <div key={s.label} className={`glass stat${i % 2 ? ' stat-light' : ''}`}>
            <span className="stat-label"><i className={`dot${s.live ? ' pulse' : ''}`} />{s.label}</span>
            <span className="stat-num">{s.value}</span>
          </div>
        ))}
      </div>

      <a href={`#${sections.contact.id}`} className="glass partner intro" style={{ '--d': 7 }}>
        <span>{hero.card.lines.map((l, i) => <span key={l}>{l}{i < hero.card.lines.length - 1 && <br />}</span>)}</span>
        <span className="arrow-btn" aria-hidden="true">↗</span>
        <span className="partner-icons" aria-hidden="true">
          {isSet(contact.github) && <span><GitHubIcon /></span>}
          {isSet(contact.linkedin) && <span><LinkedInIcon /></span>}
        </span>
        <small>{hero.card.small}</small>
      </a>
    </header>
  )
}
