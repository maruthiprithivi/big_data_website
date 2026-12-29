import { useState } from 'react'
import { Opening } from './parts.jsx'
import Icon from '../../shared/Icon.jsx'
import { NextStep } from '../../shared/cards.jsx'
import terms from './glossary.js'

const ICONS = {
  OLAP: 'chart', OLTP: 'database', ETL: 'pipeline', 'Stateful Processing': 'layers', MapReduce: 'mapreduce', 'Event Log': 'log',
  'Materialized View': 'table', Partitioning: 'partition', Backpressure: 'funnel', 'Data Lake': 'lake', Windowing: 'clock', 'Columnar Storage': 'columnar',
}

export default function Glossary() {
  const [q, setQ] = useState('')
  const found = terms.filter((t) => `${t.term} ${t.def}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <>
      <Opening title="Glossary" line="Press a word to see what it means." />
      <div className="wrap learn-body">
        <label className="learn-search">Find a term<input type="search" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <p className="small muted" aria-live="polite">{found.length} of {terms.length} terms</p>
        <div className="learn-terms">
          {found.map((t) => (
            <details key={t.term}>
              <summary><Icon name={ICONS[t.term] || 'book'} size={44} />{t.term}</summary>
              <p>{t.def}</p>
            </details>
          ))}
        </div>
      </div>
      <NextStep to="/learn" title="Back to topics" />
    </>
  )
}
