import { lazy } from 'react'

const Architectures = lazy(() => import('./Architectures.jsx'))

export const routes = [
  { path: '/architectures/*', component: Architectures },
]
