import { m } from 'framer-motion'
import { certifications, education, sections } from '../data/portfolio.js'
import { external, isSet } from '../lib/utils.js'
import { AwardIcon, CapIcon, ExternalIcon } from './Icons.jsx'
import Section, { fadeUp } from './Section.jsx'

export default function Education() {
  return (
    <Section meta={sections.education}>
      <div className="grid gap-6 lg:grid-cols-2">
        <m.div {...fadeUp} className="space-y-4">
          <h3 className="font-mono text-sm text-muted">education</h3>
          {education.map((ed) => (
            <div key={ed.degree} className="card glow p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-teal/10 text-teal">
                  <CapIcon />
                </span>
                <div className="min-w-0">
                  <p className="text-lg font-semibold leading-snug">{ed.degree}</p>
                  <p className="mt-1 text-[15px] text-muted">{ed.school}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {isSet(ed.years) && <span className="chip">{ed.years}</span>}
                    {isSet(ed.score) && <span className="chip !text-ink">{ed.score}</span>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </m.div>

        <m.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.08 }} className="space-y-4">
          <h3 className="font-mono text-sm text-muted">certifications</h3>
          <ul className="space-y-4">
            {certifications.map((c) => (
              <li key={c.name} className="card glow flex items-center gap-4 p-5">
                <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-violet/10 text-violet">
                  <AwardIcon />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold leading-snug">{c.name}</p>
                  {isSet(c.issuer) && <p className="mt-0.5 text-sm text-muted">{c.issuer}</p>}
                </div>
                {isSet(c.link) && (
                  <a href={c.link} {...external} className="btn-ghost h-10 min-h-[44px] flex-none px-4 text-sm">
                    Verify <ExternalIcon width={15} height={15} />
                    <span className="sr-only"> {c.name} credential (opens in a new tab)</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </m.div>
      </div>
    </Section>
  )
}
