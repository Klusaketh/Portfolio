import { useEffect, useRef } from 'react'

/**
 * Lightweight particle network: nodes drift slowly, nearby nodes link with thin lines,
 * and nodes lean gently toward the cursor. Pauses when off-screen or the tab is hidden.
 * Not rendered at all when the visitor prefers reduced motion.
 */
export default function ParticleNetwork({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const ctx = canvas.getContext('2d', { alpha: true })
    const LINK = 130
    const LINK2 = LINK * LINK
    const MOUSE_R = 160
    let w = 0
    let h = 0
    let dpr = 1
    let nodes = []
    let raf = 0
    let visible = true
    let colors = { node: '34,211,238', line: '20,184,166' }
    const mouse = { x: -9999, y: -9999 }

    const readColors = () => {
      const s = getComputedStyle(document.documentElement)
      const c = s.getPropertyValue('--cyan').trim().split(/\s+/).join(',')
      const t = s.getPropertyValue('--teal').trim().split(/\s+/).join(',')
      colors = { node: c || colors.node, line: t || colors.line }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const target = Math.max(24, Math.min(80, Math.round((w * h) / 15000)))
      // Keep existing nodes where possible so a resize does not "reset" the scene.
      nodes = nodes.filter((n) => n.x < w && n.y < h).slice(0, target)
      while (nodes.length < target) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 1.4 + 1,
        })
      }
    }

    const step = () => {
      ctx.clearRect(0, 0, w, h)
      for (const n of nodes) {
        // gentle pull toward the cursor
        const dx = mouse.x - n.x
        const dy = mouse.y - n.y
        const d2 = dx * dx + dy * dy
        if (d2 < MOUSE_R * MOUSE_R) {
          n.x += dx * 0.004
          n.y += dy * 0.004
        }
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > w) n.vx *= -1
        if (n.y < 0 || n.y > h) n.vy *= -1
      }

      ctx.lineWidth = 0.8
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < LINK2) {
            const alpha = (1 - d2 / LINK2) * 0.35
            ctx.strokeStyle = `rgba(${colors.line},${alpha.toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
        // link to the cursor
        const mdx = a.x - mouse.x
        const mdy = a.y - mouse.y
        const md2 = mdx * mdx + mdy * mdy
        if (md2 < MOUSE_R * MOUSE_R) {
          ctx.strokeStyle = `rgba(${colors.node},${((1 - md2 / (MOUSE_R * MOUSE_R)) * 0.45).toFixed(3)})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.stroke()
        }
      }

      ctx.fillStyle = `rgba(${colors.node},0.75)`
      for (const n of nodes) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = () => {
      step()
      raf = requestAnimationFrame(loop)
    }
    let start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    readColors()
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      visible ? start() : stop()
    })
    io.observe(canvas)
    const mo = new MutationObserver(readColors)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    const host = canvas.parentElement
    host.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)

    // Draw one still frame right away, then start animating once the page is idle,
    // so the network never competes with the first paint.
    let ready = false
    const begin = () => {
      ready = true
      start()
    }
    const startGate = start
    start = () => ready && startGate()
    step()
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(begin, { timeout: 2500 })
      : window.setTimeout(begin, 1200)

    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      window.clearTimeout(idle)
      stop()
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none ${className}`} />
}
