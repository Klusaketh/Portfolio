import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { profile, sections } from '../data/portfolio.js'
import { asset, isSet } from '../lib/utils.js'
import { useActiveSection } from '../hooks/useActiveSection.js'
import { CloseIcon, DownloadIcon, MenuIcon, MoonIcon, SunIcon } from './Icons.jsx'

export default function Navbar({ theme, onToggleTheme }) {
  const all = useMemo(() => Object.values(sections), [])
  const ids = useMemo(() => all.map((s) => s.id), [all])
  const links = all.filter((s) => isSet(s.nav))
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // A section without its own nav item (e.g. "More work") highlights the nav item before it.
  const activeNav = useMemo(() => {
    const idx = ids.indexOf(active)
    for (let i = idx; i >= 0; i--) if (isSet(all[i].nav)) return all[i].id
    return ''
  }, [active, ids, all])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const ThemeIcon = theme === 'dark' ? SunIcon : MoonIcon

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b hairline bg-bg/75 backdrop-blur-lg' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Main" className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#top" className="group flex items-center gap-2 font-mono text-[15px] font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent font-display text-[15px] font-bold text-[#06121a]">
            {profile.displayName.charAt(0)}
          </span>
          <span>
            <span className="text-muted">~/</span>
            {profile.displayName.toLowerCase()}
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={activeNav === s.id ? 'true' : undefined}
                className={`relative rounded-full px-3 py-2 text-[14.5px] transition-colors ${
                  activeNav === s.id ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 -z-10 rounded-full bg-ink/[0.07] transition-opacity duration-300 ${
                    activeNav === s.id ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                {s.nav}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="grid h-11 w-11 place-items-center rounded-full text-muted transition hover:bg-ink/5 hover:text-ink"
          >
            <ThemeIcon />
          </button>
          {isSet(profile.resumePdf) && (
            <a href={asset(profile.resumePdf)} download className="btn-ghost hidden h-10 min-h-0 px-4 text-sm sm:inline-flex">
              <DownloadIcon width={16} height={16} /> Resume
            </a>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 place-items-center rounded-full text-ink transition hover:bg-ink/5 lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="container-x flex flex-col gap-1 pb-4">
              {links.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-base ${
                      activeNav === s.id ? 'bg-ink/[0.07] text-ink' : 'text-muted'
                    }`}
                  >
                    {s.nav}
                    <span className="font-mono text-xs text-teal">{s.label.split(' ')[1]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
