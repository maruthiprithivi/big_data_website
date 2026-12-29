import { lazy } from 'react'

const Learn = lazy(() => import('./Learn.jsx'))

export const routes = [
  { path: '/learn/*', component: Learn },
]
