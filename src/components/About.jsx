import { useEffect, useRef } from 'react'
import { about, contact, profile, sections } from '../data/portfolio.js'
import { asset, external } from '../lib/utils.js'
import { DownloadIcon, LinkedInIcon, ExternalIcon } from './Icons.jsx'

function Highlights({ still }) {
  const list = useRef(null)
  useEffect(() => {
    if (still) return
    const nodes = [...list.current.querySelectorAll('strong')]
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      function tick(now) {
        const t = Math.min(1, (now - start) / 800)
        nodes.forEach((el, i) => {
          el.textContent = Math.round(about.stats[i].value * (1 - (1 - t) ** 3))
        })
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(list.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      nodes.forEach((node, i) => { node.textContent = about.stats[i].value })
    }
  }, [still])
  return (
    <ul ref={list} className="highlights">
      {about.stats.map(({value, label}) => (
        <li key={label}>
          <strong aria-hidden="true">{value}</strong>
          <span className="sr-only">{value} </span>{label}
        </li>
      ))}
    </ul>
  )
}

export default function About({ still }) {
  return (
    <section className="section about" id={sections.about.id} aria-labelledby="about-title">
      <figure className="about-card reveal">
        <img src={asset(profile.photo)} alt={profile.name} loading="lazy" decoding="async" />
        <figcaption><i className="dot pulse" />{about.badge}</figcaption>
      </figure>
      <div className="about-body reveal">
        <span className="tag"><i className="dot" />{sections.about.tag}</span>
        <h2 className="section-title" id="about-title">{about.title}</h2>
        <p className="lead">{about.lead}</p>
        <p className="body-copy">{about.body}</p>
        <Highlights still={still} />
        <div className="about-actions">
          <a className="pill pill-accent" href={asset(profile.resumePdf)} download><DownloadIcon />Download resume</a>
          <a className="pill pill-ghost" href={contact.linkedin} {...external}><LinkedInIcon />LinkedIn</a>
          <a className="resume-view" href={asset(profile.resumePdf)} {...external}>View resume <ExternalIcon /></a>
        </div>
      </div>
    </section>
  )
}
