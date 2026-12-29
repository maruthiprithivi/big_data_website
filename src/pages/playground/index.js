import { lazy } from 'react'

export const routes = [
  { path: '/exercises', component: lazy(() => import('./Home.jsx')) },
  { path: '/exercises/hdfs', component: lazy(() => import('./Hdfs.jsx')) },
  { path: '/exercises/kafka', component: lazy(() => import('./Kafka.jsx')) },
  { path: '/exercises/mapreduce', component: lazy(() => import('./MapReduce.jsx')) },
  { path: '/exercises/spark', component: lazy(() => import('./Spark.jsx')) },
]
