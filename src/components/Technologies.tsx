import { icons, type IconKey } from './techIcons'

interface Tech {
  name: string
  icon: IconKey
}

interface Group {
  title: string
  items: Tech[]
}

// Languages are their own row so the other rows can be about frameworks and
// services without repeating TypeScript in both "frontend" and "backend".
const groups: Group[] = [
  {
    title: 'Languages',
    items: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Python', icon: 'python' },
      { name: 'C++', icon: 'cpp' },
    ],
  },
  {
    title: 'Build',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Node.js', icon: 'node' },
      { name: 'FastAPI', icon: 'fastapi' },
    ],
  },
  {
    title: 'Data',
    items: [
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'pgvector', icon: 'pgvector' },
      { name: 'Weaviate', icon: 'weaviate' },
      { name: 'MongoDB', icon: 'mongodb' },
    ],
  },
  {
    title: 'AI',
    items: [
      { name: 'AI SDK', icon: 'aisdk' },
      { name: 'LangChain', icon: 'langchain' },
      { name: 'Hugging Face', icon: 'huggingface' },
    ],
  },
  {
    title: 'Ship',
    items: [
      { name: 'Vercel', icon: 'vercel' },
      { name: 'AWS', icon: 'aws' },
      { name: 'Convex', icon: 'convex' },
      { name: 'Docker', icon: 'docker' },
      { name: 'GitHub', icon: 'github' },
    ],
  },
  {
    title: 'AI tools',
    items: [
      { name: 'Claude Code', icon: 'claude' },
      { name: 'Codex', icon: 'codex' },
      { name: 'OpenCode', icon: 'opencode' },
      { name: 'Pi', icon: 'pi' },
      { name: 'T3 Code', icon: 't3code' },
    ],
  },
]

function Logo({ icon }: { icon: IconKey }) {
  const { viewBox, inner } = icons[icon]
  return (
    <svg
      width="18"
      height="18"
      viewBox={viewBox}
      aria-hidden="true"
      className="shrink-0"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  )
}

const total = groups.reduce((n, g) => n + g.items.length, 0)

export default function Technologies() {
  return (
    <section className="py-20 border-b" style={{ borderColor: 'var(--border)' }} id="craft">
      <div className="max-w-[1060px] mx-auto px-5 md:px-8">
        <div className="mb-8">
          <h2
            className="text-[clamp(24px,3vw,32px)] tracking-[3px] uppercase font-medium"
            style={{ color: 'var(--fg)' }}
          >
            Craft
          </h2>
          <span className="text-[12px] mt-1 inline-block" style={{ color: 'var(--accent)' }}>
            {total} tools
          </span>
        </div>

        <ul className="flex flex-col">
          {groups.map(group => (
            <li
              key={group.title}
              className="craft-row -mx-3 flex flex-col gap-2.5 px-3 py-[18px] md:-mx-6 md:flex-row md:items-center md:justify-between md:gap-8 md:px-6"
            >
              <div
                className="text-[17px] md:text-[20px] leading-7 tracking-wider"
                style={{ fontFamily: "'Geist Pixel', 'Geist Mono', monospace", color: 'var(--fg)' }}
              >
                {group.title}
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2.5 md:justify-end">
                {group.items.map(item => (
                  <li
                    key={item.name}
                    className="flex items-center gap-2 text-[13px] md:text-[14px] cursor-default"
                    style={{ color: 'var(--fg)' }}
                  >
                    <Logo icon={item.icon} />
                    {item.name}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
