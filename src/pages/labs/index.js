import { lazy } from 'react'

const LabPage = lazy(() => import('./LabPage.jsx'))

export const routes = ['/labs', '/labs/:week', '/setup', '/fix', '/learning-path'].map(path => ({ path, component: LabPage }))
