import { Link, NavLink } from 'react-router-dom'
import './cards.css'

/* The site's way of choosing where to go: a picture, a short name, at most one short line.
   <PictureCards>
     <PictureCard to="/architectures/lambda" title="Lambda" line="A fast path and a slow path." picture={<Squares rows={['####..##', 'o']} />} />
   </PictureCards>
   `picture` is any node drawn in white and pale blue on the blue panel: <Squares>, or your own <svg viewBox="0 0 160 90">. */
export function PictureCards({ children, label }) {
  return <ul className="cards" aria-label={label}>{children}</ul>
}

export function PictureCard({ to, title, line, picture, tag }) {
  return (
    <li>
      <Link to={to}>
        <span className="cards-art" aria-hidden="true">{picture}</span>
        <span className="cards-title">{title}{tag && <small>{tag}</small>}</span>
        {line && <span className="cards-line">{line}</span>}
      </Link>
    </li>
  )
}

/* Squares from strings, one row each: # event, o the one to follow, x stopped (dashed), > an arrow, . or space empty. */
export function Squares({ rows }) {
  const width = Math.max(...rows.map(r => r.length))
  return (
    <svg viewBox={`0 0 ${width * 20} ${rows.length * 20}`}>
      {rows.flatMap((row, y) => [...row].map((c, x) => {
        const at = { x: x * 20 + 2, y: y * 20 + 2, width: 16, height: 16, rx: 3 }
        if (c === '#' || c === 'o') return <rect key={x + '-' + y} {...at} className={c === 'o' ? 'cards-one' : 'cards-event'} />
        if (c === 'x') return <rect key={x + '-' + y} {...at} className="cards-off" />
        if (c === '>') return <path key={x + '-' + y} className="cards-arrow" d={`M${x * 20 + 3} ${y * 20 + 10}h13m-5-5 5 5-5 5`} />
        return null
      }))}
    </svg>
  )
}

/* The end of every page: one clear thing to do next, and optionally one other.
   <NextStep to="/labs/week-7" title="Run the Kafka lab" also={['/learn', 'Back to Learn']} /> */
export function NextStep({ to, title, also }) {
  return (
    <nav className="wrap cards-next" aria-label="Next">
      <Link className="btn main" to={to}>{title}</Link>
      {also && <Link className="btn" to={also[0]}>{also[1]}</Link>}
    </nav>
  )
}

/* The row of section links under a small h1. The current one is filled, like the top nav.
   <SectionNav label="Architectures" items={[['/architectures', 'Patterns'], ['/architectures/schemas', 'Schemas']]} />
   The first item is marked current only on its own address. */
export function SectionNav({ items, label }) {
  return (
    <nav className="wrap cards-tabs" aria-label={label}>
      {items.map(([to, name], i) => <NavLink key={to} to={to} end={i === 0}>{name}</NavLink>)}
    </nav>
  )
}
