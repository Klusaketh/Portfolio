import { useLayoutEffect, useRef, useState } from 'react'
import { projects, rooms, sections } from '../data/portfolio.js'
import { CheckIcon } from './Icons.jsx'

const wait = ms => new Promise(done => setTimeout(done, ms))

function Door({ room }) {
  return (
    <span className="frame" aria-hidden="true">
      <span className="doorway">
        <span className="leaf">
          <span className="plate"><b>{room.plate[0]}</b><b>{room.plate[1]}</b></span>
          <span className="handle"><i /></span>
          <span className="keyhole" />
        </span>
      </span>
    </span>
  )
}

export default function Doors({ reduced, from, fade, onEnter }) {
  const wall = useRef(null)
  const tip = useRef(null)
  const busy = useRef(false)
  const [hover, setHover] = useState(-1)
  const [open, setOpen] = useState(() => rooms.findIndex(r => r.id === from))

  // The transform that puts the camera inside doorway i.
  function through(i) {
    const base = wall.current.getBoundingClientRect()
    const door = wall.current.querySelectorAll('.doorway')[i].getBoundingClientRect()
    const scale = Math.max(innerWidth / door.width, innerHeight / door.height) * 1.9
    const x = innerWidth / 2 - base.left - (door.left - base.left + door.width * .62) * scale
    const y = innerHeight / 2 - base.top - (door.top - base.top + door.height * .55) * scale
    return 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')'
  }

  async function enter(i) {
    if (busy.current) return
    busy.current = true
    setHover(-1)
    setOpen(i)
    if (reduced) return onEnter(rooms[i])
    const node = wall.current
    // Centre the chosen door first, so the camera has a straight line to it.
    const door = node.querySelectorAll('.doorway')[i].getBoundingClientRect()
    if (door.top < 60 || door.bottom > innerHeight) {
      window.scrollBy({ top: door.top + door.height / 2 - innerHeight / 2 })
    }
    await wait(620)
    if (!node.isConnected) return
    document.documentElement.classList.add('is-entering')
    node.animate([{ transform: 'none' }, { transform: through(i) }],
      { duration: 1050, easing: 'cubic-bezier(.62,.02,.3,1)', fill: 'forwards' })
    await wait(520)
    await fade(1, 430)
    document.documentElement.classList.remove('is-entering')
    onEnter(rooms[i])
  }

  // Coming back from a room: start inside the doorway, step back, then close the door.
  useLayoutEffect(() => {
    const i = rooms.findIndex(r => r.id === from)
    if (i < 0) return
    const node = wall.current
    const button = node.querySelectorAll('.door')[i]
    if (reduced) {
      setOpen(-1)
      button.focus({ preventScroll: true })
      return
    }
    let back, timer
    busy.current = true
    // Wait for the page to be scrolled to the doors before measuring.
    const frame = requestAnimationFrame(() => {
      const door = node.querySelectorAll('.doorway')[i].getBoundingClientRect()
      if (door.bottom > innerHeight) window.scrollBy({ top: door.top + door.height / 2 - innerHeight / 2, behavior: 'instant' })
      document.documentElement.classList.add('is-entering')
      back = node.animate([{ transform: through(i) }, { transform: 'none' }], { duration: 1050, easing: 'cubic-bezier(.3,.6,.2,1)' })
      timer = setTimeout(() => {
        document.documentElement.classList.remove('is-entering')
        setOpen(-1)
        busy.current = false
        button.focus({ preventScroll: true })
      }, 1050)
    })
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      back?.cancel()
      busy.current = false
      document.documentElement.classList.remove('is-entering')
    }
  }, [from, reduced])

  function follow(e) {
    if (e.pointerType !== 'mouse') return
    tip.current.style.transform = 'translate(' + (e.clientX + 14) + 'px,' + (e.clientY + 16) + 'px)'
  }

  return (
    <section className="work" id={sections.work.id} aria-labelledby="work-title">
      <div className="wall" ref={wall}>
        <h2 id="work-title">{sections.work.title}</h2>
        <div className={'doors' + (hover >= 0 ? ' has-hover' : '')}>
          {rooms.map((room, i) => {
            const count = projects.filter(p => p.room === room.id).length
            return (
              <div className="slot" key={room.id} style={{ '--door': room.color, gridColumn: 'var(--at-' + i + ')' }}>
                <button className={'door' + (hover === i ? ' is-hover' : '') + (open === i ? ' is-open' : '')}
                  aria-label={'Enter ' + room.nav + ', ' + count + (count === 1 ? ' project' : ' projects')}
                  onClick={() => enter(i)} onPointerMove={follow}
                  onPointerEnter={e => { if (e.pointerType === 'mouse' && !busy.current) { follow(e); setHover(i) } }}
                  onPointerLeave={() => setHover(-1)}
                  onFocus={e => { if (e.currentTarget.matches(':focus-visible') && !busy.current && open < 0) setHover(i) }}
                  onBlur={() => setHover(-1)}>
                  <Door room={room} />
                </button>
                <p className="door-label" aria-hidden="true">{room.nav}<small>{count} {count === 1 ? 'project' : 'projects'}</small></p>
              </div>
            )
          })}
          {rooms.map((room, i) => (
            <div key={room.id} className={'door-info' + (hover === i ? ' is-shown' : '')} aria-hidden="true"
              style={{ gridColumn: (i < 2 ? i + 2 : i - 1) + ' / span 2' }}>
              <h3>{room.nav}</h3>
              <p>{room.kicker}</p>
              <ul>{room.points.map(point => <li key={point}><CheckIcon />{point}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <span ref={tip} className={'tip' + (hover >= 0 ? ' is-shown' : '')} aria-hidden="true">Click to enter</span>
    </section>
  )
}
