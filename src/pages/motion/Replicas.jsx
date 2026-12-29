import { useEffect, useState } from 'react';
// Which blocks each machine holds. Every block is on three of the four.
const HOLDS = ['ABC', 'ABD', 'ACD', 'BCD'];
import './motion.css';

/** Press a machine to stop it. Its blocks are copied again from the machines that still hold them. */
export default function Replicas() {
  const [down, setDown] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (down === null) return undefined;
    const t = setTimeout(() => setCopied(true), 1500);
    return () => clearTimeout(t);
  }, [down]);

  const press = (i) => { setCopied(false); setDown(i === down ? null : i); };
  const extra = down !== null && copied
    ? [...HOLDS[down]].map((b) => [b, HOLDS.findIndex((h, j) => j !== down && !h.includes(b))])
    : [];

  let message = 'All four machines are up. Press one to stop it.';
  if (down !== null) {
    const list = [...HOLDS[down]].join(', ');
    message = copied
      ? `The cluster copied ${list} onto machines that didn’t have them. Every block is back to three copies.`
      : `Machine ${down + 1} stopped. Blocks ${list} are down to two copies, and every one can still be read.`;
  }

  return (
    <div className="fx" data-tone={down !== null && !copied ? 'heat' : undefined}>
      <div className="fx-nodes">
        {HOLDS.map((blocks, i) => (
          <button type="button" className="fx-node" key={blocks} aria-pressed={i === down} onClick={() => press(i)}
            aria-label={`Machine ${i + 1}, ${i === down ? 'stopped' : 'running'}, holds ${[...blocks, ...extra.filter((c) => c[1] === i).map((c) => c[0])].join(', ')}`}>
            Machine {i + 1}
            {[...blocks].map((b) => <span className="fx-blk" key={b}>{b}</span>)}
            {extra.filter((c) => c[1] === i).map(([b]) => <span className="fx-blk" data-new key={b}>{b}</span>)}
            <em>{i === down ? 'Stopped' : 'Running'}</em>
          </button>
        ))}
      </div>
      <p className="fx-cap" aria-live="polite" style={{ minHeight: '3em' }}>{message}</p>
      <button type="button" className="fx-btn" onClick={() => press(down)} disabled={down === null}>Start it again</button>
    </div>
  );
}
