import { useLayoutEffect, useRef } from 'react'
import { projects } from '../data/portfolio.js'
import { external, isSet } from '../lib/utils.js'
import { ArrowIcon, GitHubIcon } from './Icons.jsx'
import Artwork from './Artwork.jsx'

export default function ProjectIndex({ onClose, onOpen }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const dialog = ref.current
    const origin = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      origin?.focus?.({ preventScroll: true })
    }
  }, [])

  return (
    <dialog ref={ref} className="detail project-index" aria-labelledby="index-heading"
      onCancel={e => { e.preventDefault(); onClose() }}
      onClick={e => { if (e.target === ref.current) onClose() }}>
      <div className="detail-bar">
        <h2 id="index-heading">All projects <small>{String(projects.length).padStart(2, '0')}</small></h2>
        <button className="circle close" aria-label="Close all projects" onClick={onClose}>×</button>
      </div>
      <ul className="index-list">
        {projects.map(p => (
          <li key={p.title}>
            <button className="index-project" aria-haspopup="dialog" aria-label={'Case study for ' + p.title}
              onClick={e => onOpen(p, e.currentTarget)}>
              <span className="index-art" aria-hidden="true"><Artwork project={p} /></span>
              <span className="index-copy">
                <strong>{p.title} <ArrowIcon /></strong>
                <span>{p.brief}</span>
                <small>{p.stack.slice(0, 3).join(' · ')}</small>
              </span>
            </button>
            {(isSet(p.live) || isSet(p.github)) && (
              <div className="index-links">
                {isSet(p.live) && <a href={p.live} {...external} aria-label={'Live demo of ' + p.title}>Demo <ArrowIcon /></a>}
                {isSet(p.github) && <a href={p.github} {...external} aria-label={'Source code for ' + p.title}><GitHubIcon />Code</a>}
              </div>
            )}
          </li>
        ))}
      </ul>
    </dialog>
  )
}
