import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStage, box, text, reducedMotion } from '../../shared/canvas.js'
import { WEEKS, labPath } from '../../shared/course.js'
import { N, MINE, form } from './morph.js'

const STORY = [
  ['A flash sale opens', 'A million events in the first hour, most of them near midnight. Which products do you restock at 00:15?', 'Each column is five minutes. White squares are one shopper'],
  ['Prices arrive in pages', 'A public API hands over history one page at a time. Ask, wait, follow the cursor, respect the limit.', 'Each block is one page'],
  ['Messages land in the lake', 'Some orders are broken, late or sent twice. Good ones go to their day. Broken ones are set aside.', 'Coral squares are set aside'],
  ['The lake becomes a star', 'Facts sit in the middle, with the dates, products and customers that explain them around the edge.', 'One fact table, three dimensions'],
  ['The work is split up', 'The same job runs as many small tasks at once. Your laptop’s cores stand in for a cluster.', 'Each group is one core’s share'],
  ['Every block has two spares', 'HDFS cuts a file into blocks and keeps each one on three machines. One machine stops and nothing is lost.', 'Coral outlines were on the lost node'],
  ['One log, many readers', 'Events are written once. Each team moves through them at its own speed, and a triangle marks where it stopped.', 'Keyed by shopper, so the white squares share a partition'],
  ['One task holds everyone up', 'The job is only as fast as its slowest task. One busy key sends most of the rows to the same place.', 'A drawing of a skewed job'],
]

const clamp = v => Math.max(0, Math.min(1, v))
const ease = t => 1 - Math.pow(1 - clamp(t), 4)

export default function Hero() {
  const still = reducedMotion()
  const [week, setWeek] = useState(0)
  const [paused, setPaused] = useState(still)
  const anim = useRef({ prev: null, cur: null, t0: -9, next: 0 })

  const { ref, paint } = useStage((c, W, H, t) => {
    const a = anim.current
    if (!a.cur || a.cur.W !== W || a.cur.H !== H || a.cur.k !== week) {
      const same = a.cur && a.cur.W === W && a.cur.H === H
      a.prev = same ? a.cur : null
      a.cur = { ...form(week, W, H), W, H, k: week }
      a.t0 = same && !still ? t : -9
      a.next = t + 5.5
    }
    const { prev, cur } = a
    const e = t - a.t0, fadeIn = clamp((e - 0.75) / 0.5), fadeOut = prev ? 1 - clamp(e / 0.25) : 0
    const furniture = (f, alpha) => {
      if (alpha <= 0) return
      c.globalAlpha = alpha
      for (const b of f.B) {
        box(c, b[0], b[1], b[2], b[3], 10); c.strokeStyle = b[5] ? '#ffb39c' : 'rgb(255 255 255/.5)'; c.lineWidth = 2
        c.setLineDash(b[5] ? [7, 5] : []); c.stroke(); c.setLineDash([])
        text(c, b[4], b[0] + 10, b[1] + 20, 14, b[5] ? '#ffd3c6' : '#fff')
      }
      c.strokeStyle = 'rgb(255 255 255/.6)'; c.lineWidth = 2
      for (const l of f.L) {
        c.beginPath(); c.moveTo(l[0], l[1]); c.lineTo(l[2], l[3]); c.stroke()
        if (l[4] && !still) { const q = (t * 0.7 + l[1] * 0.01) % 1; c.fillStyle = '#fff'; box(c, l[0] + (l[2] - l[0]) * q - 4, l[1] - 4, 8, 8, 2); c.fill() }
      }
      for (const x of f.T) {
        if (x[0] === '▲') { c.fillStyle = x[3]; c.beginPath(); c.moveTo(x[1], x[2] - 10); c.lineTo(x[1] + 7, x[2] + 2); c.lineTo(x[1] - 7, x[2] + 2); c.fill() }
        else text(c, x[0], x[1], x[2], 14)
      }
      c.globalAlpha = 1
    }
    if (prev) furniture(prev, fadeOut)
    furniture(cur, prev ? fadeIn : 1)
    for (let i = 0; i < N; i++) {
      const to = cur.P[i], from = prev ? prev.P[i] : to
      const q = prev ? ease((e - (i % 29) * 0.012 - i * 0.0016) / 0.95) : 1
      const s = from[2] + (to[2] - from[2]) * q
      const x = from[0] + (to[0] - from[0]) * q
      const y = from[1] + (to[1] - from[1]) * q - Math.sin(q * Math.PI) * 14
      const state = q > 0.6 ? to[3] : from[3]
      box(c, x, y, s, s, Math.min(4, s * 0.22))
      if (state === 2) { c.strokeStyle = '#ffb39c'; c.lineWidth = 1.5; c.stroke() }
      else { c.fillStyle = state === 1 ? '#ff9b80' : MINE.has(i) ? '#fff' : '#8fb0ff'; c.fill() }
    }
    if (!paused && !still && t > a.next) { a.next = t + 5.5; setWeek(w => (w + 1) % WEEKS.length) }
  })

  useEffect(() => { paint() }, [week]) // eslint-disable-line react-hooks/exhaustive-deps

  const [title, blurb, note] = STORY[week]
  return (
    <section className="field hero">
      <div className="wrap">
        <div className="say">
          <h1>Learn big data by running it</h1>
          <div>
            <p className="lead">Eight weekly labs, with the ideas behind them. You run everything on your own laptop, and no cloud account is needed.</p>
            <div className="row">
              <Link className="btn main" to="/labs">Open a lab</Link>
              <Link className="btn" to="/setup">Set up your laptop</Link>
              {!still && <button type="button" className="btn" aria-pressed={paused} onClick={() => { anim.current.next = performance.now() / 1000 + 2; setPaused(p => !p) }}>{paused ? 'Play' : 'Pause'}</button>}
            </div>
          </div>
        </div>
        <canvas ref={ref} className="home-morph" role="img" aria-label="168 squares, each one a shop event, arranged to show the idea of the chosen week" />
        <div className="cap" aria-live={paused ? 'polite' : 'off'}>
          <div><h2>{title}</h2><p>{blurb}</p></div>
          <div className="home-capnote"><p className="small">{note}</p><Link className="btn" to={labPath(week + 1)}>Open the week {week + 1} lab</Link></div>
        </div>
      </div>
      <div className="weeks home-weeks" role="group" aria-label="Choose a week">
        {WEEKS.map((w, i) => (
          <button key={w.n} type="button" aria-label={`Week ${w.n}, ${w.short}`} aria-pressed={i === week} onClick={() => { setPaused(true); setWeek(i) }}><b>{w.n}</b><span>{w.short}</span></button>
        ))}
      </div>
    </section>
  )
}
