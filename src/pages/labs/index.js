import { lazy } from 'react'

const Labs = lazy(() => import('./Labs.jsx'))

export const routes = [
  { path: '/labs', component: Labs },
  { path: '/labs/:week', component: Labs },
  { path: '/setup', component: Labs },
  { path: '/fix', component: Labs },
  { path: '/learning-path', component: Labs },
]
