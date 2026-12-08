import { sections, skills } from '../data/portfolio.js'
import SectionHead from './SectionHead.jsx'

export default function Skills() {
  return (
    <section className="section" id={sections.skills.id}>
      <SectionHead {...sections.skills} />
      <div className="skill-list">
        {skills.map((g, i) => (
          <div className="skill-row reveal" key={g.group}>
            <span className="skill-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3>{g.group}</h3>
            <ul className="chips">
              {g.items.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
