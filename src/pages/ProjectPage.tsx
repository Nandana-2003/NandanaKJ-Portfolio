import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PROJECTS } from '../data'
import NotFound from './NotFound'

export default function ProjectPage() {
  const { slug = '' } = useParams()
  const i = PROJECTS.findIndex((p) => p.slug === slug)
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
      <div className="mt-10 max-w-3xl space-y-8">
        <section>
          <h2 className="mb-3 text-lg font-semibold">Problem</h2>
          <p className="just leading-8 text-mute">{p.problem}</p>
        </section>
        <section>
          <h2 className="mb-3 text-lg font-semibold">Solution</h2>
          <p className="just leading-8 text-mute">{p.solution}</p>
        </section>
      </div>
      <Link to={`/projects/${next.slug}`} className="glass glow mt-12 flex items-center justify-between gap-4 rounded-2xl p-5">
        <span><span className="block text-xs uppercase tracking-widest text-lav">Next project</span><span className="font-semibold">{next.title}</span></span>
        <ArrowRight />
      </Link>
    </article>
  )
}
