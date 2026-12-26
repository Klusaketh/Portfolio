import { useCallback, useEffect, useState } from 'react'

const chrome = { light: '#fbf6ee', dark: '#18222a' }

export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', chrome[theme])
  }, [theme])

  const toggle = useCallback(() => setTheme(current => {
    const next = current === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* storage blocked: still works for this visit */
    }
    return next
  }), [])

  return [theme, toggle]
}
