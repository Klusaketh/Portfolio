import { useEffect, useRef, useState } from 'react'
import { closing, contact, profile, rooms, sections } from '../data/portfolio.js'
import { asset, external, isSet } from '../lib/utils.js'
import { useLocalTime } from '../hooks/useLocalTime.js'
import { ArrowIcon, CopyIcon, DownloadIcon, GitHubIcon, LinkedInIcon, RightIcon } from './Icons.jsx'

export default function Contact({ inRoom, onRoom, onSection, onSkills }) {
  const { time } = useLocalTime()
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
  const go = action => e => { e.preventDefault(); action() }
  return (
    <footer className={'contact' + (inRoom ? ' in-room' : '')} id={sections.contact.id}>
      <p className="tag"><i className="dot pulse" />{closing.tag}</p>
      <h2 className="contact-title">{closing.title[0]}<br /><span>{closing.title[1]}</span></h2>
      <div className="contact-main">
        <div className="contact-lead">
          <p>{closing.text}</p>
          <div className="hero-actions">
            <a className="cta" href={'mailto:' + contact.email}>Email me <RightIcon /></a>
            {isSet(profile.resumePdf) && <a className="pill pill-ghost" href={asset(profile.resumePdf)} download><DownloadIcon /> Resume</a>}
          </div>
        </div>
        <div className="reach">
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
          </div>
        </div>
      </div>
      <div className="footer-links">
        <div>
          <h3>Work</h3>
          <ul>{rooms.map(r => <li key={r.id}><a href={'#/' + r.id} onClick={go(() => onRoom(r))}>{r.nav}</a></li>)}</ul>
        </div>
        <div>
          <h3>Navigate</h3>
          <ul>
            <li><a href="#top" onClick={go(() => onSection('top'))}>Home</a></li>
            <li><a href={'#' + sections.story.id} onClick={go(() => onSection(sections.story.id))}>{sections.story.nav}</a></li>
            <li><button onClick={onSkills} aria-haspopup="dialog">Skills</button></li>
          </ul>
        </div>
        <div>
          <h3>Status</h3>
          <ul>
            <li>Open to roles</li>
            <li>Vijayawada, India</li>
            <li>Local time {time}</li>
          </ul>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  )
}
