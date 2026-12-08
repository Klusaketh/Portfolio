import { useEffect, useRef, useState } from 'react'
import { m, useInView, useReducedMotion } from 'framer-motion'
import { contact, contactSection, profile, sections } from '../data/portfolio.js'
import { external, isSet, prettyUrl } from '../lib/utils.js'
import { CheckIcon, CopyIcon } from './Icons.jsx'
import Section, { fadeUp } from './Section.jsx'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduce = useReducedMotion()
  const cmd = contactSection.command
  const [typed, setTyped] = useState(reduce ? cmd.length : 0)
  const [copied, setCopied] = useState('')

  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setTyped(cmd.length)
      return undefined
    }
    const id = setInterval(() => {
      setTyped((t) => {
        if (t >= cmd.length) {
          clearInterval(id)
          return t
        }
        return t + 1
      })
    }, 45)
    return () => clearInterval(id)
  }, [inView, reduce, cmd.length])

  const done = typed >= cmd.length
  const hasEmail = isSet(contact.email)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied('Copied to clipboard')
    } catch (e) {
      setCopied(`Copy failed. Email: ${contact.email}`)
    }
    setTimeout(() => setCopied(''), 2500)
  }

  const rows = [
    hasEmail && { key: 'email', label: contact.email, href: `mailto:${contact.email}`, ext: false },
    isSet(contact.linkedin) && { key: 'linkedin', label: prettyUrl(contact.linkedin), href: contact.linkedin, ext: true },
    isSet(contact.github) && { key: 'github', label: prettyUrl(contact.github), href: contact.github, ext: true },
  ].filter(Boolean)

  return (
    <Section meta={sections.contact}>
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <m.div {...fadeUp}>
          <p className="max-w-[40ch] text-lg leading-relaxed text-ink/90 sm:text-xl">{contactSection.intro}</p>
          {hasEmail && (
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${contact.email}`} className="btn-primary">
                Email {profile.displayName}
              </a>
              <button type="button" onClick={copyEmail} className="btn-ghost">
                {copied.startsWith('Copied') ? <CheckIcon width={16} height={16} /> : <CopyIcon width={16} height={16} />}
                Copy email
              </button>
            </div>
          )}
          <p className="mt-3 min-h-[1.5em] font-mono text-[13px] text-teal" role="status" aria-live="polite">
            {copied}
          </p>
        </m.div>

        <m.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.08 }} ref={ref} className="card overflow-hidden shadow-[0_20px_60px_-30px_rgb(var(--cyan)/0.45)]">
          <div className="flex items-center gap-2 border-b hairline bg-ink/[0.03] px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
            <span className="ml-3 truncate font-mono text-[12.5px] text-muted">
              {profile.displayName.toLowerCase()}@portfolio: ~
            </span>
          </div>

          <div className="space-y-3 p-5 font-mono text-[13.5px] sm:p-6 sm:text-[14.5px]">
            <p>
              <span className="text-teal" aria-hidden="true">&gt;</span> <span className="sr-only">{cmd}</span>
              <span aria-hidden="true">{cmd.slice(0, typed)}</span>
              {!done && <span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-ink" aria-hidden="true" />}
            </p>

            <m.ul
              initial={false}
              animate={{ opacity: done ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-2.5"
              aria-label="Contact details"
            >
              {rows.map((r) => (
                <li key={r.key} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="w-20 flex-none text-muted">{r.key}</span>
                  <span className="text-muted" aria-hidden="true">→</span>
                  <a
                    href={r.href}
                    {...(r.ext ? external : {})}
                    className="min-w-0 break-all text-cyan underline-offset-4 hover:underline"
                  >
                    {r.label}
                    {r.ext && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                  {r.key === 'email' && (
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="ml-auto inline-flex min-h-[36px] items-center gap-1.5 rounded-md border hairline px-2.5 text-[12px] text-muted transition hover:text-ink"
                    >
                      <CopyIcon width={14} height={14} /> copy
                    </button>
                  )}
                </li>
              ))}
            </m.ul>

            {done && (
              <p className="pt-1">
                <span className="text-teal">&gt;</span> <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-ink" aria-hidden="true" />
              </p>
            )}
          </div>
        </m.div>
      </div>
    </Section>
  )
}
