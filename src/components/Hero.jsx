import { m } from 'framer-motion'
import { contact, profile, sections } from '../data/portfolio.js'
import { asset, external, isSet } from '../lib/utils.js'
import ParticleNetwork from './ParticleNetwork.jsx'
import { ArrowDownIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx'

const rise = (i) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.08 * i, ease: [0.2, 0.8, 0.2, 1] },
})

function Avatar() {
  const hasPhoto = isSet(profile.photo)
  return (
    <div className="relative aspect-square w-20 sm:w-28 lg:mx-auto lg:w-[300px]">
      {/* rotating gradient ring */}
      <div className="absolute -inset-[3px] rounded-full bg-accent opacity-80 motion-safe:animate-[spin_14s_linear_infinite]" />
      <div className="absolute inset-0 overflow-hidden rounded-full bg-surface">
        {hasPhoto ? (
          <img
            src={asset(profile.photo)}
            alt={`Portrait of ${profile.name}`}
            width="600"
            height="600"
            fetchpriority="high"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_25%,rgb(var(--cyan)/0.25),transparent_60%),radial-gradient(circle_at_75%_80%,rgb(var(--violet)/0.3),transparent_55%)]">
            <span className="text-gradient font-display text-5xl font-bold sm:text-6xl lg:text-[120px]" aria-hidden="true">
              {profile.displayName.charAt(0)}
            </span>
            <span className="sr-only">Photo coming soon</span>
          </div>
        )}
      </div>
      {/* orbiting nodes */}
      <span className="absolute -right-1 top-[14%] h-3 w-3 rounded-full bg-cyan shadow-[0_0_14px_rgb(var(--cyan))]" aria-hidden="true" />
      <span className="absolute -left-2 bottom-[22%] h-2.5 w-2.5 rounded-full bg-violet shadow-[0_0_14px_rgb(var(--violet))]" aria-hidden="true" />
      <span className="absolute bottom-[4%] right-[16%] h-2 w-2 rounded-full bg-teal shadow-[0_0_12px_rgb(var(--teal))]" aria-hidden="true" />
    </div>
  )
}

export default function Hero() {
  const hasResume = isSet(profile.resumePdf)
  return (
    <section id="top" aria-label="Introduction" className="relative isolate -mt-16 overflow-hidden pt-16">
      <ParticleNetwork className="absolute inset-0 -z-10 h-full w-full" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(60%_50%_at_15%_10%,rgb(var(--teal)/0.14),transparent_70%),radial-gradient(50%_50%_at_90%_30%,rgb(var(--violet)/0.14),transparent_70%)]"
      />

      <div className="container-x grid items-center gap-6 py-8 sm:gap-10 sm:py-14 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.35fr_0.65fr] lg:py-20">
        <div className="order-2 lg:order-1">
          <m.p {...rise(0)} className="chip gap-2 !text-[13px] !text-ink">
            <span className="pulse-dot" aria-hidden="true" />
            {profile.statusChip}
          </m.p>

          <m.p {...rise(1)} className="mt-5 font-mono text-sm text-teal sm:mt-6">
            {'> '}model.load(<span className="text-cyan">"{profile.displayName.toLowerCase()}"</span>)
          </m.p>

          <m.h1 {...rise(2)} className="mt-3 text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
            Hi, I&apos;m <span className="text-gradient">{profile.displayName}</span>.
          </m.h1>
          <m.p {...rise(3)} className="mt-3 font-mono text-[13px] text-muted sm:text-sm">
            {profile.name}
          </m.p>

          <m.p {...rise(4)} className="mt-6 text-lg font-medium text-ink sm:text-xl">
            {profile.headline}
          </m.p>
          <m.p {...rise(5)} className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted sm:text-[17px]">
            {profile.tagline}
          </m.p>

          <m.div {...rise(6)} className="mt-8 flex flex-wrap gap-3">
            <a href={`#${sections.projects.id}`} className="btn-primary">
              View Projects <ArrowDownIcon width={16} height={16} />
            </a>
            {hasResume && (
              <a href={asset(profile.resumePdf)} download className="btn-ghost">
                <DownloadIcon width={16} height={16} /> Download Resume
              </a>
            )}
            {isSet(contact.github) && (
              <a href={contact.github} {...external} className="btn-ghost" aria-label="GitHub profile (opens in a new tab)">
                <GitHubIcon /> GitHub
              </a>
            )}
            {isSet(contact.linkedin) && (
              <a href={contact.linkedin} {...external} className="btn-ghost" aria-label="LinkedIn profile (opens in a new tab)">
                <LinkedInIcon /> LinkedIn
              </a>
            )}
          </m.div>

          <m.dl
            {...rise(7)}
            className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3 rounded-card border hairline bg-surface/60 p-4 font-mono text-[13px] backdrop-blur sm:grid-cols-4"
          >
            {profile.modelCard.filter((r) => isSet(r.value)).map((row) => (
              <div key={row.key} className="min-w-0">
                <dt className="text-muted">{row.key}</dt>
                <dd className="mt-0.5 truncate text-ink">{row.value}</dd>
              </div>
            ))}
          </m.dl>
        </div>

        <m.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="order-1 lg:order-2"
        >
          <Avatar />
        </m.div>
      </div>
    </section>
  )
}
