import { useState } from 'react'
import { Link } from 'react-router-dom'
import { WEEKS, labPath } from '../../shared/course.js'
import PageOpening from '../../shared/PageOpening.jsx'
import Film from './Film.jsx'
import Figure from './Figure.jsx'
import SquaresStory from './SquaresStory.jsx'
import Partitions from './Partitions.jsx'
import Replicas from './Replicas.jsx'
import Commits from './Commits.jsx'
import './motion.css'

const FIGURES = [
  ['story', 'One square is one event', 'Step through the film at your own speed.', SquaresStory],
  ['keys', 'Same key, same partition', 'Send an event and see where its key puts it.', Partitions],
  ['copies', 'Stop a machine', 'Every block is kept three times. Press a machine to stop it.', Replicas],
  ['commits', 'Keep your place', 'Two teams read one log. Read, commit, then crash one.', Commits],
]

function Weeks() {
  const [week, setWeek] = useState(1)
  return (
    <>
      <div className="motion-weeks" role="group" aria-label="Week">
        {WEEKS.map((w) => (
          <button type="button" className="btn" key={w.n} aria-pressed={w.n === week} onClick={() => setWeek(w.n)}>Week {w.n}, {w.short}</button>
        ))}
      </div>
      <Figure key={week} name={`week-${week}`} />
      <p><Link to={labPath(week)}>Open the week {week} lab</Link></p>
    </>
  )
}

export default function Motion() {
  return (
    <>
      <PageOpening title="Videos" lead="One short film, and figures you can stop, press and try." />
      <div className="wrap motion-grid">
        <Film />
        {FIGURES.map(([id, title, text, Figure]) => (
          <section key={id} id={id} aria-labelledby={`${id}-h`}>
            <h2 id={`${id}-h`}>{title}</h2>
            <p className="muted">{text}</p>
            <Figure />
          </section>
        ))}
        <section aria-labelledby="weeks-h">
          <h2 id="weeks-h">Week by week</h2>
          <p className="muted">The idea behind each lab, as a picture. Pick a week.</p>
          <Weeks />
        </section>
      </div>
    </>
  )
}
