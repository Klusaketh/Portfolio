import { m } from 'framer-motion'
import { about, sections } from '../data/portfolio.js'
import { isSet } from '../lib/utils.js'
import Section, { fadeUp } from './Section.jsx'

export default function About() {
  return (
    <Section meta={sections.about}>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
        <m.p {...fadeUp} className="text-lg leading-relaxed text-ink/90 sm:text-xl sm:leading-relaxed">
          {about.text}
        </m.p>
        <m.dl {...fadeUp} className="card divide-y divide-[rgb(var(--line)/var(--line-alpha))] self-start">
          {about.facts.filter((f) => isSet(f.value)).map((f) => (
            <div key={f.label} className="flex flex-col gap-1 px-5 py-4">
              <dt className="font-mono text-xs uppercase tracking-wider text-teal">{f.label}</dt>
              <dd className="text-[15px] text-ink">{f.value}</dd>
            </div>
          ))}
        </m.dl>
      </div>
    </Section>
  )
}
