import { motion } from 'framer-motion'
import { ArrowRight, Github, Linkedin } from 'lucide-react'
import { CONFIG, STATS } from '../data'
import { Counter, scrollToId } from '../ui'

const up = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay: 1.1 + d, duration: 0.6, ease: 'easeOut' as const } })

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center px-5 pb-16 pt-28 sm:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
          <motion.h1 {...up(0.1)} className="font-display whitespace-nowrap text-[clamp(1.6rem,8.5vw,4.75rem)] font-extrabold leading-[1.1] tracking-tight">
            <span className="grad-text">{CONFIG.name}</span>
          </motion.h1>
          <motion.p {...up(0.2)} className="mt-3 text-lg font-bold text-fg sm:text-2xl">Software Engineer</motion.p>
          <motion.p {...up(0.25)} className="mt-1 text-sm font-semibold text-lav sm:text-lg">Python · Django · React · Tailwind CSS · AI &amp; Computer Vision</motion.p>
          <motion.p {...up(0.3)} className="just mx-auto mt-4 max-w-xl leading-relaxed text-mute lg:mx-0">I am a Software Engineer with over three years of experience developing web applications, building backend systems, and creating responsive user interfaces. My expertise includes Python, Django, React, and database technologies, along with hands-on experience in AI model development and computer vision integration. I focus on building efficient, reliable, and user-friendly software solutions.</motion.p>
          <motion.div {...up(0.4)} className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <button onClick={() => scrollToId('projects')} className="btn-primary">Explore My Work <ArrowRight size={16} /></button>
            <a href={CONFIG.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn-ghost !px-3.5"><Github size={18} /></a>
            <a href={CONFIG.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn-ghost !px-3.5"><Linkedin size={18} /></a>
          </motion.div>
          <motion.div {...up(0.5)} className="mt-10 grid grid-cols-3 gap-4 border-t border-card/10 pt-6">
            {STATS.slice(0, 3).map((s) => (
              <div key={s.label}><p className="font-display text-2xl font-extrabold grad-text sm:text-3xl"><Counter to={s.to} suffix={s.suffix} /></p><p className="mt-1 text-[11px] leading-snug text-mute sm:text-xs">{s.label}</p></div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}