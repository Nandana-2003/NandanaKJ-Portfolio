import { Github, Linkedin, Mail } from 'lucide-react'
import { CONFIG } from '../data'

export default function Footer() {
  const l = 'rounded-full p-2.5 text-fg/70 transition hover:bg-card/10 hover:text-fg'
  return (
    <footer className="border-t border-card/10 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-sm text-mute sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} {CONFIG.name}. All rights reserved.</p>
        <div className="flex gap-1">
          <a className={l} href={CONFIG.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a className={l} href={CONFIG.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a className={l} href={`mailto:${CONFIG.email}`} aria-label="Email"><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  )
}
