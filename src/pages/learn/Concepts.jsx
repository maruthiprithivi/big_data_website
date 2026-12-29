import { CONCEPTS } from './concepts.jsx'
import { PictureCards, NextStep } from '../../shared/cards.jsx'
import { Opening, Tile } from './parts.jsx'

export default function Concepts() {
  return (
    <>
      <Opening title="Concepts you can try" line="Press, stop and break things to see what happens." />
      <div className="wrap learn-body">
        <PictureCards label="Concepts">
          {CONCEPTS.map((c) => <Tile key={c.slug} to={`/learn/concepts/${c.slug}`} icon={c.icon} name={c.title} />)}
        </PictureCards>
      </div>
      <NextStep to="/learn" title="Back to topics" />
    </>
  )
}
