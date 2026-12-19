import { useLayoutEffect, useRef } from 'react'
import { external, isSet } from '../lib/utils.js'
import { ExternalIcon, GitHubIcon } from './Icons.jsx'
import Artwork from './Artwork.jsx'

export default function ProjectDialog({ project: p, source, onClose, still }) {
  const ref = useRef(null)
  const closing = useRef(false)
  const steps = [
    ['Problem', p.problem],
    ['Approach', p.approach],
    ['Result', p.result],
  ].filter(([, text]) => isSet(text))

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
    ], { duration: exit ? 270 : 520, direction: exit ? 'reverse' : 'normal', easing: 'cubic-bezier(.2,.78,.18,1)' })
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
    <dialog ref={ref} className="detail" aria-labelledby="detail-title" onCancel={dismiss}
      onClick={e => { if (e.target === ref.current) dismiss(e) }}>
      <div className="detail-layout">
        <button className="circle close" aria-label="Close project" onClick={dismiss}>×</button>
        <div className={isSet(p.image) ? "detail-visual evidence" : "detail-visual"}>
          <Artwork project={p} detail />
          {isSet(p.badge) && <span>{p.badge}</span>}
        </div>
        <div className="work-body">
          <div>
            <h3 id="detail-title">{p.title}</h3>
            {isSet(p.subtitle) && <p className="work-sub">{p.subtitle}</p>}
          </div>
          {steps.length > 0 && (
            <ul className="steps">
              {steps.map(([k, v]) => (
                <li key={k}><b>{k}</b><span>{v}</span></li>
              ))}
            </ul>
          )}
          {isSet(p.myRole) && <p className="role"><b>My role</b>{p.myRole}</p>}
          {p.stack.length > 0 && (
            <ul className="chips" aria-label={`${p.title} tech stack`}>
              {p.stack.map((t) => <li key={t}>{t}</li>)}
            </ul>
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
      </div>
    </dialog>
  )
}
