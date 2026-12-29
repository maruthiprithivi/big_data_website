import { Link, useParams } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import FlowDiagram from './FlowDiagram.jsx'
import { PATTERNS } from './data/patterns.js'
import { Bullets, Out } from './parts.jsx'
import { Missing } from './Architectures.jsx'

export default function Pattern() {
  const { id } = useParams()
  const p = PATTERNS[id]
  if (!p) return <Missing />
  return (
    <>
      <PageOpening crumb={<><Link to="/architectures">Architectures</Link>, {p.level.toLowerCase()}</>} title={p.name} lead={p.tagline} />
      <section className="field band-s"><div className="wrap"><FlowDiagram key={id} name={p.name} nodes={p.nodes} edges={p.edges} /></div></section>
      <section className="band">
        <div className="wrap prose arch-prose">
          <h2>How it works</h2>
          <p>{p.intro}</p>
          <p>{p.detail}</p>
          <h2>A worked example: {p.scenario.title.toLowerCase()}</h2>
          <p className="muted small">A made-up system, to show where each part fits.</p>
          <p>{p.scenario.text}</p>
          <dl className="arch-dl">{p.scenario.parts.map(c => <div key={c.name}><dt>{c.name}</dt><dd>{c.metric}</dd></div>)}</dl>
        </div>
      </section>
      <section className="tint band">
        <div className="wrap arch-three">
          <div className="prose"><h3>Use it for</h3><Bullets items={p.useCases} /></div>
          <div className="prose"><h3>What you get</h3><Bullets items={p.strengths} /></div>
          <div className="prose"><h3>What it costs</h3><Bullets items={p.costs} /></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap prose arch-prose">
          <h2>Watch out for</h2>
          <Bullets items={p.watch} />
          <h2>Read more</h2>
          <ul className="b">{p.resources.map(r => <li key={r.url}><Out href={r.url}>{r.title}</Out></li>)}</ul>
          <p className="arch-gap">Other patterns: {Object.entries(PATTERNS).filter(([k]) => k !== id).map(([k, o]) => <span key={k} className="arch-also"><Link to={`/architectures/${k}`}>{o.name}</Link></span>)}</p>
        </div>
      </section>
    </>
  )
}
