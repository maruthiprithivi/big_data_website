/* The weekly labs, in order. `steps` lists the in-class step numbers that make a lab count as finished.
   The labs area owns the detail; this is only what the rest of the site needs to link and label a week. */
export const WEEKS = [
  { n: 1, short: '5Vs', title: 'The 5Vs of a flash sale', steps: [1, 4, 5, 6] },
  { n: 2, short: 'APIs', title: 'Collect data from a real API', steps: [1, 2, 3, 4, 5] },
  { n: 3, short: 'Landing', title: 'Queues and a landing zone', steps: [1, 2, 3] },
  { n: 4, short: 'Schemas', title: 'Data lake to star schema', steps: [1, 2, 3, 4] },
  { n: 5, short: 'Spark', title: 'Spark on your laptop', steps: [1, 2, 3] },
  { n: 6, short: 'Hadoop', title: 'HDFS and MapReduce', steps: [1, 2, 3] },
  { n: 7, short: 'Kafka', title: 'Kafka groups and failures', steps: [1, 2, 3] },
  { n: 8, short: 'Tuning', title: 'Tune a slow Spark job', steps: [1, 2, 3, 4] },
]
export const labPath = n => `/labs/week-${n}`
export const REPO = 'https://github.com/maruthiprithivi/is459_labs'
