import { ArrowIcon, PlaybackIcon } from './Icons.jsx'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { projects, sections } from '../data/portfolio.js'
import Artwork from './Artwork.jsx'

const count = projects.length
const wrap = n => ((n % count) + count) % count
const num = n => String(n).padStart(2, '0')

// Each step is one project. Keep an unbounded angle for seamless wraparound.
function Wheel({ step, setStep, paused, onOpen, stopAuto }) {
  const wheel = useRef(null)
  const position = useRef(step)
  const target = useRef(step)
  const drag = useRef(null)
  const suppressClick = useRef(false)
  const requestDraw = useRef(null)

  useLayoutEffect(() => {
    const node = wheel.current
    const cards = Array.from(node.children)
    let frame, last, width, height, compact
    function draw(now) {
      frame = null
      const elapsed = Math.min(now - (last || now - 16), 50)
      last = now
      const error = target.current - position.current
      if (paused || Math.abs(error) < .0005) position.current = target.current
      else {
        position.current += error * (1 - Math.exp(-elapsed / (drag.current ? 40 : 145)))
        schedule()
      }
      cards.forEach((card, i) => {
        const angle = (i - position.current) * Math.PI * 2 / count
        const depth = Math.cos(angle), side = Math.sin(angle)
        const near = Math.pow((depth + 1) / 2, 10)
        const x = width * (compact ? .35 * side : -.235 * depth + .07 * (1 - near) * Math.max(depth, 0))
        const y = height * (compact ? .295 * depth - .18 * (1 - near) * Math.max(depth, 0) : -.37 * side)
        const scale = (compact ? .42 : .48) + .52 * near
        card.style.transform = 'translate3d(calc(-50% + ' + x + 'px),calc(-50% + ' + y +
          'px),0) perspective(950px) rotateY(' + (depth * 23) + 'deg) rotateX(' +
          (side * 13) + 'deg) rotateZ(' + (depth * 8 + side * 5) + 'deg) scale(' + scale + ')'
        card.style.zIndex = Math.round(12 + depth * 10)
      })
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    function resize() {
      width = node.clientWidth
      height = node.clientHeight
      compact = width < 720 && !matchMedia("(max-height: 520px) and (orientation: landscape)").matches
      schedule()
    }
    requestDraw.current = schedule
    const observer = new ResizeObserver(resize)
    observer.observe(node)
    resize()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [paused])

  useLayoutEffect(() => {
    target.current = step
    requestDraw.current()
  }, [step])

  function start(e) {
    if (e.button !== 0 || !e.isPrimary) return
    stopAuto()
    suppressClick.current = false
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, base: step,
      distance: Math.min(250, wheel.current.clientWidth * .34) }
  }
  function move(e) {
    const d = drag.current
    if (!d || e.pointerId !== d.id) return
    const dx = d.x - e.clientX
    if (!suppressClick.current) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - d.y)) return
      suppressClick.current = true
      wheel.current.setPointerCapture(e.pointerId)
    }
    if (!paused) {
      target.current = d.base + dx / d.distance
      requestDraw.current()
    }
  }
  // A touch starting on a card transfers capture to the wheel. Ignore the child’s loss of capture.
  function finish(e) {
    const d = drag.current
    if (!d || e.pointerId !== d.id) return
    drag.current = null
    const dx = d.x - e.clientX
    let next = d.base
    if (suppressClick.current && e.type === 'pointerup' && Math.abs(dx) > 28) {
      next += Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / d.distance))
    }
    target.current = next
    setStep(next)
    requestDraw.current()
  }

  return (
    <div ref={wheel} className="wheel" onPointerDown={start} onPointerMove={move}
      onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={e => { if (e.target === e.currentTarget) finish(e) }}>
      {projects.map((p, i) => (
        <button key={p.title} className="wheel-item" aria-label={'Open ' + p.title} aria-haspopup="dialog"
          onClick={e => {
            if (e.detail && suppressClick.current) return
            onOpen(p, e.currentTarget)
          }}>
          <span className="tile"><Artwork project={p} /></span>
        </button>
      ))}
    </div>
  )
}

export default function Projects({ onOpen, paused }) {
  const [list, setList] = useState(false)
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(true)
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)
  const section = useRef(null)
  const index = wrap(step)
  const current = projects[index]
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setVisible(e.intersectionRatio > .32), { threshold: [.32, .5] })
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (paused || list || !auto || !visible || hover) return
    const timer = setInterval(() => setStep(n => n + 1), 4800)
    return () => clearInterval(timer)
  }, [paused, list, auto, visible, hover])

  function advance(direction) {
    setAuto(false)
    setStep(n => n + direction)
  }
  function keys(e) {
    if (list || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return
    e.preventDefault()
    advance(e.key === 'ArrowRight' ? 1 : -1)
  }

  return (
    <section id={sections.projects.id} className="projects" ref={section} aria-labelledby="work-title"
      onKeyDown={keys} onFocus={e => { if (!e.target.closest('.auto')) setAuto(false) }}>
      <div className="gallery-head">
        <h2 id="work-title">{sections.projects.title}</h2>
        <div role="group" aria-label="Project layout">
          <button aria-pressed={!list} onClick={() => setList(false)}>Gallery</button>
          <button aria-pressed={list} onClick={() => { setHover(false); setList(true) }}>List</button>
        </div>
      </div>
      {list ? (
        <ol className="project-list">
          {projects.map((p, i) => (
            <li key={p.title}>
              <button aria-haspopup="dialog" onClick={e => onOpen(p, e.currentTarget)}>
                <small>{num(i + 1)}</small><Artwork project={p} />
                <span>{p.title}<small>{p.subtitle}</small></span><span aria-hidden="true"><ArrowIcon /></span>
              </button>
            </li>
          ))}
        </ol>
      ) : (
        <>
          <div className="stage" onPointerOver={e => {
            if (e.pointerType === 'mouse') setHover(!!e.target.closest('button'))
          }} onPointerLeave={() => setHover(false)}>
            <div className="paths" aria-hidden="true"><i /><i /><i /></div>
            <Wheel step={step} setStep={setStep} paused={paused} stopAuto={() => setAuto(false)} onOpen={onOpen} />
          </div>
          <div className="gallery-foot">
            <div aria-live={auto && !paused ? 'off' : 'polite'}>
              <small>{num(index + 1)} / {num(count)}</small>
              <button className="active-title" onClick={e => onOpen(current, e.currentTarget)}
                aria-haspopup="dialog"><span key={index}>{current.title} <ArrowIcon /></span></button>
            </div>
            <div className="controls">
              <button className="circle" aria-label="Previous project" onClick={() => advance(-1)}>←</button>
              <button className="circle" aria-label="Next project" onClick={() => advance(1)}>→</button>
              {!paused && <button className="circle auto" aria-label={auto ? 'Pause gallery' : 'Play gallery'}
                onClick={() => setAuto(!auto)}><PlaybackIcon paused={!auto} /></button>}
            </div>
          </div>
        </>
      )}
    </section>
  )
}
