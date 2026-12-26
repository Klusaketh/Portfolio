import { hero, profile, sections } from '../data/portfolio.js'
import { asset, isSet } from '../lib/utils.js'
import { ArrowIcon, DownloadIcon, RightIcon } from './Icons.jsx'
import FlipCard from './FlipCard.jsx'
import Portrait from './Portrait.jsx'

export default function Hero({ reduced, onSection, onSkills, onProjects }) {
  const link = id => ({
    href: '#' + id,
    onClick: e => { e.preventDefault(); onSection(id) },
  })
  return (
    <section className="hero" id="top" aria-labelledby="hello">
      <div className="hero-copy">
        <p className="tag"><i className="dot" />{hero.tag}</p>
        <h1 id="hello">{hero.greeting}<br /><span>{hero.lead}</span></h1>
        <FlipCard items={hero.roles} reduced={reduced} />
        <div className="hero-actions">
          <button className="cta" aria-haspopup="dialog" onClick={onProjects}>View All Projects <RightIcon /></button>
          <a className="pill pill-ghost" {...link(sections.work.id)}>Explore doors</a>
          {isSet(profile.resumePdf) && (
            <a className="pill pill-text" href={asset(profile.resumePdf)} download><DownloadIcon />Resume</a>
          )}
          <a className="pill pill-text" {...link(sections.contact.id)}>Let’s talk <ArrowIcon /></a>
        </div>
      </div>
      <div className="hero-figure">
        <Portrait reduced={reduced} />
        <button className="ability-btn" aria-haspopup="dialog" onClick={onSkills}>My ability card</button>
      </div>
      <div className="hero-strip">
        {hero.strip.map(text => <span key={text}>{text}</span>)}
        <a {...link(sections.work.id)}>Scroll to explore <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  )
}
