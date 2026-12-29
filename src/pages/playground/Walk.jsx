// A figure you can step through: squares are words, and they move from one stage to the next.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Note from '../../shared/Note.jsx';
import PageOpening from '../../shared/PageOpening.jsx';
import { DEFAULT_LINES, MAX_WORDS } from './words.js';
import './playground.css';

export default function Walk({ crumb, title, lead, figure, build, sources, children }) {
  const [at, setAt] = useState(0);
  const [lines, setLines] = useState(DEFAULT_LINES);
  const [follow, setFollow] = useState('paid');
  const [lost, setLost] = useState(false);
  const steps = build(lines);
  const step = steps[at];
  const rows = Math.max(1, ...steps.flatMap(s => s.tokens.map(t => t.row + 1)));
  const failed = lost && step.fail;
  const go = i => { setAt(i); setLost(false); };

  return (
    <div>
      <PageOpening title={title} lead={lead} crumb={<><Link to="/exercises">Exercises</Link>, {crumb}</>} />

      <div className="playground-bar">
        <nav className="wrap" aria-label="Stages">
          <div className="playground-steps">
            {steps.map((s, i) => (
              <button type="button" key={s.name} className={i < at ? 'done' : ''} aria-current={i === at ? 'step' : undefined} onClick={() => go(i)}>{s.name}</button>
            ))}
          </div>
        </nav>
      </div>

      <section className={'playground-w-fig band ' + (failed ? 'heat' : 'field')} aria-label={figure}>
        <div className="wrap">
          <h2 className="playground-w-title">{step.title}</h2>
          <p className="playground-w-text" aria-live="polite">{failed ? step.fail.lost : step.text}</p>
          <div className="playground-w-ctl">
            <button type="button" className="btn" disabled={at === 0} onClick={() => go(at - 1)}>Back</button>
            <button type="button" className="btn main" onClick={() => go((at + 1) % steps.length)}>{at === steps.length - 1 ? 'Start again' : 'Next'}</button>
            {step.fail && <button type="button" className="btn" onClick={() => setLost(!lost)}>{lost ? step.fail.back : step.fail.stop}</button>}
          </div>
          <ul className="playground-w-heads" style={{ '--cols': step.columns.length }}>
            {step.columns.map(c => <li key={c}>{c}</li>)}
          </ul>
          <div className="playground-w-stage" style={{ '--cols': step.columns.length, '--rows': rows }}>
            {step.tokens.map(t => (
              <button type="button" key={t.id} tabIndex={t.gone ? -1 : 0} aria-hidden={t.gone || undefined}
                aria-label={`${t.word}${t.n ? `, ${t.n}` : ''}, in ${step.columns[t.col]}`}
                aria-pressed={t.word === follow}
                className={[t.gone && 'gone', step.planned && 'planned', failed && t.col === step.fail.col && 'lost'].filter(Boolean).join(' ')}
                style={{ '--col': t.col, '--row': t.row }}
                onClick={() => setFollow(t.word)}>
                <span>{t.word}</span>{t.n && <b>{t.n}</b>}
              </button>
            ))}
          </div>
          <p className="small">Each square is one word. Press one to follow that word.</p>
        </div>
      </section>

      <div className="wrap playground-end playground-w-input">
        <h2>Use your own words</h2>
        <p>Each line is one piece of the input file. Up to {MAX_WORDS} words a line.</p>
        {lines.map((line, i) => (
          <label key={i}>Line {i + 1}
            <input value={line} spellCheck="false" autoCapitalize="off" onChange={e => setLines(lines.map((l, k) => (k === i ? e.target.value : l)))} />
          </label>
        ))}
      </div>

      <div className="wrap playground-end playground-w-about">
        {children}
        {step.code && <Note>In PySpark this stage is <code>{step.code}</code></Note>}
        <h2>Sources</h2>
        <ul>{sources.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul>
      </div>
    </div>
  );
}
