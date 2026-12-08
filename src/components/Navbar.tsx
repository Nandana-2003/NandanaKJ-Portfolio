import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react'
import { CONFIG, NAV } from '../data'
import { scrollMemo, scrollToId } from '../ui'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const nav = useNavigate()
  const { pathname } = useLocation()

  const go = (id: string) => {
    setOpen(false)
    if (pathname !== '/') { scrollMemo.y = 0; nav('/'); setTimeout(() => scrollToId(id), 450) } else scrollToId(id)
  }
  const links = NAV.map(([id, label]) => (
    <button key={id} onClick={() => go(id)} className="rounded-full px-3 py-2 text-sm font-medium text-fg/75 transition hover:bg-card/10 hover:text-fg">{label}</button>
  ))

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6">
      <div className="glass nav-glass mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-full px-4 py-2 lg:px-6">
        <Link to="/" onClick={() => setOpen(false)} aria-label="Home" className="flex items-center gap-2 font-bold"><span className="grad-text text-lg">NK</span><span className="hidden text-sm text-fg/70 sm:inline">Nandana K J</span></Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">{links}</nav>
        <div className="flex items-center gap-2">
          <button onClick={() => go('contact')} className="btn-primary !min-h-0 !px-5 !py-2.5 hidden sm:inline-flex">Hire me</button>
          <button onClick={() => go('contact')} className="btn-primary !min-h-0 !p-2.5 sm:hidden" aria-label="Contact"><Mail size={18} /></button>
          <button className="btn-ghost !min-h-0 !p-2.5 lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav aria-label="Mobile" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="glass mt-2 grid grid-cols-2 gap-2 rounded-3xl bg-ink/90 p-4 lg:hidden">
            {NAV.map(([id, label]) => <button key={id} onClick={() => go(id)} className="btn-ghost !justify-start">{label}</button>)}
            <div className="col-span-2 mt-1 flex items-center justify-center gap-3 border-t border-card/10 pt-4">
              <a href={`mailto:${CONFIG.email}`} aria-label="Email" className="btn-ghost !min-h-0 !p-3.5"><Mail size={20} /></a>
              <a href={CONFIG.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn-ghost !min-h-0 !p-3.5"><Linkedin size={20} /></a>
              <a href={CONFIG.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn-ghost !min-h-0 !p-3.5"><Github size={20} /></a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}