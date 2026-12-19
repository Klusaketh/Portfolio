import { education, experience, sections } from '../data/portfolio.js'
import SectionHead from './SectionHead.jsx'
import Activity from './Activity.jsx'

const entries = [
  ...experience.map(e => ({ label: 'Experience', title: e.role, org: e.org, text: e.text })),
  ...education.map(e => ({ label: e.years, title: e.degree, org: e.school })),
]

export default function Journey() {
  return (
    <section className="section journey" id={sections.journey.id}>
      <SectionHead {...sections.journey} />
      <ol className="timeline">
        {entries.map(({label, title, org, text}) => (
          <li key={title} className="reveal">
            <span>{label}</span>
            <h3>{title}</h3>
            {org && <strong>{org}</strong>}
            {text && <p>{text}</p>}
          </li>
        ))}
      </ol>
      <Activity />
    </section>
  )
}
