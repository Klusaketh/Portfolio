import { useEffect, useState } from 'react'

const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

export function useInteractions(paused) {
  const [reduced, setReduced] = useState(motion.matches)
  useEffect(() => {
    const sync = () => setReduced(motion.matches)
    motion.addEventListener('change', sync)
    return () => motion.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('still', reduced || paused)
    if (reduced || paused) return

    const hero = document.querySelector('.hero')
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
    const controller = new AbortController()
    const options = { passive: true, signal: controller.signal }
    let x = 0, y = 0, frame
    const draw = () => {
      frame = null
      hero.style.setProperty('--mx', x + 'px')
      hero.style.setProperty('--my', y + 'px')
      hero.style.setProperty('--scroll', Math.min(scrollY, innerHeight) + 'px')
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    draw()
    window.addEventListener('scroll', update, options)
    if (fine) {
      hero.addEventListener('pointermove', e => {
        x = (e.clientX / innerWidth - .5) * 30
        y = (e.clientY / innerHeight - .5) * 18
        update()
      }, options)
      hero.addEventListener('pointerleave', () => { x = y = 0; update() }, options)
    }
    return () => {
      controller.abort()
      cancelAnimationFrame(frame)
    }
  }, [reduced, paused])
  return reduced
}
