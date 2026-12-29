import PageOpening from '../../shared/PageOpening.jsx';
import { NextStep, PictureCard, PictureCards, Squares } from '../../shared/cards.jsx';
import { useStored } from '../../shared/store.js';
import hdfs from './exercises/hdfs.json';
import kafka from './exercises/kafka.json';

const EMPTY = { done: [], code: {} };

export default function ExercisesHome() {
  const [h] = useStored('play-hdfs', EMPTY);
  const [k] = useStored('play-kafka', EMPTY);
  const count = (saved, x) => `${saved.done.length} of ${x.steps.length} done`;
  const [to, label] = h.done.length < hdfs.steps.length
    ? ['/exercises/hdfs', h.done.length ? 'Carry on with HDFS' : 'Start with HDFS']
    : k.done.length < kafka.steps.length
      ? ['/exercises/kafka', k.done.length ? 'Carry on with Kafka' : 'Now try Kafka']
      : ['/labs', 'Run a lab on your laptop'];

  return (
    <div>
      <PageOpening small title="Exercises" lead="Break things. Nothing to install." />
      <div className="wrap">
        <PictureCards label="Exercises">
          <PictureCard to="/exercises/hdfs" title="HDFS" line="Lose a machine, keep the file." tag={count(h, hdfs)}
            picture={<Squares rows={['##.##.xx.##', '##.oo.xx.##', 'oo.##.xx.oo']} />} />
          <PictureCard to="/exercises/kafka" title="Kafka" line="Stop a broker, keep the orders." tag={count(k, kafka)}
            picture={<Squares rows={['####o##.', '###o....', '######o.']} />} />
          <PictureCard to="/exercises/mapreduce" title="MapReduce" line="Watch words move."
            picture={<Squares rows={['##.>.oo', '#o.>.##', 'o#.>.##']} />} />
          <PictureCard to="/exercises/spark" title="Spark" line="Nothing runs until you ask."
            picture={<Squares rows={['##.xx.##', '##.xx.##', '......', '..o##o..']} />} />
        </PictureCards>
      </div>
      <NextStep to={to} title={label} />
    </div>
  );
}
