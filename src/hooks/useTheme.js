import { useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'

export const themes = ['midnight', 'ember', 'redline', 'meadow', 'viridia', 'ivory']

export function useTheme(reduced) {
  const root = document.documentElement
  const [theme, setTheme] = useState(() =>
    themes.includes(root.dataset.palette) ? root.dataset.palette : themes[0]
  )

  useLayoutEffect(() => {
    root.dataset.palette = theme
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(root).getPropertyValue('--chrome').trim()
  }, [root, theme])

  function choose(name) {
    if (!themes.includes(name) || name === theme) return
    function apply() {
      flushSync(() => setTheme(name))
      try { localStorage.setItem('palette', name) } catch { /* Private browsing. */ }
    }
    if (reduced || !document.startViewTransition) apply()
    else document.startViewTransition(apply)
  }

  return [theme, choose]
}
