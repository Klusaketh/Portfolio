import { m } from 'framer-motion'
import { sections, skills } from '../data/portfolio.js'
import Section, { fadeUp } from './Section.jsx'

export default function Skills() {
  return (
    <Section meta={sections.skills}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <m.div
            key={g.group}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: (i % 3) * 0.06 }}
            className="card glow p-5"
          >
            <h3 className="flex items-center justify-between text-lg font-semibold">
              {g.group}
              <span className="font-mono text-xs font-normal text-muted">{g.items.length}</span>
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${g.group} skills`}>
              {g.items.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </m.div>
        ))}
      </div>
    </Section>
  )
}
