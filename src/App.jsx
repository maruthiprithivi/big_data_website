import { Suspense, useEffect } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import Shell from './shared/Shell.jsx'
import { routes as home } from './pages/home'
import { routes as labs } from './pages/labs'
import { routes as playground } from './pages/playground'
import { routes as architectures } from './pages/architectures'
import { routes as learn } from './pages/learn'
import { routes as motion } from './pages/motion'
import PageOpening from './shared/PageOpening.jsx'

const all = [home, labs, playground, architectures, learn, motion].flat()

/* A new page starts at the top. A #fragment scrolls to its target once the page has loaded. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return }
    let tries = 20
    const id = decodeURIComponent(hash.slice(1))
    const t = setInterval(() => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView()
      if (el || !--tries) clearInterval(t)
    }, 50)
    return () => clearInterval(t)
  }, [pathname, hash])
  return null
}

const NotFound = () => (
  <>
    <PageOpening title="There is no page here" lead="The address may have changed with the new site." />
    <div className="wrap" style={{ paddingBottom: 96 }}><Link className="btn main" to="/">Go to the home page</Link></div>
  </>
)

export default function App() {
  return (
    <Shell>
      <ScrollManager />
      <Suspense fallback={<div className="wrap open" role="status">Loading</div>}>
        <Routes>
          {all.map(({ path, component: Page }) => <Route key={path} path={path} element={<Page />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Shell>
  )
}
