import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { reducedMotion } from '../../shared/canvas.js'
import { Tech } from './parts.jsx'

const query = '(max-width: 760px)'
const useNarrow = () => useSyncExternalStore(
  f => { const m = matchMedia(query); m.addEventListener('change', f); return () => m.removeEventListener('change', f) },
  () => matchMedia(query).matches,
)

/* One square is one event. A stream sends them one at a time, a batch job moves a clump, a query only reads. */
const KIND = {
  stream: { label: 'Stream: one event at a time', dur: 2.4, starts: [0, 0.6, 1.2, 1.8] },
  batch: { label: 'Batch: many events together, on a schedule', dur: 4.8, starts: [0, 0.14, 0.28, 0.42] },
  query: { label: 'Query: reads the result', dur: 3.6, starts: [0] },
}

function words(s, max) {
  const lines = ['']
  for (const w of s.split(' ')) {
    const l = lines[lines.length - 1]
    if (l && (l + ' ' + w).length > max) lines.push(w)
    else lines[lines.length - 1] = l ? l + ' ' + w : w
  }
  return lines
}

export default function FlowDiagram({ name, nodes, edges }) {
  const narrow = useNarrow()
  const [picked, setPicked] = useState(nodes[0].id)
  const [paused, setPaused] = useState(false)
  const svg = useRef(null)
  const still = reducedMotion()
  useEffect(() => { paused ? svg.current.pauseAnimations() : svg.current.unpauseAnimations() }, [paused, narrow])

  const W = narrow ? 150 : 180, H = 76, GX = narrow ? 24 : 70, GY = narrow ? 56 : 44
  const pos = n => ({ x: (narrow ? n.at[1] : n.at[0]) * (W + GX) + 4, y: (narrow ? n.at[0] : n.at[1]) * (H + GY) + 4 })
  const places = Object.fromEntries(nodes.map(n => [n.id, pos(n)]))
  const width = Math.max(...Object.values(places).map(p => p.x)) + W + 4
  const height = Math.max(...Object.values(places).map(p => p.y)) + H + 4
  const path = e => {
    const a = places[e.from], b = places[e.to]
    if (narrow) {
      const x1 = a.x + W / 2, y1 = a.y + H, x2 = b.x + W / 2, y2 = b.y
      return `M${x1} ${y1} C${x1} ${y1 + GY * 0.6} ${x2} ${y2 - GY * 0.6} ${x2} ${y2}`
    }
    const x1 = a.x + W, y1 = a.y + H / 2, x2 = b.x, y2 = b.y + H / 2
    return `M${x1} ${y1} C${x1 + GX * 0.6} ${y1} ${x2 - GX * 0.6} ${y2} ${x2} ${y2}`
  }
  const node = nodes.find(n => n.id === picked)
  const kinds = [...new Set(edges.map(e => e.type))]

  return (
    <div className="arch-flow">
      <div className="arch-flow-bar">
        <p>Press a box to see what it does.</p>
        {!still && <button type="button" className="btn" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>}
      </div>
      <svg ref={svg} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: width }} role="group" aria-label={`${name}: how data moves`}>
        {edges.map(e => {
          const d = path(e), k = KIND[e.type]
          return (
            <g key={`${narrow}-${e.from}-${e.to}`} aria-hidden="true">
              <path d={d} className="arch-edge" />
              {!still && k.starts.map(s => (
                <rect key={s} x="-5" y="-5" width="10" height="10" rx="2.5" className={`arch-sq arch-sq-${e.type}`} opacity="0">
                  <animateMotion path={d} dur={`${k.dur}s`} begin={`${s}s`} repeatCount="indefinite" />
                  <set attributeName="opacity" to="1" begin={`${s}s`} />
                </rect>
              ))}
            </g>
          )
        })}
        {nodes.map(n => {
          const { x, y } = places[n.id]
          const lines = words(n.name, 17)
          return (
            <g key={n.id} className="arch-node" role="button" tabIndex={0} aria-pressed={n.id === picked}
              onClick={() => setPicked(n.id)} onKeyDown={k => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); setPicked(n.id) } }}>
              <rect x={x} y={y} width={W} height={H} rx="10" />
              {lines.map((l, i) => <text key={l} x={x + W / 2} y={y + H / 2 + 6 + (i - (lines.length - 1) / 2) * 20} textAnchor="middle">{l}</text>)}
            </g>
          )
        })}
      </svg>
      <ul className="arch-key">{kinds.map(k => <li key={k}><i className={`arch-key-${k}`} aria-hidden="true" />{KIND[k].label}</li>)}</ul>
      <div className="arch-picked" aria-live="polite">
        <h3>{node.name}</h3>
        <p>{node.details}</p>
        <Tech names={node.technologies} />
      </div>
    </div>
  )
}
