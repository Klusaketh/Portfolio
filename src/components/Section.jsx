import { m } from 'framer-motion'

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] },
}

// Section wrapper: anchor id, training-log label in mono, and a heading.
export default function Section({ meta, children, className = '' }) {
  return (
    <section id={meta.id} aria-labelledby={`${meta.id}-title`} className={`py-20 sm:py-28 ${className}`}>
      <div className="container-x">
        <m.div {...fadeUp} className="mb-10 sm:mb-12">
          <p className="font-mono text-sm text-teal">{meta.label}</p>
          <h2 id={`${meta.id}-title`} className="mt-2 text-3xl font-semibold sm:text-4xl">
            {meta.title}
          </h2>
        </m.div>
        {children}
      </div>
    </section>
  )
}
