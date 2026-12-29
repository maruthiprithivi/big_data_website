import { useState } from 'react'
import PageOpening from '../../shared/PageOpening.jsx'
import { PictureCards, PictureCard, NextStep } from '../../shared/cards.jsx'
import Picture from './Picture.jsx'
import { Tabs } from './nav.jsx'
import { COMPANIES } from './data/companies.js'
import { kindOf, KIND_NAME } from './kind.js'

const FILTERS = ['all', 'batch', 'streaming', 'kappa', 'lambda', 'star']

export default function Companies() {
  const [by, setBy] = useState('all')
  const list = COMPANIES.filter(c => by === 'all' || kindOf(c.pattern) === by)
  return (
    <>
      <PageOpening small title="How companies did it" tabTitle="Case studies" lead="Pick a company. Each picture shows the closest pattern." />
      <Tabs />
      <div className="wrap">
        <div className="seg arch-seg" role="group" aria-label="Show one pattern">
          {FILTERS.map(f => <button key={f} type="button" aria-pressed={by === f} onClick={() => setBy(f)}>{f === 'all' ? 'All' : KIND_NAME[f].replace(' schema', '')}</button>)}
        </div>
        <PictureCards label="Companies">
          {list.map(c => <PictureCard key={c.id} to={`/architectures/companies/${c.id}`} title={c.company} line={c.title} picture={<Picture kind={kindOf(c.pattern)} still />} />)}
        </PictureCards>
      </div>
      <NextStep to="/architectures/flash-sale" title="Try the flash sale clock" also={['/architectures', 'Processing patterns']} />
    </>
  )
}
