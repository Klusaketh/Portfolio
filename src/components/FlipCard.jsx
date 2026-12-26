import { useEffect, useState } from 'react'
import { PlaybackIcon } from './Icons.jsx'

// A desk calendar. The front page lifts over the rings to show the next role.
export default function FlipCard({ items, reduced }) {
  const [turn, setTurn] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hover, setHover] = useState(false)
  const stopped = paused || reduced || hover
  useEffect(() => {
    if (stopped) return
    const timer = setInterval(() => { if (!document.hidden) setTurn(n => n + 1) }, 4500)
    return () => clearInterval(timer)
  }, [stopped])
  const index = turn % items.length
  const before = items[(turn - 1 + items.length) % items.length]

  return (
    <div className="flip" onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(true) }} onPointerLeave={() => setHover(false)}>
      <p className="sr-only">{items.join(', ')}</p>
      <div className="flip-pages" aria-hidden="true">
        {/* Invisible copies keep the card as wide as its longest role. */}
        <div className="flip-size">{items.map(text => <span key={text}>{text}</span>)}</div>
        <div className="flip-page"><span>{items[index]}</span></div>
        {turn > 0 && !reduced && <div className="flip-page is-turning" key={turn}><span>{before}</span></div>}
        <div className="rings">{Array.from({ length: 11 }, (_, i) => <i key={i} />)}</div>
      </div>
      {!reduced && (
        <button className="flip-pause" aria-label={paused ? 'Play role calendar' : 'Pause role calendar'} onClick={() => setPaused(!paused)}>
          <PlaybackIcon paused={paused} />
        </button>
      )}
    </div>
  )
}
