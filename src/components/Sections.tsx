import { FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { about, contact, education, experience, footer, playground, profile, projects, skills, tools } from '../data/content'
import { Reveal, accent, highlight, img } from './util'

const bg = (c: string) => `bg-${c}-s`
const SectionTitle = ({ id, children }: { id: string; children: string }) => (
  <h2 id={id} className="text-3xl font-light sm:text-4xl">{accent(children)}</h2>
)

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="wrap scroll-mt-20 pb-20">
      <h2 id="work-title" className="sr-only">Selected work</h2>
      <div className="flex flex-col gap-16 sm:gap-24">
        {projects.map((p) => (
          <Reveal key={p.slug}>
            <article>
              <Link to={`/case-study/${p.slug}`} aria-label={`View case study: ${p.name}`}
                className={`group block overflow-hidden rounded-4xl ${bg(p.backdrop)} p-5 transition duration-500 hover:-translate-y-1 hover:shadow-soft sm:p-10`}>
                <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-soft">
                  <div className="flex items-center gap-1.5 border-b border-ink/10 px-4 py-2.5" aria-hidden>
                    <span className="h-2.5 w-2.5 rounded-full bg-coral-s" /><span className="h-2.5 w-2.5 rounded-full bg-butter-s" /><span className="h-2.5 w-2.5 rounded-full bg-sage-s" />
                  </div>
                  <img src={img(p.cover)} alt={`${p.name} project preview (placeholder, replace with a real screenshot)`} width={1200} height={750} loading="lazy" decoding="async" className="h-auto w-full" />
                </div>
              </Link>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className={`grid h-11 min-w-11 place-items-center rounded-xl px-2 text-sm font-semibold ${bg(p.backdrop)}`} aria-hidden>{p.mark}</span>
                <h3 className="text-2xl"><em className="accent">{p.name}</em></h3>
                {p.tags.map((t) => <span key={t} className="pill">{t}</span>)}
                <span className="ml-auto text-muted">{p.year} · {p.role}</span>
              </div>
              <p className="mt-4 max-w-3xl text-xl font-semibold leading-snug sm:text-2xl">{p.headline}</p>
              <Link to={`/case-study/${p.slug}`} className="mt-4 inline-block font-medium underline decoration-brand decoration-2 underline-offset-4">View case study</Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Playground() {
  return (
    <section id="playground" aria-labelledby="pg-title" className="wrap scroll-mt-20 pb-24">
      <SectionTitle id="pg-title">Playground: small *experiments*</SectionTitle>
      <p className="mt-2 max-w-xl text-muted">UI concepts, micro-interactions and redesign experiments I make for fun.</p>
      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {playground.map((t) => (
          <li key={t.title}>
            <motion.figure whileHover={{ y: -6, rotate: -0.6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`overflow-hidden rounded-3xl ${bg(t.color)} p-4`}>
              <img src={img(t.image)} alt={`${t.title} (placeholder tile)`} width={600} height={450} loading="lazy" decoding="async" className="h-auto w-full rounded-2xl" />
              <figcaption className="px-1 pb-1 pt-3"><span className="font-medium">{t.title}</span><span className="block text-sm text-muted">{t.kind}</span></figcaption>
            </motion.figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function About() {
  const m = about.mentorship
  return (
    <section id="about" aria-labelledby="about-title" className="wrap scroll-mt-20 pb-24">
      <div className="grid items-start gap-10 md:grid-cols-[320px_1fr]">
        <Reveal>
          <img src={img(about.portrait)} alt={about.portraitAlt} width={640} height={800} loading="lazy" decoding="async" className="aspect-[4/5] w-full max-w-xs rounded-4xl bg-sky-s object-cover shadow-soft" />
        </Reveal>
        <Reveal>
          <SectionTitle id="about-title">{about.title}</SectionTitle>
          <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed">{about.story.map((s, i) => <p key={i}>{s}</p>)}</div>
        </Reveal>
      </div>

      <Reveal className="mt-16">
        <h3 className="text-2xl font-light">What I <em className="accent">believe</em></h3>
        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {about.believe.map((b, i) => (
            <li key={b.title} className={`rounded-3xl p-6 ${bg(['butter', 'sky', 'coral'][i])}`}>
              <h4 className="text-lg font-semibold">{b.title}</h4><p className="mt-2">{b.body}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-16">
        <h3 className="text-2xl font-light">How I <em className="accent">work</em></h3>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.how.map((h, i) => (
            <li key={h.step} className="relative rounded-3xl border border-ink/15 bg-card p-5">
              <span className="text-sm text-muted" aria-hidden>Step {i + 1}</span>
              <h4 className="text-lg font-semibold">{h.step}</h4><p className="mt-1 text-muted">{h.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <div className="mt-16 grid gap-5 md:grid-cols-2">
        <Reveal className="rounded-4xl bg-sage-s p-8">
          <h3 className="text-2xl font-light">Currently</h3>
          <ul className="mt-4 list-inside list-disc space-y-2 text-lg">{about.currently.map((c) => <li key={c}>{c}</li>)}</ul>
        </Reveal>
        <Reveal className="rounded-4xl bg-butter-s p-8" delay={0.1}>
          <h3 className="text-2xl font-light">{accent(m.title)}</h3>
          <p className="mt-3 text-lg">{m.body}</p>
          <dl className="mt-5 flex gap-8">
            {m.stats.map((s) => <div key={s.label}><dt className="sr-only">{s.label}</dt><dd className="text-4xl font-semibold">{s.value}</dd><p className="text-sm">{s.label}</p></div>)}
          </dl>
          <a href={profile.links.adplist} target="_blank" rel="noreferrer" className="btn btn-primary mt-6">{m.cta}</a>
        </Reveal>
      </div>
    </section>
  )
}

export function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="wrap scroll-mt-20 pb-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle id="resume-title">My *journey* so far</SectionTitle>
        <a className="btn btn-ghost" href={`${import.meta.env.BASE_URL}${profile.resumeFile}`} download>Download PDF</a>
      </div>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_320px]">
        <ol className="relative space-y-10 border-l-2 border-ink/15 pl-7">
          {experience.map((e) => (
            <Reveal key={e.role + e.org}>
              <li className="relative">
                <span className="absolute -left-[2.15rem] top-2 h-3.5 w-3.5 rounded-full bg-brand ring-4 ring-paper" aria-hidden />
                <p className="text-sm text-muted">{e.dates}</p>
                <h3 className="text-xl font-semibold">{e.role}, <span className="font-normal">{e.org}</span></h3>
                <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">{e.bullets.map((b, i) => <li key={i}>{highlight(b)}</li>)}</ul>
              </li>
            </Reveal>
          ))}
        </ol>
        <aside className="space-y-6" aria-label="Education, skills and tools">
          <div className="rounded-3xl bg-sky-s p-6">
            <h3 className="text-lg font-semibold">Education &amp; certifications</h3>
            <ul className="mt-3 space-y-3">{education.map((e) => <li key={e.title}><b className="font-medium">{e.title}</b><br /><span className="text-muted">{e.org}</span></li>)}</ul>
          </div>
          <div className="rounded-3xl bg-butter-s p-6">
            <h3 className="text-lg font-semibold">Skills</h3>
            <ul className="mt-3 flex flex-wrap gap-2">{skills.map((s) => <li key={s} className="pill bg-paper/70">{s}</li>)}</ul>
          </div>
          <div className="rounded-3xl bg-coral-s p-6">
            <h3 className="text-lg font-semibold">Tools</h3>
            <ul className="mt-3 flex flex-wrap gap-2">{tools.map((s) => <li key={s} className="pill bg-paper/70">{s}</li>)}</ul>
          </div>
        </aside>
      </div>
    </section>
  )
}

export function Contact() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const endpoint = (import.meta.env.VITE_FORMSPREE_URL as string | undefined) || profile.formspreeUrl
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name')), from = String(f.get('email')), msg = String(f.get('message'))
    if (!endpoint) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Hello from ' + name)}&body=${encodeURIComponent(msg + '\n\n' + name + ' (' + from + ')')}`
      return
    }
    setState('sending')
    try {
      const r = await fetch(endpoint, { method: 'POST', body: f, headers: { Accept: 'application/json' } })
      setState(r.ok ? 'sent' : 'error')
    } catch { setState('error') }
  }
  const field = 'mt-1 w-full rounded-2xl border border-ink/20 bg-card px-4 py-3'
  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap scroll-mt-20 pb-24">
      <div className="grid gap-10 rounded-4xl bg-sky-s p-8 sm:p-12 lg:grid-cols-2">
        <div>
          <SectionTitle id="contact-title">{contact.title}</SectionTitle>
          <p className="mt-4 text-lg">{contact.body}</p>
          <ul className="mt-6 space-y-2 text-lg">
            <li><a className="underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li>{profile.phone} · {profile.location}</li>
            <li className="flex flex-wrap gap-x-5">
              <a className="underline underline-offset-4" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="underline underline-offset-4" href={profile.links.adplist} target="_blank" rel="noreferrer">ADPList</a>
              <a className="underline underline-offset-4" href={profile.links.portfolio} target="_blank" rel="noreferrer">sejalnaik.in</a>
            </li>
          </ul>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <label className="block">Name<input required name="name" autoComplete="name" className={field} /></label>
          <label className="block">Email<input required type="email" name="email" autoComplete="email" className={field} /></label>
          <label className="block">Message<textarea required name="message" rows={4} className={field} /></label>
          <button className="btn btn-primary" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
          <p role="status" className="text-sm">{state === 'sent' && 'Thank you! I’ll reply soon.'}{state === 'error' && 'Something went wrong. Please email me directly.'}</p>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-ink/10 py-8">
      <div className="wrap flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <p>© {footer.year} {profile.name} · {footer.text}</p>
        <button onClick={() => window.scrollTo({ top: 0 })} className="rounded-full bg-ink/[0.07] px-4 py-2 text-ink hover:bg-ink/10">Back to top ↑</button>
      </div>
    </footer>
  )
}
