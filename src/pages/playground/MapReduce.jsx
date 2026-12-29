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
      text: 'You submit the job. The cluster finds where the blocks of the input file are stored, and plans one map task for each split, on or near a machine that already holds it.' },
    { name: 'Map', title: 'Each mapper works alone', columns: MAPPERS, tokens: ones,
      text: 'Every mapper reads its own split and writes the pair (word, 1) for each word. No mapper talks to another, so they can all run at once.',
      fail: { col: 1, stop: 'Stop mapper 2', back: 'Run it on another machine',
        lost: 'Mapper 2’s machine stopped, and its output went with it. The other mappers are fine. Only this one task has to run again, from another copy of the same split.' } },
    { name: 'Shuffle', title: 'Pairs move by key', columns: REDUCERS, tokens: shuffled,
      text: 'A rule on the word picks the reducer, so every copy of a word arrives at the same place. Each reducer sorts what it receives. This is the step that crosses the network.' },
    { name: 'Reduce', title: 'Each key is added up', columns: REDUCERS, tokens: reduced,
      text: 'A reducer takes one word at a time with all of its ones, and adds them.' },
    { name: 'Output', title: 'One file for each reducer', columns: ['part-r-00000', 'part-r-00001'], tokens: reduced,
      text: 'Each reducer writes its own file to HDFS. Together the files are the answer, and another job can read them.' },
  ];
}

export default function MapReduceWalk() {
  return (
    <Walk crumb="MapReduce walk-through" title="Count words with MapReduce" figure="Words moving through a MapReduce job"
      lead="Two functions you write, map and reduce, and a shuffle that the framework does between them."
      build={build}
      sources={[
        ['Dean and Ghemawat, MapReduce: Simplified Data Processing on Large Clusters', 'https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/'],
        ['Apache Hadoop, MapReduce tutorial', 'https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html'],
      ]}>
      <h2>Who runs it</h2>
      <ul>
        <li><b>ResourceManager</b> hands out room on the machines. In Hadoop it is part of YARN.</li>
        <li><b>ApplicationMaster</b> looks after one job: it starts the tasks and reruns the ones that fail.</li>
        <li><b>NameNode</b> knows which machines hold each block of the input.</li>
      </ul>
    </Walk>
  );
}
