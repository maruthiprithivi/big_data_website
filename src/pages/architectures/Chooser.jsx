import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PATTERNS } from './data/patterns.js'

/* The old site's decision tree, one question at a time. A string that names a question leads on; a pattern id ends it. */
const QUESTIONS = {
  live: { ask: 'Do you need to process data as it arrives?', yes: 'history', no: 'large' },
  history: { ask: 'Do you also need to analyse historical data?', yes: 'lambda', no: 'replay' },
  large: { ask: 'Do you need complex analytics on large datasets?', yes: 'batch', no: 'batch' },
  replay: { ask: 'Do you need to replay past events and process them again?', yes: 'kappa', no: 'streaming' },
}
const WHY = {
  lambda: 'You need quick answers and accurate history, so you run a batch path and a stream path side by side.',
  kappa: 'One stream path does everything. To rebuild history you replay the log.',
  streaming: 'Only what is happening now matters, so keep a single stream path and no replay.',
  batch: 'Nothing has to be answered straight away, so scheduled jobs are the simplest thing that works.',
}

export default function Chooser() {
  const [answers, setAnswers] = useState([])
  let at = 'live'
  for (const a of answers) at = QUESTIONS[at][a]
  const result = PATTERNS[at]
  return (
    <div className="arch-choose">
      {answers.length > 0 && (
        <ol className="arch-path">
          {answers.map((a, i) => {
            let q = 'live'
            for (const b of answers.slice(0, i)) q = QUESTIONS[q][b]
            return <li key={q}><button type="button" onClick={() => setAnswers(answers.slice(0, i))}><span>{QUESTIONS[q].ask}</span><b>{a === 'yes' ? 'Yes' : 'No'}</b><span className="arch-change">Change</span></button></li>
          })}
        </ol>
      )}
      <div aria-live="polite">
        {result ? (
          <div className="arch-answer">
            <h3>Start with {result.name}</h3>
            <p>{WHY[at]}</p>
            <div className="row">
              <Link className="btn main" to={`/architectures/${at}`}>See how it works</Link>
              <button type="button" className="btn" onClick={() => setAnswers([])}>Start again</button>
            </div>
          </div>
        ) : (
          <div className="arch-answer">
            <h3>{QUESTIONS[at].ask}</h3>
            <div className="row">
              <button type="button" className="btn" onClick={() => setAnswers([...answers, 'yes'])}>Yes</button>
              <button type="button" className="btn" onClick={() => setAnswers([...answers, 'no'])}>No</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
