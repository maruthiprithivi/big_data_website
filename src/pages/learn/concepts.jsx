import Partitions from '../motion/Partitions.jsx'
import Replicas from '../motion/Replicas.jsx'
import Commits from '../motion/Commits.jsx'

/* One entry per concept page: a figure to operate, the idea in words, one self-check and the sources. */
export const CONCEPTS = [
  {
    slug: 'partitions-and-keys',
    icon: 'partition',
    points: [['key', 'The key picks the partition'], ['log', 'Order holds inside one partition'], ['warning', 'A busy key fills one partition']],
    title: 'Partitions and keys',
    lead: 'A topic is split into partitions. The key of an event decides which one it goes to.',
    Figure: Partitions,
    week: 7,
    sections: [
      ['Order is kept inside a partition', 'A partition is a log. New events join the end and nothing already there moves. Kafka keeps the order of events inside one partition and makes no promise across partitions.'],
      ['Why the key matters', 'Events with the same key go to the same partition, so everything about one order stays in order. The Java client hashes the key with murmur2 and takes the remainder by the number of partitions. Other clients can use a different hash. Add partitions later and the same key may land somewhere else.'],
      ['When there is no key', 'The producer fills a batch for one partition, then moves to another. This is called sticky partitioning. The figure shows the idea with a batch of four; a real batch is sized in bytes.'],
    ],
    check: {
      question: 'You key events by country, and most of your shoppers are in one country. What happens?',
      options: [
        ['The events spread evenly, because Kafka balances them.', false],
        ['One partition takes most of the events.', true],
        ['Kafka adds a partition for the busy country.', false],
      ],
      right: 'Yes. One key always goes to one partition, so the busy country fills one of them.',
      wrong: 'Not quite. Think about where two events with the same key go.',
    },
    sources: [['Apache Kafka documentation', 'https://kafka.apache.org/documentation/']],
  },
  {
    slug: 'copies-and-failures',
    icon: 'replica',
    points: [['block', 'Files are cut into blocks'], ['replica', 'Three copies by default'], ['retry', 'Lost copies are made again']],
    title: 'Copies and failures',
    lead: 'Machines stop. Keeping each block on several of them means the data is still there.',
    Figure: Replicas,
    week: 6,
    sections: [
      ['Blocks and replicas', 'HDFS cuts a file into blocks and keeps copies of each on different DataNodes. The default is three copies.'],
      ['What happens when one stops', 'The NameNode stops hearing from it, counts which blocks now have too few copies, and tells other DataNodes to copy them. This takes a while on a real cluster: HDFS waits before it declares a node dead.'],
      ['What it costs', 'Three copies use three times the disk. Erasure coding uses less, and takes more work to rebuild.'],
    ],
    check: {
      question: 'With three copies of every block on four machines, two machines stop at once. Can every block still be read?',
      options: [
        ['Yes, each block still has at least one copy.', true],
        ['No, two machines is too many.', false],
      ],
      right: 'Yes. Each block sits on three different machines, so two stopping cannot remove all of them.',
      wrong: 'Count again: a block is on three different machines.',
    },
    sources: [['HDFS architecture, Apache Hadoop', 'https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html']],
  },
  {
    slug: 'offsets-and-commits',
    icon: 'offset',
    points: [['offset', 'Every event has a number'], ['check', 'A commit saves your place'], ['retry', 'A crash can repeat events']],
    title: 'Offsets and commits',
    lead: 'Each reader keeps its own place in the log, and saves it by committing.',
    Figure: Commits,
    week: 7,
    sections: [
      ['A number for your place', 'Every event in a partition has an offset. A consumer group commits the offset it will read next.'],
      ['Reading does not remove anything', 'Events stay in the log until the topic’s retention removes them, so a second group can read the same events at its own speed.'],
      ['Crash before you commit', 'The new consumer starts at the last committed offset, so some events are read again. If doing something twice is harmful, make the work safe to repeat.'],
    ],
    check: {
      question: 'A consumer handles an event, then crashes before committing. What happens after it restarts?',
      options: [
        ['The event is skipped.', false],
        ['The event is read again.', true],
      ],
      right: 'Yes. The saved place is still before that event.',
      wrong: 'Not quite. Where is the saved place?',
    },
    sources: [['Apache Kafka documentation', 'https://kafka.apache.org/documentation/']],
  },
]
