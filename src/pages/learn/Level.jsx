import { Link, useParams } from 'react-router-dom'
import { Code } from '../../shared/code.jsx'
import { WEEKS, labPath } from '../../shared/course.js'
import Figure from '../motion/Figure.jsx'
import data from './curriculum.js'
import { TOPICS } from './topics.js'
import { useProgress } from './progress.js'
import { Opening, Points } from './parts.jsx'
import Missing from './Missing.jsx'

const LEVELS = data.phases.flatMap((phase) => phase.levels.map((level) => ({ ...level, phase })))

export default function Level() {
  const { id } = useParams()
  const [done, toggle] = useProgress()
  const at = LEVELS.findIndex((l) => l.id === id)
  if (at < 0) return <Missing />
  const level = LEVELS[at]
  const topic = TOPICS[level.id]
  const task = level.bossFight || level.microTask
  const finished = done.includes(level.id)
  const prev = LEVELS[at - 1], next = LEVELS[at + 1]

  return (
    <>
      <Opening crumb={`Topic ${at + 1} of ${LEVELS.length}, ${level.phase.subtitle}`} title={level.name} line={topic.gist}>
        <nav className="learn-dots" aria-label="All topics">
          {LEVELS.map((l, i) => (
            <Link key={l.id} to={`/learn/level/${l.id}`} title={l.name} aria-label={`Topic ${i + 1}, ${l.name}${done.includes(l.id) ? ', finished' : ''}`}
              aria-current={l.id === id ? 'page' : undefined} className={done.includes(l.id) ? 'on' : undefined} />
          ))}
        </nav>
      </Opening>
      <div className="wrap learn-body">
        <Figure key={level.id} name={topic.figure} steps />
        <Points items={topic.points} />

        {task && (
          <section className="learn-try">
            <h2>Your turn</h2>
            <p>{task.description}</p>
            <details key={level.id}>
              <summary>What a good result looks like</summary>
              <p><strong>You start with:</strong> {task.input}</p>
              <p>{task.expectedOutput}</p>
            </details>
            {level.week && <p><Link to={labPath(level.week)}>Practise in the week {level.week} lab: {WEEKS[level.week - 1].title}</Link></p>}
          </section>
        )}

        <details className="learn-more" key={`more-${level.id}`}>
          <summary>Read more</summary>
          <p>{level.concept}</p>
          <p>{level.whyItMatters}</p>
          <p>{level.analogy}</p>
          {level.codeExample && <Code title={level.codeExample.language} copy>{level.codeExample.code}</Code>}
          <ul>{level.references?.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noreferrer">{r.title}</a></li>)}</ul>
        </details>

        <nav className="learn-foot" aria-label="Previous and next topic">
          {prev ? <Link to={`/learn/level/${prev.id}`}>Previous: {prev.name}</Link> : <span />}
          <button type="button" className="btn" aria-pressed={finished} onClick={() => toggle(level.id)}>{finished ? 'Finished. Undo' : 'Mark as finished'}</button>
          <Link className="btn main" to={next ? `/learn/level/${next.id}` : '/learn'}>{next ? `Next: ${next.name}` : 'All topics'}</Link>
        </nav>
      </div>
    </>
  )
}
