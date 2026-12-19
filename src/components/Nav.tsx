import { Link, useLocation } from 'react-router-dom'

interface NavProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  /** Drop below the ssh strip while it is showing. */
  shifted?: boolean
}

const SECTIONS = ['experience', 'projects', 'craft', 'blog', 'contact']

export default function Nav({ theme, onToggleTheme, shifted = false }: NavProps) {
  const location = useLocation()
  const isHome = location.pathname === '/'

  // Router <Link> instead of <a href="/#id">, which forces a full page reload
  // when clicked from a blog post.
  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`)

  return (
    <nav
      className="nav-shift fixed top-0 left-0 right-0 z-[1000] flex justify-between items-center backdrop-blur-[12px] border-b select-none"
      data-shifted={shifted}
      style={{
        background: 'color-mix(in srgb, var(--bg) 85%, transparent)',
        borderColor: 'var(--border)',
        fontSize: '15px',
        padding: '10px 32px',
      }}
    >
      <div className="flex items-center" style={{ gap: '6px' }}>
        <Link
          to="/"
          className="pressable hover:no-underline"
          style={{ color: 'var(--fg)', fontFamily: "'Geist Pixel', monospace", letterSpacing: '1px', textDecoration: 'none' }}
        >
          arpit_mishra
        </Link>
        <span aria-hidden="true" style={{ color: 'var(--border)' }}>
          /
        </span>
        <div className="hidden md:flex" style={{ gap: '2px' }}>
          {SECTIONS.map(id => (
            <Link key={id} to={sectionHref(id)} className="pressable hover-accent" style={{ padding: '4px 10px' }}>
              {id}
            </Link>
          ))}
        </div>
      </div>
      <div className="flex items-center" style={{ gap: '10px' }}>
        <Link to={sectionHref('blog')} className="pressable hover-accent md:hidden text-[14px] tracking-wider" style={{ padding: '4px 10px' }}>
          blog
        </Link>
        <button
          type="button"
          onClick={onToggleTheme}
          className="pressable cursor-pointer"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          style={{
            position: 'relative',
            width: '56px',
            height: '28px',
            borderRadius: '9999px',
            border: 'none',
            background: theme === 'dark' ? 'var(--bg)' : 'var(--border)',
            padding: '3px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transition: 'background var(--dur-ui) var(--ease-out)',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: '22px',
              height: '22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1,
              color: theme === 'light' ? '#fff' : 'var(--dim)',
              transition: 'color var(--dur-ui) var(--ease-out)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.79" y2="19.79" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.79" y2="4.22" />
            </svg>
          </span>
          <span
            aria-hidden="true"
            style={{
              width: '22px',
              height: '22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1,
              color: theme === 'dark' ? '#fff' : 'var(--dim)',
              transition: 'color var(--dur-ui) var(--ease-out)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </span>
          {/* transform, not left — a layout-animated knob drops frames */}
          <span
            aria-hidden="true"
            className="theme-knob"
            style={{
              position: 'absolute',
              top: '3px',
              left: '3px',
              width: '22px',
              height: '22px',
              borderRadius: '9999px',
              background: 'var(--accent)',
              transform: theme === 'light' ? 'translateX(0)' : 'translateX(28px)',
            }}
          />
        </button>
      </div>
    </nav>
  )
}
