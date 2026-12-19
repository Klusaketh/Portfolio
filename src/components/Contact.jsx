import { useState } from 'react'
import { contact, footer, profile, sections } from '../data/portfolio.js'
import { asset, external, isSet } from '../lib/utils.js'
import { ArrowIcon, CopyIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx'

export default function Contact() {
  const [status, setStatus] = useState('')
  const hasEmail = isSet(contact.email)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setStatus('Email copied.')
    } catch (e) {
      setStatus(`Copy failed. The address is ${contact.email}`)
    }
    setTimeout(() => setStatus(''), 3000)
  }

  return (
    <footer className="contact" id={sections.contact.id}>
      <span className="tag reveal"><i className="dot" />{sections.contact.tag}</span>
      <h2 className="contact-title reveal">
        {sections.contact.title.map((l, i) => <span key={l}>{l}{i < sections.contact.title.length - 1 && <br />}</span>)}
      </h2>

      <div className="contact-actions reveal">
        <div>
          {hasEmail ? (
            <>
              <a className="pill pill-accent pill-lg magnetic" href={`mailto:${contact.email}`}>{contact.email} <ArrowIcon /></a>
              <button className="pill pill-ghost" type="button" onClick={copy}><CopyIcon /> Copy email</button>
            </>
          ) : (
            isSet(contact.linkedin) && (
              <a className="pill pill-accent pill-lg magnetic" href={contact.linkedin} {...external}>
                Message me on LinkedIn <ArrowIcon />
              </a>
            )
          )}
        </div>
        <div>
          {isSet(contact.github) && (
            <a className="pill pill-ghost" href={contact.github} {...external}><GitHubIcon /> GitHub</a>
          )}
          {isSet(contact.linkedin) && hasEmail && (
            <a className="pill pill-ghost" href={contact.linkedin} {...external}><LinkedInIcon /> LinkedIn</a>
          )}
          {isSet(profile.resumePdf) && (
            <a className="pill pill-ghost" href={asset(profile.resumePdf)} {...external}><DownloadIcon /> Resume</a>
          )}
        </div>
      </div>
      <p className="copy-status" role="status" aria-live="polite">{status}</p>

      <div className="footer-giant" aria-hidden="true">{profile.giantWord}</div>
      <div className="footer-bar">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        {isSet(footer.note) && <p className="status"><i className="dot pulse" />{footer.note}</p>}
        <a href="#top" className="to-top">Back to top ↑</a>
      </div>
    </footer>
  )
}
