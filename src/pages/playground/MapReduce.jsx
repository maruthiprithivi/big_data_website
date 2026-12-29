import Walk from './Walk.jsx';
import { byWord, merge, reducerFor, stack, tokensOf } from './words.js';

const MAPPERS = ['Mapper 1', 'Mapper 2', 'Mapper 3'];
const REDUCERS = ['Reducer 1', 'Reducer 2'];

function build(lines) {
  const words = tokensOf(lines);
  const split = stack(words, t => t.p);
  const ones = split.map(t => ({ ...t, n: 1 }));
  const shuffled = stack([...words].sort(byWord), t => reducerFor(t.word)).map(t => ({ ...t, n: 1 }));
  const reduced = merge(shuffled, t => t.word);
  return [
    { name: 'Split', title: 'The input is cut into splits', columns: ['Split 1', 'Split 2', 'Split 3'], tokens: split,
      text: 'One piece of the file for each mapper.' },
    { name: 'Map', title: 'Each mapper works alone', columns: MAPPERS, tokens: ones,
      text: 'Every word becomes (word, 1).',
      fail: { col: 1, stop: 'Stop mapper 2', back: 'Run it on another machine',
        lost: 'Mapper 2 stopped. Only its task runs again, from another copy.' } },
    { name: 'Shuffle', title: 'Pairs move by key', columns: REDUCERS, tokens: shuffled,
      text: 'The same word always goes to the same reducer.' },
    { name: 'Reduce', title: 'Each key is added up', columns: REDUCERS, tokens: reduced,
      text: 'A reducer adds the ones for each word.' },
    { name: 'Output', title: 'One file for each reducer', columns: ['part-r-00000', 'part-r-00001'], tokens: reduced,
      text: 'Together, the files are the answer.' },
  ];
}

export default function MapReduceWalk() {
  return (
    <Walk title="Count words with MapReduce" figure="Words moving through a MapReduce job"
      lead="Map, shuffle, reduce."
      next={['/exercises/spark', 'See the same count in Spark']}
      build={build}
      sources={[
        ['Dean and Ghemawat, MapReduce: Simplified Data Processing on Large Clusters', 'https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/'],
        ['Apache Hadoop, MapReduce tutorial', 'https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html'],
      ]}>
      <ul>
        <li><b>ResourceManager</b> hands out room on the machines. In Hadoop it is part of YARN.</li>
        <li><b>ApplicationMaster</b> looks after one job: it starts the tasks and reruns the ones that fail.</li>
        <li><b>NameNode</b> knows which machines hold each block of the input.</li>
      </ul>
    </Walk>
  );
}
