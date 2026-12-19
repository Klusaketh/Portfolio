import { useLayoutEffect, useRef, useState } from 'react'
import { external, isSet } from '../lib/utils.js'
import { ExternalIcon, GitHubIcon } from './Icons.jsx'
import Artwork from './Artwork.jsx'

function Preview({ project }) {
  const viewer = useRef(null)
  const [zoom, setZoom] = useState(false)
  if (!project.image) return <Artwork project={project} detail />
  return (
    <>
      <button className="preview-button" onClick={() => viewer.current.showModal()} aria-label={'Enlarge ' + project.title + ' preview'}>
        <Artwork project={project} detail />
        <span aria-hidden="true">⤢</span>
      </button>
      <dialog className="viewer" ref={viewer} aria-label={project.title + ' preview'}
        onClose={() => setZoom(false)}
        onClick={e => { if (e.target === viewer.current) viewer.current.close() }}>
        <div className="detail-bar">
          <button className="pill pill-ghost" onClick={() => setZoom(!zoom)}>{zoom ? 'Fit screen' : 'Zoom in'}</button>
          <button className="circle viewer-close" aria-label="Close preview" onClick={() => viewer.current.close()}>×</button>
        </div>
        <div className={'image-pan' + (zoom ? ' zoom' : '')}>
          <Artwork project={project} detail />
        </div>
      </dialog>
    </>
  )
}

export default function ProjectDialog({ project: p, source, onClose, still }) {
  const ref = useRef(null)
  const closing = useRef(false)

  const [architecture, setArchitecture] = useState(false)
  const touch = useRef(null)
  function select(value) {
    setArchitecture(value)
    ref.current.scrollTop = 0
  }
  function swipe(e) {
    const start = touch.current
    if (!start || e.changedTouches.length !== 1) return
    const dx = e.changedTouches[0].clientX - start.clientX
    const dy = e.changedTouches[0].clientY - start.clientY
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) select(dx < 0)
    touch.current = null
  }

  function animate(exit) {
    const el = ref.current
    if (still || !el.animate) return
    const from = source.getBoundingClientRect()
    const to = el.getBoundingClientRect()
    const dx = from.left + from.width / 2 - to.left - to.width / 2
    const dy = from.top + from.height / 2 - to.top - to.height / 2
    const scale = Math.min(.8, from.width / to.width)
    return el.animate([
      { opacity: 0, transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')' },
      { opacity: 1, transform: 'none' },
    ], { duration: exit ? 220 : 350, direction: exit ? 'reverse' : 'normal', easing: 'cubic-bezier(.2,.78,.18,1)' })
  }

  useLayoutEffect(() => {
    const el = ref.current
    el.showModal()
    const intro = animate(false)
    return () => {
      intro?.cancel()
      el.close()
      source.focus({ preventScroll: true })
    }
  }, [])

  function dismiss(e) {
    if (e.target !== ref.current && e.type === "cancel") return
    e.preventDefault()
    if (closing.current) return
    closing.current = true
    ref.current.getAnimations().forEach(a => a.cancel())
    const exit = animate(true)
    if (exit) exit.finished.then(onClose, onClose)
    else onClose()
  }

  return (
    <dialog ref={ref} className="detail" aria-labelledby="detail-title"
      aria-describedby="detail-summary" onCancel={dismiss}
      onClick={e => { if (e.target === ref.current) dismiss(e) }}>
      <div className="detail-bar">
        <div className="views" role="group" aria-label="Project view">
          <button aria-pressed={!architecture} onClick={() => select(false)}>Overview</button>
          <button aria-pressed={architecture} onClick={() => select(true)}>Architecture</button>
        </div>
        <button className="circle close" aria-label="Close project" onClick={dismiss}>×</button>
      </div>
      <div className="detail-layout"
        onTouchStart={e => {
          touch.current = e.touches.length === 1 && !e.target.closest('.viewer') ? e.touches[0] : null
        }}
        onTouchEnd={swipe} onTouchCancel={() => { touch.current = null }}>
        <div className="work-body">
          <h3 id="detail-title">{p.title}</h3>
          <p id="detail-summary">{p.summary}</p>
          {architecture ? (
            <ol className="flow" aria-label="Architecture flow">
              {p.flow.map(([heading, text], i) => (
                <li key={heading}>
                  <span aria-hidden="true">{i + 1}</span>
                  <div><h4>{heading}</h4><p>{text}</p></div>
                </li>
              ))}
            </ol>
          ) : (
            <div className="case-copy">
              {[[ 'Problem', p.problem ], ...p.details].map(([heading, text]) => (
                <div className="detail-section" key={heading}>
                  <h4>{heading}</h4>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          )}
          {(isSet(p.live) || isSet(p.github)) && (
            <div className="work-links">
              {isSet(p.live) && (
                <a className="pill pill-accent" href={p.live} {...external}>
                  <ExternalIcon /> Live demo<span className="sr-only"> of {p.title}</span>
                </a>
              )}
              {isSet(p.github) && isSet(p.notebook) && (
                <a className="pill pill-accent" href={p.github + '/blob/main/' + p.notebook} {...external}>
                  <ExternalIcon /> View notebook
                </a>
              )}
              {isSet(p.github) && (
                <a className="pill pill-ghost" href={p.github} {...external}>
                  <GitHubIcon /> Code<span className="sr-only"> for {p.title}</span>
                </a>
              )}
            </div>
          )}
        </div>
        <div className="detail-media">
          <div className="detail-visual">
            <Preview project={p} />
          </div>
          {p.stack.length > 0 && (
            <div className="detail-tech">
              <h4>Built with</h4>
              <ul className="chips" aria-label="Technologies">
                {p.stack.map(t => <li key={t}>{t}</li>)}
              </ul>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
