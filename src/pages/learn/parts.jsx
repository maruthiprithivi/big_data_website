import PageOpening from '../../shared/PageOpening.jsx'
import Icon from '../../shared/Icon.jsx'
import { PictureCard, SectionNav } from '../../shared/cards.jsx'

const SECTIONS = [['/learn', 'Topics'], ['/learn/concepts', 'Concepts'], ['/learn/glossary', 'Glossary']]

/* The short opening of every Learn page: a small h1, one line, then the section links. */
export function Opening({ crumb, title, line, tabTitle, children }) {
  return (
    <>
      <PageOpening small crumb={crumb} title={title} tabTitle={tabTitle} lead={line} />
      <SectionNav label="Learn" items={SECTIONS} />
      {children && <div className="wrap">{children}</div>}
    </>
  )
}

export function Tile({ to, icon, name, done }) {
  return <PictureCard to={to} title={name} tag={done ? 'Finished' : undefined} picture={<Icon name={icon} size={96} color="var(--on-field)" />} />
}

export function Points({ items }) {
  return (
    <ul className="learn-points">
      {items.map(([icon, text]) => <li key={text}><Icon name={icon} size={44} />{text}</li>)}
    </ul>
  )
}
