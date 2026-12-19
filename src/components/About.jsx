import { about, profile, sections } from '../data/portfolio.js'
import { asset, isSet } from '../lib/utils.js'

export default function About() {
  const photo = isSet(profile.photo) ? asset(profile.photo) : asset('me.svg')
  return (
    <section className="section about" id={sections.about.id}>
      <figure className="about-card reveal">
        <span className="about-initial" aria-hidden="true">{profile.displayName.charAt(0)}</span>
        <img src={photo} alt={profile.name} loading="lazy" decoding="async" />
        {isSet(about.badge) && <figcaption><i className="dot pulse" />{about.badge}</figcaption>}
      </figure>
      <div className="about-body reveal">
        <span className="tag"><i className="dot" />{sections.about.tag}</span>
        <h2 className="section-title">{about.title}</h2>
        {isSet(about.lead) && <p className="lead">{about.lead}</p>}
        {isSet(about.body) && <p className="body-copy">{about.body}</p>}
        {about.tools.length > 0 && (
          <ul className="chips" aria-label="Tools I use">
            {about.tools.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}
      </div>
    </section>
  )
}
