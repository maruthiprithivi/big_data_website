import { useRef } from 'react'
import '../../design/yt-film.js'
import video from './assets/is459-motion.mp4'
import poster from './assets/motion-poster.jpg'
import './motion.css'

const LINES = [
  [0, 'One square is one event.'],
  [3, 'A flash sale opens. Busiest in the first minutes.'],
  [7, 'Every block is kept three times. Across four machines.'],
  [11, 'One machine stops. Its blocks are copied again.'],
  [16, 'Same key, same partition. The white squares are one shopper.'],
  [20, 'Every team keeps its own place. Each step is a commit.'],
  [26, 'IS459. Learn big data by running it.'],
]
const LABEL = 'the 29 second film, One square is one event'

/* The film, with its transcript. Nothing plays until someone presses Play.
   Pass youtubeId once it is uploaded; until then the file in assets/ plays. */
export default function Film({ youtubeId }) {
  const film = useRef(null)
  return (
    <div className="film">
      {youtubeId
        ? <yt-film ref={film} key={youtubeId} video={youtubeId} poster={poster} label={LABEL} />
        : <yt-film ref={film} key="file" src={video} poster={poster} label={LABEL} />}
      <details>
        <summary>Transcript</summary>
        <ol className="tran">
          {LINES.map(([t, text]) => (
            <li key={t}>
              <button type="button" onClick={() => film.current.seek(t + 0.01)}><span>0:{String(t).padStart(2, '0')}</span><span>{text}</span></button>
            </li>
          ))}
        </ol>
      </details>
    </div>
  )
}
