import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { projects, CATEGORIES } from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'
import { Contact } from '../sections/Sections.jsx'
export default function Projects() {
  const [sp, setSp] = useSearchParams(), cat = CATEGORIES.includes(sp.get('cat')) ? sp.get('cat') : 'All Projects'
  const [q, setQ] = useState('')
  const list = useMemo(() => projects.filter(p => (cat === 'All Projects' || p.categories.includes(cat)) &&
    [p.title, ...p.technologies, ...p.categories].join(' ').toLowerCase().includes(q.trim().toLowerCase())), [cat, q])
  const setCat = c => c === 'All Projects' ? setSp({}) : setSp({ cat: c })
  return (
    <main><div className="wrap pt-36 md:pt-44 pb-24 min-h-screen">
      <div className="overflow-hidden"><motion.h1 initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: .9, ease: [.22, 1, .36, 1] }} className="display text-5xl sm:text-7xl md:text-9xl pb-[.12em]">My Projects</motion.h1></div>
      <p className="mt-6 muted text-lg max-w-2xl">A collection of websites, dashboards, automation workflows and data-driven solutions I've worked on.</p>
      <div className="sticky top-16 z-30 py-4 -mx-5 px-5 mt-8" style={{ background: 'color-mix(in srgb,var(--bg) 90%,transparent)', backdropFilter: 'blur(10px)' }}>
        <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by category">
            {['All Projects', ...CATEGORIES].map(c => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className="relative whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium border" style={{ borderColor: 'var(--line)' }}>
              {cat === c && <motion.span layoutId="filter-bg" className="absolute inset-0 rounded-full" style={{ background: 'var(--fg)' }} />}<span className="relative" style={cat === c ? { color: 'var(--bg)' } : {}}>{c}</span></button>)}</div>
          <label className="relative md:w-64"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 muted" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search title, tech, category" aria-label="Search projects" className="w-full pl-9 pr-8 py-2 rounded-full border text-sm bg-[var(--card)]" style={{ borderColor: 'var(--line)' }} />
            {q && <button onClick={() => setQ('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2"><X size={14} /></button>}</label>
        </div>
        <p className="text-sm muted mt-3" aria-live="polite">{list.length} of {projects.length} projects</p></div>
      <motion.div layout className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 mt-4"><AnimatePresence mode="popLayout">{list.map(p => <ProjectCard key={p.id} p={p} />)}</AnimatePresence></motion.div>
      {!list.length && <div className="text-center py-24"><p className="display text-3xl">No projects match.</p><button className="btn btn-ghost mt-5" onClick={() => { setQ(''); setSp({}) }}>Clear filters</button></div>}
    </div><Contact /></main>)
}
