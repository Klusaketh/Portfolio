import { useEffect, useRef } from 'react'
import { profile } from '../data/portfolio.js'
import { asset, isSet } from '../lib/utils.js'

const WIDTH = 656
const LIFE = 2600 // ms before a painted spot fades back to black and white

// The black and white photo turns to colour wherever the pointer brushes over it.
export default function Portrait({ reduced }) {
  const canvas = useRef(null)
  const box = useRef(null)
  const hasPhoto = isSet(profile.photo)

  useEffect(() => {
    if (!hasPhoto || !isSet(profile.photoColor)) return
    const el = canvas.current
    const ctx = el.getContext('2d')
    const image = new Image()
    const brush = document.createElement('canvas')
    brush.width = brush.height = 256
    const b = brush.getContext('2d')
    const soft = b.createRadialGradient(128, 128, 0, 128, 128, 128)
    soft.addColorStop(0, '#000')
    soft.addColorStop(.45, '#000c')
    soft.addColorStop(1, '#0000')
    b.fillStyle = soft
    b.fillRect(0, 0, 256, 256)

    let spots = [], frame = null, held = null, sweepStart = 0, ready = false
    function paint(x, y, now) {
      const end = spots.at(-1)
      if (end && Math.hypot(end.x - x, end.y - y) < 22) end.t = now
      else spots.push({ x, y, t: now })
      if (spots.length > 70) spots.shift()
    }
    function draw(now) {
      frame = null
      if (sweepStart) {
        const t = (now - sweepStart) / 2300
        if (t >= 1) sweepStart = 0
        else if (t > 0) {
          const e = t * t * (3 - 2 * t)
          paint(el.width * (.12 + .76 * e), el.height * (.8 - .55 * Math.sin(e * Math.PI)), now)
        }
      }
      if (held) paint(held.x, held.y, now)
      spots = spots.filter(s => now - s.t < LIFE)
      ctx.globalCompositeOperation = 'source-over'
      ctx.clearRect(0, 0, el.width, el.height)
      const size = el.width * .56
      for (const s of spots) {
        const age = (now - s.t) / LIFE
        ctx.globalAlpha = age < .45 ? 1 : 1 - (age - .45) / .55
        ctx.drawImage(brush, s.x - size / 2, s.y - size / 2, size, size)
      }
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-in'
      ctx.drawImage(image, 0, 0, el.width, el.height)
      if (spots.length || sweepStart) wake()
    }
    function wake() {
      if (ready) frame ??= requestAnimationFrame(draw)
    }
    function move(e) {
      const r = box.current.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
      if (x < 0 || x > 1 || y < 0 || y > 1) return leave()
      held = { x: x * el.width, y: y * el.height }
      wake()
    }
    function leave() { held = null }

    image.onload = () => {
      el.width = WIDTH
      el.height = Math.round(WIDTH * image.naturalHeight / image.naturalWidth)
      ready = true
      if (!reduced) sweepStart = performance.now() + 900
      wake()
    }
    image.src = asset(profile.photoColor)
    const hero = box.current.closest('.hero')
    const options = { passive: true }
    const outs = ['pointerleave', 'pointerup', 'pointercancel']
    hero.addEventListener('pointermove', move, options)
    hero.addEventListener('pointerdown', move, options)
    outs.forEach(name => hero.addEventListener(name, leave))
    return () => {
      image.onload = null
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerdown', move)
      outs.forEach(name => hero.removeEventListener(name, leave))
    }
  }, [reduced, hasPhoto])

  return (
    <div className="portrait" ref={box}>
      <img src={asset(hasPhoto ? profile.photo : 'me.svg')} alt={hasPhoto ? 'Portrait of ' + profile.displayName : ''}
        width="1312" height="1199" draggable="false" fetchPriority="high" />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  )
}
