import { Link, useParams } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import SchemaDiagram from './SchemaDiagram.jsx'
import { SCHEMAS } from './data/schemas.js'
import { Bullets, Out } from './parts.jsx'
import { Missing } from './Architectures.jsx'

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
      <PageOpening crumb={<><Link to="/architectures">Architectures</Link>, warehouse schemas</>} title={s.name} lead={s.tagline} />
      <section className="tint band-s"><div className="wrap"><SchemaDiagram key={id} tables={s.tables} /></div></section>
      <section className="band">
        <div className="wrap prose arch-prose">
          <h2>How it works</h2>
          <p>{s.intro}</p>
          <p>{s.detail}</p>
          <h2>A worked example: {s.scenario.title.toLowerCase()}</h2>
          <p className="muted small">A made-up system, to show where each table fits.</p>
          <p>{s.scenario.text}</p>
          <dl className="arch-dl">{s.scenario.parts.map(c => <div key={c.name}><dt>{c.name}</dt><dd>{c.metric}</dd></div>)}</dl>
        </div>
      </section>
      <section className="tint band">
        <div className="wrap arch-three">
          <div className="prose"><h3>Use it for</h3><Bullets items={s.useCases} /></div>
          <div className="prose"><h3>What you get</h3><Bullets items={s.strengths} /></div>
          <div className="prose"><h3>What it costs</h3><Bullets items={s.costs} /></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap arch-prose">
          <h2 className="h-small">Designs that work</h2>
          {s.examples.good.map(x => <Example key={x.title} x={x} />)}
          <h2 className="h-small arch-gap">Designs that cause trouble</h2>
          {s.examples.bad.map(x => <Example key={x.title} x={x} />)}
          <div className="prose arch-gap">
            <h2>Watch out for</h2>
            <Bullets items={s.gotchas} />
            <h2>Read more</h2>
            <ul className="b">{s.resources.map(r => <li key={r.url}><Out href={r.url}>{r.title}</Out></li>)}</ul>
            <p>Compare with the <Link to={`/architectures/schemas/${other}`}>{SCHEMAS[other].name.toLowerCase()}</Link>.</p>
          </div>
        </div>
      </section>
    </>
  )
}
