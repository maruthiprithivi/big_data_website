import PageOpening from '../../shared/PageOpening.jsx'
import { PictureCards, PictureCard, NextStep } from '../../shared/cards.jsx'
import Picture from './Picture.jsx'
import { Tabs } from './nav.jsx'

export default function Schemas() {
  return (
    <>
      <PageOpening small title="Warehouse schemas" lead="Two ways to lay out tables for questions." />
      <Tabs />
      <div className="wrap arch-two">
        <PictureCards label="Warehouse schemas">
          <PictureCard to="/architectures/schemas/star" title="Star" line="Flat tables around the numbers. Fewer joins." picture={<Picture kind="star" />} />
          <PictureCard to="/architectures/schemas/snowflake" title="Snowflake" line="Split tables. Each value stored once." picture={<Picture kind="snowflake" />} />
        </PictureCards>
      </div>
      <NextStep to="/architectures/schemas/star" title="Start with star" also={['/architectures', 'Processing patterns']} />
    </>
  )
}
