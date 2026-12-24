import { useEffect, useRef } from 'react'

const COUNT = 10
const PULL = 24 // how far past its full length the cord goes before the light switches
const LIMIT = 52

/**
 * A lamp cord made of points joined by fixed lengths (Verlet integration).
 * Drag the wooden end down, click it, or press Enter on it to switch the theme.
 */
export default function PullCord({ theme, onPull, reduced }) {
  const root = useRef(null)
  const strand = useRef(null)
  const shade = useRef(null)
  const bob = useRef(null)
  const cord = useRef(null)
  const pull = useRef(onPull)
  pull.current = onPull

  useEffect(() => {
    const anchor = { x: root.current.clientWidth - 30, y: -6 }
    let length, points, frame = null, last = 0, spare = 0, quiet = 0
    let grip = null

    function reset() {
      length = root.current.clientHeight
      points = Array.from({ length: COUNT }, (_, i) => {
        const y = anchor.y + length * i / (COUNT - 1)
        return { x: anchor.x, y, px: anchor.x, py: y }
      })
      draw()
    }
    function step() {
      const link = length / (COUNT - 1)
      let motion = 0
      for (let i = 1; i < COUNT; i++) {
        const p = points[i]
        const vx = (p.x - p.px) * .982, vy = (p.y - p.py) * .982
        motion += Math.abs(vx) + Math.abs(vy)
        p.px = p.x
        p.py = p.y
        p.x += vx
        p.y += vy + .62
      }
      const end = points[COUNT - 1]
      for (let k = 0; k < 22; k++) {
        if (grip) { end.x = grip.x; end.y = grip.y }
        for (let i = 1; i < COUNT; i++) {
          const a = points[i - 1], b = points[i]
          const dx = b.x - a.x, dy = b.y - a.y
          const d = Math.hypot(dx, dy) || 1
          // The cord gives a little while it is being pulled.
          const rest = grip ? Math.max(link, Math.hypot(grip.x - anchor.x, grip.y - anchor.y) / (COUNT - 1)) : link
          if (d <= rest && grip) continue
          const move = (d - rest) / d
          const share = i === 1 ? 0 : .5
          a.x += dx * move * share
          a.y += dy * move * share
          b.x -= dx * move * (1 - share)
          b.y -= dy * move * (1 - share)
        }
      }
      quiet = motion < .9 && !grip ? quiet + 1 : 0
    }
    function draw() {
      let d = 'M' + points[0].x + ' ' + points[0].y
      for (let i = 1; i < COUNT - 1; i++) {
        const p = points[i], n = points[i + 1]
        d += 'Q' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ' ' + ((p.x + n.x) / 2).toFixed(1) + ' ' + ((p.y + n.y) / 2).toFixed(1)
      }
      const a = points[COUNT - 2], b = points[COUNT - 1]
      d += 'L' + b.x.toFixed(1) + ' ' + b.y.toFixed(1)
      strand.current.setAttribute('d', d)
      shade.current.setAttribute('d', d)
      const angle = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI - 90
      bob.current.style.transform = 'translate(' + (b.x - 24).toFixed(1) + 'px,' + (b.y - 8).toFixed(1) + 'px) rotate(' + angle.toFixed(1) + 'deg)'
    }
    function tick(now) {
      frame = null
      // A fixed step keeps the swing the same on 60 Hz and 120 Hz screens.
      spare = Math.min(spare + now - (last || now - 16), 60)
      last = now
      while (spare >= 16) { step(); spare -= 16 }
      draw()
      if (quiet < 40) wake()
      else last = 0
    }
    function wake() {
      frame ??= requestAnimationFrame(tick)
    }

    cord.current = {
      tug() {
        if (reduced) return
        quiet = 0
        const end = points[COUNT - 1]
        end.px = end.x + 13
        end.py = end.y + 9
        points[5].px = points[5].x - 7
        wake()
      },
      grab(e) {
        const box = root.current.getBoundingClientRect()
        const start = { x: e.clientX, y: e.clientY }
        const end = points[COUNT - 1]
        const offset = { x: end.x - (e.clientX - box.left), y: end.y - (e.clientY - box.top) }
        let switched = false, moved = false
        const move = m => {
          if (Math.hypot(m.clientX - start.x, m.clientY - start.y) > 5) moved = true
          if (!moved || reduced) return
          let x = m.clientX - box.left + offset.x - anchor.x
          let y = m.clientY - box.top + offset.y - anchor.y
          const reach = Math.hypot(x, y)
          const most = length + LIMIT
          if (reach > most) { x *= most / reach; y *= most / reach }
          grip = { x: anchor.x + x, y: anchor.y + y }
          quiet = 0
          if (!switched && reach > length + PULL && y > 0) {
            switched = true
            pull.current()
          }
          wake()
        }
        const drop = () => {
          grip = null
          quiet = 0
          if (!reduced) wake()
          window.removeEventListener('pointermove', move)
          window.removeEventListener('pointerup', drop)
          window.removeEventListener('pointercancel', drop)
          // A real drag has been handled above, so ignore the click that follows it.
          cord.current.dragged = moved && !reduced
        }
        cord.current.dragged = false
        window.addEventListener('pointermove', move)
        window.addEventListener('pointerup', drop)
        window.addEventListener('pointercancel', drop)
      },
    }

    reset()
    // Start with a small swing so visitors notice the cord.
    if (!reduced) {
      points.forEach((p, i) => { p.px = p.x + i * .55 })
      wake()
    }
    const size = new ResizeObserver(() => {
      if (Math.abs(root.current.clientHeight - length) > 2) reset()
    })
    size.observe(root.current)
    return () => {
      size.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [reduced])

  return (
    <div className="cord" ref={root}>
      <svg aria-hidden="true">
        <path ref={shade} className="cord-shade" />
        <path ref={strand} className="cord-strand" />
      </svg>
      <button ref={bob} aria-label={theme === 'dark' ? 'Turn the lights on' : 'Turn the lights off'}
        title="Pull me" onPointerDown={e => { if (e.button === 0) cord.current.grab(e) }}
        onClick={e => {
          if (e.detail && cord.current.dragged) return
          cord.current.tug()
          onPull()
        }}>
        <svg viewBox="0 0 48 60" aria-hidden="true">
          <defs>
            <linearGradient id="wood" x2="1">
              <stop stopColor="var(--wood-1)" /><stop offset=".4" stopColor="var(--wood-2)" /><stop offset="1" stopColor="var(--wood-3)" />
            </linearGradient>
          </defs>
          <path d="M22 6h4l1 6c1 4 6 9 6 16 0 6-4 9-9 9s-9-3-9-9c0-7 5-12 6-16z" fill="url(#wood)" />
          <path d="M20 19c-2 3-3 6-3 9" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}
