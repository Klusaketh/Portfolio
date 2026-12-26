import { hero, profile } from '../data/portfolio.js'
import { asset, isSet } from '../lib/utils.js'
import { ArrowIcon, RightIcon } from './Icons.jsx'
import FlipCard from './FlipCard.jsx'
import Portrait from './Portrait.jsx'

export default function Hero({ reduced }) {
  return (
    <section className="hero" id="top" aria-labelledby="hello">
      <div className="hero-copy">
        <p className="tag">{hero.tag} <span>·</span> KL University</p>
        <h1 id="hello">{hero.greeting}<br /><span>{hero.lead}</span></h1>
        <FlipCard items={hero.roles} reduced={reduced} />
        <div className="hero-actions">
          <a className="pill pill-accent" href="#work">View projects <RightIcon /></a>
          {isSet(profile.resumePdf) && (
            <a className="pill pill-ghost" href={asset(profile.resumePdf)} download>Resume <RightIcon /></a>
          )}
          <a className="pill pill-text" href="#contact">Let’s talk <ArrowIcon /></a>
        </div>
      </div>
      <div className="hero-figure"><Portrait reduced={reduced} /></div>
    </section>
  )
}
