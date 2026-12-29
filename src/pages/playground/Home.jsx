import { Link } from 'react-router-dom';
import PageOpening from '../../shared/PageOpening.jsx';
import { useStored } from '../../shared/store.js';
import hdfs from './exercises/hdfs.json';
import kafka from './exercises/kafka.json';
import './playground.css';

const CODE = [
  { x: hdfs, path: 'hdfs', head: 'Keep the click log safe', text: 'Week 6, HDFS. Cut a file into blocks, lose a machine, and get every copy back.', open: 'Open the HDFS exercise' },
  { x: kafka, path: 'kafka', head: 'Keep the orders flowing', text: 'Week 7, Kafka. Give events a key, share the work between consumers, then stop a broker.', open: 'Open the Kafka exercise' },
];

const WALKS = [
  { path: 'mapreduce', head: 'Count words with MapReduce', text: 'Follow each word from its split to a reducer, and stop a machine on the way.', open: 'Open the MapReduce walk-through' },
  { path: 'spark', head: 'The same count in Spark', text: 'See why nothing runs until you ask for a result, and how a lost partition comes back.', open: 'Open the Spark walk-through' },
];

const EMPTY = { done: [], code: {} };

function CodeCard({ x, path, head, text, open }) {
  const [saved] = useStored('play-' + x.id, EMPTY);
  const done = saved.done.length;
  return (
    <div>
      <h2>{head}</h2>
      <p>{text}</p>
      <div className="prog">
        <span>{done} of {x.steps.length} steps finished</span>
        {x.steps.map((s, i) => <i key={s.id} className={i < done ? 'on' : ''} />)}
      </div>
      <Link className="btn" to={`/exercises/${path}`}>{open}</Link>
    </div>
  );
}

export default function ExercisesHome() {
  return (
    <div>
      <PageOpening crumb="Exercises" tabTitle="Exercises" title="Break a cluster in your browser"
        lead="Nothing to install. Run Python against a small cluster, or step through how a job moves its data." />
      <section className="wrap playground-end playground-choose" aria-label="Exercises with code">
        {CODE.map(c => <CodeCard key={c.path} {...c} />)}
      </section>
      <section className="wrap playground-end playground-choose" aria-label="Walk-throughs">
        {WALKS.map(w => (
          <div key={w.path}>
            <h2>{w.head}</h2>
            <p>{w.text}</p>
            <Link className="btn" to={`/exercises/${w.path}`}>{w.open}</Link>
          </div>
        ))}
      </section>
    </div>
  );
}
