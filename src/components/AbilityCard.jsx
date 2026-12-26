import { useLayoutEffect, useRef } from 'react'
import { hero, profile, skills } from '../data/portfolio.js'
import { asset, isSet } from '../lib/utils.js'

const marks = {
  'Python': 'python', 'JavaScript': 'javascript', 'scikit-learn': 'scikitlearn', 'pandas': 'pandas', 'NumPy': 'numpy',
  'React': 'react', 'Next.js': 'nextdotjs', 'Node.js': 'nodedotjs', 'Express': 'express', 'FastAPI': 'fastapi',
  'Streamlit': 'streamlit', 'AWS': 'amazonwebservices', 'Docker': 'docker', 'Git': 'git', 'GitHub': 'github',
  'Jupyter': 'jupyter', 'Render': 'render',
}

// All skills on one collectible card that leans toward the pointer.
export default function AbilityCard({ reduced, onClose }) {
  const dialog = useRef(null)
  const card = useRef(null)
  useLayoutEffect(() => {
    const el = dialog.current
    const before = document.activeElement
    el.showModal()
    return () => {
      el.close()
      before?.focus?.({ preventScroll: true })
    }
  }, [])
  function lean(e) {
    if (reduced || e.pointerType !== 'mouse') return
    const r = card.current.getBoundingClientRect()
    card.current.style.setProperty('--rx', ((.5 - (e.clientY - r.top) / r.height) * 7).toFixed(2) + 'deg')
    card.current.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 9).toFixed(2) + 'deg')
  }
  const photo = isSet(profile.photoColor) ? profile.photoColor : profile.photo
  return (
    <dialog className="ability" ref={dialog} aria-labelledby="ability-title"
      onCancel={e => { e.preventDefault(); onClose() }}
      onClick={e => { if (e.target === dialog.current) onClose() }}>
      <div className="ability-card" ref={card} onPointerMove={lean}
        onPointerLeave={() => { card.current.style.setProperty('--rx', '0deg'); card.current.style.setProperty('--ry', '0deg') }}>
        <div className="ability-top">
          <div>
            <h2 id="ability-title">{profile.displayName}</h2>
            <p>Aspiring {hero.roles[0]}</p>
          </div>
          {isSet(photo) && <img src={asset(photo)} alt="" />}
        </div>
        <dl>
          {skills.map(group => (
            <div key={group.group}>
              <dt>{group.group}</dt>
              <dd>
                {group.items.map(s => (
                  <span key={s}>
                    {marks[s] && <svg width="15" height="15" fill="currentColor" aria-hidden="true"><use href={asset('skills.svg#' + marks[s])} /></svg>}
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <button className="circle ability-close" aria-label="Close ability card" onClick={onClose}>×</button>
      </div>
    </dialog>
  )
}
