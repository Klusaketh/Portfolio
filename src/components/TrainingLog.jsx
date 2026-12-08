import { m } from 'framer-motion'
import { experience, sections } from '../data/portfolio.js'
import { isSet } from '../lib/utils.js'
import Section, { fadeUp } from './Section.jsx'

export default function TrainingLog() {
  return (
    <Section meta={sections.experience}>
      <ol className="relative ml-2 max-w-3xl border-l hairline">
        {experience.map((e, i) => (
          <m.li key={`${e.role}-${i}`} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute -left-[7px] top-1.5 grid h-3.5 w-3.5 place-items-center rounded-full bg-bg ring-2 ring-teal" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
            </span>
            <p className="font-mono text-[12.5px] text-teal">
              epoch {String(experience.length - i).padStart(2, '0')}
              {isSet(e.dates) && <span className="text-muted"> · {e.dates}</span>}
            </p>
            <h3 className="mt-1.5 text-xl font-semibold">
              {e.role}
              {isSet(e.org) && <span className="font-normal text-muted">, {e.org}</span>}
            </h3>
            <p className="mt-2 max-w-[62ch] text-[15.5px] leading-relaxed text-ink/85">{e.text}</p>
          </m.li>
        ))}
      </ol>
    </Section>
  )
}
