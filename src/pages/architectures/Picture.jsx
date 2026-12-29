import { reducedMotion } from '../../shared/canvas.js'

/* A small picture of each design, for the blue panels. One square is one event: a batch job moves a clump,
   a stream moves one at a time, and Kappa goes back to the start of its log to replay it. */
const Box = ({ x, y, w = 26, h = 22 }) => <rect x={x} y={y} width={w} height={h} rx="5" className="arch-pic-box" />
const Label = ({ x, y, children }) => <text x={x} y={y} textAnchor="middle" className="arch-pic-label">{children}</text>

function Move({ d, dur, starts, still }) {
  const sq = { x: -3.5, y: -3.5, width: 7, height: 7, rx: 1.8, className: 'cards-event' }
  return (
    <>
      <path d={d} className="arch-pic-line" />
      {still && <path d={d} className={starts === CLUMP || starts[0] >= 2 && dur === 4 ? 'arch-pic-clump' : 'arch-pic-flow'} />}
      {!still && starts.map(s => (
        <rect key={s} {...sq} opacity="0">
          <animateMotion path={d} dur={`${dur}s`} begin={`${s}s`} repeatCount="indefinite" />
          <set attributeName="opacity" to="1" begin={`${s}s`} />
        </rect>
      ))}
    </>
  )
}
const CLUMP = [0, 0.16, 0.32, 0.48]
const FLOW = [0, 0.5, 1, 1.5]

const DRAW = {
  batch: still => <>
    <Move d="M36 46H66" dur={4} starts={CLUMP} still={still} /><Move d="M96 46H124" dur={4} starts={CLUMP.map(s => s + 2)} still={still} />
    <Box x={10} y={35} /><Box x={66} y={35} w={30} /><Box x={124} y={35} />
    <circle cx="81" cy="18" r="9" className="arch-pic-box" /><path d="M81 13v5h4" className="arch-pic-hand" />
    <Label x={80} y={76}>on a schedule</Label>
  </>,
  streaming: still => <>
    <Move d="M36 46H66" dur={2} starts={FLOW} still={still} /><Move d="M96 46H124" dur={2} starts={FLOW.map(s => s + 0.25)} still={still} />
    <Box x={10} y={35} /><Box x={66} y={35} w={30} /><Box x={124} y={35} />
    <Label x={80} y={76}>one at a time</Label>
  </>,
  kappa: still => <>
    <Move d="M64 46H90" dur={2} starts={FLOW} still={still} /><Move d="M116 46H128" dur={1} starts={[0, 0.5]} still={still} />
    {[0, 1, 2, 3, 4].map(i => <rect key={i} x={10 + i * 11} y={42} width="9" height="9" rx="2" className="cards-event" />)}
    <Box x={90} y={35} /><Box x={128} y={35} w={22} />
    <path d="M103 33C100 8 24 8 14 34m-5-7 5 8 8-4" className="cards-arrow" />
    <Label x={80} y={76}>one log, replayed</Label>
  </>,
  lambda: still => <>
    <Move d="M34 45C50 45 48 22 66 22" dur={4} starts={CLUMP} still={still} /><Move d="M34 45C50 45 48 68 66 68" dur={1.6} starts={[0, 0.4, 0.8, 1.2]} still={still} />
    <Move d="M96 22C114 22 110 45 126 45" dur={4} starts={CLUMP.map(s => s + 2)} still={still} /><Move d="M96 68C114 68 110 45 126 45" dur={1.6} starts={[0.2, 0.6, 1, 1.4]} still={still} />
    <Box x={8} y={34} /><Box x={66} y={11} w={30} /><Box x={66} y={57} w={30} /><Box x={126} y={34} />
    <Label x={81} y={45}>two paths</Label>
  </>,
  star: () => <>
    <path d="M80 45L32 20M80 45L128 20M80 45L32 70M80 45L128 70" className="arch-pic-line" />
    {[[20, 10], [116, 10], [20, 60], [116, 60]].map(([x, y]) => <Box key={x + '-' + y} x={x} y={y} h={20} />)}
    <rect x="62" y="31" width="36" height="28" rx="6" className="cards-one" />
  </>,
  snowflake: () => <>
    <path d="M80 45L48 22H14M80 45L112 22H146M80 45L48 68H14M80 45L112 68H146" className="arch-pic-line" />
    {[[37, 13], [101, 13], [37, 59], [101, 59]].map(([x, y]) => <Box key={x + '-' + y} x={x} y={y} w={22} h={18} />)}
    {[[4, 15], [140, 15], [4, 61], [140, 61]].map(([x, y]) => <rect key={x + '-' + y} x={x} y={y} width="16" height="14" rx="4" className="cards-off" />)}
    <rect x="64" y="32" width="32" height="26" rx="6" className="cards-one" />
  </>,
}

export default function Picture({ kind, still = reducedMotion() }) {
  return <svg viewBox="0 0 160 90" aria-hidden="true">{DRAW[kind](still)}</svg>
}
