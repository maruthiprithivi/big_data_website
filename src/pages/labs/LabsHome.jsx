import { useEffect } from 'react'
import PageOpening from '../../shared/PageOpening.jsx'
import { PictureCards, PictureCard, Squares, NextStep } from '../../shared/cards.jsx'
import { useSteps } from '../../shared/store.js'
import { WEEKS, labPath } from '../../shared/course.js'
import './labs.css'

// One small picture and one short line for each week.
const LOOKS = {
  1: ['A flash sale, five ways.', ['o.......', '##......', '###.....', '########']],
  2: ['Ask a live API, page by page.', ['##.>.o..', '##.>....', '##.>....']],
  3: ['Catch orders as they arrive.', ['#.#.#.>.', '......>#', '.o....##']],
  4: ['Turn raw files into tables.', ['##....##', '...##...', '...oo...', '##....##']],
  5: ['Split a job into parts.', ['###.###', '###.###', '.......', '###.ooo']],
  6: ['Copies that survive a failure.', ['##.##.xx', '##.##.xx', 'oo.##.xx']],
  7: ['Teams read one log.', ['########', '........', '####oooo', '........', '########']],
  8: ['Find what is slow.', ['########', '##......', '##......', '##.....o']],
}

export default function LabsHome() {
  const { steps, isDone } = useSteps()
  useEffect(() => { document.title = 'Labs · IS459' }, [])
  const count = w => w.steps.filter(s => isDone(w.n, s)).length
  const next = WEEKS.find(w => count(w) < w.steps.length)
  const started = Object.values(steps).some(list => list.length)
  return (
    <div className="labs">
      <PageOpening small title="Labs" tabTitle="Labs" lead="Pick a week. Each lab runs on your own laptop." />
      <section className="wrap labs-weeks" aria-label="Weekly labs">
        <PictureCards label="Weeks">
          {WEEKS.map(w => {
            const done = count(w)
            const tag = done === w.steps.length ? 'Finished' : done ? `${done} of ${w.steps.length} steps` : null
            const [line, rows] = LOOKS[w.n] || ['', ['####', '####']]
            return <PictureCard key={w.n} to={labPath(w.n)} title={`${w.n}. ${w.short}`} tag={tag} line={line} picture={<Squares rows={rows} />} />
          })}
        </PictureCards>
        <ul className="labs-also">
          <li><a className="btn" href="/setup">Set up your laptop</a></li>
          <li><a className="btn" href="/learning-path">How the weeks connect</a></li>
          <li><a className="btn" href="/fix">Fix a problem</a></li>
        </ul>
      </section>
      {next
        ? <NextStep to={labPath(next.n)} title={`${started ? 'Carry on with' : 'Start'} week ${next.n}`} />
        : <NextStep to="/learning-path" title="See how the weeks connect" />}
    </div>
  )
}
