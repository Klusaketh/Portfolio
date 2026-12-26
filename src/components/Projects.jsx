import { useState } from 'react'
import { projects, sections } from '../data/portfolio.js'
import { external, isSet } from '../lib/utils.js'
import { ArrowIcon, GitHubIcon } from './Icons.jsx'
import Artwork from './Artwork.jsx'

const paths = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list: 'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1',
  churn: 'M12 8v3M8 21l4-10 4 10M9.5 17h5M8 5a5 5 0 0 0 0 7M16 5a5 5 0 0 1 0 7M5 2a9 9 0 0 0 0 13M19 2a9 9 0 0 1 0 13',
  credit: 'M3 6a9 3 0 0 0 18 0 9 3 0 0 0-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',
  delivery: 'M5 17H2V5h12v12H9M14 9h4l4 5v3h-2M14 17h2M9 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0M20 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  netrunner: 'M2 4h20v14H2zM12 18v3M8 21h8M8 9l-2 2 2 2M16 9l2 2-2 2M13 8l-2 6',
}

function Mark({ name }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>
}

function Links({ project: p }) {
  if (!isSet(p.live) && !isSet(p.github)) return null
  return <div className="direct">
    {isSet(p.live) && <a href={p.live} {...external} aria-label={'Live demo of ' + p.title}>Live demo <ArrowIcon /></a>}
    {isSet(p.github) && <a href={p.github} {...external} aria-label={'Code for ' + p.title}><GitHubIcon /> Code <ArrowIcon /></a>}
  </div>
}

function Project({ project: p, large, onOpen }) {
  return (
    <li id={p.id} className={large ? 'feature' : 'project-row'}>
      <button className="project-info" aria-haspopup="dialog"
        aria-label={'Case study for ' + p.title} onClick={e => onOpen(p, e.currentTarget)}>
        {large ? <span className="shot"><Artwork project={p} /></span> :
          <span className="project-mark" style={{ '--mark': p.color }}>
            {paths[p.id] ? <Mark name={p.id} /> : p.title[0]}
          </span>}
        <span className="project-text">
          <strong>{p.title}</strong>
          <span>{p.brief}</span>
        </span>
        {!large && <span className="tools">{p.stack.slice(0, 2).join(' · ')}</span>}
        {!large && <ArrowIcon />}
      </button>
      <Links project={p} />
    </li>
  )
}

export default function Projects({ onOpen }) {
  const [quick, setQuick] = useState(false)
  return (
    <section id={sections.work.id} className="work" aria-labelledby="work-title">
      <div className="work-heading">
        <h2 id="work-title">{sections.work.title} <small>{String(projects.length).padStart(2, '0')}</small></h2>
        <div className="layout-switch" role="group" aria-label="Project layout">
          <button aria-pressed={!quick} onClick={() => setQuick(false)}><Mark name="grid" />Grid</button>
          <button aria-pressed={quick} onClick={() => setQuick(true)}><Mark name="list" />Quick view</button>
        </div>
      </div>
      <ul className="portfolio-list">
        {projects.map(p => <Project key={p.id} project={p} large={!quick && p.featured} onOpen={onOpen} />)}
      </ul>
    </section>
  )
}
