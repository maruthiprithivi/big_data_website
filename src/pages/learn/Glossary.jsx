import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import terms from './glossary.js'

export default function Glossary() {
  const [q, setQ] = useState('')
  const found = terms.filter((t) => `${t.term} ${t.def}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <>
      <PageOpening crumb={<Link to="/learn">Learn</Link>} title="Glossary" lead="The words that keep coming up, in a sentence each." />
      <div className="wrap learn-body">
        <label className="learn-search">Find a term<input type="search" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <p className="small muted" aria-live="polite">{found.length} of {terms.length} terms</p>
        <dl className="learn-terms">
          {found.map((t) => <div key={t.term}><dt>{t.term}</dt><dd>{t.def}</dd></div>)}
        </dl>
      </div>
    </>
  )
}
