import { useEffect, useRef, useState } from 'react'
import { themes } from '../hooks/useTheme.js'
import { CheckIcon } from './Icons.jsx'

export default function ThemePicker({ theme, onTheme, closeMenu }) {
  const [open, setOpen] = useState(false)
  const container = useRef(null)
  const trigger = useRef(null)

  useEffect(() => {
    if (!open) return
    function outside(e) {
      if (!container.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])

  function dismiss() {
    setOpen(false)
    trigger.current.focus({ preventScroll: true })
  }

  return (
    <div className="picker" ref={container} onKeyDown={e => {
      if (open && e.key === 'Escape') {
        e.preventDefault()
        dismiss()
      }
    }}>
      <button className="theme-trigger" ref={trigger} aria-expanded={open} aria-controls="theme-choices"
        aria-label={'Choose theme, current theme ' + theme}
        onClick={() => { closeMenu(); setOpen(!open) }}>
        <span className="spectrum" />Theme
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
      <div id="theme-choices" hidden={!open} role="group" aria-label="Colour themes">
        {themes.map(name => (
          <button key={name} aria-pressed={theme === name} onClick={() => { dismiss(); onTheme(name) }}>
            <span className="sample" data-palette={name} aria-hidden="true" />
            {name[0].toUpperCase() + name.slice(1)}
            {theme === name && <CheckIcon width="16" height="16" />}
          </button>
        ))}
      </div>
    </div>
  )
}
