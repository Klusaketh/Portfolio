import { useEffect } from 'react'

// Hero entrance, mouse + scroll parallax, custom cursor, magnetic buttons and project-card tilt.
// Everything is skipped for visitors who prefer reduced motion; the page is complete without it.
export function useInteractions() {
  useEffect(() => {
    const body = document.body
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine)').matches
    const cleanups = []
    const on = (el, ev, fn, opt) => {
      el.addEventListener(ev, fn, opt)
      cleanups.push(() => el.removeEventListener(ev, fn, opt))
    }
    let rafs = []

    // Entrance
    const start = () => body.classList.add('is-loaded')
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => requestAnimationFrame(start))
    const t = setTimeout(start, 900)
    cleanups.push(() => clearTimeout(t))

    const hero = document.querySelector('.hero')
    if (!reduce && hero) {
      // Parallax: the giant word and the person move in opposite directions
      const layers = [...document.querySelectorAll('[data-depth]')]
      let tx = 0, ty = 0, cx = 0, cy = 0
      if (fine) {
        on(hero, 'pointermove', (e) => {
          tx = e.clientX - window.innerWidth / 2
          ty = e.clientY - window.innerHeight / 2
        })
        on(hero, 'pointerleave', () => { tx = 0; ty = 0 })
      }
      const tick = () => {
        cx += (tx - cx) * 0.08
        cy += (ty - cy) * 0.08
        const h = hero.offsetHeight
        const sy = window.scrollY
        if (sy < h) {
          layers.forEach((el) => {
            const d = parseFloat(el.dataset.depth)
            const s = parseFloat(el.dataset.scroll || 0)
            el.style.transform = `translateX(-50%) translate(${cx * d}px, ${cy * d + sy * s}px)`
          })
        }
        rafs[0] = requestAnimationFrame(tick)
      }
      tick()
    }

    if (fine && !reduce) {
      // Cursor
      const dot = document.querySelector('.cursor')
      const ring = document.querySelector('.cursor-ring')
      let mx = -100, my = -100, rx = -100, ry = -100
      on(window, 'pointermove', (e) => {
        mx = e.clientX
        my = e.clientY
        body.classList.add('has-cursor')
      })
      on(document, 'pointerleave', () => body.classList.remove('has-cursor'))
      on(document, 'pointerover', (e) => ring.classList.toggle('is-link', !!e.target.closest('a, button')))
      const follow = () => {
        rx += (mx - rx) * 0.18
        ry += (my - ry) * 0.18
        dot.style.transform = `translate(${mx}px, ${my}px)`
        ring.style.transform = `translate(${rx}px, ${ry}px)`
        rafs[1] = requestAnimationFrame(follow)
      }
      follow()

      // Magnetic buttons
      document.querySelectorAll('.magnetic').forEach((el) => {
        on(el, 'pointermove', (e) => {
          const r = el.getBoundingClientRect()
          el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.25}px, ${(e.clientY - (r.top + r.height / 2)) * 0.35}px)`
        })
        on(el, 'pointerleave', () => { el.style.transform = '' })
      })
    }

    // Project cards: spotlight + tilt
    document.querySelectorAll('.work-card').forEach((card) => {
      const inner = card.querySelector('.work-inner')
      const thumb = card.querySelector('.work-thumb')
      on(card, 'pointermove', (e) => {
        const r = thumb.getBoundingClientRect()
        thumb.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
        thumb.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
        if (fine && !reduce) {
          const c = inner.getBoundingClientRect()
          const px = (e.clientX - c.left) / c.width
          const py = (e.clientY - c.top) / c.height
          inner.style.transform = `rotateX(${(0.5 - py) * 4}deg) rotateY(${(px - 0.5) * 6}deg)`
        }
      })
      on(card, 'pointerleave', () => { inner.style.transform = '' })
    })

    return () => {
      rafs.forEach((id) => cancelAnimationFrame(id))
      cleanups.forEach((fn) => fn())
    }
  }, [])
}
