import { useLayoutEffect, useState } from 'react'

const themes = ['midnight', 'ember', 'redline', 'meadow', 'viridia', 'ivory']

export function useTheme() {
  const root = document.documentElement
  const [theme, setTheme] = useState(() =>
    themes.includes(root.dataset.palette) ? root.dataset.palette : themes[0]
  )

  useLayoutEffect(() => {
    root.dataset.palette = theme
    try { localStorage.setItem('palette', theme) } catch { /* Private browsing. */ }
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(root).getPropertyValue('--chrome').trim()
  }, [root, theme])

  function next() {
    setTheme(current => themes[(themes.indexOf(current) + 1) % themes.length])
  }

  return [theme, next]
}
