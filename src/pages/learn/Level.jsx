import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import Note from '../../shared/Note.jsx'
import { Code } from '../../shared/code.jsx'
import { WEEKS, labPath } from '../../shared/course.js'
import data from './curriculum.js'
import { useProgress } from './progress.js'
import Missing from './Missing.jsx'

const LEVELS = data.phases.flatMap((phase) => phase.levels.map((level) => ({ ...level, phase })))

export default function Level() {
  const { id } = useParams()
  const [done, toggle] = useProgress()
  const at = LEVELS.findIndex((l) => l.id === id)
  if (at < 0) return <Missing />
  const level = LEVELS[at]
  const task = level.bossFight || level.microTask
  const finished = done.includes(level.id)
  const prev = LEVELS[at - 1], next = LEVELS[at + 1]

  return (
    <>
      <PageOpening crumb={<><Link to="/learn">Learn</Link> / {level.phase.name}</>} title={level.name} lead={level.concept} />
      <div className="wrap learn-body">
        <div className="learn-prose">
          <h2>Why it matters</h2>
          <p>{level.whyItMatters}</p>
          <Note>{level.analogy}</Note>
          {level.codeExample && (
            <>
              <h2>Example</h2>
              <Code title={level.codeExample.language} copy>{level.codeExample.code}</Code>
            </>
          )}
          {task && (
            <>
              <h2>{level.bossFight ? 'Challenge' : 'Quick task'}: {task.name}</h2>
              <p>{task.description}</p>
              <p><strong>You start with:</strong> {task.input}</p>
              <Answer key={level.id} text={task.expectedOutput} />
            </>
          )}
          {level.references?.length > 0 && (
            <>
              <h2>Read more</h2>
              <ul className="refs">{level.references.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noreferrer">{r.title}</a></li>)}</ul>
            </>
          )}
          {level.week && (
            <>
              <h2>Practise it in a lab</h2>
              <p><Link to={labPath(level.week)}>Week {level.week}: {WEEKS[level.week - 1].title}</Link></p>
            </>
          )}
          <div className="learn-actions">
            <button type="button" className="btn main" aria-pressed={finished} onClick={() => toggle(level.id)}>
              {finished ? 'Finished. Undo' : 'Mark as finished'}
            </button>
          </div>
          <nav className="learn-nav" aria-label="Levels">
            {prev ? <Link to={`/learn/level/${prev.id}`}>Previous: {prev.name}</Link> : <span />}
            {next && <Link to={`/learn/level/${next.id}`}>Next: {next.name}</Link>}
          </nav>
        </div>
      </div>
    </>
  )
}

/* Closed until asked for, so the task can be tried first. */
function Answer({ text }) {
  const [open, setOpen] = useState(false)
  return (
    <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>What a good result looks like</summary>
      <p>{text}</p>
    </details>
  )
}
