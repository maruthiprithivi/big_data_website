import { lazy } from 'react'

const Motion = lazy(() => import('./Motion.jsx'))

export const routes = [
  { path: '/motion', component: Motion },
]

/* The figures for other areas are imported from their own files. See README.md. */
