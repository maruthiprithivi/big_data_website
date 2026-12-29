import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStage, box, text, reducedMotion } from '../../shared/canvas.js'
import { WEEKS, labPath } from '../../shared/course.js'
import { N, MINE, form } from './morph.js'

const STORY = [
  ['A flash sale opens'],
  ['Prices arrive in pages'],
  ['Messages land in the lake'],
  ['The lake becomes a star'],
  ['The work is split up'],
  ['Every block has two spares'],
  ['One log, many readers'],
  ['One task holds everyone up'],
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

  const [title] = STORY[week]
  return (
    <section className="field home-hero">
      <div className="wrap home-hero-in">
        <div>
          <h1>Learn big data by running it</h1>
          <p className="lead">Eight weekly labs on your own laptop.</p>
          <div className="row">
            <Link className="btn main" to="/labs/week-1">Start week 1</Link>
            <Link className="btn" to="/setup">Set up your laptop</Link>
          </div>
        </div>
        <div className="home-figure">
          <canvas ref={ref} className="home-morph" role="img" aria-label="Squares, each one a shop event, arranged to show the idea of one week's lab" />
          <div className="home-caption">
            <Link to={labPath(week + 1)}>Week {week + 1}: {title}</Link>
            {!still && <button type="button" className="btn" aria-pressed={paused} onClick={() => { anim.current.next = performance.now() / 1000 + 2; setPaused(p => !p) }}>{paused ? 'Play' : 'Pause'}</button>}
          </div>
        </div>
      </div>
    </section>
  )
}
