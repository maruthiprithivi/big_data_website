import { Link, useLocation } from 'react-router-dom'
import '../../shared/cards.css'

/* The section links, in the shared style. A pattern page or a company page keeps its section filled. */
export function Tabs() {
  const { pathname } = useLocation()
  const at = pathname.includes('/schemas') ? 'Schemas' : pathname.includes('/companies') ? 'Companies' : 'Patterns'
  return (
    <nav className="wrap cards-tabs" aria-label="Architectures">
      {[['/architectures', 'Patterns'], ['/architectures/schemas', 'Schemas'], ['/architectures/companies', 'Companies']].map(([to, name]) => (
        <Link key={to} to={to} aria-current={at === name ? 'page' : undefined}>{name}</Link>
      ))}
    </nav>
  )
}
