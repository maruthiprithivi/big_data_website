import { useState } from 'react';
import './motion.css';

const LEN = 12;
const GROUPS = ['warehouse', 'analytics'];
const start = () => GROUPS.map(() => ({ read: 0, committed: 0 }));

/** One log, two consumer groups. Read, commit, then crash one and see what it reads again. */
export default function Commits() {
  const [groups, setGroups] = useState(start);
  const [note, setNote] = useState('Read an event, then commit to save your place.');

  const change = (i, f, text) => {
    setGroups((g) => g.map((x, j) => (j === i ? f(x) : x)));
    setNote(text);
  };

  return (
    <div className="fx">
      {GROUPS.map((name, i) => {
        const g = groups[i];
        const again = g.read - g.committed;
        return (
          <div key={name} style={{ marginBottom: 22 }}>
            <div className="fx-row">
              <span>{name}</span>
              <div className="fx-slots" role="img" aria-label={`${name} has read ${g.read} of ${LEN} events and committed ${g.committed}`}>
                {Array.from({ length: LEN }, (_, o) => (
                  <i key={o} data-on={o < g.committed ? 'done' : o < g.read ? 'mine' : 'yes'}>{o}</i>
                ))}
              </div>
            </div>
            <div className="fx-ctl" style={{ marginTop: 8 }}>
              <button type="button" className="fx-btn" disabled={g.read === LEN}
                onClick={() => change(i, (x) => ({ ...x, read: x.read + 1 }), `${name} read offset ${g.read}. It has not saved its place yet.`)}>Read</button>
              <button type="button" className="fx-btn" disabled={!again}
                onClick={() => change(i, (x) => ({ ...x, committed: x.read }), `${name} committed. Its saved place is now offset ${g.read}.`)}>Commit</button>
              <button type="button" className="fx-btn" disabled={!again}
                onClick={() => change(i, (x) => ({ ...x, read: x.committed }), `${name} crashed and restarted at offset ${g.committed}, so it reads ${again === 1 ? '1 event' : `${again} events`} again.`)}>Crash and restart</button>
              <span className="fx-next">Committed offset: {g.committed}</span>
            </div>
          </div>
        );
      })}
      <p className="fx-cap" aria-live="polite" style={{ minHeight: '3em' }}>{note}</p>
      <button type="button" className="fx-btn" onClick={() => { setGroups(start()); setNote('Both groups are back at the start.'); }}>Start over</button>
    </div>
  );
}
