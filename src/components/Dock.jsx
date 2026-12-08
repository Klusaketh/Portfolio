import { sections } from '../data/portfolio.js'

const items = [sections.projects, sections.skills, sections.journey, sections.about, sections.contact]

export default function Dock({ active, visible, onNextPalette }) {
  return (
    <nav className={`dock${visible ? ' is-visible' : ''}`} aria-label="Quick navigation">
      {items.map((s) => (
        <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'is-active' : undefined}
          aria-current={active === s.id ? 'true' : undefined} tabIndex={visible ? undefined : -1}>
          {s.nav}
        </a>
      ))}
      <button type="button" className="dock-palette" aria-label="Next colour palette"
        onClick={onNextPalette} tabIndex={visible ? undefined : -1} />
    </nav>
  )
}
