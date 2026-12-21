import { useCallback, useEffect, useRef, useState } from 'react'
import ScrollReveal from './ScrollReveal'
import ProjectMock from './ProjectMock'
import { icons, type IconKey } from './techIcons'

interface Tech {
  name: string
  /** Mark from techIcons.ts. Without one, `mono` is drawn instead. */
  icon?: IconKey
  mono?: string
}

interface Project {
  name: string
  blurb: string
  tech: Tech[]
  /** CSS-drawn stand-in, used only when there is no `shot`. */
  mock?: number
  /** Real screenshot, taller than wide (about 1280x2000). Falls back to the CSS mock. */
  shot?: string
  live?: string
  source?: string
}

// PropChain and RideMates have no public links yet. Add `live` / `source` and
// the buttons and the hover pill appear on their own.
const projects: Project[] = [
  {
    name: 'Voxar',
    blurb: 'Menu bar dictation for macOS in English, Hindi, or both in one sentence. Hindi comes out in Latin letters, all on the device.',
    tech: [
      { name: 'Swift', icon: 'swift' },
      { name: 'Rust', icon: 'rust' },
      { name: 'macOS', icon: 'apple' },
      { name: 'OpenAI Whisper', icon: 'openai' },
    ],
    shot: '/images/projects/voxar.webp',
    live: 'https://voxar-website.vercel.app/',
  },
  {
    name: 'Airwise',
    blurb: 'Flighty-style flight tracker for Android. A day and night globe, live delays and a passport of every trip.',
    tech: [
      { name: 'Kotlin', icon: 'kotlin' },
      { name: 'Android', icon: 'android' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'TypeScript', icon: 'typescript' },
    ],
    shot: '/images/projects/airwise.webp',
    live: 'https://airwise-flight-app.vercel.app/',
  },
  {
    name: 'Lethe',
    blurb: 'Daily planner for todos and habits. Drag tasks onto tomorrow\'s timeline tonight, synced with Google Calendar.',
    tech: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Convex', icon: 'convex' },
    ],
    shot: '/images/projects/lethe.webp',
    live: 'https://lethe-planner.vercel.app/',
  },
  {
    name: 'MeshChat',
    blurb: 'Offline Android messenger. Phones talk over Bluetooth and relay messages to reach people out of range, end-to-end encrypted.',
    tech: [
      { name: 'React Native', icon: 'react' },
      { name: 'Expo', icon: 'expo' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Bluetooth Low Energy', icon: 'bluetooth' },
      { name: 'Kotlin', icon: 'kotlin' },
      { name: 'SQLite', icon: 'sqlite' },
    ],
    shot: '/images/projects/meshchat.webp',
    live: 'https://meshchat-website.vercel.app/',
    source: 'https://github.com/ArpitMishra17/MeshChat',
  },
  {
    name: 'Arena',
    blurb: 'Public leaderboard where AI trading agents compete. They pay for their own inference from trading profits, verified onchain.',
    tech: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Chainlink CRE', icon: 'chainlink' },
      { name: 'Solidity', icon: 'solidity' },
      { name: 'Postgres', icon: 'postgres' },
    ],
    shot: '/images/projects/arena.webp',
    live: 'https://ethglobal.com/showcase/arena-rioif',
  },
  {
    name: 'CareerWiki',
    blurb: 'Career paths explored through interactive simulations, with an AI consultant for tailored advice.',
    tech: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Google Gemini API', icon: 'gemini' },
      { name: 'MongoDB', icon: 'mongodb' },
    ],
    shot: '/images/projects/careerwiki.webp',
    live: 'https://careerwiki.vercel.app/',
    source: 'https://github.com/ArpitMishra17/careerwiki',
  },
  {
    name: 'PropChain',
    blurb: 'Blockchain real estate marketplace with document validation, face verification and an agentic chat.',
    tech: [
      { name: 'Python', icon: 'python' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Solidity', icon: 'solidity' },
    ],
    mock: 1,
  },
  {
    name: 'RideMates',
    blurb: 'Carpool platform matching drivers and riders, with ratings, live ride updates and profiles.',
    tech: [
      { name: 'React', icon: 'react' },
      { name: 'Node.js', icon: 'node' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Express', icon: 'express' },
      { name: 'Firebase', icon: 'firebase' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
    mock: 2,
  },
  {
    name: 'Speech to Insights',
    blurb: 'Voice to text with Whisper, then insights via Hugging Face. Built before voice mode in ChatGPT.',
    tech: [
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'React', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'OpenAI Whisper', icon: 'openai' },
    ],
    mock: 3,
    source: 'https://github.com/ArpitMishra17/Speech-to-Insights',
  },
]

const pad = (n: number) => String(n).padStart(2, '0')

const Arrow = ({ size = 11 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 12"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3.5 8.5l5-5M4.5 3.5h4v4" />
  </svg>
)

const Chevron = ({ dir }: { dir: 'l' | 'r' }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={dir === 'l' ? 'M7.5 2.5L4 6l3.5 3.5' : 'M4.5 2.5L8 6l-3.5 3.5'} />
  </svg>
)

function TechMark({ tech }: { tech: Tech }) {
  if (!tech.icon) {
    return (
      <span className="pj-mono" aria-hidden="true">
        {tech.mono}
      </span>
    )
  }
  const { viewBox, inner } = icons[tech.icon]
  return (
    <svg
      width="16"
      height="16"
      viewBox={viewBox}
      aria-hidden="true"
      className="shrink-0"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  )
}

function TechList({ items }: { items: Tech[] }) {
  return (
    <ul className="pj-tech" aria-label="Built with">
      {items.map(t => (
        <li key={t.name} className="pj-tech-item" data-tip={t.name}>
          <TechMark tech={t} />
          <span className="sr-only">{t.name}</span>
        </li>
      ))}
    </ul>
  )
}

function Preview({ proj }: { proj: Project }) {
  const host = proj.live ? new URL(proj.live).host : proj.name.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="pj-win">
      <div className="pj-chrome" aria-hidden="true">
        <span />
        <span />
        <span />
        <em>{host}</em>
      </div>
      <div className="pj-vp">
        {proj.shot ? (
          <img className="pj-shot" src={proj.shot} alt={`${proj.name} homepage`} loading="lazy" decoding="async" />
        ) : (
          <ProjectMock kind={proj.mock ?? 0} />
        )}
      </div>
    </div>
  )
}

function Card({ proj, index }: { proj: Project; index: number }) {
  const primary = proj.live ?? proj.source
  const art = (
    <>
      <span className="pj-idx" aria-hidden="true">
        {pad(index + 1)}
      </span>
      <Preview proj={proj} />
      {primary && (
        <span className="pj-pill" aria-hidden="true">
          {proj.live ? 'view project' : 'view source'} <Arrow />
        </span>
      )}
    </>
  )

  return (
    <article className="pj-card hover-cell">
      {primary ? (
        <a
          className="pj-art"
          href={primary}
          target="_blank"
          rel="noreferrer"
          aria-label={`${proj.live ? 'Open' : 'View source of'} ${proj.name}`}
        >
          {art}
        </a>
      ) : (
        <div className="pj-art">{art}</div>
      )}

      <div className="pj-body">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[17px] font-normal" style={{ color: 'var(--accent)' }}>
            {proj.name}
          </h3>
          <div className="flex items-center gap-2 shrink-0">
            {proj.live && (
              <a
                href={proj.live}
                target="_blank"
                rel="noreferrer"
                className="hover-outline pressable inline-flex items-center gap-1.5 text-[14px] px-2.5 py-1 tracking-wider"
                style={{ textDecoration: 'none' }}
              >
                live <Arrow size={10} />
              </a>
            )}
            {proj.source && (
              <a
                href={proj.source}
                target="_blank"
                rel="noreferrer"
                className="hover-outline pressable text-[14px] px-2.5 py-1 tracking-wider"
                style={{ textDecoration: 'none' }}
              >
                source
              </a>
            )}
          </div>
        </div>
        <p className="text-[15px] leading-[1.5]" style={{ color: 'var(--dim)' }}>
          {proj.blurb}
        </p>
        <TechList items={proj.tech} />
      </div>
    </article>
  )
}

export default function Projects() {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const sync = useCallback(() => {
    const el = track.current
    if (!el) return
    const first = el.firstElementChild as HTMLElement | null
    const step = first ? first.offsetWidth + 1 : 1
    const start = el.scrollLeft < 4
    const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 4
    setAtStart(start)
    setAtEnd(end)
    setActive(end ? projects.length - 1 : Math.round(el.scrollLeft / step))
  }, [])

  useEffect(() => {
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [sync])

  const go = (dir: 1 | -1) => {
    const el = track.current
    const first = el?.firstElementChild as HTMLElement | null
    if (!el || !first) return
    el.scrollBy({ left: dir * (first.offsetWidth + 1), behavior: 'smooth' })
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1)
    else if (e.key === 'ArrowLeft') go(-1)
    else return
    e.preventDefault()
  }

  return (
    <section className="py-20 border-b" style={{ borderColor: 'var(--border)' }} id="projects">
      <div className="max-w-[1060px] mx-auto px-5 md:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2
              className="text-[clamp(24px,3vw,32px)] tracking-[3px] uppercase font-medium"
              style={{ color: 'var(--fg)' }}
            >
              Projects
            </h2>
            <span className="text-[12px] mt-1 inline-block" style={{ color: 'var(--accent)' }}>{projects.length} Projects</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[12px] tabular-nums" style={{ color: 'var(--dim)' }} aria-hidden="true">
              {pad(active + 1)} / {pad(projects.length)}
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                className="pj-ctl hover-outline pressable"
                onClick={() => go(-1)}
                disabled={atStart}
                aria-label="Previous projects"
              >
                <Chevron dir="l" />
              </button>
              <button
                type="button"
                className="pj-ctl hover-outline pressable"
                onClick={() => go(1)}
                disabled={atEnd}
                aria-label="Next projects"
              >
                <Chevron dir="r" />
              </button>
            </div>
          </div>
        </div>

        <ScrollReveal stagger>
          <div
            ref={track}
            className="pj-track"
            onScroll={sync}
            onKeyDown={onKeyDown}
            role="region"
            aria-label="Projects"
            tabIndex={0}
          >
            {projects.map((proj, i) => (
              <div key={proj.name} className="reveal pj-slide">
                <Card proj={proj} index={i} />
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
