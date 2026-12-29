import { useState } from 'react'
import { Opening } from './parts.jsx'
import terms from './glossary.js'

export default function Glossary() {
  const [q, setQ] = useState('')
  const found = terms.filter((t) => `${t.term} ${t.def}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <>
      <Opening title="Glossary" line="One sentence for each word." />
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
