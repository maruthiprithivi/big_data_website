import { Link } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import data from './curriculum.js'
import { CONCEPTS } from './concepts.jsx'
import { useProgress } from './progress.js'

export default function Curriculum() {
  const [done] = useProgress()
  const all = data.phases.flatMap((p) => p.levels)
  const count = all.filter((l) => done.includes(l.id)).length

  return (
    <>
      <PageOpening title={data.title} tabTitle="Learn" lead="Five phases, from how data moves to streaming. Do them in order, or open the one you need.">
        <p className="prog" aria-live="polite"><span>{count} of {all.length} levels finished</span></p>
      </PageOpening>
      <div className="wrap learn-body">
        {data.phases.map((phase) => (
          <section className="learn-phase" key={phase.id} aria-labelledby={`phase-${phase.id}`}>
            <h3 id={`phase-${phase.id}`}>{phase.name}: {phase.subtitle}</h3>
            <p className="muted">{phase.goal}</p>
            <div className="cells">
              {phase.levels.map((level) => (
                <Link key={level.id} to={`/learn/level/${level.id}`} className={done.includes(level.id) ? 'done' : undefined}>
                  <i>{level.id}</i>
                  {level.name}{done.includes(level.id) ? ', finished' : ''}
                </Link>
              ))}
            </div>
          </section>
        ))}
        <section className="learn-phase" aria-labelledby="concepts">
          <h2 id="concepts" className="h-small">Concepts you can try</h2>
          <div className="cells">
            {CONCEPTS.map((c, i) => <Link key={c.slug} to={`/learn/concepts/${c.slug}`}><i>{i + 1}</i>{c.title}</Link>)}
          </div>
        </section>
        <p><Link to="/learn/glossary">Glossary of terms</Link></p>
      </div>
    </>
  )
}
