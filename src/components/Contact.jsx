import { useEffect, useRef, useState } from 'react'
import { contact, footer, profile, sections } from '../data/portfolio.js'
import { asset, external, isSet } from '../lib/utils.js'
import { ArrowIcon, CopyIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx'

export default function Contact() {
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy(label, value) {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(label)
      setStatus(label + ' copied.')
    } catch {
      setCopied('')
      setStatus('Select the ' + label.toLowerCase() + ' to copy it manually.')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setStatus('')
      setCopied('')
    }, 2200)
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
              <button className={'circle copy-action' + (copied === label ? ' copied' : '')} aria-label={'Copy ' + label.toLowerCase()} onClick={() => copy(label, value)}>
                {copied === label ? (
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M4 12l5 5 11-11" stroke="currentColor" fill="none" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                ) : <CopyIcon />}
              </button>
            </div>
          ))}
          <p className="copy-status" role="status">{status}</p>
          <div className="networks">
            <a className="pill chat-link" href={'https://wa.me/' + contact.phone.replace(/\D/g, '')} {...external}>
              <svg aria-hidden="true" fill="currentColor"><use href={asset('skills.svg#whatsapp')} /></svg>WhatsApp me
            </a>
            {isSet(contact.linkedin) && <a className="pill pill-ghost" href={contact.linkedin} {...external}><LinkedInIcon /> LinkedIn</a>}
            {isSet(contact.github) && <a className="pill pill-ghost" href={contact.github} {...external}><GitHubIcon /> GitHub</a>}
            {isSet(profile.resumePdf) && <a className="pill pill-ghost" href={asset(profile.resumePdf)} download><DownloadIcon /> Resume</a>}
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
