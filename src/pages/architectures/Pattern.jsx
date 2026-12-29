import { useParams, Link } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import { NextStep } from '../../shared/cards.jsx'
import FlowDiagram from './FlowDiagram.jsx'
import { Tabs } from './nav.jsx'
import { PATTERNS } from './data/patterns.js'
import { COMPARE } from './data/compare.js'
import { Bullets, Out, Points, Longer } from './parts.jsx'
import { Missing } from './Architectures.jsx'

const row = (label, id) => COMPARE.rows.find(r => r[0] === label)[COMPARE.heads.findIndex(h => h.toLowerCase() === id)]

export default function Pattern() {
  const { id } = useParams()
  const p = PATTERNS[id]
  if (!p) return <Missing />
  const ids = Object.keys(PATTERNS)
  const next = ids[(ids.indexOf(id) + 1) % ids.length]
  return (
    <>
      <PageOpening small crumb={<Link to="/architectures">Architectures</Link>} title={p.name} lead={`Choose it when: ${row('Choose it when', id).replace(/^./, c => c.toLowerCase())}.`} />
      <Tabs />
      <section className="field band-s"><div className="wrap"><FlowDiagram key={id} name={p.name} nodes={p.nodes} edges={p.edges} /></div></section>
      <Points items={[
        ['clock', 'The answer is ready', row('The answer is ready', id)],
        ['code', 'Programs to look after', row('Programs to look after', id)],
        ['retry', 'Fixing a mistake', row('Fixing a mistake', id)],
      ]} />
      <Longer>
        <h2>How it works</h2>
        <p>{p.intro}</p>
        <p>{p.detail}</p>
        <h2>A worked example: {p.scenario.title.toLowerCase()}</h2>
        <p className="muted small">A made-up system, to show where each part fits.</p>
        <p>{p.scenario.text}</p>
        <dl className="arch-dl">{p.scenario.parts.map(c => <div key={c.name}><dt>{c.name}</dt><dd>{c.metric}</dd></div>)}</dl>
        <h2>Use it for</h2><Bullets items={p.useCases} />
        <h2>What you get</h2><Bullets items={p.strengths} />
        <h2>What it costs</h2><Bullets items={p.costs} />
        <h2>Watch out for</h2><Bullets items={p.watch} />
        <h2>Read more</h2>
        <ul className="b">{p.resources.map(r => <li key={r.url}><Out href={r.url}>{r.title}</Out></li>)}</ul>
      </Longer>
      <NextStep to={`/architectures/${next}`} title={`Next: ${PATTERNS[next].name.replace(' architecture', '')}`} also={['/architectures', 'All four patterns']} />
    </>
  )
}
