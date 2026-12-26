import { useLayoutEffect, useRef } from 'react'

// Runs the callback at most once per frame while the page scrolls or resizes.
export function useScrollFrame(callback) {
  const latest = useRef(callback)
  latest.current = callback
  // A layout effect, so a queued frame is cancelled before the page it measures goes away.
  useLayoutEffect(() => {
    let frame = null
    const run = () => { frame = null; latest.current() }
    const schedule = () => { frame ??= requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])
}
