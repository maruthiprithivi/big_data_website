import PageOpening from '../../shared/PageOpening.jsx'
import { PictureCards, PictureCard, NextStep } from '../../shared/cards.jsx'
import Picture from './Picture.jsx'
import { Tabs } from './nav.jsx'
import { PATTERNS } from './data/patterns.js'
import { COMPARE } from './data/compare.js'

const LINES = {
  batch: 'The answer can wait until tomorrow.',
  streaming: 'Only what is happening now matters.',
  kappa: 'Live answers, and history you can replay.',
  lambda: 'Live answers, corrected by a nightly run.',
}

export default function Index() {
  return (
    <>
      <PageOpening small title="Architectures" lead="Four ways to move data. Pick one to see it run." />
      <Tabs />
      <div className="wrap arch-four">
        <PictureCards label="Processing patterns">
          {Object.entries(PATTERNS).map(([id, p]) => (
            <PictureCard key={id} to={`/architectures/${id}`} title={p.name.replace(' architecture', '')} line={LINES[id]} picture={<Picture kind={id} />} />
          ))}
        </PictureCards>
        <details className="arch-longer">
          <summary>Compare all four side by side</summary>
          <table className="tabl stack">
            <thead><tr>{COMPARE.heads.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
            <tbody>{COMPARE.rows.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i} data-l={COMPARE.heads[i]}>{c}</td>)}</tr>)}</tbody>
          </table>
        </details>
      </div>
      <NextStep to="/architectures/batch" title="Start with batch" also={['/architectures/flash-sale', 'Try the flash sale clock']} />
    </>
  )
}
