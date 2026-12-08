import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BrainCircuit, Briefcase, Code2, Container, Database, Globe, ClipboardCheck, GraduationCap, MapPin, Send, Server, CheckCircle2, Github, Linkedin, Mail } from 'lucide-react'
import { CONFIG, EDUCATION, EXPERIENCE, PROJECTS, SKILLS, STATS, Project } from '../data'
import { Counter, Reveal, Section, SectionTitle, scrollMemo } from '../ui'

const ICONS = { code: Code2, server: Server, db: Database, brain: BrainCircuit, tools: Container, web: Globe, check: ClipboardCheck }

function About() {
  return (
    <Section id="about">
      <SectionTitle kicker="About" title="Building reliable software and intelligent systems" />
      <div className="grid items-center gap-10 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="glass glow relative overflow-hidden rounded-3xl p-8">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet/30 blur-3xl" />
            <div className="relative mx-auto mb-8 mt-1 h-48 w-40 sm:h-56 sm:w-44">
              <div className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-3xl bg-gradient-to-br from-violet to-neon" aria-hidden />
              <img src="./nandana.jpg" alt="Nandana K J" loading="lazy" decoding="async" className="relative h-full w-full rounded-3xl object-cover object-top" />
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold">Nandana K J</h3>
              <p className="mt-1 text-sm text-mute">Software Engineer</p>
              <p className="text-sm font-medium text-lav">ProbeStone Technologies Pvt. Ltd.</p>
            </div>
            <ul className="mx-auto mt-6 w-fit max-w-full space-y-3 text-sm">
              <li className="flex items-center gap-3"><MapPin size={16} className="shrink-0 text-lav" /> {CONFIG.location}</li>
              <li className="flex items-center gap-3"><Briefcase size={16} className="shrink-0 text-lav" /> 3+ years of experience</li>
              <li className="flex items-center gap-3"><BrainCircuit size={16} className="shrink-0 text-lav" /> Backend · Frontend · AI/ML Development</li>
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="space-y-5 text-[1.0625rem] leading-8 text-mute just lg:col-span-3">
          <p>I am a Software Engineer at ProbeStone Technologies, Thrissur, Kerala, with over three years of experience developing and maintaining production web applications. My technical expertise includes Python, Django, PHP, MySQL, React, and Tailwind CSS.</p>
          <p>My work spans backend development, database design, REST API development, and responsive user interface implementation. I also have hands-on experience developing, training, and evaluating computer vision models using TensorFlow, Keras, and OpenCV, and integrating AI capabilities into web applications through containerised services.</p>
          <p>I focus on developing secure, reliable, and maintainable software solutions, with an emphasis on performance, clean architecture, and practical problem-solving. I enjoy transforming complex business requirements into efficient applications that deliver real-world value.</p>
        </Reveal>
      </div>
    </Section>
  )
}

function Experience() {
  const e = EXPERIENCE
  return (
    <Section id="experience">
      <SectionTitle kicker="Experience" title="Professional experience" />
      <Reveal>
        <div className="glass grid gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-12">
          <div className="lg:border-r lg:border-card/10 lg:pr-10">
            <h3 className="text-2xl font-bold leading-tight">{e.role}</h3>
            <p className="mt-1 font-semibold text-lav">{e.company}</p>
            <p className="mt-4 text-sm font-medium">{e.period}</p>
            <p className="text-sm text-mute">{e.place}</p>
            <div className="mt-5 flex flex-wrap gap-2">{e.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          </div>
          <ul className="space-y-4">
            {e.points.map((p, i) => <li key={i} className="flex gap-3 leading-relaxed text-fg/80"><CheckCircle2 size={18} className="mt-1 shrink-0 text-neon" /><span className="just">{p}</span></li>)}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills">
      <SectionTitle kicker="Skills" title="Technical skills" sub="Technologies and tools I work with to build web applications, develop backend solutions, and create AI-powered systems." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((s, i) => {
          const Icon = ICONS[s.icon as keyof typeof ICONS]
          return (
            <Reveal key={s.title} delay={i * 0.07}>
              <div className="glass glow h-full rounded-2xl p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet/30 to-neon/30 text-lav"><Icon size={22} /></div>
                <h3 className="font-semibold">{s.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">{s.items.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

function Card({ p }: { p: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: React.PointerEvent) => {
    const n = ref.current
    if (!n) return
    const r = n.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    n.style.setProperty('--mx', `${x * 100}%`); n.style.setProperty('--my', `${y * 100}%`)
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) n.style.transform = `rotateY(${(x - 0.5) * 12}deg) rotateX(${(0.5 - y) * 12}deg)`
  }
  const leave = () => { if (ref.current) ref.current.style.transform = '' }
  const parts = p.title.split(p.hl)
  return (
    <Link to={`/projects/${p.slug}`} onClick={() => { scrollMemo.y = scrollY }} onPointerMove={move} onPointerLeave={leave} className="pj group block h-full">
      <div ref={ref} className="pj-in flex h-full flex-col p-6">
        <div><span className="chip">{p.category}</span></div>
        <h3 className="mt-5 text-2xl font-bold leading-tight">{parts[0]}<span className="grad-text">{p.hl}</span>{parts.slice(1).join(p.hl)}</h3>
        <p className="just mt-3 flex-1 leading-relaxed text-mute">{p.short}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">{p.tags.slice(0, 4).map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <span className="inline-flex items-center gap-1 pt-5 text-sm font-semibold text-lav">View case study</span>
      </div>
    </Link>
  )
}

function Projects() {
  const [cat, setCat] = useState<'All' | 'Web' | 'AI/ML'>('All')
  const list = PROJECTS.filter((p) => cat === 'All' || p.category === cat)
  return (
    <Section id="projects">
      <SectionTitle kicker="Projects" title="Selected projects" sub="Explore a selection of my projects, showcasing my technical expertise, development experience, and practical problem-solving." />
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {(['All', 'Web', 'AI/ML'] as const).map((c) => (
          <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${cat === c ? 'bg-gradient-to-r from-violet to-neon text-white shadow-lg' : 'glass text-fg/80'}`}>{c}</button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 [perspective:1000px] md:gap-6">{list.map((p) => <Reveal key={p.slug} className="h-full"><Card p={p} /></Reveal>)}</div>
    </Section>
  )
}

function Achievements() {
  return (
    <Section id="achievements">
      <div className="glass rounded-3xl p-6 sm:p-10">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <p className="grad-text text-4xl font-extrabold sm:text-5xl"><Counter to={s.to} suffix={s.suffix} /></p>
              <p className="mt-2 text-xs text-mute sm:text-sm">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education">
      <SectionTitle kicker="Education" title="Education" />
      <div className="grid gap-5 md:grid-cols-2">
        {EDUCATION.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.1}>
            <div className="glass glow flex h-full gap-4 rounded-2xl p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet/30 to-neon/30 text-lav"><GraduationCap size={22} /></div>
              <div><h3 className="font-semibold">{e.degree}</h3><p className="text-lav">{e.school}</p><p className="mt-1 text-sm text-mute">{e.note}</p></div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

type Errors = Partial<Record<'name' | 'email' | 'message', string>>
function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const [err, setErr] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e: Errors = {}
    if (f.name.trim().length < 2) e.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Please enter a valid email address.'
    if (f.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
    setErr(e)
    if (Object.keys(e).length) return
    setState('sending')
    // No backend: opens the visitor's mail client with the message pre-filled. Swap for Formspree/EmailJS/your API if desired.
    setTimeout(() => {
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.name)}&body=${encodeURIComponent(f.message + '\n\n— ' + f.name + ' (' + f.email + ')')}`
      setState('sent')
    }, 600)
  }
  const field = 'mt-2 w-full rounded-xl border border-card/15 bg-card/5 px-4 py-3 text-base outline-none transition placeholder:text-mute/60 focus:border-violet focus:ring-2 focus:ring-violet/40'
  const links = [[Mail, `mailto:${CONFIG.email}`, CONFIG.email], [Linkedin, CONFIG.linkedin, 'LinkedIn'], [Github, CONFIG.github, 'GitHub']] as const

  return (
    <Section id="contact">
      <SectionTitle kicker="Contact" title="Let’s work together" sub="I am open to software engineering opportunities and professional collaborations. Feel free to reach out by email to discuss potential opportunities." />
      <div className="grid gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="flex flex-nowrap items-center gap-4">
            {links.map(([Icon, href, label]) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label === CONFIG.email ? 'Email' : label} title={label}
                className="glass glow flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet/30 to-neon/30 text-lav">
                <Icon size={24} />
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-3">
          <form onSubmit={submit} noValidate className="glass space-y-5 rounded-3xl p-6 sm:p-8">
            {(['name', 'email', 'message'] as const).map((k) => (
              <div key={k}>
                <label htmlFor={k} className="text-sm font-medium capitalize">{k}</label>
                {k === 'message'
                  ? <textarea id={k} rows={5} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className={field} aria-invalid={!!err[k]} aria-describedby={`${k}-e`} placeholder="Tell me about your project or role" />
                  : <input id={k} type={k === 'email' ? 'email' : 'text'} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className={field} aria-invalid={!!err[k]} aria-describedby={`${k}-e`} placeholder={k === 'email' ? 'you@company.com' : 'Your name'} autoComplete={k} />}
                <p id={`${k}-e`} role="alert" className="mt-1 min-h-[1rem] text-xs text-rose-400">{err[k]}</p>
              </div>
            ))}
            <button type="submit" disabled={state === 'sending'} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
              {state === 'sending' ? 'Opening mail app…' : <>Send message <Send size={16} /></>}
            </button>
            <p aria-live="polite" className="min-h-[1.25rem] text-sm text-emerald-400">
              {state === 'sent' && <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} /> Your mail app should open with the message ready to send.</span>}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}

export default function Below() {
  return <><About /><Experience /><Skills /><Projects /><Achievements /><Education /><Contact /></>
}