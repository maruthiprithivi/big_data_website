import { useState } from 'react'
import PageOpening from '../../shared/PageOpening.jsx'
import Icon from '../../shared/Icon.jsx'
import { NextStep } from '../../shared/cards.jsx'
import { WEEKS, labPath } from '../../shared/course.js'
import { Link } from 'react-router-dom'
import Film from './Film.jsx'
import Figure from './Figure.jsx'
import Partitions from './Partitions.jsx'
import Replicas from './Replicas.jsx'
import Commits from './Commits.jsx'
import './motion.css'

/* One thing on screen at a time: pick a picture, then play with it. */
const PICKS = [
  ['story', 'event', 'The whole story', () => <Figure name="story" steps />],
  ['keys', 'key', 'Send an event', Partitions],
  ['copies', 'replica', 'Stop a machine', Replicas],
  ['commits', 'offset', 'Keep your place', Commits],
  ['weeks', 'lab', 'Week by week', Weeks],
]

function Weeks() {
  const [week, setWeek] = useState(1)
  return (
    <>
      <div className="motion-weeks" role="group" aria-label="Week">
        {WEEKS.map((w) => (
          <button type="button" className="btn" key={w.n} aria-pressed={w.n === week} onClick={() => setWeek(w.n)}>{w.n}. {w.short}</button>
        ))}
      </div>
      <Figure key={week} name={`week-${week}`} steps />
      <p><Link to={labPath(week)}>Open the week {week} lab</Link></p>
    </>
  )
}

export default function Motion() {
  const [pick, setPick] = useState('story')
  const [, , title, Shown] = PICKS.find((p) => p[0] === pick)
  return (
    <>
      <PageOpening small title="Videos" lead="Watch the film, then try it yourself." />
      <div className="wrap motion-grid">
        <Film />
        <section aria-labelledby="motion-try">
          <h2 id="motion-try">Try it</h2>
          <div className="motion-picks" role="group" aria-label="Pick a figure">
            {PICKS.map(([id, icon, name]) => (
              <button type="button" key={id} aria-pressed={id === pick} onClick={() => setPick(id)}>
                <span><Icon name={icon} size={52} color="var(--on-field)" /></span>{name}
              </button>
            ))}
          </div>
          <div aria-label={title} role="region"><Shown key={pick} /></div>
        </section>
      </div>
      <NextStep to="/learn" title="Learn the topics" also={['/labs', 'Go to the labs']} />
    </>
  )
}
