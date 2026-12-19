import { useLayoutEffect, useRef } from 'react'
import { external, isSet } from '../lib/utils.js'
import { ExternalIcon, GitHubIcon } from './Icons.jsx'
import Artwork from './Artwork.jsx'

export default function ProjectDialog({ project: p, source, onClose, still }) {
  const ref = useRef(null)
  const closing = useRef(false)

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
        <span>{p.subtitle}</span>
        <button className="circle close" aria-label="Close project" onClick={dismiss}>×</button>
      </div>
      <div className="detail-layout">
        <div className="work-body">
          <h3 id="detail-title">{p.title}</h3>
          <p id="detail-summary">{p.summary}</p>
          {p.details.map(([heading, text]) => (
            <div className="detail-section" key={heading}>
              <h4>{heading}</h4>
              <p>{text}</p>
            </div>
          ))}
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
            <Artwork project={p} detail />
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
