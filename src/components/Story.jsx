import { useRef, useState } from 'react'
import { about, sections, story } from '../data/portfolio.js'
import { useScrollFrame } from '../hooks/useScrollFrame.js'
import { ClockIcon } from './Icons.jsx'
import Activity from './Activity.jsx'

const pad = n => String(n).padStart(2, '0')
const thisYear = String(new Date().getFullYear())

// Short strokes thrown out around the year, like dust in a beam of light.
const dust = Array.from({ length: 34 }, (_, i) => {
  const angle = i * 2.4, reach = 118 + (i * 53) % 150
  return { x: 300 + Math.cos(angle) * reach * 1.15, y: 220 + Math.sin(angle) * reach * .8, turn: angle * 180 / Math.PI, size: 5 + i % 4 * 3 }
})

function Year({ value }) {
  return (
    <p className="year">
      <span className="sr-only">{value}</span>
      {value.split('').map((digit, i) => (
        <span className="digit" key={i} aria-hidden="true">
          <span style={{ transform: 'translateY(' + digit * -10 + '%)' }}>
            {'0123456789'.split('').map(n => <i key={n}>{n}</i>)}
          </span>
        </span>
      ))}
    </p>
  )
}

export default function Story() {
  const [active, setActive] = useState(0)
  const list = useRef(null)

  useScrollFrame(() => {
    const line = innerHeight * .52
    const box = list.current.getBoundingClientRect()
    list.current.style.setProperty('--done', Math.min(box.height, Math.max(0, line - box.top)) + 'px')
    let found = 0
    Array.from(list.current.querySelectorAll('.entry')).forEach((el, i) => {
      if (el.getBoundingClientRect().top < line) found = i
    })
    setActive(found)
  })

  const now = story[active]
  return (
    <section className="story" id={sections.story.id} aria-labelledby="story-title" data-step={active}>
      <div className="glow" aria-hidden="true"><i /><i /><i /></div>
      <div className="story-grid">
        <div className="story-side">
          <p className="tag"><i className="dot" />{sections.story.nav}</p>
          <h2 id="story-title">{sections.story.title}</h2>
          <div className="story-clock">
            <svg className="dust" viewBox="0 0 600 440" aria-hidden="true">
              {dust.map((d, i) => <path key={i} d={'M' + -d.size / 2 + ' 0h' + d.size} transform={'translate(' + d.x + ' ' + d.y + ') rotate(' + d.turn + ')'} />)}
            </svg>
            <Year value={now.year || thisYear} />
            <div className="story-meta">
              <p>{now.when}</p>
              <p className="story-count"><ClockIcon width="14" height="14" />{pad(active + 1)} / {pad(story.length)}
                <span><i style={{ transform: 'scaleX(' + (active + 1) / story.length + ')' }} /></span></p>
            </div>
          </div>
        </div>
        <ol className="entries" ref={list}>
          {story.map((item, i) => (
            <li className={'entry' + (i === active ? ' is-active' : '')} key={item.title}>
              <p className="entry-when">{item.when}</p>
              <h3>{item.title}</h3>
              <p className="entry-org">{item.org}</p>
              <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
      <div className="about">
        <div>
          <p className="about-lead">{about.lead}</p>
          <ul className="stats">
            {about.stats.map(s => <li key={s.label}><strong>{s.value}</strong>{s.label}</li>)}
          </ul>
        </div>
        <Activity />
      </div>
    </section>
  )
}
