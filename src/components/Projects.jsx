import { projects, sections } from '../data/portfolio.js'
import { asset, external, isSet } from '../lib/utils.js'
import { ExternalIcon, GitHubIcon } from './Icons.jsx'
import SectionHead from './SectionHead.jsx'

function ProjectCard({ p, index }) {
  const hasImage = isSet(p.image)
  const steps = [
    ['Problem', p.problem],
    ['Approach', p.approach],
    ['Result', p.result],
  ].filter(([, v]) => isSet(v))

  return (
    <article className={`work-card reveal${index === 0 ? ' is-feature' : ''}`} style={{ '--card': p.color }}>
      <div className="work-inner">
        <div className={`work-thumb${hasImage ? ' has-image' : ''}`}>
          {isSet(p.badge) && (
            <span className="chip">{p.badge === 'Live' && <i className="dot pulse" />}{p.badge}</span>
          )}
          <span className="num">{String(index + 1).padStart(2, '0')}</span>
          {hasImage ? (
            <img src={asset(p.image)} alt={`Screenshot of ${p.title}`} loading="lazy" decoding="async" />
          ) : (
            <span className="work-word" aria-hidden="true">{p.thumbWord}</span>
          )}
        </div>

        <div className="work-body">
          <div>
            <h3>{p.title}</h3>
            {isSet(p.subtitle) && <p className="work-sub">{p.subtitle}</p>}
          </div>
          {steps.length > 0 && (
            <ul className="steps">
              {steps.map(([k, v]) => (
                <li key={k}><b>{k}</b><span>{v}</span></li>
              ))}
            </ul>
          )}
          {isSet(p.myRole) && <p className="role"><b>My role</b>{p.myRole}</p>}
          {p.stack.length > 0 && (
            <ul className="chips" aria-label={`${p.title} tech stack`}>
              {p.stack.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
          {(isSet(p.live) || isSet(p.github)) && (
            <div className="work-links">
              {isSet(p.live) && (
                <a className="pill pill-accent magnetic" href={p.live} {...external}>
                  <ExternalIcon /> Live demo<span className="sr-only"> of {p.title}</span>
                </a>
              )}
              {isSet(p.github) && (
                <a className="pill pill-ghost" href={p.github} {...external}>
                  <GitHubIcon /> Code<span className="sr-only"> for {p.title}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section className="section" id={sections.projects.id}>
      <SectionHead {...sections.projects} />
      <div className="work-grid">
        {projects.map((p, i) => <ProjectCard key={p.title} p={p} index={i} />)}
      </div>
    </section>
  )
}
