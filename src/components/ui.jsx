import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
export const ease = [0.22, 1, 0.36, 1]
export const Reveal = ({ children, delay = 0, className = '', y = 28 }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .8, delay, ease }}>{children}</motion.div>)
export function Magnetic({ children }) {
  const r = useRef()
  const mv = e => { const b = r.current.getBoundingClientRect(); r.current.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .2}px,${(e.clientY - b.top - b.height / 2) * .3}px)` }
  return <span ref={r} onMouseMove={mv} onMouseLeave={() => (r.current.style.transform = '')} className="inline-block transition-transform duration-200">{children}</span>
}
export function Button({ to, href, onClick, variant = 'dark', arrow = true, children }) {
  const cls = `btn btn-${variant} group`
  const inner = <>{children}{arrow && <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />}</>
  if (to) return <Magnetic><Link to={to} className={cls}>{inner}</Link></Magnetic>
  if (href) { const ext = href.startsWith('http'); return <Magnetic><a href={href} className={cls} {...(ext && { target: '_blank', rel: 'noopener noreferrer' })}>{inner}</a></Magnetic> }
  return <Magnetic><button onClick={onClick} className={cls}>{inner}</button></Magnetic>
}
// Renders nothing when url is empty: no fake or broken links.
export const Ext = ({ url, children }) => url ? <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline">{children}<ArrowUpRight size={14} /></a> : null
export function Cover({ p, className = '' }) {
  const [bad, setBad] = useState(false)
  if (p.image && !bad) return <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" onError={() => setBad(true)} className={`w-full h-full object-cover ${className}`} />
  return <div className={`w-full h-full grid place-items-center p-6 text-center ${className}`} style={{ background: 'linear-gradient(135deg,var(--acc),var(--mint))' }}>
    <span className="display text-[var(--onacc)] text-2xl opacity-80">{p.title}<br /><small className="text-xs font-sans tracking-normal">Add a cover image in projects.js</small></span></div>
}
export const Heading = ({ title, text, dark }) => (
  <Reveal className="max-w-3xl mb-12"><h2 className="display text-4xl md:text-6xl">{title}</h2>{text && <p className={`mt-5 text-lg ${dark ? 'opacity-70' : 'muted'}`}>{text}</p>}</Reveal>)
