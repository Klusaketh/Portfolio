import { useEffect, useRef } from 'react'

const COUNT = 10
const PULL = 24 // how far past its full length the cord goes before advancing one colour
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
        const vx = (p.x - p.px) * .966, vy = (p.y - p.py) * .966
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

    let release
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
        if (!e.isPrimary || release) return
        const button = e.currentTarget
        button.setPointerCapture(e.pointerId)
        const start = { x: e.clientX, y: e.clientY }
        const end = points[COUNT - 1]
        const origin = { x: end.x, y: end.y }
        let switched = false
        cord.current.dragged = false
        const move = m => {
          if (m.pointerId !== e.pointerId) return
          const dx = m.clientX - start.x, dy = m.clientY - start.y
          if (Math.hypot(dx, dy) > 5) cord.current.dragged = true
          // Only a downward pull counts. Keep the threshold active with reduced motion.
          if (!switched && dy >= PULL) {
            switched = true
            pull.current()
          }
          if (reduced || !cord.current.dragged) return
          const x = origin.x + dx - anchor.x
          const y = Math.max(0, origin.y + dy - anchor.y)
          const scale = Math.min(1, (length + LIMIT) / (Math.hypot(x, y) || 1))
          grip = { x: anchor.x + x * scale, y: anchor.y + y * scale }
          quiet = 0
          wake()
        }
        release = event => {
          if (event && event.pointerId !== e.pointerId) return
          if (event?.type === 'pointerup') move(event)
          grip = null
          quiet = 0
          if (!reduced && event) wake()
          button.removeEventListener('pointermove', move)
          button.removeEventListener('pointerup', release)
          button.removeEventListener('pointercancel', release)
          button.removeEventListener('lostpointercapture', release)
          release = null
        }
        button.addEventListener('pointermove', move)
        button.addEventListener('pointerup', release)
        button.addEventListener('pointercancel', release)
        button.addEventListener('lostpointercapture', release)
      },
    }

    reset()
    // Start with a small swing so visitors notice the cord.
    if (!reduced) {
      points.forEach((p, i) => { p.px = p.x + i * .22 })
      wake()
    }
    const size = new ResizeObserver(() => {
      if (Math.abs(root.current.clientHeight - length) > 2) reset()
    })
    size.observe(root.current)
    return () => {
      release?.()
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
      <button ref={bob} aria-label={'Pull or tap for next colour, current theme ' + theme}
        title="Pull for the next colour" onPointerDown={e => { if (e.button === 0) cord.current.grab(e) }}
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
