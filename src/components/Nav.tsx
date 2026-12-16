import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { profile } from '../data/content'
import { goTo } from './util'

const links = [['Work', 'work'], ['Playground', 'playground'], ['About', 'about'], ['Resume', 'resume'], ['Contact', 'contact']]

export default function Nav() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'light')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const onHome = useLocation().pathname === '/'

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('theme', theme) } catch { /* storage unavailable */ }
  }, [theme])

  const go = (id: string) => { setOpen(false); goTo(id, navigate, onHome) }

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/75 backdrop-blur-xl">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 font-medium" aria-label={`${profile.name}, home`}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink font-serif text-base italic text-paper">{profile.monogram}</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>
        <div className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 md:flex">
            {links.map(([label, id]) => (
              <li key={id}><button onClick={() => go(id)} className="rounded-full px-3.5 py-2 text-muted transition hover:text-ink">{label}</button></li>
            ))}
          </ul>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="ml-2 grid h-10 w-10 place-items-center rounded-full bg-ink/[0.07] text-lg transition hover:bg-ink/10"
          >{theme === 'dark' ? '☀️' : '🌙'}</button>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Menu" className="ml-1 grid h-10 w-10 place-items-center rounded-full bg-ink/[0.07] md:hidden">{open ? '✕' : '☰'}</button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="wrap flex flex-col gap-1 pb-4 md:hidden">
          {links.map(([label, id]) => (
            <li key={id}><button onClick={() => go(id)} className="w-full rounded-2xl px-4 py-3 text-left text-lg hover:bg-ink/5">{label}</button></li>
          ))}
        </ul>
      )}
    </header>
  )
}
