import { m } from 'framer-motion'
import { moreWork, sections } from '../data/portfolio.js'
import { external, isSet } from '../lib/utils.js'
import { GitHubIcon } from './Icons.jsx'
import Section, { fadeUp } from './Section.jsx'

function Body({ item, linked }) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[17px] font-semibold leading-snug">{item.title}</h3>
        {linked && <GitHubIcon className="mt-0.5 flex-none text-muted transition group-hover:text-ink" />}
      </div>
      {isSet(item.line) && <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{item.line}</p>}
      {isSet(item.tag) && <span className="chip mt-4 self-start">{item.tag}</span>}
    </>
  )
}

export default function MoreWork() {
  return (
    <Section meta={sections.moreWork} className="!pt-4 sm:!pt-8">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {moreWork.map((item, i) => {
          const linked = isSet(item.link)
          return (
            <m.li key={item.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 4) * 0.05 }} className="h-full">
              {linked ? (
                <a href={item.link} {...external} className="card glow group flex h-full flex-col p-5 transition hover:-translate-y-0.5">
                  <Body item={item} linked />
                  <span className="sr-only"> (GitHub repository, opens in a new tab)</span>
                </a>
              ) : (
                <div className="card flex h-full flex-col p-5">
                  <Body item={item} linked={false} />
                </div>
              )}
            </m.li>
          )
        })}
      </ul>
    </Section>
  )
}
