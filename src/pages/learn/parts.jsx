import { useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Icon from '../../shared/Icon.jsx'

/* The short opening of every Learn page: section links, crumb, title, one line. */
export function Opening({ crumb, title, line, tabTitle, children }) {
  useEffect(() => { document.title = `${tabTitle || title} · IS459` }, [title, tabTitle])
  return (
    <div className="wrap learn-open">
      <nav className="learn-tabs" aria-label="Learn">
        <NavLink to="/learn" end>Topics</NavLink>
        <NavLink to="/learn/concepts">Concepts</NavLink>
        <NavLink to="/learn/glossary">Glossary</NavLink>
      </nav>
      {crumb && <p className="learn-crumb muted">{crumb}</p>}
      <h1>{title}</h1>
      {line && <p className="learn-line muted">{line}</p>}
      {children}
    </div>
  )
}

/* A picture tile: the whole thing is the link. */
export function Tile({ to, icon, name, line, done }) {
  return (
    <Link className="learn-tile" to={to}>
      <span className="learn-pic"><Icon name={icon} size={60} color="var(--on-field)" /></span>
      <b>{name}</b>
      {line && <span className="muted">{line}</span>}
      {done && <span className="learn-done">Finished</span>}
    </Link>
  )
}

export function Points({ items }) {
  return (
    <ul className="learn-points">
      {items.map(([icon, text]) => <li key={text}><Icon name={icon} size={44} />{text}</li>)}
    </ul>
  )
}
