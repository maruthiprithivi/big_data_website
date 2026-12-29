import { useState } from 'react';
import { murmur2, partitionFor } from './partition';
import './motion.css';

const START = ['order-1041', 'order-1043', 'order-1044', 'order-1041', 'order-1047', 'order-1050', 'order-1043', 'order-1042'];
const empty = () => [[], [], []];
const BATCH = 4;

function append(state, key) {
  const logs = state.logs.map((l) => [...l]);
  let p, note, sent = state.sent;
  if (key === null) {
    p = Math.floor(sent / BATCH) % 3;
    sent += 1;
    note = `No key, so the producer fills a batch for one partition (${p} here), then moves on.`;
  } else {
    p = partitionFor(key, 3);
    note = `murmur2("${key}") = ${murmur2(key) & 0x7fffffff}, divided by 3 leaves ${p}, so partition ${p}.`;
  }
  logs[p].push(key);
  return { logs, sent, note, last: key ?? state.last };
}

/** Send events to a three-partition topic and see where each key lands. */
export default function Partitions() {
  const [state, setState] = useState(() => START.reduce(append, { logs: empty(), sent: 0, note: '', last: null }));
  const [key, setKey] = useState('order-1041');

  const send = (e) => { e.preventDefault(); setState((s) => append(s, key.trim() || null)); };
  const noKey = () => setState((s) => Array.from({ length: BATCH }).reduce((a) => append(a, null), s));
  const clear = () => setState({ logs: empty(), sent: 0, note: 'The topic is empty. Send an event.', last: null });

  return (
    <div className="fx">
      <form className="fx-ctl" onSubmit={send} style={{ alignItems: 'end' }}>
        <label>Key<input type="text" value={key} onChange={(e) => setKey(e.target.value)} /></label>
        <button className="fx-btn" type="submit">Send</button>
        <button className="fx-btn" type="button" onClick={noKey}>Send {BATCH} with no key</button>
        <button className="fx-btn" type="button" onClick={clear}>Empty the topic</button>
      </form>
      <p className="fx-cap" aria-live="polite" style={{ minHeight: '3em' }}>{state.note}</p>
      {state.logs.map((log, p) => {
        const from = Math.max(0, log.length - 11);
        return (
          <div className="fx-row" key={p}>
            <span>Partition {p}</span>
            <div className="fx-slots" role="img" aria-label={`Partition ${p} holds ${log.length} events`}>
              {Array.from({ length: 12 }, (_, i) => {
                const o = from + i;
                const on = o < log.length;
                return <i key={o} data-on={on ? (log[o] !== null && log[o] === state.last ? 'mine' : 'yes') : undefined} title={on ? log[o] ?? 'no key' : undefined}>{on ? o : ''}</i>;
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
