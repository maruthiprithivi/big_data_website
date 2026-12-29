import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import { COMPANIES } from './data/companies.js'

const FILTERS = ['All', 'Lambda', 'Kappa', 'Streaming', 'Batch', 'Star']

export default function Companies() {
  const [by, setBy] = useState('All')
  const list = COMPANIES.filter(c => by === 'All' || c.pattern.toLowerCase().includes(by.toLowerCase()))
  return (
    <>
      <PageOpening crumb={<Link to="/architectures">Architectures</Link>} title="How companies did it" tabTitle="Case studies"
        lead="What each company needed, what it built and what to take from it. The pattern names are this course’s reading, not the company’s, and each page says how far it has been checked." />
      <div className="wrap arch-end">
        <div className="seg arch-seg" role="group" aria-label="Show one pattern">
          {FILTERS.map(f => <button key={f} type="button" aria-pressed={by === f} onClick={() => setBy(f)}>{f}</button>)}
        </div>
        <table className="tabl stack">
          <thead><tr><th>Company</th><th>The problem</th><th>Pattern</th></tr></thead>
          <tbody>{list.map(c => (
            <tr key={c.id}><td data-l="Company"><Link to={`/architectures/companies/${c.id}`}>{c.company}</Link></td><td data-l="The problem">{c.title}</td><td data-l="Pattern">{c.pattern}</td></tr>
          ))}</tbody>
        </table>
      </div>
    </>
  )
}
