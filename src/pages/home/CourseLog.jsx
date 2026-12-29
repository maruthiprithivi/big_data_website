import { Link } from 'react-router-dom'
import Icon from '../../shared/Icon.jsx'
import { useSteps } from '../../shared/store.js'
import { WEEKS, labPath } from '../../shared/course.js'

export default function CourseLog() {
  const { isDone } = useSteps()
  const state = WEEKS.map(w => {
    const n = w.steps.filter(s => isDone(w.n, s)).length
    return { done: n === w.steps.length, n }
  })
  const at = state.map(s => s.done).lastIndexOf(true)
  return (
    <section className="band" id="weekly-labs">
      <div className="wrap">
        <div className="head">
          <h2>Eight labs, in order</h2>
          <p className="muted">Each lab takes about 30 minutes in class. It turns blue when you finish its in-class steps, and the pointer moves on. Only this browser knows.</p>
        </div>
        <div className="log">
          <div className="lane">
            <h3><Icon name="lab" />Labs</h3>
            <div className="cells">
              {WEEKS.map((w, i) => (
                <Link key={w.n} to={labPath(w.n)} className={state[i].done ? 'done' : ''}>
                  <i>{w.n}</i>
                  <span className="home-cell">{w.title}{state[i].n > 0 && <small>{state[i].done ? 'Finished' : `${state[i].n} of ${w.steps.length} steps`}</small>}</span>
                </Link>
              ))}
            </div>
            <div className="reader" aria-hidden="true">
              <svg viewBox="0 0 20 16" style={{ left: at < 0 ? 0 : `calc(${(at + 0.5) * 100 / WEEKS.length}% - 10px)` }}><path d="M10 0 20 16H0z" /></svg>
            </div>
          </div>
        </div>
        <p className="small muted home-under"><Link to="/learning-path">See how the weeks build on each other</Link></p>
      </div>
    </section>
  )
}
