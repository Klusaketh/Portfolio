import { useEffect, useState } from 'react'

export function useScrollState(ids) {
  const [active, setActive] = useState('')
  const [pastHero, setPastHero] = useState(false)
  useEffect(() => {
    const sections = ids.map(id => document.getElementById(id))
    let last = 0
    let shown = false
    let frame
    function measure() {
      frame = null
      const y = Math.max(0, scrollY)
      const line = innerHeight * .46
      let current
      for (const el of sections) {
        if (el.getBoundingClientRect().top > line) break
        current = el
      }
      const end = y + innerHeight >= document.documentElement.scrollHeight - 2
      setActive(end ? ids.at(-1) : current?.id || '')
      // Accumulate small deltas so a finger resting on the screen cannot toggle the dock.
      if (Math.abs(y - last) > 12 || y === 0) {
        shown = y < last
        last = y
      }
      setPastHero(!!current && (shown || end))
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [ids])
  return { active, pastHero }
}
