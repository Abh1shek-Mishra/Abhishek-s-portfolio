import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetails from './pages/ProjectDetails.jsx'
import NotFound from './pages/NotFound.jsx'
gsap.registerPlugin(ScrollTrigger)
const Page = ({ children }) => <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .45 }}>{children}</motion.div>
function Cursor() {
  const [pos, setPos] = useState(null)
  useEffect(() => {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.body.classList.add('cursor-on'); const m = e => setPos([e.clientX, e.clientY]); addEventListener('mousemove', m)
    return () => { removeEventListener('mousemove', m); document.body.classList.remove('cursor-on') } }, [])
  return pos && <motion.div aria-hidden className="fixed z-[100] w-5 h-5 rounded-full pointer-events-none mix-blend-difference bg-white" animate={{ x: pos[0] - 10, y: pos[1] - 10 }} transition={{ type: 'spring', stiffness: 500, damping: 35 }} style={{ left: 0, top: 0 }} />
}
export default function App() {
  const loc = useLocation(), [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 900); return () => clearTimeout(t) }, [])
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const l = new Lenis({ lerp: .1 }); window.__lenis = l; l.on('scroll', ScrollTrigger.update)
    const tick = t => l.raf(t * 1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); l.destroy(); window.__lenis = null } }, [])
  useEffect(() => { window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : scrollTo(0, 0); const t = setTimeout(() => ScrollTrigger.refresh(), 700); return () => clearTimeout(t) }, [loc.pathname])
  return (<>
    <AnimatePresence>{!ready && <motion.div exit={{ y: '-100%' }} transition={{ duration: .8, ease: [.76, 0, .24, 1] }} className="fixed inset-0 z-[200] grid place-items-center dark-sec"><span className="display text-5xl" style={{ color: 'var(--acc)' }}>Making Sense of Things That Make No Sense.</span></motion.div>}</AnimatePresence>
    <Cursor /><Navbar />
    <AnimatePresence mode="wait"><Routes location={loc} key={loc.pathname}>
      <Route path="/" element={<Page><Home /></Page>} />
      <Route path="/projects" element={<Page><Projects /></Page>} />
      <Route path="/projects/:slug" element={<Page><ProjectDetails /></Page>} />
      <Route path="*" element={<Page><NotFound /></Page>} />
    </Routes></AnimatePresence></>)
}
