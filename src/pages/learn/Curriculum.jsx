import { Link } from 'react-router-dom'
import data from './curriculum.js'
import { TOPICS } from './topics.js'
import { useProgress } from './progress.js'
import { PictureCards, NextStep } from '../../shared/cards.jsx'
import { Opening, Tile } from './parts.jsx'

const LEVELS = data.phases.flatMap((p) => p.levels)

export default function Curriculum() {
  const [done] = useProgress()
  const count = LEVELS.filter((l) => done.includes(l.id)).length
  const next = LEVELS.find((l) => !done.includes(l.id))

  return (
    <>
      <Opening title="Learn data engineering" tabTitle="Learn" line={`${LEVELS.length} topics, each with a picture. Go in order.`}>
        <div className="learn-start">
          {next && <Link className="btn main" to={`/learn/level/${next.id}`}>{count ? 'Continue' : 'Start here'}: {next.name}</Link>}
          <p className="learn-dots" role="img" aria-label={`${count} of ${LEVELS.length} finished`}>
            {LEVELS.map((l) => <i key={l.id} className={done.includes(l.id) ? 'on' : undefined} />)}
          </p>
        </div>
      </Opening>
      <div className="wrap learn-body">
        {data.phases.map((phase) => (
          <section className="learn-phase" key={phase.id} aria-labelledby={`phase-${phase.id}`}>
            <h2 id={`phase-${phase.id}`}>{phase.id}. {phase.subtitle}</h2>
            <PictureCards label={phase.subtitle}>
              {phase.levels.map((l) => (
                <Tile key={l.id} to={`/learn/level/${l.id}`} icon={TOPICS[l.id].icon} name={l.name} done={done.includes(l.id)} />
              ))}
            </PictureCards>
          </section>
        ))}
      </div>
      <NextStep to="/learn/concepts" title="Try the concepts" also={['/labs', 'Go to the labs']} />
    </>
  )
}
