import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { labPath, WEEKS } from '../../shared/course.js'
import { NextStep } from '../../shared/cards.jsx'
import { CONCEPTS } from './concepts.jsx'
import { Opening, Points } from './parts.jsx'
import Missing from './Missing.jsx'

export default function Concept() {
  const { slug } = useParams()
  const at = CONCEPTS.findIndex((c) => c.slug === slug)
  if (at < 0) return <Missing />
  const concept = CONCEPTS[at]
  const { Figure } = concept
  const week = WEEKS.find((w) => w.n === concept.week)
  const next = CONCEPTS[at + 1]

  return (
    <>
      <Opening title={concept.title} line={concept.lead} />
      <div className="wrap learn-body">
        <Figure key={slug} />
        <Points items={concept.points} />
        <Check key={`check-${slug}`} {...concept.check} />
        <details className="learn-more" key={`more-${slug}`}>
          <summary>Read more</summary>
          {concept.sections.map(([h, p]) => <section key={h}><h2>{h}</h2><p>{p}</p></section>)}
          <ul>{concept.sources.map(([t, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{t}</a></li>)}</ul>
        </details>
        <p className="learn-finish"><Link to={labPath(week.n)}>Practise in the week {week.n} lab</Link></p>
      </div>
      <NextStep to={next ? `/learn/concepts/${next.slug}` : '/learn'} title={next ? `Next: ${next.title}` : 'Back to topics'} also={['/learn/concepts', 'All concepts']} />
    </>
  )
}

function Check({ question, options, right, wrong }) {
  const [picked, setPicked] = useState(null)
  return (
    <div className="ask">
      <h3>{question}</h3>
      {options.map(([text, ok], i) => (
        <button type="button" key={text} className={picked === i ? (ok ? 'ok' : 'no') : undefined} aria-pressed={picked === i} onClick={() => setPicked(i)}>{text}</button>
      ))}
      <output>{picked === null ? '' : options[picked][1] ? right : wrong}</output>
    </div>
  )
}
