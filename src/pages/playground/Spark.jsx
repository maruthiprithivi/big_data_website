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
    { name: 'Plan', title: 'Nothing has run yet', columns: ['Part 1 of the file', 'Part 2 of the file', 'Part 3 of the file'], tokens: split, planned: true,
      code: 'sc.textFile(path).flatMap(str.split).map(lambda w: (w, 1)).reduceByKey(add)',
      text: 'You described the steps. Spark has only written them down, because every line so far is a transformation. The squares are dashed: nothing has been read.' },
    { name: 'Action', title: 'You ask for a result', columns: EXECUTORS, tokens: split, code: 'counts.collect()',
      text: 'An action such as collect makes the driver turn the plan into stages and tasks. Executors now read their parts of the file.' },
    { name: 'Map', title: 'One pass over each part', columns: EXECUTORS, tokens: ones, code: '.flatMap(str.split).map(lambda w: (w, 1))',
      text: 'Splitting the line and making pairs need no data from anywhere else, so one task does both in a single pass.',
      fail: { col: 1, stop: 'Lose executor 2', back: 'Rebuild from the plan',
        lost: 'Executor 2 is gone, with the part it held. Spark kept the steps that made it, called the lineage, so another executor reads part 2 again and repeats only those steps.' } },
    { name: 'Combine', title: 'Add up before sending', columns: EXECUTORS, tokens: local, code: '.reduceByKey(add)',
      text: 'reduceByKey first adds the matching words inside each executor, so fewer squares have to travel.' },
    { name: 'Shuffle', title: 'A new stage begins', columns: TASKS, tokens: [...moved, ...hidden(moved)],
      text: 'All copies of a word must meet. Executors write their pairs to local disk, and the next tasks fetch the ones that belong to them.' },
    { name: 'Result', title: 'The counts come back', columns: TASKS, tokens: [...result, ...hidden(result)], code: 'counts.collect()',
      text: 'Each task adds what arrived and sends its counts to the driver. Ask again and Spark may repeat work, unless you told it to cache.' },
  ];
}

export default function SparkWalk() {
  return (
    <Walk crumb="Spark walk-through" title="The same count in Spark" figure="Words moving through a Spark job"
      lead="Spark waits until you ask for a result, then does as much as it can in one pass before anything has to move."
      build={build}
      sources={[
        ['Apache Spark, RDD programming guide', 'https://spark.apache.org/docs/latest/rdd-programming-guide.html'],
        ['Zaharia and others, Resilient Distributed Datasets (NSDI 2012)', 'https://www.usenix.org/conference/nsdi12/technical-sessions/presentation/zaharia'],
      ]}>
      <h2>Who runs it</h2>
      <ul>
        <li><b>Driver</b> runs your program, plans the stages and sends out tasks.</li>
        <li><b>Cluster manager</b> gives the driver machines to use, for example YARN or Kubernetes.</li>
        <li><b>Executors</b> run the tasks and hold data in memory.</li>
      </ul>
    </Walk>
  );
}
