import { lazy } from 'react'

const Motion = lazy(() => import('./Motion.jsx'))

export const routes = [
  { path: '/motion/*', component: Motion },
]
