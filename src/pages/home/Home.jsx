import { useEffect } from 'react'
import Hero from './Hero.jsx'
import CourseLog from './CourseLog.jsx'
import { PictureCards, PictureCard, Squares } from '../../shared/cards.jsx'
import { REPO } from '../../shared/course.js'
import './home.css'

const PLACES = [
  ['/labs', 'Labs', 'Run each week on your laptop.', ['##o.....', '####....', '######..', '########']],
  ['/exercises', 'Exercises', 'Try it in your browser.', ['##.##.xx', '##.##.xx', '##.##.xx']],
  ['/architectures', 'Architectures', 'See how data platforms fit together.', ['##.>.###', '........', 'oo.>.###']],
  ['/learn', 'Learn', 'The ideas, one picture at a time.', ['......oo', '....####', '..######', '########']],
  ['/motion', 'Videos', 'Watch the squares move.', ['##....', '####..', '#####o', '####..', '##....']],
  ['/setup', 'Set up', 'Do this once, before week 1.', ['######', '#....#', '#.o..#', '######', '########']],
]

const PROJECTS = [
  ['velocity-showdown', 'Velocity Showdown', 'Three live streams. After week 7.', ['#.#.#.#.', '########', '.....o..']],
  ['blockchain-ingestion', 'Blockchain ingestion', 'Blocks into a database. After week 2.', ['##.##.oo', '##>##>oo']],
  ['campusstream-agent-lab', 'CampusStream', 'Check what an AI tells you. After week 4.', ['o.>.##', '......', '##.<.#']],
]

export default function Home() {
  useEffect(() => { document.title = 'IS459, learn big data by running it' }, [])
  return (
    <>
      <Hero />
      <section className="wrap home-places" aria-labelledby="places">
        <h2 id="places">Where do you want to go?</h2>
        <PictureCards label="Parts of the site">
          {PLACES.map(([to, title, line, rows]) => <PictureCard key={to} to={to} title={title} line={line} picture={<Squares rows={rows} />} />)}
        </PictureCards>
      </section>
      <CourseLog />
      <section className="band tint" aria-labelledby="projects">
        <div className="wrap">
          <h2 id="projects" className="home-h2">Bigger projects</h2>
          <ul className="cards">
            {PROJECTS.map(([dir, title, line, rows]) => (
              <li key={dir}>
                <a href={`${REPO}/tree/main/projects/${dir}`}>
                  <span className="cards-art" aria-hidden="true"><Squares rows={rows} /></span>
                  <span className="cards-title">{title}</span>
                  <span className="cards-line">{line}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
