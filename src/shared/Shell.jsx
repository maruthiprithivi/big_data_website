import { NavLink, Link, useLocation } from 'react-router-dom'
import { useStored } from './store.js'
import { REPO } from './course.js'

export const NAV = [['/labs', 'Labs'], ['/exercises', 'Exercises'], ['/architectures', 'Architectures'], ['/learn', 'Learn'], ['/motion', 'Videos']]

export const Mark = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
    {[[1, 3], [11, 3], [1, 12.5], [11, 12.5], [21, 12.5], [1, 22]].map(([x, y]) => <rect key={x + ',' + y} x={x} y={y} width="8" height="7" rx="1.6" />)}
    <path d="M21.6 24.8v-1a1.2 1.2 0 0 1 1.2-1.2H24M26 22.6h1.2a1.2 1.2 0 0 1 1.2 1.2v1M28.4 26.2v1a1.2 1.2 0 0 1-1.2 1.2H26M24 28.4h-1.2a1.2 1.2 0 0 1-1.2-1.2v-1" fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
)

/* Follows the system until the reader picks one. */
function ThemeButton() {
  const [theme, setTheme] = useStored('theme', null)
  const dark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  const next = dark ? 'light' : 'dark'
  return (
    <button type="button" className="theme" aria-label={`Use the ${next} theme`} onClick={() => { document.documentElement.dataset.theme = next; setTheme(next) }}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" /></svg>
    </button>
  )
}

export default function Shell({ children }) {
  const home = useLocation().pathname === '/'
  return (
    <div className={home ? 'at-home' : undefined}>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="wrap">
          <Link className="brand" to="/" aria-label="IS459, home"><Mark />IS459</Link>
          <nav aria-label="Main">{NAV.map(([to, name]) => <NavLink key={to} to={to}>{name}</NavLink>)}</nav>
          <ThemeButton />
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="night">
        <div className="wrap">
          <div>
            <b className="foot-name">IS459, the companion site</b>
            <p className="small">An independent, personal site by Maruthi Prithivirajan, made for his students. It is not an official page of any university.</p>
          </div>
          <nav aria-label="Footer">
            <Link to="/setup">Set up your laptop</Link>
            <Link to="/fix">Fix a problem</Link>
            <a href={REPO}>Labs on GitHub</a>
            <a href="https://thelocalnode.dev">The Local Node</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
