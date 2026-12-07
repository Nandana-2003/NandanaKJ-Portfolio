import { ReactNode, useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { PROJECTS } from './data'

export const scrollMemo = { y: 0 } // home scroll position, restored when coming back from a project

export function scrollToId(id: string) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

export const Reveal = ({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, ease: 'easeOut', delay }}>
    {children}
  </motion.div>
)

export function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mb-8 max-w-2xl md:mb-12">
      <Reveal><p className="text-xs font-semibold uppercase tracking-[0.25em] text-lav">{kicker}</p></Reveal>
      <h2 className="mt-3 flex flex-wrap gap-x-[0.28em] text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl" aria-label={title}>
        {title.split(' ').map((w, i) => (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-2 leading-[1.15]">
            <motion.span className="inline-block" initial={{ y: '110%', rotate: 6 }} whileInView={{ y: 0, rotate: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ type: 'spring', stiffness: 90, damping: 16, delay: i * 0.07 }}>{w}</motion.span>
          </span>
        ))}
      </h2>
      {sub && <Reveal delay={0.2}><p className="mt-4 leading-relaxed text-mute">{sub}</p></Reveal>}
    </div>
  )
}

export const Section = ({ id, children }: { id: string; children: ReactNode }) => (
  <section id={id} className="scroll-mt-20 py-12 md:py-20">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
  </section>
)

export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{v}{suffix}</span>
}

/** Screenshot slot: shows /public/screenshots/<file> when provided, otherwise a tidy placeholder. */
export function Shot({ src, label, idx = 0 }: { src?: string; label: string; idx?: number }) {
  const [bad, setBad] = useState(false)
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-card/10 bg-deep">
      {src && !bad ? (
        <img src={src} alt={label} onError={() => setBad(true)} loading="lazy" decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110" />
      ) : (
        <div className="h-full w-full transition-transform duration-700 group-hover:scale-110"
          style={{ background: `linear-gradient(${135 + idx * 40}deg,rgb(139 92 246/.35),rgb(59 130 246/.25) 60%,rgb(var(--bg2)))` }}>
          <div className="absolute inset-x-4 top-3 flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-fg/30" />)}</div>
          <div className="absolute inset-x-4 top-10 space-y-2">
            {[70, 45, 85, 55].map((w, i) => <div key={i} className="h-2 rounded bg-fg/15" style={{ width: `${w}%` }} />)}
          </div>
          <span className="absolute bottom-3 left-4 right-4 truncate text-[11px] text-fg/60">Screenshot placeholder · {label}</span>
        </div>
      )}
    </div>
  )
}

export const projectIndex = (slug: string) => PROJECTS.findIndex((p) => p.slug === slug)
