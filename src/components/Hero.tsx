import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { profile } from '../data/content'
import { accent, goTo } from './util'

/** Hand-drawn "window onto the product journey" scene: sunrise sea, Bengaluru skyline on the horizon,
 *  and a design desk (laptop, sticky notes, chai, London→Bengaluru map, framed sketch). Pure inline SVG. */
function Scene() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const far = useTransform(scrollY, [0, 500], [0, reduce ? 0 : 18])
  const mid = useTransform(scrollY, [0, 500], [0, reduce ? 0 : -14])
  const near = useTransform(scrollY, [0, 500], [0, reduce ? 0 : -34])
  return (
    <svg viewBox="0 0 1200 540" role="img" className="h-auto w-full"
      aria-label="Illustration: a window looking out over a calm sea at sunrise, with a laptop, sticky notes, a steaming cup of chai, a route map from London to Bengaluru and a framed sketch of Sejal waving.">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--win-sky-a)" /><stop offset="1" stopColor="var(--win-sky-b)" /></linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--win-sea-b)" /><stop offset="1" stopColor="var(--win-sea-a)" /></linearGradient>
        <clipPath id="glass"><rect x="190" y="28" width="820" height="290" rx="30" /></clipPath>
      </defs>
      {/* wall + window frame */}
      <rect x="120" y="0" width="960" height="400" rx="60" fill="var(--wall)" />
      <rect x="170" y="10" width="860" height="330" rx="44" fill="var(--win-frame)" />
      <g clipPath="url(#glass)">
        <motion.g style={{ y: far }}>
          <rect x="170" y="10" width="860" height="330" fill="url(#sky)" />
          {[...Array(14)].map((_, i) => <circle key={i} className="star" cx={230 + i * 58} cy={50 + ((i * 37) % 90)} r="2" fill="#fff" />)}
          <circle cx="600" cy="170" r="52" fill="var(--sun)" opacity=".95" />
          <circle cx="600" cy="170" r="80" fill="var(--sun)" opacity=".25" />
          <g className="cloud"><ellipse cx="380" cy="110" rx="70" ry="22" fill="#fff" opacity=".85" /><ellipse cx="430" cy="98" rx="46" ry="22" fill="#fff" opacity=".85" /></g>
          <g className="cloud b"><ellipse cx="820" cy="130" rx="80" ry="24" fill="#fff" opacity=".8" /><ellipse cx="770" cy="120" rx="44" ry="20" fill="#fff" opacity=".8" /></g>
        </motion.g>
        <motion.g style={{ y: mid }}>
          <rect x="170" y="196" width="860" height="160" fill="url(#sea)" />
          {/* faint Bengaluru skyline on the far shore, Vidhana Soudha dome + towers */}
          <g fill="var(--far)" opacity=".9">
            <rect x="760" y="184" width="22" height="14" /><rect x="786" y="176" width="16" height="22" /><rect x="806" y="186" width="26" height="12" />
            <path d="M836 198v-10h30v10z" /><path d="M842 188a9 9 0 0 1 18 0z" /><rect x="850" y="176" width="2" height="12" />
            <rect x="870" y="180" width="14" height="18" /><rect x="888" y="188" width="20" height="10" />
          </g>
          {[...Array(7)].map((_, i) => <ellipse key={i} cx={260 + i * 115} cy={230 + (i % 3) * 24} rx="46" ry="3.5" fill="#fff" opacity=".55" />)}
        </motion.g>
      </g>
      {/* curtains */}
      <path d="M170 10h120c-14 90 12 200-6 330H170z" fill="var(--curtain)" opacity=".92" />
      <path d="M1030 10H910c14 90-12 200 6 330h114z" fill="var(--curtain)" opacity=".92" />
      {/* sill */}
      <rect x="130" y="336" width="940" height="64" rx="22" fill="var(--win-sill)" />

      <motion.g style={{ y: near }}>
        {/* map with London → Bengaluru route */}
        <g transform="rotate(-6 250 330)">
          <rect x="150" y="270" width="190" height="124" rx="8" fill="#F6EFD9" stroke="#CDBF9B" strokeWidth="2" />
          <path d="M160 300q30-16 54 0t50-2 66 6M160 340q40 10 70-6t90 10" stroke="#9CB98F" strokeWidth="10" opacity=".5" fill="none" strokeLinecap="round" />
          <path d="M196 300C230 262 292 270 300 350" stroke="#D9624C" strokeWidth="2.5" strokeDasharray="5 6" fill="none" />
          <circle cx="196" cy="300" r="6" fill="#D9624C" /><circle cx="300" cy="350" r="6" fill="#1B1B1F" />
          <text x="170" y="322" fontFamily="Outfit,sans-serif" fontSize="12" fill="#1B1B1F">London</text>
          <text x="248" y="376" fontFamily="Outfit,sans-serif" fontSize="12" fill="#1B1B1F">Bengaluru</text>
        </g>
        {/* laptop + sticky notes */}
        <g>
          <rect x="430" y="248" width="230" height="140" rx="12" fill="#2A2A32" />
          <rect x="440" y="258" width="210" height="120" rx="6" fill="#FFFDF6" />
          <rect x="452" y="270" width="80" height="50" rx="8" fill="rgb(var(--butter))" /><rect x="540" y="270" width="98" height="22" rx="8" fill="rgb(var(--sky))" />
          <rect x="540" y="298" width="98" height="22" rx="8" fill="rgb(var(--coral))" /><rect x="452" y="328" width="186" height="34" rx="8" fill="rgb(var(--sage))" />
          <path d="M410 390h270l-14 14H424z" fill="#3A3A44" />
          <g transform="rotate(-8 740 330)"><rect x="690" y="300" width="64" height="64" rx="4" fill="#F8E3A3" /><path d="M702 322h40M702 334h28" stroke="#1B1B1F" strokeWidth="2" opacity=".5" /></g>
          <g transform="rotate(6 790 340)"><rect x="754" y="318" width="56" height="56" rx="4" fill="#F7C8BC" /><path d="M766 340h32M766 352h20" stroke="#1B1B1F" strokeWidth="2" opacity=".5" /></g>
        </g>
        {/* chai cup with steam */}
        <g>
          <path className="steam" d="M868 316q-10-14 0-26" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path className="steam s2" d="M886 316q-10-14 0-26" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path className="steam s3" d="M904 316q-10-14 0-26" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M848 326h82c0 36-18 60-41 60s-41-24-41-60z" fill="#FFFDF6" stroke="#D8CDB6" strokeWidth="2" />
          <ellipse cx="889" cy="326" rx="41" ry="7" fill="#C98E5B" />
          <path d="M930 336c22-2 22 28-4 30" stroke="#D8CDB6" strokeWidth="6" fill="none" strokeLinecap="round" />
          <ellipse cx="889" cy="392" rx="58" ry="6" fill="#000" opacity=".12" />
        </g>
        {/* framed sketch of Sejal waving */}
        <g>
          <rect x="960" y="226" width="130" height="168" rx="10" fill="#C9A878" />
          <rect x="972" y="238" width="106" height="144" rx="4" fill="#FFFDF6" />
          <circle cx="1025" cy="296" r="22" fill="none" stroke="#1B1B1F" strokeWidth="3" />
          <path d="M1003 292q22-26 46 0" fill="#1B1B1F" opacity=".85" />
          <path d="M1000 382c0-34 12-48 25-48s25 14 25 48" fill="none" stroke="#1B1B1F" strokeWidth="3" />
          <circle cx="1018" cy="300" r="2" fill="#1B1B1F" /><circle cx="1032" cy="300" r="2" fill="#1B1B1F" />
          <path d="M1019 308q6 5 12 0" stroke="#1B1B1F" strokeWidth="2" fill="none" />
          <g className="hand"><path d="M1050 346q14-20 18-36" stroke="#1B1B1F" strokeWidth="3" fill="none" strokeLinecap="round" /><circle cx="1070" cy="306" r="6" fill="#F8E3A3" stroke="#1B1B1F" strokeWidth="2" /></g>
        </g>
      </motion.g>
    </svg>
  )
}

export default function Hero() {
  const navigate = useNavigate()
  return (
    <section aria-labelledby="hero-title" className="relative pt-4 sm:pt-8">
      <div className="mx-auto max-w-6xl px-2 sm:px-6"><Scene /></div>
      <div className="wrap -mt-2 pb-16 sm:pb-24">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="text-lg font-medium text-muted">{profile.greeting}</motion.p>
        <h1 id="hero-title" className="mt-2 max-w-4xl text-3xl font-light leading-tight sm:text-5xl sm:leading-[1.15]">{accent(profile.headline)}</h1>
        <p className="mt-5 text-lg text-muted">{profile.subline}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Focus areas">
          {profile.pills.map((p) => <li key={p} className="pill">{p}</li>)}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <button className="btn btn-primary" onClick={() => goTo('work', navigate, true)}>View selected work</button>
          <a className="btn btn-ghost" href={`${import.meta.env.BASE_URL}${profile.resumeFile}`} download>Download résumé</a>
        </div>
        <button onClick={() => goTo('work', navigate, true)} className="mx-auto mt-14 flex flex-col items-center text-sm text-muted" aria-label="Scroll to selected work">
          Selected work <span aria-hidden className="text-xl">⌄</span>
        </button>
      </div>
    </section>
  )
}
