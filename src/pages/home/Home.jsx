import { lazy, Suspense, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Hero from './Hero.jsx'
import CourseLog from './CourseLog.jsx'
import DataNodes from './DataNodes.jsx'
import Projects from './Projects.jsx'
import Icon from '../../shared/Icon.jsx'
import { OsSwitch } from '../../shared/os.jsx'
import { Command } from '../../shared/code.jsx'
import './home.css'

const SquaresStory = lazy(() => import('../motion/SquaresStory.jsx'))

const MORE = [
  ['/exercises', 'terminal', 'Exercises', 'Try HDFS, Kafka, MapReduce and Spark in the browser, with nothing to install.'],
  ['/architectures', 'cluster', 'Architectures', 'Compare the ways a data platform can be built, and see each one move.'],
  ['/learn', 'book', 'Learn', 'The curriculum, and the ideas each lab is built on.'],
  ['/motion', 'event', 'Videos', 'Short films and moving figures that show what the squares are doing.'],
]

function StartHere() {
  return (
    <section className="tint band">
      <div className="wrap home-start">
        <div>
          <h2>First time here?</h2>
          <p className="muted">Do this once, before week 1. You need Docker Desktop and Git. The first download is about 800 MB.</p>
          <ol>
            <li><b>Get the labs.</b> Clone the repository and open its folder.</li>
            <li><b>Run setup.</b> It checks Docker, downloads the lab image and starts it.</li>
            <li><b>Open week 1.</b> Run each step, then answer its questions from your own output.</li>
          </ol>
          <div className="row"><Link className="btn main" to="/setup">Read the setup guide</Link><Link className="btn" to="/fix">Fix a problem</Link></div>
        </div>
        <div className="home-cmds">
          <OsSwitch />
          <Command mac="git clone https://github.com/maruthiprithivi/is459_labs.git" />
          <Command mac="cd is459_labs" />
          <Command mac="./lab.sh setup" win="powershell -NoProfile -ExecutionPolicy Bypass -File .\lab.ps1 setup" />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  useEffect(() => { document.title = 'IS459, learn big data by running it' }, [])
  return (
    <>
      <Hero />
      <StartHere />
      <CourseLog />
      <section className="band-s">
        <ul className="wrap home-more">
          {MORE.map(([to, icon, name, what]) => (
            <li key={to}><Link to={to}><Icon name={icon} size={48} /><h3>{name}</h3><p>{what}</p></Link></li>
          ))}
        </ul>
      </section>
      <div className="wrap band-s"><Suspense fallback={null}><SquaresStory /></Suspense></div>
      <DataNodes />
      <Projects />
    </>
  )
}
