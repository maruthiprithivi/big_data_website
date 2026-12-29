// One guided exercise: steps, a code editor, feedback and the picture of the cluster.
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Note from '../../shared/Note.jsx';
import PageOpening from '../../shared/PageOpening.jsx';
import { NextStep, SectionNav } from '../../shared/cards.jsx';
import { TABS } from './tabs.js';
import { useStored } from '../../shared/store.js';
import Picture from './Picture.jsx';
import { labPath } from '../../shared/course.js';
import usePython from './usePython.js';
import './playground.css';

const EMPTY = { done: [], code: {} };
const rich = s => s.split('`').map((t, i) => (i % 2 ? <code key={i}>{t}</code> : t)); // `code` in the text

export default function Exercise({ exercise }) {
  const { steps } = exercise;
  const [saved, update] = useStored('play-' + exercise.id, EMPTY);
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [at, setAt] = useState(() => {
    const fromHash = steps.findIndex(s => '#' + s.id === hash);
    const first = steps.findIndex(s => !saved.done.includes(s.id));
    return fromHash >= 0 ? fromHash : Math.max(first, 0);
  });
  const step = steps[at];
  const python = usePython(exercise);
  const [result, setResult] = useState(null);
  const [running, setRunning] = useState(false);
  const [tries, setTries] = useState(0);
  const [hint, setHint] = useState(false);
  const [view, setView] = useState({ cluster: null, before: null });
  const current = useRef(at);
  const title = useRef(null);
  const code = saved.code[step.id] ?? step.starter.join('\n');
  const lines = code.split('\n').length;

  const setCode = value => update(s => ({ ...s, code: { ...s.code, [step.id]: value } }));

  // A link to #commit and the browser's Back button both move to that step.
  useEffect(() => {
    const i = steps.findIndex(s => '#' + s.id === hash);
    if (i >= 0) setAt(i);
  }, [hash, steps]);

  useEffect(() => {
    current.current = at;
    setResult(null); setTries(0); setHint(false); setView({ cluster: null, before: null });
  }, [at]);

  useEffect(() => {
    let stale = false;
    python.look(steps[at].id).then(c => !stale && setView(v => (v.cluster ? v : { cluster: c, before: null }))).catch(() => {});
    return () => { stale = true; };
  }, [at, python.look, python.phase, steps]);

  const go = id => {
    navigate('#' + id, { replace: true });
    setAt(steps.findIndex(s => s.id === id));
  };

  async function run() {
    if (running || python.phase !== 'ready') return;
    const i = at;
    setRunning(true);
    const r = await python.run(step, code);
    setRunning(false);
    if (r.status === 'pass') update(s => (s.done.includes(step.id) ? s : { ...s, done: [...s.done, step.id] }));
    if (current.current !== i) return;
    setResult(r);
    if (r.status !== 'pass') setTries(t => t + 1);
    if (r.cluster) setView(v => ({ cluster: r.cluster, before: v.cluster }));
  }

  const pass = result?.status === 'pass';
  const next = steps.find(s => !saved.done.includes(s.id));
  const status = running ? 'Running'
    : python.phase === 'ready' ? 'Ready. Ctrl+Enter also runs the code.'
    : python.phase === 'failed' ? 'Python did not load.'
    : 'Getting Python ready. The first visit downloads about 6 MB.';

  return (
    <div>
      <PageOpening small title={exercise.title} lead={exercise.intro} crumb={`Week ${exercise.week}`} />
      <SectionNav label="Exercises" items={TABS} />
      <div className="wrap playground-work">
        <Picture kind={exercise.id} cluster={view.cluster} before={view.before} />
        <section className="playground-task" aria-labelledby="step-title">
          <nav className="playground-steps" aria-label="Steps">
            {steps.map((s, i) => {
              const done = saved.done.includes(s.id);
              return (
                <button type="button" key={s.id} title={s.title} className={done ? 'done' : ''} aria-current={i === at ? 'step' : undefined} onClick={() => go(s.id)}>
                  {i + 1}<span className="playground-sr">. {s.title}{done && ', finished'}</span>
                </button>
              );
            })}
          </nav>
          <h2 id="step-title" tabIndex={-1} ref={title}>{step.title}</h2>
          <p>{rich(step.goal)}</p>
          <div className="term-box playground-code">
            <div className="cmd">
              <label htmlFor="code">Your code</label>
              <button type="button" className="btn" onClick={() => update(s => { const c = { ...s.code }; delete c[step.id]; return { ...s, code: c }; })}>Start again</button>
            </div>
            <div className="playground-edit">
              <div className="playground-nums" aria-hidden="true">
                {Array.from({ length: lines }, (_, i) => <b key={i} className={result?.line === i + 1 ? 'bad' : ''}>{i + 1}</b>)}
              </div>
              <textarea id="code" rows={lines} spellCheck="false" autoCapitalize="off" autoComplete="off" wrap="off" value={code}
                onChange={e => setCode(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); } }} />
            </div>
          </div>
          <div className="playground-run">
            <button type="button" className={pass && next ? 'btn' : 'btn main'} disabled={running || python.phase !== 'ready'} onClick={run}>Run</button>
            <button type="button" className="btn" onClick={() => setHint(true)}>Hint</button>
            {tries >= 2 && !pass && <button type="button" className="btn" onClick={() => setCode(step.solution.join('\n'))}>Show a solution</button>}
            <span className="small muted" role="status">{status}</span>
          </div>
          <div className="playground-say" aria-live="polite">
            {hint && <Note>{rich(step.hint)}</Note>}
          </div>
          <div className="playground-say" aria-live="polite">
            {python.phase === 'failed' && (
              <>
                <Note bad><b>Python did not load. </b>Check your connection and try again. A school or office network may block cdn.jsdelivr.net. You can also run the full lab on your laptop. ({python.error})</Note>
                <button type="button" className="btn" onClick={python.retry}>Try again</button>
              </>
            )}
            {result && (
              <Note bad={!pass} icon={pass ? 'check' : 'warning'}>
                <b>{pass ? 'That works.' : result.status === 'error' ? 'The code stopped.' : 'Not yet.'} </b>{rich(result.message)}
              </Note>
            )}
            {pass && next && <button type="button" className="btn main" onClick={() => { go(next.id); title.current.focus(); }}>Next step</button>}
          </div>
          {result?.output && (
            <div className="term-box playground-out">
              <div className="cmd">Output</div>
              <pre tabIndex={0} aria-label="Output of your code">{result.output}</pre>
            </div>
          )}
          <details className="playground-more">
            <summary>More about this step</summary>
            {step.text.map(t => <p key={t}>{rich(t)}</p>)}
            {step.given.length > 0 && <ul>{step.given.map(g => <li key={g}>{rich(g)}</li>)}</ul>}
            <p>{exercise.size}</p>
          </details>
        </section>
      </div>
      <NextStep to={labPath(exercise.week)} title={`Run the Week ${exercise.week} lab`} also={['/exercises', 'All exercises']} />
    </div>
  );
}
