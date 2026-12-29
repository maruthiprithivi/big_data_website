import Walk from './Walk.jsx';
import { byWord, merge, reducerFor, stack, tokensOf } from './words.js';

const EXECUTORS = ['Executor 1', 'Executor 2', 'Executor 3'];
const TASKS = ['Reduce task 1', 'Reduce task 2'];

function build(lines) {
  const words = tokensOf(lines);
  const split = stack(words, t => t.p);
  const ones = split.map(t => ({ ...t, n: 1 }));
  const local = merge(split, t => `${t.p} ${t.word}`);
  // Only the squares left after the local add travel. The others stay inside the square they joined.
  const sent = local.filter(t => !t.gone).sort(byWord);
  const moved = stack(sent, t => reducerFor(t.word));
  const hidden = list => local.filter(t => t.gone).map(t => ({ ...list.find(m => m.p === t.p && m.word === t.word), id: t.id, gone: true }));
  const result = merge(moved, t => t.word);
  return [
    { name: 'Plan', title: 'Nothing has run yet', columns: ['Part 1', 'Part 2', 'Part 3'], tokens: split, planned: true,
      code: 'sc.textFile(path).flatMap(str.split).map(lambda w: (w, 1)).reduceByKey(add)',
      text: 'Spark has only written down the plan.' },
    { name: 'Action', title: 'You ask for a result', columns: EXECUTORS, tokens: split, code: 'counts.collect()',
      text: 'Now the executors read the file.' },
    { name: 'Map', title: 'One pass over each part', columns: EXECUTORS, tokens: ones, code: '.flatMap(str.split).map(lambda w: (w, 1))',
      text: 'Split and pair up, without moving any data.',
      fail: { col: 1, stop: 'Lose executor 2', back: 'Rebuild from the plan',
        lost: 'Executor 2 is gone. Spark repeats only the steps that made its part.' } },
    { name: 'Combine', title: 'Add up before sending', columns: EXECUTORS, tokens: local, code: '.reduceByKey(add)',
      text: 'Fewer squares have to travel.' },
    { name: 'Shuffle', title: 'A new stage begins', columns: TASKS, tokens: [...moved, ...hidden(moved)],
      text: 'Shuffle: all copies of a word meet.' },
    { name: 'Result', title: 'The counts come back', columns: TASKS, tokens: [...result, ...hidden(result)], code: 'counts.collect()',
      text: 'Each task sends its counts to the driver.' },
  ];
}

export default function SparkWalk() {
  return (
    <Walk title="The same count in Spark" figure="Words moving through a Spark job"
      lead="Nothing runs until you ask."
      next={['/labs/week-5', 'Run the Spark lab']}
      build={build}
      sources={[
        ['Apache Spark, RDD programming guide', 'https://spark.apache.org/docs/latest/rdd-programming-guide.html'],
        ['Zaharia and others, Resilient Distributed Datasets (NSDI 2012)', 'https://www.usenix.org/conference/nsdi12/technical-sessions/presentation/zaharia'],
      ]}>
      <ul>
        <li><b>Driver</b> runs your program, plans the stages and sends out tasks.</li>
        <li><b>Cluster manager</b> gives the driver machines to use, for example YARN or Kubernetes.</li>
        <li><b>Executors</b> run the tasks and hold data in memory.</li>
      </ul>
    </Walk>
  );
}
