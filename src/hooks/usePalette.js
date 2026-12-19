import { useCallback, useEffect, useState } from 'react'

export const PALETTES = ['midnight', 'ember', 'redline', 'meadow', 'viridia']
const THEME_COLOR = { midnight: '#0e1524', ember: '#d86a1c', redline: '#eeece9', meadow: '#5b9ee0', viridia: '#33493a' }

export function usePalette(fallback) {
  const [palette, setPalette] = useState(() => {
    const p = document.documentElement.getAttribute('data-palette')
    let saved = null
    try {
      saved = localStorage.getItem('palette')
    } catch (e) {
      /* storage blocked */
    }
    return PALETTES.includes(saved) ? saved : PALETTES.includes(fallback) ? fallback : PALETTES.includes(p) ? p : 'ember'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', THEME_COLOR[palette])
  }, [palette])

  const choose = useCallback((p) => {
    setPalette(p)
    try {
      localStorage.setItem('palette', p)
    } catch (e) {
      /* storage blocked: still works for this visit */
    }
  }, [])

  const next = useCallback(() => choose(PALETTES[(PALETTES.indexOf(palette) + 1) % PALETTES.length]), [palette, choose])

  return { palette, choose, next }
}
