import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import { NextStep } from '../../shared/cards.jsx'
import { Tabs } from './nav.jsx'
import { useStage, box } from '../../shared/canvas.js'

/* The curve in the week 1 generator: exponential with a 900 s scale over one hour, a million events. */
const TOTAL = 1e6, Z = 1 - Math.exp(-4)
const upto = m => TOTAL * (1 - Math.exp(-m / 15)) / Z
const rate = m => TOTAL * Math.exp(-m / 15) / 900 / Z
const nf = n => Math.round(n).toLocaleString('en-GB')
const SEE = [
  ['Stream', 'an event at a time', m => m],
  ['Every five minutes', 'small batches', m => Math.floor(m / 5) * 5],
  ['Every hour', 'one batch, at 01:00', m => (m >= 60 ? 60 : 0)],
  ['Every night', 'one batch, at 02:00', () => 0],
]

export default function FlashSale() {
  const [m, setM] = useState(15)
  const time = m >= 60 ? '01:00' : `00:${String(m).padStart(2, '0')}`
  const { ref, paint } = useStage((c, W, H) => {
    const g = W < 600 ? 1.5 : 4, w = (W + g) / 60, top = upto(1), u = Math.max(3, Math.min(w - g, 9)), rows = Math.floor(H / (u + 2))
    for (let i = 0; i < 60; i++) {
      const n = (upto(i + 1) - upto(i)) / top * rows
      for (let r = 0; r < n; r++) {
        box(c, i * w, H - (r + 1) * (u + 2), w - g, u, 1.5)
        c.fillStyle = i < m ? '#fff' : 'rgb(255 255 255/.26)'
        c.fill()
      }
    }
  }, { animate: false })
  // repaint after the new minute has rendered
  const move = v => { setM(v); requestAnimationFrame(paint) }
  return (
    <>
      <PageOpening small crumb={<Link to="/architectures">Architectures</Link>} title="One hour to restock a flash sale"
        lead="A made-up shop, ShopLah. Move the clock: who can answer at 00:15?" />
      <Tabs />
      <section className="field clock">
        <div className="wrap">
          <div className="now"><b>{time}</b><p><strong>{m >= 60 ? '1 million' : m ? `${nf(upto(m) / 1000)} thousand` : '0'}</strong> events so far<br /><strong>{nf(rate(m))}</strong> arriving each second</p></div>
          <canvas ref={ref} id="burst" role="img" aria-label="Events per minute. Highest at midnight, then fading over the hour." />
          <label className="small" htmlFor="arch-clock">Time on the night of the sale</label>
          <input id="arch-clock" type="range" min="0" max="60" value={m} aria-valuetext={time} onChange={e => move(+e.target.value)} />
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="head"><h2>Same events, four ways to collect them</h2><p className="muted">How much of the sale each design can see at {time}.</p></div>
          <ul className="see">
            {SEE.map(([name, how, seen]) => {
              const v = upto(seen(m))
              return <li key={name}><span><strong>{name}</strong><small>{how}</small></span><div className="trk"><i style={{ transform: `scaleX(${v / TOTAL})` }} /></div><b>{v ? `${nf(v / 1000)}k` : 'Nothing'}</b></li>
            })}
          </ul>
          <p className="small muted arch-gap-s">Counts follow the curve in the week 1 lab’s generator. They assume each batch lands the moment it closes, so real pipelines are later than this.</p>
        </div>
      </section>
      <section className="tint band">
        <div className="wrap two">
          <div><h2 className="h-small">What the choice costs</h2><p>Streaming answers soonest and needs something running all night. Five-minute batches are a little behind and much simpler to rerun. If the restock truck leaves at 00:30, both are in time and the nightly job is not.</p></div>
          <div><h2 className="h-small">What to take away</h2><p>Start from the time of the decision, then pick the slowest design that still makes it.</p></div>
        </div>
      </section>
      <NextStep to="/labs" title="Run it in a lab" also={['/architectures', 'Processing patterns']} />
    </>
  )
}
