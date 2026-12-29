/* The weekly labs, in order. `steps` lists the in-class step numbers that make a lab count as finished.
   The labs area owns the detail; this is only what the rest of the site needs to link and label a week. */
export const WEEKS = [
  { n: 1, short: '5Vs', title: 'The 5Vs of a flash sale' },
  { n: 2, short: 'APIs', title: 'Collect data from a real API' },
  { n: 3, short: 'Landing', title: 'Queues and a landing zone' },
  { n: 4, short: 'Schemas', title: 'Data lake to star schema' },
  { n: 5, short: 'Spark', title: 'Spark on your laptop' },
  { n: 6, short: 'Hadoop', title: 'HDFS and MapReduce' },
  { n: 7, short: 'Kafka', title: 'Kafka groups and failures' },
  { n: 8, short: 'Tuning', title: 'Tune a slow Spark job' },
]
export const labPath = n => `/labs/week-${n}`
export const REPO = 'https://github.com/maruthiprithivi/is459_labs'
