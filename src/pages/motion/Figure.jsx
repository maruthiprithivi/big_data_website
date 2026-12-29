import { useEffect, useMemo, useRef, useState } from 'react'
import { useStage, reducedMotion } from '../../shared/canvas.js'
import { FIGURES, frame, layout } from './figures.js'
import './motion.css'

const mmss = (t) => `0:${String(Math.floor(t)).padStart(2, '0')}`

/* <Figure name="week-7" />: a moving figure with Play, a time bar and chapters.
   Plays once when it first comes on screen. With reduced motion it shows the finished state,
   and the chapters and time bar still work.
   With `steps`, the controls are only numbered steps and Play: simpler, for topic pages. */
export default function Figure({ name, steps }) {
  const [alt, chapters] = FIGURES[name]
  const { starts, len } = useMemo(() => {
    let total = 0
    return { starts: chapters.map((c) => { const s = total; total += c[2]; return s }), len: total }
  }, [chapters])
  const still = reducedMotion()
  const [at, setAt] = useState(still ? len : 0)
  const [playing, setPlaying] = useState(false)
  const root = useRef(null)
  const time = useRef(at)
  time.current = at
  const last = useRef(0)
  const cache = useRef({})

  const index = Math.max(0, starts.findLastIndex((s) => at >= s - 1e-6))

  const { ref, paint } = useStage((c, W, H, now) => {
    let k = cache.current
    if (k.W !== W || k.H !== H || k.name !== name) k = cache.current = { W, H, name, k: chapters.map((ch) => layout(ch, W, H)) }
    const t = time.current
    const i = Math.max(0, starts.findLastIndex((s) => t >= s - 1e-6))
    frame(c, k.k[i], i ? k.k[i - 1] : null, still ? 9 : t - starts[i], now)
  })

  useEffect(() => { paint() }, [at, name]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!playing) return undefined
    let raf = 0
    last.current = performance.now()
    const tick = (now) => {
      const next = Math.min(len, time.current + Math.min(0.1, (now - last.current) / 1000))
      last.current = now
      time.current = next
      setAt(next)
      if (next >= len) setPlaying(false)
      else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, len])

  useEffect(() => {
    let first = true
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && first && !still) { first = false; setPlaying(true) }
      else if (!e.isIntersecting) setPlaying(false)
    }, { threshold: 0.45 })
    seen.observe(root.current)
    return () => seen.disconnect()
  }, [still])

  const play = () => {
    if (!playing && at >= len) setAt(0)
    if (!playing && at >= len) time.current = 0
    setPlaying(!playing)
  }
  const go = (i) => {
    const to = still ? starts[i] + chapters[i][2] - 0.01 : starts[i]
    time.current = to
    setAt(to)
    if (!still) setPlaying(true)
  }

  return (
    <div className="fx" ref={root}>
      <canvas className="fx-canvas" ref={ref} role="img" aria-label={alt} />
      {steps ? (
        <>
          <div className="fx-ctl fx-steps" role="group" aria-label="Steps">
            {chapters.map((ch, i) => (
              <button type="button" className="fx-btn" key={ch[0]} aria-pressed={i === index} onClick={() => go(i)}>{i + 1}. {ch[0]}</button>
            ))}
            {!still && <button type="button" className="fx-btn fx-go" onClick={play}>{playing ? 'Pause' : at >= len ? 'Play again' : 'Play'}</button>}
          </div>
          <p className="fx-line" aria-live={playing ? 'off' : 'polite'}>{chapters[index][1]}</p>
        </>
      ) : (
        <>
      <p className="fx-cap" aria-live={playing ? 'off' : 'polite'}><b>{chapters[index][0]}</b><span>{chapters[index][1]}</span></p>
      <div className="fx-ctl">
        {!still && <button type="button" className="fx-btn fx-go" onClick={play}>{playing ? 'Pause' : at >= len ? 'Play again' : 'Play'}</button>}
        <input type="range" className="fx-bar" min="0" max={len} step="0.05" value={at} aria-label="Time in the figure"
          aria-valuetext={`${chapters[index][0]}, ${mmss(at)} of ${mmss(len)}`}
          onChange={(e) => { setPlaying(false); setAt(+e.target.value) }} />
        <span className="fx-clock">{mmss(at)} / {mmss(len)}</span>
      </div>
      <div className="fx-chap" role="group" aria-label="Chapters">
        {chapters.map((ch, i) => (
          <button type="button" className="fx-btn" key={ch[0]} aria-pressed={i === index} onClick={() => go(i)}>
            <small>{mmss(starts[i])}</small>{ch[0]}
          </button>
        ))}
      </div>
        </>
      )}
    </div>
  )
}
