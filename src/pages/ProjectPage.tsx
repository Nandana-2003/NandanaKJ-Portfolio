import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, ListChecks, Target, Trophy, UserCog, Lightbulb } from 'lucide-react'
import { PROJECTS } from '../data'
import { Reveal, Shot, projectIndex } from '../ui'
import NotFound from './NotFound'

const Block = ({ icon: Icon, title, children }: { icon: typeof Target; title: string; children: React.ReactNode }) => (
  <Reveal>
    <div className="glass rounded-2xl p-6">
      <h2 className="mb-4 flex items-center gap-3 text-lg font-semibold"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet/30 to-neon/30 text-lav"><Icon size={18} /></span>{title}</h2>
      {children}
    </div>
  </Reveal>
)
const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-2.5">{items.map((t, i) => <li key={i} className="just flex gap-3 leading-relaxed text-mute"><CheckCircle2 size={16} className="mt-1 shrink-0 text-neon" />{t}</li>)}</ul>
)

export default function ProjectPage() {
  const { slug = '' } = useParams()
  const i = projectIndex(slug)
  if (i < 0) return <NotFound />
  const p = PROJECTS[i], next = PROJECTS[(i + 1) % PROJECTS.length]
  return (
    <article className="mx-auto max-w-5xl px-5 pb-20 pt-28 sm:px-8">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-lav"><ArrowLeft size={16} /> Back to portfolio</Link>
      <header className="mt-6">
        <span className="chip">{p.category}</span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl"><span className="grad-text">{p.title}</span></h1>
        <p className="just mt-4 max-w-2xl text-mute">{p.short}</p>
        <div className="mt-5 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
      </header>
      <div className="group mt-8"><Shot src={p.screenshots[0]} label={p.title} /></div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <Block icon={Target} title="Problem statement"><p className="just leading-relaxed text-mute">{p.problem}</p></Block>
        <Block icon={Lightbulb} title="Solution"><p className="just leading-relaxed text-mute">{p.solution}</p></Block>
        <Block icon={Layers} title="Architecture">
          <ol className="space-y-2">{p.architecture.map((a, n) => <li key={n} className="flex items-center gap-3 text-mute"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet/30 text-xs font-bold text-fg">{n + 1}</span>{a}</li>)}</ol>
        </Block>
        <Block icon={UserCog} title="My responsibilities"><List items={p.responsibilities} /></Block>
        <Block icon={ListChecks} title="Key features"><List items={p.features} /></Block>
        <Block icon={Trophy} title="Results"><List items={p.results} /></Block>
      </div>
      <Reveal className="mt-8">
        <h2 className="mb-4 text-lg font-semibold">Screenshots</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {(p.screenshots.length ? p.screenshots : ['', '']).map((s, n) => <div key={n} className="group"><Shot src={s || undefined} label={`${p.title} ${n + 1}`} idx={n + 1} /></div>)}
        </div>
      </Reveal>
      <Link to={`/projects/${next.slug}`} className="glass glow mt-12 flex items-center justify-between gap-4 rounded-2xl p-5">
        <span><span className="block text-xs uppercase tracking-widest text-lav">Next project</span><span className="font-semibold">{next.title}</span></span>
        <ArrowRight />
      </Link>
    </article>
  )
}
