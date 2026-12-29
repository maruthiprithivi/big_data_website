import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import { labPath, WEEKS } from '../../shared/course.js'
import { CONCEPTS } from './concepts.jsx'
import Missing from './Missing.jsx'

export default function Concept() {
  const { slug } = useParams()
  const concept = CONCEPTS.find((c) => c.slug === slug)
  if (!concept) return <Missing />
  const { Figure } = concept
  const week = WEEKS.find((w) => w.n === concept.week)

  return (
    <>
      <PageOpening crumb={<><Link to="/learn">Learn</Link> / Concepts</>} title={concept.title} lead={concept.lead} />
      <div className="wrap learn-body">
        <div className="learn-fig"><Figure key={slug} /></div>
        <div className="learn-prose">
          {concept.sections.map(([h, p]) => <section key={h}><h2>{h}</h2><p>{p}</p></section>)}
          <Check key={slug} {...concept.check} />
          <h2>Try it on your laptop</h2>
          <p><Link to={labPath(week.n)}>Week {week.n}: {week.title}</Link></p>
          <h2>Sources</h2>
          <ul className="refs">{concept.sources.map(([t, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{t}</a></li>)}</ul>
        </div>
      </div>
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
