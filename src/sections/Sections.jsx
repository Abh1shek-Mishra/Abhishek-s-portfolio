import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react'
import { site } from '../data/site.js'
import { services } from '../data/services.js'
import { projects } from '../data/projects.js'
import { skills } from '../data/skills.js'
import { experience } from '../data/experience.js'
import { Button, Heading, Reveal, ease } from '../components/ui.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
gsap.registerPlugin(ScrollTrigger)

const Social = () => <div className="flex gap-3">{[[site.github, Github, 'GitHub'], [site.linkedin, Linkedin, 'LinkedIn'], [site.email && `mailto:${site.email}`, Mail, 'Email']].map(([u, I, l]) =>
  u ? <a key={l} href={u} {...(u.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} aria-label={l} className="p-3 rounded-full border hover:bg-[var(--acc)] hover:text-[var(--onacc)] transition" style={{ borderColor: 'var(--line)' }}><I size={18} /></a> : null)}</div>

export function Hero() {
  const blob = useRef(), [m, setM] = useState([0, 0]), [i, setI] = useState(0)
  useEffect(() => { const t = gsap.to(blob.current, { y: 160, scrollTrigger: { trigger: blob.current, start: 'top top', end: '+=800', scrub: true } }); return () => t.scrollTrigger?.kill() }, [])
  useEffect(() => { const t = setInterval(() => setI(x => (x + 1) % site.identity.length), 2600); return () => clearInterval(t) }, [])
  const onMove = e => { const b = e.currentTarget.getBoundingClientRect(); setM([(e.clientX - b.left) / b.width - .5, (e.clientY - b.top) / b.height - .5]) }
  const bars = [[40, 70, 55, 90, 65, 100], [90, 60, 80, 45, 70, 55], [50, 85, 40, 75, 95, 60], [70, 45, 90, 65, 50, 85]]
  const Badge = ({ b, d }) => <span className="pill shadow-sm transition-transform duration-200 ease-out" style={{ transform: `translate(${m[0] * d}px,${m[1] * d}px)` }}>{b}</span>
  const words = site.headline.split(' ')
  return (
    <section className="relative min-h-screen pt-28 pb-16 overflow-hidden flex items-center">
      <div ref={blob} aria-hidden className="absolute -right-40 top-10 w-[520px] h-[520px] rounded-full blur-3xl opacity-40 pointer-events-none" style={{ background: 'radial-gradient(var(--acc),transparent 70%)' }} />
      <div className="wrap relative grid lg:grid-cols-12 gap-12 items-center w-full">
        <div className="lg:col-span-7">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="pill mb-6"><span className="w-2 h-2 rounded-full" style={{ background: 'var(--coral)' }} />{site.availability}</motion.p>
          <h1 className="display text-5xl sm:text-7xl xl:text-8xl" aria-label={site.headline}>
            {words.map((w, k) => <span key={k} className="inline-block overflow-hidden align-bottom mr-[.25em] pb-[.12em] -mb-[.12em]"><motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 1.1 + k * .08, duration: .9, ease }}>{w}</motion.span></span>)}
          </h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: .8 }}>
            <p className="mt-8 text-lg muted max-w-xl">{site.description}</p>
            <div className="mt-8 flex flex-wrap gap-3 items-center">
              <Button to="/projects">Explore My Work</Button><Button variant="ghost" onClick={() => window.__lenis ? window.__lenis.scrollTo('#services', { offset: -80 }) : document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>Explore Services</Button>
              {site.resume && <Button variant="acc" href={site.resume} arrow={false}>Download Resume</Button>}</div>
            <div className="mt-8"><Social /></div>
          </motion.div>
        </div>
        <motion.div className="lg:col-span-5" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 1, ease }} onMouseMove={onMove} onMouseLeave={() => setM([0, 0])}>
          <div className="relative rounded-[36px] border p-5 sm:p-6 flex flex-col gap-6 overflow-hidden" style={{ borderColor: 'var(--line)', background: 'linear-gradient(160deg,var(--card),var(--mint))' }}>
            <div aria-hidden className="absolute inset-0 opacity-40 transition-transform duration-300" style={{ backgroundImage: 'radial-gradient(var(--acc) 1px,transparent 1px)', backgroundSize: '22px 22px', transform: `translate(${m[0] * -18}px,${m[1] * -18}px) scale(1.1)` }} />
            <div className="relative flex flex-wrap gap-2">{site.heroBadges.slice(0, 3).map(b => <Badge key={b} b={b} d={10} />)}</div>
            <div className="relative card !rounded-3xl p-6" style={{ transform: `perspective(800px) rotateY(${m[0] * 6}deg) rotateX(${-m[1] * 6}deg)`, transition: 'transform .2s' }}>
              <p className="text-xs muted">Currently focused on</p>
              <div className="h-12 overflow-hidden mt-1"><AnimatePresence mode="wait"><motion.p key={i} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: .4 }} className="display text-3xl pb-1">{site.identity[i]}</motion.p></AnimatePresence></div>
              <div className="mt-5 flex items-end gap-2 h-24" aria-hidden>{bars[i % bars.length].map((h, k) => <motion.span key={k} className="flex-1 rounded-t-lg" style={{ background: k === 3 ? 'var(--coral)' : 'var(--acc)' }} animate={{ height: `${h}%` }} transition={{ duration: .7, delay: k * .05, ease }} />)}</div>
            </div>
            <div className="relative flex flex-wrap gap-2">{site.heroBadges.slice(3).map(b => <Badge key={b} b={b} d={-10} />)}</div>
          </div>
        </motion.div>
      </div>
    </section>)
}

export function Services() {
  return (
    <section id="services" className="wrap py-24">
      <Heading title="What I Can Help You Build" text="From understanding business data to building websites and automating workflows, I enjoy turning practical problems into useful solutions." />
      <div className="grid md:grid-cols-6 gap-4">
        {services.map((s, i) => { const I = s.icon; return (
          <Reveal key={s.id} delay={i * .06} className={s.span}>
            <div className="card group relative h-full p-7 overflow-hidden flex flex-col">
              <div aria-hidden className="absolute -right-16 -top-16 w-48 h-48 rounded-full opacity-0 group-hover:opacity-60 transition-opacity duration-500 blur-2xl" style={{ background: i % 2 ? 'var(--mint)' : 'var(--acc)' }} />
              <span className="relative w-12 h-12 rounded-2xl grid place-items-center mb-5 transition-transform group-hover:-rotate-6 group-hover:scale-110" style={{ background: i % 2 ? 'var(--mint)' : 'var(--acc)', color: 'var(--onacc)' }}><I size={22} /></span>
              <h3 className="display text-2xl relative">{s.title}</h3><p className="muted text-sm mt-3 relative">{s.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2 relative">{s.capabilities.map(c => <li key={c} className="pill">{c}</li>)}</ul>
              <Link to={`/projects?cat=${encodeURIComponent(s.category)}`} className="relative mt-6 pt-2 text-sm font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all">View Related Projects <ArrowUpRight size={14} /></Link>
            </div></Reveal>) })}
      </div>
    </section>)
}

export function Featured() {
  const list = projects.filter(p => p.featured).slice(0, 3)
  const cls = ['md:col-span-7', 'md:col-span-5', 'md:col-span-12']
  return (
    <section id="featured" className="dark-sec py-24 rounded-[40px] mx-2 md:mx-4">
      <div className="wrap">
        <Heading dark title="Selected Work" text="A selection of projects where I've explored ideas, solved problems and built practical solutions." />
        <div className="grid md:grid-cols-12 gap-4 text-[var(--fg)]">{list.map((p, i) => <ProjectCard key={p.id} p={p} tall={i === 0 || i === 2} className={cls[i]} />)}</div>
        <div className="mt-14 text-center"><Button to="/projects" variant="acc">View All Projects</Button></div>
      </div>
    </section>)
}

export function About() {
  return (
    <section id="about" className="wrap py-28 grid md:grid-cols-12 gap-10">
      <Reveal className="md:col-span-5"><h2 className="display text-4xl md:text-6xl">A Little About Me</h2>
        <div className="mt-8 aspect-square max-w-sm rounded-[36px] overflow-hidden border" style={{ borderColor: 'var(--line)', background: 'linear-gradient(200deg,var(--mint),var(--acc))' }}>
          {site.photo ? <img src={site.photo} alt={`Portrait of ${site.name}`} loading="lazy" className="w-full h-full object-cover" /> : <div className="w-full h-full grid place-items-center display text-8xl text-[var(--onacc)]/60">AM</div>}</div></Reveal>
      <Reveal delay={.15} className="md:col-span-7 md:pt-4 space-y-5 text-lg md:text-xl leading-relaxed">
        <p>I am an aspiring Data Analyst interested in understanding business problems and building practical technology-driven solutions.</p>
        <p className="muted">My work revolves around analysing data, developing dashboards, automating repetitive workflows and improving operational visibility.</p>
        <p className="muted">Through my professional experience and independent projects, I have worked with Salesforce, Python, SQL, Excel, Metabase, React and various automation technologies.</p>
        <p className="muted">I enjoy combining analytical thinking with technical execution to create solutions that provide real business value.</p></Reveal>
    </section>)
}

export function Skills() {
  const cats = Object.keys(skills), [a, setA] = useState(cats[0])
  return (
    <section className="wrap pb-24"><Heading title="Tools & Technologies" />
      <div className="grid md:grid-cols-12 gap-6">
        <div role="tablist" className="md:col-span-4 flex md:flex-col gap-2 overflow-x-auto pb-2">{cats.map(c => <button key={c} role="tab" aria-selected={a === c} onClick={() => setA(c)} className={`relative text-left whitespace-nowrap px-5 py-3 rounded-2xl text-sm font-semibold border transition-colors ${a === c ? '' : 'hover:bg-[var(--card)]'}`} style={{ borderColor: 'var(--line)' }}>
          {a === c && <motion.span layoutId="skill-bg" className="absolute inset-0 rounded-2xl" style={{ background: 'var(--acc)' }} />}<span className={`relative ${a === c ? 'text-[var(--onacc)]' : ''}`}>{c}</span></button>)}</div>
        <div className="md:col-span-8 card p-8 min-h-48 flex flex-wrap gap-3 content-start" key={a}>
          {skills[a].map((s, i) => <motion.span key={s} initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * .05 }} whileHover={{ y: -4 }} className="display text-2xl md:text-3xl px-5 py-3 rounded-2xl border" style={{ borderColor: 'var(--line)' }}>{s}</motion.span>)}</div>
      </div></section>)
}

export function Experience() {
  const sec = useRef(), line = useRef()
  useEffect(() => { const ctx = gsap.context(() => gsap.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, ease: 'none', transformOrigin: 'top', scrollTrigger: { trigger: sec.current, start: 'top 60%', end: 'bottom 70%', scrub: true } })); return () => ctx.revert() }, [])
  return (
    <section id="experience" className="wrap pb-28"><Heading title="Professional Experience" />
      <div ref={sec} className="relative pl-8 md:pl-12">
        <div className="absolute left-0 top-2 bottom-2 w-0.5" style={{ background: 'var(--line)' }}><div ref={line} className="w-full h-full" style={{ background: 'var(--fg)' }} /></div>
        {experience.map(e => <Reveal key={e.company} className="relative pb-14 last:pb-0"><span className="absolute -left-[39px] md:-left-[55px] top-2 w-4 h-4 rounded-full border-2" style={{ background: 'var(--acc)', borderColor: 'var(--fg)' }} />
          <span className="pill mb-3">{e.type}</span>
          <h3 className="display text-3xl md:text-5xl pb-1">{e.company}</h3><p className="muted mt-2 text-lg">{e.role}</p>
          {e.responsibilities.length ? <ul className="mt-6 grid md:grid-cols-2 gap-x-10 gap-y-3 max-w-4xl">{e.responsibilities.map(r => <li key={r} className="text-sm leading-relaxed list-disc ml-4">{r}</li>)}</ul> : <p className="mt-5 muted text-sm">Add responsibilities in src/data/experience.js.</p>}
          {!!e.technologies.length && <div className="mt-6 flex flex-wrap gap-2">{e.technologies.map(t => <span key={t} className="pill">{t}</span>)}</div>}</Reveal>)}
      </div></section>)
}

export function Contact() {
  const mail = site.email ? `mailto:${site.email}` : ''
  return (
    <section id="contact" className="dark-sec pt-28 pb-10 rounded-t-[40px] relative overflow-hidden">
      <motion.div aria-hidden className="absolute -left-32 top-0 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ background: 'var(--coral)' }} animate={{ x: [0, 80, 0] }} transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }} />
      <div className="wrap relative">
        <Reveal><h2 className="display text-5xl sm:text-6xl md:text-8xl break-words">Let's Build Something Useful.</h2>
          <p className="mt-8 text-lg opacity-70 max-w-xl">Have a project, an idea or an interesting problem to solve? I'd love to connect.</p></Reveal>
        <div className="mt-10 flex flex-wrap gap-3 items-center">
          {mail ? <Button variant="acc" href={mail}>{site.email}</Button> : <span className="pill !bg-transparent">Add your email in src/data/site.js</span>}
          {site.resume && <Button variant="ghost" href={site.resume} arrow={false}>Download Resume</Button>}<Social /></div>
        <footer className="mt-24 pt-6 border-t border-white/10 text-sm opacity-60 flex justify-between flex-wrap gap-2"><span>© {new Date().getFullYear()} {site.name}</span><span>Built with React, Framer Motion & GSAP</span></footer>
      </div></section>)
}
