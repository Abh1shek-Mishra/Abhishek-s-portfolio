import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Cover, Ext } from './ui.jsx'
export default function ProjectCard({ p, className = '', tall = false }) {
  const r = useRef()
  const mv = e => { const b = r.current.getBoundingClientRect(); const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; r.current.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)` }
  return (
    <motion.article layout initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .4 }} className={className}>
      <div ref={r} onMouseMove={mv} onMouseLeave={() => (r.current.style.transform = '')} className="card group h-full flex flex-col overflow-hidden transition-transform duration-200">
        <Link to={`/projects/${p.slug}`} className={`block overflow-hidden ${tall ? 'h-72 md:h-96' : 'h-52'}`} aria-label={`Open ${p.title}`}>
          <div className="w-full h-full transition-transform duration-700 group-hover:scale-105"><Cover p={p} /></div></Link>
        <div className="p-6 flex flex-col gap-3 flex-1">
          <div className="flex flex-wrap gap-2 items-center">{p.categories.map(c => <span key={c} className="pill">{c}</span>)}
            {p.status && <span className="pill" style={{ background: 'var(--acc)', color: 'var(--onacc)', borderColor: 'var(--acc)' }}>{p.status}</span>}</div>
          <h3 className="display text-2xl"><Link to={`/projects/${p.slug}`}>{p.title}</Link></h3>
          <p className="muted text-sm">{p.description}</p>
          <div className="flex flex-wrap gap-1.5">{p.technologies.map(t => <span key={t} className="text-xs muted">#{t.replace(/\s/g, '')}</span>)}</div>
          <div className="mt-auto pt-3 flex flex-wrap gap-4 items-center">
            <Link to={`/projects/${p.slug}`} className="text-sm font-semibold hover:underline underline-offset-4">View Details →</Link>
            <Ext url={p.liveUrl}>Live Preview</Ext><Ext url={p.githubUrl}>GitHub</Ext></div>
        </div>
      </div>
    </motion.article>)
}
