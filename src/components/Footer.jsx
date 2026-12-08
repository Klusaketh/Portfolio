import { contact, footer, profile } from '../data/portfolio.js'
import { external, isSet } from '../lib/utils.js'
import { ArrowUpIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="border-t hairline">
      <div className="container-x flex flex-col gap-5 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2.5 font-mono text-[13px] text-ink">
          <span className="pulse-dot" aria-hidden="true" />
          {footer.status}
        </p>
        <div className="flex items-center gap-1 text-sm text-muted">
          <span className="mr-2">
            © {new Date().getFullYear()} {profile.name}
          </span>
          {isSet(contact.github) && (
            <a href={contact.github} {...external} aria-label="GitHub (opens in a new tab)" className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5 hover:text-ink">
              <GitHubIcon />
            </a>
          )}
          {isSet(contact.linkedin) && (
            <a href={contact.linkedin} {...external} aria-label="LinkedIn (opens in a new tab)" className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5 hover:text-ink">
              <LinkedInIcon />
            </a>
          )}
          <a href="#top" aria-label="Back to top" className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5 hover:text-ink">
            <ArrowUpIcon />
          </a>
        </div>
      </div>
    </footer>
  )
}
