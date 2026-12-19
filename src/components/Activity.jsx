import { useEffect, useRef, useState } from 'react'
import { contact } from '../data/portfolio.js'
import { external } from '../lib/utils.js'
import { GitHubIcon, ExternalIcon } from './Icons.jsx'

// The profile workflow generates this SVG daily. Only extract numeric levels,
// never insert fetched markup or styles into the page.
const url = 'https://raw.githubusercontent.com/Klusaketh/Klusaketh/output/github-snake.svg'
const saved = '00000000000000000000000000000000000000000000000000000000000000000000000000002000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001303000000000000000000000000000000000000000000000000000000000000000000000022000100000000000000000420100000000000000001040000200000000010000000202343000000010000012210000033002400303010400400'

function parseGrid(svg) {
  const levels = new Map()
  for (const [, key, level] of svg.matchAll(/\.c\.(\w+)\{fill:var\(--c([1-4])\)/g)) {
    levels.set(key, level)
  }
  const values = []
  for (const [, key] of svg.matchAll(/<rect class="c(?: (\w+))?"/g)) {
    values.push(levels.get(key) || '0')
  }
  return levels.size && values.length === 371 ? values.join('') : null
}

function Calendar({ grid }) {
  // Group by colour so a full year takes five paths.
  const paths = ['', '', '', '', '']
  Array.from(grid).forEach((level, i) => {
    paths[level] += 'M' + Math.floor(i / 7) * 10 + ' ' + (i % 7) * 10 + 'h7v7h-7z'
  })
  const days = grid.replaceAll('0', '').length
  return (
    <svg className="calendar" viewBox="0 0 527 67" role="img" aria-label={days + ' active days on GitHub in this contribution chart'}>
      {paths.map((d, i) => <path key={i} d={d} className={'level-' + i} />)}
    </svg>
  )
}

export default function Activity() {
  const [live, setLive] = useState(null)
  const panel = useRef(null)
  useEffect(() => {
    const controller = new AbortController()
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      watch.disconnect()
      fetch(url, { signal: controller.signal, referrerPolicy: 'no-referrer', credentials: 'omit' })
        .then(r => r.ok ? r.text() : '')
        .then(svg => setLive(parseGrid(svg)))
        .catch(() => {}) // Keep the local profile snapshot when offline.
    }, { rootMargin: '300px' })
    watch.observe(panel.current)
    return () => { watch.disconnect(); controller.abort() }
  }, [])
  return (
    <a ref={panel} className="activity reveal" href={contact.github} {...external}>
      <span className="activity-title"><GitHubIcon width="24" height="24" /> GitHub contributions <ExternalIcon /></span>
      <Calendar grid={live || saved} />
      <span className="activity-foot">
        <span>{live ? '@Klusaketh' : 'Saved snapshot'}</span>
        <span className="legend">Less {[0,1,2,3,4].map(i => <i key={i} className={'level-' + i} />)} More</span>
      </span>
    </a>
  )
}
