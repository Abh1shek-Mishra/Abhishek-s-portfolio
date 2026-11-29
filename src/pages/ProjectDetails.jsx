import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { projects } from '../data/projects.js'
import { Cover, Ext, Reveal } from '../components/ui.jsx'
import { Contact } from '../sections/Sections.jsx'
import NotFound from './NotFound.jsx'

// Section labels adapt to the project type.
const L = {
  web: {
    problem: 'Client Requirements',
    objective: 'Business Objective',
    implementation: 'Design & Development Process',
  },
  automation: {
    problem: 'The Manual Workflow',
    objective: 'Automation Objective',
    implementation: 'Implementation',
  },
  dashboard: {
    problem: 'Business Requirements',
    objective: 'Objective',
    implementation: 'Data Sources & Processing',
  },
  analytics: {
    problem: 'Business Question',
    objective: 'Analytical Approach',
    implementation: 'Cleaning & Implementation',
  },
}

const Block = ({ title, children, i }) => (
  <Reveal
    className={`grid md:grid-cols-12 gap-4 py-10 border-t ${
      i % 2 ? 'md:[&>*:first-child]:order-2' : ''
    }`}
  >
    <h2 className="display text-3xl md:col-span-4">{title}</h2>
    <div className="md:col-span-8 text-lg leading-relaxed">
      {children}
    </div>
  </Reveal>
)

export default function ProjectDetails() {
  const { slug } = useParams()
  const [zoom, setZoom] = useState(null)

  const i = projects.findIndex((p) => p.slug === slug)
  const p = projects[i]

  if (!p) return <NotFound />

  const l = L[p.projectType] || L.web

  const ph = (
    <span className="muted">
      Details to be added. Edit this project in src/data/projects.js.
    </span>
  )

  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]

  const rows = [
    ['Overview', p.overview],
    [l.problem, p.problem],
    [l.objective, p.objective],
    ['My Contribution', p.contribution],
    [l.implementation, p.implementation],
  ]

  return (
    <main>
      <article className="wrap pt-28 pb-20">

        {/* Back Navigation */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        {/* Project Categories and Status */}
        <div className="mt-8 flex flex-wrap gap-2">
          {p.categories.map((c) => (
            <span key={c} className="pill">
              {c}
            </span>
          ))}

          <span className="pill">{p.projectSource}</span>
          <span className="pill">{p.status}</span>
        </div>

        {/* Project Title */}
        <h1 className="display text-4xl md:text-7xl mt-5 max-w-5xl">
          {p.title}
        </h1>

        {p.client && (
          <p className="mt-3 muted">Client: {p.client}</p>
        )}

        {/* Project Description */}
        <p className="mt-6 text-xl muted max-w-3xl">
          {p.description}
        </p>

        {/* Main Project Image */}
        <Reveal className="mt-10 h-72 md:h-[540px] rounded-[36px] overflow-hidden border">
          <Cover p={p} />
        </Reveal>

        {/* Technologies Used */}
        <div className="mt-6 flex flex-wrap gap-2">
          {p.technologies.map((t) => (
            <span key={t} className="pill">
              {t}
            </span>
          ))}
        </div>

        {/* External Links */}
        <div className="mt-6 flex gap-5">
          <Ext url={p.liveUrl}>Live Preview</Ext>
          <Ext url={p.githubUrl}>GitHub Repository</Ext>
        </div>

        {/* Project Details */}
        <div className="mt-14">

          {rows.map(([t, v], k) => (
            <Block key={t} title={t} i={k}>
              {v || ph}
            </Block>
          ))}

          {/* Architecture */}
          {!!p.architecture.length && (
            <Block title="Architecture" i={1}>
              <div className="flex flex-wrap items-center gap-2">
                {p.architecture.map((a, k) => (
                  <span
                    key={a}
                    className="flex items-center gap-2"
                  >
                    <span className="pill !text-sm">{a}</span>

                    {k < p.architecture.length - 1 && (
                      <ArrowRight size={14} className="muted" />
                    )}
                  </span>
                ))}
              </div>
            </Block>
          )}

          {/* Key Features */}
          <Block
            title={
              p.status === 'Completed'
                ? 'Key Features'
                : 'Planned / Potential Features'
            }
            i={0}
          >
            {p.features.length ? (
              <ul className="grid sm:grid-cols-2 gap-2 text-base">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="card !rounded-2xl px-4 py-3"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            ) : (
              ph
            )}
          </Block>

          {/* Gallery - Only displayed when images exist */}
          {p.gallery?.length > 0 && (
            <Block title="Gallery" i={1}>
              <div className="grid sm:grid-cols-2 gap-3">
                {p.gallery.map((g, k) => (
                  <button
                    key={g}
                    onClick={() => setZoom(g)}
                    className="rounded-2xl overflow-hidden border"
                  >
                    <img
                      src={g}
                      alt={`${p.title} screenshot ${k + 1}`}
                      loading="lazy"
                      className="w-full hover:scale-105 transition-transform duration-500"
                    />
                  </button>
                ))}
              </div>
            </Block>
          )}

          {/* Challenges & Solutions */}
          <Block title="Challenges & Solutions" i={0}>
            {p.challenges || ph}
          </Block>

          {/* Outcome & Learnings */}
          <Block title="Outcome & Learnings" i={1}>
            {p.outcome || ph}
          </Block>

        </div>

        {/* Previous and Next Projects */}
        <nav
          className="grid sm:grid-cols-2 gap-4 mt-6"
          aria-label="More projects"
        >
          <Link
            to={`/projects/${prev.slug}`}
            className="card p-6"
          >
            <span className="muted text-sm">← Previous</span>
            <p className="display text-xl mt-2">
              {prev.title}
            </p>
          </Link>

          <Link
            to={`/projects/${next.slug}`}
            className="card p-6 sm:text-right"
          >
            <span className="muted text-sm">Next →</span>
            <p className="display text-xl mt-2">
              {next.title}
            </p>
          </Link>
        </nav>

      </article>

      {/* Image Zoom Modal */}
      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoom(null)}
          className="fixed inset-0 z-[90] bg-black/80 grid place-items-center p-6 cursor-zoom-out"
        >
          <img
            src={zoom}
            alt="Enlarged screenshot"
            className="max-h-full max-w-full rounded-2xl"
          />
        </div>
      )}

      <Contact />
    </main>
  )
}