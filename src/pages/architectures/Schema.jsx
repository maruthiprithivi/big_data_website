import { Link, useParams } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import { NextStep } from '../../shared/cards.jsx'
import SchemaDiagram from './SchemaDiagram.jsx'
import { Tabs } from './nav.jsx'
import { SCHEMAS } from './data/schemas.js'
import { Bullets, Out, Points, Longer } from './parts.jsx'
import { Missing } from './Architectures.jsx'

const SHORT = {
  star: {
    lead: 'One table of numbers, with flat tables around it.',
    points: [['search', 'Joins', 'One for each dimension'], ['database', 'Storage', 'Some values are repeated'], ['users', 'Choose it when', 'People query it often and need it simple']],
  },
  snowflake: {
    lead: 'A star whose dimensions are split into smaller tables.',
    points: [['search', 'Joins', 'One more for each level'], ['database', 'Storage', 'Each value is stored once'], ['layers', 'Choose it when', 'Hierarchies are deep and change often']],
  },
}

const Example = ({ x }) => (
  <details>
    <summary>{x.title}</summary>
    <p>{x.description}</p>
    <dl className="arch-dl">{x.columns.map(c => <div key={c.table}><dt><code>{c.table}</code></dt><dd><code>{c.cols.join(', ')}</code></dd></div>)}</dl>
    <p><strong>Why.</strong> {x.why}</p>
    {x.fix && <p><strong>Instead.</strong> {x.fix}</p>}
  </details>
)

export default function Schema() {
  const { id } = useParams()
  const s = SCHEMAS[id]
  if (!s) return <Missing />
  const other = id === 'star' ? 'snowflake' : 'star'
  return (
    <>
      <PageOpening small crumb={<Link to="/architectures/schemas">Schemas</Link>} title={s.name} lead={SHORT[id].lead} />
      <Tabs />
      <section className="tint band-s"><div className="wrap"><SchemaDiagram key={id} tables={s.tables} /></div></section>
      <Points items={SHORT[id].points} />
      <Longer>
        <h2>How it works</h2>
        <p>{s.intro}</p>
        <p>{s.detail}</p>
        <h2>A worked example: {s.scenario.title.toLowerCase()}</h2>
        <p className="muted small">A made-up system, to show where each table fits.</p>
        <p>{s.scenario.text}</p>
        <dl className="arch-dl">{s.scenario.parts.map(c => <div key={c.name}><dt>{c.name}</dt><dd>{c.metric}</dd></div>)}</dl>
        <h2>Use it for</h2><Bullets items={s.useCases} />
        <h2>What you get</h2><Bullets items={s.strengths} />
        <h2>What it costs</h2><Bullets items={s.costs} />
        <h2>Designs that work</h2>
        {s.examples.good.map(x => <Example key={x.title} x={x} />)}
        <h2>Designs that cause trouble</h2>
        {s.examples.bad.map(x => <Example key={x.title} x={x} />)}
        <h2>Watch out for</h2><Bullets items={s.gotchas} />
        <h2>Read more</h2>
        <ul className="b">{s.resources.map(r => <li key={r.url}><Out href={r.url}>{r.title}</Out></li>)}</ul>
      </Longer>
      <NextStep to={`/architectures/schemas/${other}`} title={`Compare: ${SCHEMAS[other].name}`} also={['/architectures/companies', 'How companies did it']} />
    </>
  )
}
