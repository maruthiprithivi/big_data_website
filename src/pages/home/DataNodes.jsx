import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { reducedMotion } from '../../shared/canvas.js'

const PLACE = [['A', 'B', 'C'], ['A', 'B', 'D'], ['A', 'C', 'D'], ['B', 'C', 'D']]

/* Stop one of four DataNodes and watch its blocks being copied again. */
export default function DataNodes() {
  const [down, setDown] = useState(-1)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (down < 0) return
    const t = setTimeout(() => setCopied(true), reducedMotion() ? 0 : 1500)
    return () => clearTimeout(t)
  }, [down])

  const stop = i => { setCopied(false); setDown(i === down ? -1 : i) }
  // Each block on the stopped node goes to the first live node that doesn't have it.
  const copies = copied && down >= 0 ? PLACE[down].map(b => [b, PLACE.findIndex((p, j) => j !== down && !p.includes(b))]) : []
  const blocks = down >= 0 ? PLACE[down].join(', ') : ''
  const message = down < 0 ? 'All four DataNodes are up. Press one to stop it.'
    : copied ? `The cluster copied ${blocks} onto machines that didn’t have them. Every block is back to three copies.`
      : `Node ${down + 1} stopped. Blocks ${blocks} are down to two copies, and every file can still be read.`

  return (
    <section className="heat band">
      <div className="wrap brk">
        <div>
          <h2>Break it on purpose</h2>
          <p>Every file is cut into blocks, and each block is kept on three machines. Stop a DataNode and see which copies the cluster makes again.</p>
          <p className="home-nmsg" role="status">{message}</p>
          <div className="row home-gap">
            <button type="button" className="btn" disabled={down < 0} onClick={() => setDown(-1)}>Bring it back</button>
            <Link className="btn" to="/exercises/hdfs">Open the full exercise</Link>
            <Link className="btn" to="/labs/week-6">Do it in the week 6 lab</Link>
          </div>
        </div>
        <div className="nodes">
          {PLACE.map((b, i) => (
            <button key={i} type="button" aria-pressed={i === down} aria-label={`DataNode ${i + 1}, ${i === down ? 'stopped' : 'running'}`} onClick={() => stop(i)}>
              Node {i + 1}
              {b.map(x => <span key={x} className="blk">{x}</span>)}
              {copies.filter(c => c[1] === i).map(c => <span key={c[0]} className="blk new home-append">{c[0]}</span>)}
              <em>{i === down ? 'Stopped' : 'Running'}</em>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
