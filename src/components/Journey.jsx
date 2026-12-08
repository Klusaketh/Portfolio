import { certifications, education, experience, sections } from '../data/portfolio.js'
import { external, isSet } from '../lib/utils.js'
import SectionHead from './SectionHead.jsx'

const join = (...parts) => parts.filter(isSet).join(' · ')

export default function Journey() {
  let n = 0
  const num = () => String(++n).padStart(2, '0')

  return (
    <section className="section" id={sections.journey.id}>
      <SectionHead {...sections.journey} />
      <div className="journey">
        {experience.map((e) => (
          <article className="journey-card reveal" key={e.role + e.org}>
            <span className="journey-kind"><i>{num()}</i>Experience</span>
            <h3>{e.role}</h3>
            {join(e.org, e.dates) && <p className="journey-org">{join(e.org, e.dates)}</p>}
            {isSet(e.text) && <p>{e.text}</p>}
          </article>
        ))}

        {education.map((e) => (
          <article className="journey-card reveal" key={e.degree}>
            <span className="journey-kind"><i>{num()}</i>Education</span>
            <h3>{e.degree}</h3>
            {join(e.school, e.years) && <p className="journey-org">{join(e.school, e.years)}</p>}
            {isSet(e.score) && <span className="score">{e.score}</span>}
          </article>
        ))}

        {certifications.length > 0 && (
          <article className="journey-card reveal">
            <span className="journey-kind"><i>{num()}</i>Certifications</span>
            <ul className="cert-list">
              {certifications.map((c) => (
                <li key={c.name}>
                  <b>{c.name}</b>
                  {isSet(c.issuer) && <span>{c.issuer}</span>}
                  {isSet(c.link) && (
                    <a href={c.link} {...external}>View credential<span className="sr-only">: {c.name}</span></a>
                  )}
                </li>
              ))}
            </ul>
          </article>
        )}
      </div>
    </section>
  )
}
