import { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/** `*word*` → italic accent, `**word**` → highlighted number. */
export function accent(text: string): ReactNode {
  return text.split(/(\*[^*]+\*)/g).map((p, i) =>
    p.startsWith('*') ? <em key={i} className="accent">{p.slice(1, -1)}</em> : <span key={i}>{p}</span>,
  )
}
export function highlight(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
    p.startsWith('**') ? <strong key={i} className="hl">{p.slice(2, -2)}</strong> : <span key={i}>{p}</span>,
  )
}
export const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

/** Gentle fade-up on scroll. Disabled for reduced-motion users. */
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function goTo(id: string, navigate: (to: string) => void, onHome: boolean) {
  const run = () => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  if (onHome) run()
  else { navigate('/'); setTimeout(run, 120) }
}
