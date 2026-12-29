import { Link } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import Chooser from './Chooser.jsx'
import { PATTERNS } from './data/patterns.js'
import { SCHEMAS } from './data/schemas.js'
import { COMPARE } from './data/compare.js'
import { COMPANIES } from './data/companies.js'

const Rows = ({ head, rows }) => (
  <table className="tabl stack">
    <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.map(([to, name, ...rest]) => (
      <tr key={to}><td data-l={head[0]}><Link to={to}>{name}</Link></td>{rest.map((c, i) => <td key={head[i + 1]} data-l={head[i + 1]}>{c}</td>)}</tr>
    ))}</tbody>
  </table>
)

export default function Index() {
  return (
    <>
      <PageOpening crumb="Architectures" title="Pick a design for the job" tabTitle="Architectures"
        lead="Four ways to move data from where it is made to where it is used, two ways to model it in a warehouse, and how some companies have done it." />
      <section className="field band-s">
        <div className="wrap">
          <h2 className="h-small">Which one do I need?</h2>
          <Chooser />
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="h-small">Processing patterns</h2>
          <Rows head={['Pattern', 'In short', 'Level']}
            rows={Object.entries(PATTERNS).map(([id, p]) => [`/architectures/${id}`, p.name, p.tagline, p.level])} />
          <h2 className="h-small arch-gap">Side by side</h2>
          <table className="tabl stack">
            <thead><tr>{COMPARE.heads.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
            <tbody>{COMPARE.rows.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i} data-l={COMPARE.heads[i]}>{c}</td>)}</tr>)}</tbody>
          </table>
          <h2 className="h-small arch-gap">Warehouse schemas</h2>
          <Rows head={['Schema', 'In short', 'Level']}
            rows={Object.entries(SCHEMAS).map(([id, s]) => [`/architectures/schemas/${id}`, s.name, s.tagline, s.level])} />
        </div>
      </section>
      <section className="tint band">
        <div className="wrap two">
          <div>
            <h2 className="h-small">One hour to restock a flash sale</h2>
            <p>A fictional shop, a clock you can move, and four designs that see different amounts of the sale.</p>
            <p className="arch-gap-s"><Link className="btn" to="/architectures/flash-sale">Run the clock</Link></p>
          </div>
          <div>
            <h2 className="h-small">How companies did it</h2>
            <p>{COMPANIES.length} case studies, with a source and a date beside each figure.</p>
            <p className="arch-gap-s"><Link className="btn" to="/architectures/companies">Read the case studies</Link></p>
          </div>
        </div>
      </section>
    </>
  )
}
