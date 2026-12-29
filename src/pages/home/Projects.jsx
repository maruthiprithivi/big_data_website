import { useStage, box, text, reducedMotion } from '../../shared/canvas.js'
import { REPO } from '../../shared/course.js'

const LANES = [['Solana', 'about 2.5 slots a second', 2.5], ['Bluesky', '20 to 30 posts a second', 25], ['Wikipedia', 'about 1 edit every 3 seconds', 0.3]]
const PROJECTS = [
  ['velocity-showdown', 'Velocity Showdown', 'Solana, Bluesky and Wikipedia into Kafka and ClickHouse. Do it after week 7.'],
  ['blockchain-ingestion', 'Blockchain ingestion', 'Bitcoin and Solana blocks into ClickHouse, with a dashboard and exercises. Do it after week 2.'],
  ['campusstream-agent-lab', 'CampusStream', 'A small local AI model plans a query, runs it read-only and shows its evidence. Do it after week 4.'],
]

export default function Projects() {
  const { ref } = useStage((c, W, H, now) => {
    const lane = H / 3, speed = Math.max(90, W / 8), t = reducedMotion() ? 100 : now + 100
    LANES.forEach(([name, rate, r], i) => {
      const y = i * lane + 44
      text(c, name, 0, y - 20, 17, '#f2f4f7', 700)
      text(c, rate, c.measureText(name).width + 12, y - 20, 15, '#c3c9d3', 500)
      box(c, 0, y - 8, W, 36, 8); c.fillStyle = '#222836'; c.fill()
      for (let j = Math.floor(t * r); j >= 0; j--) {
        const x = (t - j / r) * speed + Math.sin(j * 91.7) * 0.3 * speed / r
        if (x > W + 20) break
        const s = r > 10 ? 8 : 20
        if (x > -s && x < W - s) { box(c, x, r > 10 ? y - 1 + (j * 7 % 5) * 4.4 : y, s, s, r > 10 ? 2 : 4); c.fillStyle = i ? '#9dbbff' : '#fff'; c.fill() }
      }
    })
  })
  return (
    <section className="night band vel">
      <div className="wrap">
        <div className="head">
          <h2>Bigger projects, with live data</h2>
          <p className="home-soft">Three live streams at roughly their usual speed, one square for each event. This is a drawing, not the live feed.</p>
        </div>
        <canvas ref={ref} role="img" aria-label="Three lanes. Solana sends about 2.5 slots a second, Bluesky 20 to 30 posts a second, Wikipedia about one edit every three seconds." />
        <ul>
          {PROJECTS.map(([dir, name, what]) => (
            <li key={dir}><h3>{name}</h3><p>{what}</p><a className="btn" href={`${REPO}/tree/main/projects/${dir}`}>View the code</a></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
