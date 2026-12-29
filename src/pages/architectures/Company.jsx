import { Link, useParams } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import Icon from '../../shared/Icon.jsx'
import { NextStep } from '../../shared/cards.jsx'
import Picture from './Picture.jsx'
import { Tabs } from './nav.jsx'
import { COMPANIES } from './data/companies.js'
import { Bullets, Out, Tech, Longer } from './parts.jsx'
import { kindOf, KIND_LINK, KIND_NAME } from './kind.js'
import { Missing } from './Architectures.jsx'

export default function Company() {
  const { id } = useParams()
  const i = COMPANIES.findIndex(x => x.id === id)
  if (i < 0) return <Missing />
  const c = COMPANIES[i], next = COMPANIES[(i + 1) % COMPANIES.length], kind = kindOf(c.pattern)
  const steps = [
    ['target', 'The problem', c.story?.need || c.challenge],
    ['pipeline', 'What they built', c.story?.did || c.solution],
    ['lightbulb', 'Take away', c.story?.copy || c.learnings[0]],
  ]
  return (
    <>
      <PageOpening small crumb={<Link to="/architectures/companies">Case studies</Link>} title={c.company} lead={c.title} tabTitle={c.company} />
      <Tabs />
      {c.figures.length > 0 && (
        <section className="field band-s">
          <ul className="wrap arch-figures">
            {c.figures.map(f => (
              <li key={f.label}><b>{f.value}</b><span>{f.label}</span><small>{f.asOf}. <Out href={f.source.url}>{f.source.title}</Out></small></li>
            ))}
          </ul>
        </section>
      )}
      <div className="wrap arch-story-wrap">
        {!c.story && <p className="def">Not checked against a source. Read the company’s own writing before you quote it.</p>}
        {c.since && <p className="def">{c.since.text} <Out href={c.since.source.url}>Source</Out></p>}
        <ol className="arch-story">
          {steps.map(([icon, head, text]) => <li key={head}><Icon name={icon} size={52} /><h2>{head}</h2><p>{text}</p></li>)}
        </ol>
        <Link className="arch-closest" to={KIND_LINK[kind]}>
          <span className="cards-art"><Picture kind={kind} /></span>
          <span>Closest pattern<b>{KIND_NAME[kind]}</b></span>
        </Link>
        {c.story && <p className="small">Source: <Out href={c.story.source.url}>{c.story.source.title}</Out></p>}
      </div>
      <Longer>
        <p className="muted small">{c.industry}. {c.pattern}.</p>
        {c.story && <p className="muted small">The list below comes from the earlier version of this page and is not checked.</p>}
        <h2>The pieces</h2>
        <Bullets items={c.pieces} />
        <Tech names={c.technologies} />
        {c.learnings && <><h2>More to take away</h2><Bullets items={c.learnings.slice(1)} /></>}
        {c.reading.length > 0 && (
          <><h2>Company reading</h2><ul className="b">{c.reading.map(r => <li key={r.url}><Out href={r.url}>{r.title}</Out></li>)}</ul></>
        )}
        <h2>Figures we could not source</h2>
        <p>The earlier version of this site gave these without a source. Don’t quote them.</p>
        <dl className="arch-dl">{c.unsourced.map(u => <div key={u.label}><dt>{u.label}</dt><dd>{u.value}</dd></div>)}</dl>
      </Longer>
      <NextStep to={`/architectures/companies/${next.id}`} title={`Next: ${next.company}`} also={['/architectures/companies', 'All companies']} />
    </>
  )
}
