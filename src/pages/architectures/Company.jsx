import { Link, useParams } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import { COMPANIES } from './data/companies.js'
import { Bullets, Out, Tech } from './parts.jsx'
import { Missing } from './Architectures.jsx'

export default function Company() {
  const { id } = useParams()
  const c = COMPANIES.find(x => x.id === id)
  if (!c) return <Missing />
  return (
    <>
      <PageOpening crumb={<><Link to="/architectures/companies">Case studies</Link>, {c.company}</>} title={c.title} lead={c.subtitle || c.industry} tabTitle={c.company} />
      {c.figures.length > 0 && (
        <section className="field band-s">
          <ul className="wrap arch-figures">
            {c.figures.map(f => (
              <li key={f.label}><b>{f.value}</b><span>{f.label}</span><small>{f.asOf}. <Out href={f.source.url}>{f.source.title}</Out></small></li>
            ))}
          </ul>
        </section>
      )}
      <section className="band">
        <div className="wrap prose arch-prose">
          {c.since && <p className="def">{c.since.text} <Out href={c.since.source.url}>{c.since.source.title}</Out></p>}
          {c.story ? (
            <>
              <h2>The problem</h2>
              <p>{c.story.need}</p>
              <h2>What they built</h2>
              <p className="muted small">{c.industry}. {c.pattern}.</p>
              <p>{c.story.did}</p>
              <h2>What to take away</h2>
              <p>{c.story.copy}</p>
              <p><Out href={c.story.source.url}>{c.story.source.title}</Out></p>
              <details className="arch-gap">
                <summary>More from the earlier version of this page</summary>
                <p>Not checked against a source.</p>
                <Bullets items={c.pieces} />
                <Tech names={c.technologies} />
              </details>
            </>
          ) : (
            <>
              <p className="def">We have not checked this description of the system against a source. Read the company’s own writing before you quote it.</p>
              <h2>The problem</h2>
              <p>{c.challenge}</p>
              <h2>What they built</h2>
              <p className="muted small">{c.industry}. {c.pattern}.</p>
              <p>{c.solution}</p>
              <Bullets items={c.pieces} />
              <Tech names={c.technologies} />
              <h2>What to take away</h2>
              <Bullets items={c.learnings} />
            </>
          )}
          {c.reading.length > 0 && (
            <>
              <h2>Company reading</h2>
              <ul className="b">{c.reading.map(r => <li key={r.url}><Out href={r.url}>{r.title}</Out></li>)}</ul>
            </>
          )}
          <details>
            <summary>Figures we could not source</summary>
            <p>The earlier version of this site gave these without a source. They are not checked, so don’t quote them.</p>
            <dl className="arch-dl">{c.unsourced.map(u => <div key={u.label}><dt>{u.label}</dt><dd>{u.value}</dd></div>)}</dl>
          </details>
        </div>
      </section>
    </>
  )
}
