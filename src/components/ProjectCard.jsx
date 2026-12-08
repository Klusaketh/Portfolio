import { useMemo, useRef, useState } from 'react'
import { m, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { asset, external, isSet } from '../lib/utils.js'
import { ExternalIcon, GitHubIcon } from './Icons.jsx'
import { fadeUp } from './Section.jsx'

// Seeded random so each project's placeholder graph is stable between renders.
function seeded(str) {
  let s = 0
  for (const ch of str) s = (s * 31 + ch.charCodeAt(0)) % 2147483647
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

function Placeholder({ title }) {
  const { nodes, edges } = useMemo(() => {
    const r = seeded(title)
    const pts = Array.from({ length: 9 }, () => ({ x: 30 + r() * 340, y: 24 + r() * 160 }))
    const es = []
    pts.forEach((a, i) => {
      pts.slice(i + 1).forEach((b, j) => {
        if (Math.hypot(a.x - b.x, a.y - b.y) < 150) es.push([i, i + 1 + j])
      })
    })
    return { nodes: pts, edges: es }
  }, [title])

  const initials = title
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

  return (
    <div className="relative h-full w-full bg-[linear-gradient(135deg,rgb(var(--teal)/0.16),rgb(var(--violet)/0.18))]">
      <div className="absolute inset-0 bg-[linear-gradient(rgb(var(--line)/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--line)/0.05)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {edges.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="rgb(var(--cyan))"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        ))}
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={i % 3 === 0 ? 4 : 2.6} fill={i % 3 === 0 ? 'rgb(var(--violet))' : 'rgb(var(--cyan))'} />
        ))}
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="text-gradient font-display text-5xl font-bold drop-shadow-sm">{initials}</span>
      </div>
      <span className="absolute bottom-3 left-4 font-mono text-[11.5px] text-muted">screenshot coming soon</span>
    </div>
  )
}

export default function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [canTilt] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const [imgOk, setImgOk] = useState(true)

  const onMove = (e) => {
    if (reduce || !canTilt || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    rx.set(-py * 5)
    ry.set(px * 6)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  const steps = [
    ['Problem', project.problem],
    ['Approach', project.approach],
    ['Result', project.result],
  ].filter(([, v]) => isSet(v))

  const hasImage = isSet(project.image) && imgOk

  return (
    <m.article {...fadeUp} transition={{ ...fadeUp.transition, delay: (index % 2) * 0.08 }} style={{ perspective: 1000 }}>
      <m.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry }}
        className="card glow flex h-full flex-col overflow-hidden"
      >
        <div className="relative aspect-[16/9] overflow-hidden border-b hairline">
          {hasImage ? (
            <img
              src={asset(project.image)}
              alt={`Screenshot of ${project.title}`}
              loading="lazy"
              decoding="async"
              width="1280"
              height="720"
              onError={() => setImgOk(false)}
              className="h-full w-full object-cover"
            />
          ) : (
            <Placeholder title={project.title} />
          )}
          {isSet(project.badge) && (
            <span className="absolute left-3 top-3 rounded-full bg-bg/80 px-3 py-1 font-mono text-[12px] text-ink backdrop-blur">
              {project.badge === 'Live' && <span className="pulse-dot mr-2 !h-1.5 !w-1.5 align-middle" aria-hidden="true" />}
              {project.badge}
            </span>
          )}
          <span className="absolute right-3 top-3 rounded-full bg-bg/70 px-2.5 py-1 font-mono text-[12px] text-muted backdrop-blur">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="text-xl font-semibold sm:text-[22px]">{project.title}</h3>
          {isSet(project.subtitle) && <p className="mt-1 font-mono text-[13px] text-muted">{project.subtitle}</p>}

          {steps.length > 0 && (
            <ol className="relative mt-5 space-y-4 border-l hairline pl-5">
              {steps.map(([label, text]) => (
                <li key={label} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-cyan ring-4 ring-surface" aria-hidden="true" />
                  <p className="font-mono text-[12px] uppercase tracking-wider text-teal">{label}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink/90">{text}</p>
                </li>
              ))}
            </ol>
          )}

          {isSet(project.myRole) && (
            <p className="mt-5 rounded-xl bg-ink/[0.04] px-4 py-3 text-[14.5px] leading-relaxed">
              <span className="font-mono text-[12px] uppercase tracking-wider text-violet">My role </span>
              <span className="text-ink/90">{project.myRole}</span>
            </p>
          )}

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>

          {(isSet(project.github) || isSet(project.live)) && (
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              {isSet(project.live) && (
                <a href={project.live} {...external} className="btn-primary h-10 min-h-[44px] px-4 text-sm">
                  <ExternalIcon width={16} height={16} /> Live demo
                  <span className="sr-only"> of {project.title} (opens in a new tab)</span>
                </a>
              )}
              {isSet(project.github) && (
                <a href={project.github} {...external} className="btn-ghost h-10 min-h-[44px] px-4 text-sm">
                  <GitHubIcon width={16} height={16} /> Code
                  <span className="sr-only"> for {project.title} on GitHub (opens in a new tab)</span>
                </a>
              )}
            </div>
          )}
        </div>
      </m.div>
    </m.article>
  )
}
