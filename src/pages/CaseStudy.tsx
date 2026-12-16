import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { projects } from '../data/content'
import { Reveal, img } from '../components/util'

const toc = [['overview', 'Overview'], ['problem', 'Problem'], ['goals', 'Goals'], ['research', 'Research'], ['process', 'Process'], ['decisions', 'Key decisions'], ['solution', 'Final solution'], ['impact', 'Impact'], ['learnings', 'Learnings']]

export default function CaseStudy() {
  const { slug } = useParams()
  const i = projects.findIndex((p) => p.slug === slug)
  const [active, setActive] = useState('overview')
  useEffect(() => {
    window.scrollTo(0, 0)
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-30% 0px -60% 0px' })
    toc.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [slug])
  if (i < 0) return <Navigate to="/" replace />
  const p = projects[i], c = p.caseStudy, next = projects[(i + 1) % projects.length]
  const H = ({ id, children }: { id: string; children: string }) => <h2 id={id} className="scroll-mt-24 text-2xl font-semibold sm:text-3xl">{children}</h2>
  const List = ({ items }: { items: string[] }) => <ul className="mt-3 list-inside list-disc space-y-2 text-lg">{items.map((x) => <li key={x}>{x}</li>)}</ul>

  return (
    <main id="main" tabIndex={-1} className="wrap py-10 outline-none sm:py-14">
      <Link to="/" className="text-muted underline underline-offset-4">← All work</Link>
      <header className={`mt-6 rounded-4xl bg-${p.backdrop}-s p-8 sm:p-12`}>
        <div className="flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="pill bg-paper/70">{t}</span>)}</div>
        <h1 className="mt-4 text-4xl font-light sm:text-6xl"><em className="accent">{p.name}</em></h1>
        <p className="mt-4 max-w-3xl text-xl font-semibold">{p.headline}</p>
        <p className="mt-3">{p.year} · {p.role}</p>
      </header>
      <div className="mt-12 grid gap-12 lg:grid-cols-[200px_1fr]">
        <nav aria-label="On this page" className="sticky top-24 hidden h-fit lg:block">
          <ul className="space-y-1 border-l-2 border-ink/10">
            {toc.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }}
                aria-current={active === id ? 'true' : undefined}
                className={`-ml-0.5 block border-l-2 py-1 pl-4 text-sm ${active === id ? 'border-brand font-semibold text-ink' : 'border-transparent text-muted hover:text-ink'}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="max-w-3xl space-y-16">
          <Reveal><H id="overview">Overview</H>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              {Object.entries(c.overview).map(([k, v]) => <div key={k} className="rounded-2xl border border-ink/15 bg-card p-4"><dt className="text-sm capitalize text-muted">{k}</dt><dd className="mt-1">{v}</dd></div>)}
            </dl></Reveal>
          <Reveal><H id="problem">Problem</H><p className="mt-3 text-lg leading-relaxed">{c.problem}</p></Reveal>
          <Reveal><H id="goals">Goals &amp; success metrics</H><List items={c.goals} />
            <div className="mt-4 flex flex-wrap gap-2">{c.metrics.map((m) => <span key={m} className="pill bg-butter-s">{m}</span>)}</div></Reveal>
          <Reveal><H id="research">Research</H>
            <h3 className="mt-4 font-semibold">Methods</h3><List items={c.research.methods} />
            <h3 className="mt-4 font-semibold">Key insights</h3><List items={c.research.insights} /></Reveal>
          <Reveal><H id="process">Process</H>
            <ol className="mt-4 space-y-4">{c.process.map((s, n) => <li key={s.title} className="rounded-3xl border border-ink/15 bg-card p-5"><span className="text-sm text-muted">Step {n + 1}</span><h3 className="text-lg font-semibold">{s.title}</h3><p className="mt-1">{s.body}</p></li>)}</ol></Reveal>
          <Reveal><H id="decisions">Design system &amp; key decisions</H>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">{c.decisions.map((d) => <div key={d.title} className="rounded-3xl bg-sky-s p-5"><h3 className="font-semibold">{d.title}</h3><p className="mt-1">{d.body}</p></div>)}</div></Reveal>
          <div><H id="solution">Final solution</H>
            <div className="mt-4 space-y-8">{c.gallery.map((g) => (
              <Reveal key={g.caption}><figure className={`rounded-4xl bg-${p.backdrop}-s p-4 sm:p-8`}>
                <img src={img(g.src)} alt={g.alt} width={1200} height={750} loading="lazy" decoding="async" className="h-auto w-full rounded-2xl" />
                <figcaption className="mt-3 text-sm">{g.caption}</figcaption></figure></Reveal>))}</div></div>
          <Reveal><H id="impact">Impact</H>
            <dl className="mt-4 grid grid-cols-2 gap-4">{c.impact.map((s) => <div key={s.label} className="rounded-3xl bg-butter-s p-6"><dd className="text-4xl font-semibold sm:text-5xl">{s.value}</dd><dt className="mt-1">{s.label}</dt></div>)}</dl></Reveal>
          <Reveal><H id="learnings">Learnings &amp; next steps</H><List items={c.learnings} /><List items={c.next} /></Reveal>
        </div>
      </div>
      <Link to={`/case-study/${next.slug}`} className={`mt-20 block rounded-4xl bg-${next.backdrop}-s p-8 transition hover:-translate-y-1 hover:shadow-soft sm:p-12`}>
        <span className="text-muted">Next project</span>
        <span className="mt-1 block text-3xl font-light sm:text-5xl"><em className="accent">{next.name}</em></span>
      </Link>
    </main>
  )
}
