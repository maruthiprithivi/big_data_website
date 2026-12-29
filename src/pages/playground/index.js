import { lazy } from 'react'

const Playground = lazy(() => import('./Playground.jsx'))

export const routes = [
  { path: '/exercises', component: Playground },
  { path: '/exercises/hdfs', component: Playground },
  { path: '/exercises/kafka', component: Playground },
  { path: '/exercises/mapreduce', component: Playground },
  { path: '/exercises/spark', component: Playground },
]
