// A figure you can step through: squares are words, and they move from one stage to the next.
import { useState } from 'react';
import PageOpening from '../../shared/PageOpening.jsx';
import { NextStep, SectionNav } from '../../shared/cards.jsx';
import { TABS } from './tabs.js';
import { DEFAULT_LINES, MAX_WORDS } from './words.js';
import './playground.css';

export default function Walk({ title, lead, figure, build, sources, next, children }) {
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
      <PageOpening small title={title} lead={lead} />
      <SectionNav label="Exercises" items={TABS} />

      <section className={'playground-w-fig ' + (failed ? 'heat' : 'field')} aria-label={figure}>
        <div className="wrap">
          <nav className="playground-w-stages" aria-label="Stages">
            {steps.map((s, i) => (
              <button type="button" key={s.name} className={i < at ? 'done' : ''} aria-current={i === at ? 'step' : undefined} onClick={() => go(i)}>{s.name}</button>
            ))}
          </nav>
          <h2 className="playground-w-title">{step.title}</h2>
          <p className="playground-w-text" aria-live="polite">{failed ? step.fail.lost : step.text}</p>
          <div className="playground-w-ctl">
            <button type="button" className="btn" disabled={at === 0} onClick={() => go(at - 1)}>Back</button>
            <button type="button" className="btn main" onClick={() => go((at + 1) % steps.length)}>{at === steps.length - 1 ? 'Start again' : 'Next'}</button>
            {step.fail && <button type="button" className="btn" onClick={() => setLost(!lost)}>{lost ? step.fail.back : step.fail.stop}</button>}
          </div>
          <div className="playground-w-machines" style={{ '--cols': step.columns.length, '--rows': rows }}>
            {step.columns.map((c, i) => <div key={c} className={failed && i === step.fail.col ? 'lost' : ''} style={{ '--col': i }}>{c}</div>)}
            <div className="playground-w-stage">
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
          </div>
          {step.code && <p className="playground-w-code"><code>{step.code}</code></p>}
        </div>
      </section>

      <div className="wrap playground-w-extra">
        <details>
          <summary>Try your own words</summary>
          <div className="playground-w-input">
            {lines.map((line, i) => (
              <label key={i}>Line {i + 1}
                <input value={line} spellCheck="false" autoCapitalize="off" onChange={e => setLines(lines.map((l, k) => (k === i ? e.target.value : l)))} />
              </label>
            ))}
          </div>
          <p>Up to {MAX_WORDS} words a line. Press a square to follow its word.</p>
        </details>
        <details>
          <summary>Who runs it</summary>
          {children}
        </details>
        <details>
          <summary>Sources</summary>
          <ul>{sources.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul>
        </details>
      </div>
      <NextStep to={next[0]} title={next[1]} also={['/exercises', 'All exercises']} />
    </div>
  );
}
