import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react'
import { site } from '../data/site.js'

const links = [
  ['Home', 'top'],
  ['Services', 'services'],
  ['Projects', 'projects'],
  ['About', 'about'],
  ['Experience', 'experience'],
  ['Contact', 'contact']
]

export default function Navbar() {
  const { pathname } = useLocation()
  const nav = useNavigate()

  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('top')

  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark'
    } catch {
      return false
    }
  })

  // Theme management
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'

    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {}
  }, [dark])

  // Navbar scroll effect
  useEffect(() => {
    const f = () => setScrolled(scrollY > 20)

    f()
    addEventListener('scroll', f)

    return () => removeEventListener('scroll', f)
  }, [])

  // Active navigation tracking
  useEffect(() => {
    if (pathname !== '/') {
      setActive('projects')
      return
    }

    setActive('top')

    const io = new IntersectionObserver(
      es => es.forEach(e => {
        if (e.isIntersecting) {
          setActive(
            e.target.id === 'featured'
              ? 'projects'
              : e.target.id
          )
        }
      }),
      { rootMargin: '-45% 0px -50% 0px' }
    )

    const t = setTimeout(() => {
      ['services', 'featured', 'about', 'experience', 'contact'].forEach(id => {
        const el = document.getElementById(id)
        if (el) io.observe(el)
      })
    }, 700)

    return () => {
      clearTimeout(t)
      io.disconnect()
    }
  }, [pathname])

  // Smooth scrolling
  const scroll = id => {
    const el =
      id === 'top'
        ? 0
        : document.getElementById(
            id === 'projects' ? 'featured' : id
          )

    const l = window.__lenis

    l
      ? l.scrollTo(el, { offset: -80 })
      : (
          el === 0
            ? scrollTo({ top: 0, behavior: 'smooth' })
            : el?.scrollIntoView({ behavior: 'smooth' })
        )
  }

  // Navigation handler
  const go = id => {
    setOpen(false)

    if (id === 'projects') {
      return nav('/projects')
    }

    if (pathname === '/') {
      scroll(id)
    } else {
      nav('/')
      setTimeout(() => scroll(id), 900)
    }
  }

  return (
    <>
      {/* DESKTOP NAVBAR */}

      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="fixed top-0 inset-x-0 z-50 transition-all"
        style={
          scrolled
            ? {
                backdropFilter: 'blur(14px)',
                background: 'color-mix(in srgb,var(--bg) 80%,transparent)',
                borderBottom: '1px solid var(--line)'
              }
            : {}
        }
      >
        <nav
          className="wrap h-16 flex items-center justify-between"
          aria-label="Main"
        >

          {/* LOGO */}

          <Link
            to="/"
            onClick={() => pathname === '/' && scroll('top')}
            className="flex items-center shrink-0"
          >
            <img
              src="/logo.png"
              alt="Abhishek Logo"
              className="h-10 w-auto max-w-[160px] object-contain"
            />
          </Link>

          {/* DESKTOP LINKS */}

          <ul className="hidden xl:flex items-center">
            {links.map(([l, id]) => (
              <li key={id}>
                <button
                  onClick={() => go(id)}
                  className="relative px-3 py-2 text-sm font-medium whitespace-nowrap"
                >
                  {l}

                  {active === id && (
                    <motion.span
                      layoutId="nav-ind"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded"
                      style={{
                        background: 'var(--acc)',
                        boxShadow: '0 0 0 1px var(--fg)'
                      }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* RIGHT ACTIONS */}

          <div className="flex items-center gap-2">

            {site.resume && (
              <a
                href={site.resume}
                download
                className="btn btn-dark hidden xl:inline-flex !py-2"
              >
                Download Resume
              </a>
            )}

            {/* THEME TOGGLE */}

            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-full border"
              style={{ borderColor: 'var(--line)' }}
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* MOBILE MENU BUTTON */}

            <button
              className="xl:hidden p-2 rounded-full border"
              style={{ borderColor: 'var(--line)' }}
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>

          </div>
        </nav>
      </motion.header>


      {/* MOBILE NAVIGATION DRAWER */}

      <AnimatePresence>
        {open && (
          <>
            {/* BACKDROP */}

            <motion.div
              key="bd"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="xl:hidden fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
            />

            {/* DRAWER */}

            <motion.aside
              key="dr"
              role="dialog"
              aria-label="Menu"
              initial={{ x: '110%' }}
              animate={{ x: 0 }}
              exit={{ x: '110%' }}
              transition={{
                type: 'spring',
                damping: 30,
                stiffness: 300
              }}
              className="xl:hidden fixed right-3 top-3 bottom-3 z-[70] w-[min(290px,85vw)] rounded-3xl p-4 flex flex-col"
              style={{
                background: 'var(--card)',
                border: '1px solid var(--line)'
              }}
            >

              {/* MOBILE LOGO & CLOSE BUTTON */}

              <div className="flex items-center justify-between px-2 pb-3">

                <Link
                  to="/"
                  onClick={() => {
                    setOpen(false)
                    if (pathname === '/') scroll('top')
                  }}
                >
                  <img
                    src="/logo.png"
                    alt="Abhishek Logo"
                    className="h-9 w-auto max-w-[140px] object-contain"
                  />
                </Link>

                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full border"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <X size={16} />
                </button>

              </div>

              {/* MOBILE LINKS */}

              <ul className="flex flex-col gap-1">
                {links.map(([l, id], i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.04 }}
                  >
                    <button
                      onClick={() => go(id)}
                      className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-[15px] font-medium transition-colors ${
                        active === id
                          ? 'bg-[var(--acc)] text-[var(--onacc)]'
                          : 'hover:bg-[var(--bg)]'
                      }`}
                    >
                      {l}

                      <ArrowUpRight
                        size={14}
                        className="opacity-50"
                      />
                    </button>
                  </motion.li>
                ))}
              </ul>

              {/* MOBILE FOOTER */}

              <div className="mt-auto pt-4 flex flex-col gap-2">

                {site.resume && (
                  <a
                    href={site.resume}
                    download
                    className="btn btn-dark justify-center !py-2.5"
                  >
                    Download Resume
                  </a>
                )}

                <p className="text-xs muted text-center">
                  {site.availability}
                </p>

              </div>

            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
