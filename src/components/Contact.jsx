import { useEffect, useRef, useState } from 'react'
import { contact, footer, profile, sections } from '../data/portfolio.js'
import { asset, external, isSet } from '../lib/utils.js'
import { ArrowIcon, CopyIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx'

export default function Contact() {
  const [status, setStatus] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy(label, value) {
    try {
      await navigator.clipboard.writeText(value)
      setStatus(label + ' copied.')
    } catch {
      setStatus('Select the ' + label.toLowerCase() + ' to copy it manually.')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus(''), 2500)
  }

  const methods = [
    { label: 'Email', value: contact.email, href: 'mailto:' + contact.email },
    { label: 'Phone', value: contact.phone, href: 'tel:' + contact.phone?.replaceAll(' ', '') },
  ]
  return (
    <footer className="contact" id={sections.contact.id}>
      <span className="tag reveal"><i className="dot" />{sections.contact.tag}</span>
      <div className="contact-main">
        <h2 className="contact-title reveal">{sections.contact.title.join(' ')}</h2>
        <div className="reach reveal">
          {methods.filter(m => isSet(m.value)).map(({ label, value, href }) => (
            <div key={label} className="contact-method">
              <a href={href}><small>{label} <ArrowIcon /></small>{value}</a>
              <button className="circle" aria-label={'Copy ' + label.toLowerCase()} onClick={() => copy(label, value)}>
                <CopyIcon />
              </button>
            </div>
          ))}
          <p className="copy-status" role="status">{status}</p>
          <div className="networks">
            {isSet(contact.linkedin) && <a className="pill pill-accent" href={contact.linkedin} {...external}><LinkedInIcon /> LinkedIn</a>}
            {isSet(contact.github) && <a className="pill pill-ghost" href={contact.github} {...external}><GitHubIcon /> GitHub</a>}
            {isSet(profile.resumePdf) && <a className="pill pill-ghost" href={asset(profile.resumePdf)} {...external}><DownloadIcon /> Resume</a>}
          </div>
        </div>
      </div>
      <div className="footer-bar">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        {isSet(footer.note) && <p className="status"><i className="dot pulse" />{footer.note}</p>}
        <a href="#top" className="to-top">Back to top ↑</a>
      </div>
    </footer>
  )
}
