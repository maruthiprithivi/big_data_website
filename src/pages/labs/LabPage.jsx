import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import { useOS } from '../../shared/os.jsx'
import { useSteps, useStored } from '../../shared/store.js'
import { drawProgress, enhance } from './enhance.js'
import Figure from '../motion/Figure.jsx'
import './labs.css'

// Page text is made by scripts/labs/build_content.py from the labs repository, so it is our own HTML.
const pages = import.meta.glob('./content/*.json', { import: 'default' })
const NAMES = { '/labs': 'index', '/setup': 'setup', '/fix': 'fix', '/learning-path': 'learning-path' }
const NO_NOTES = {}

function Doc({ page }) {
  const ref = useRef(null)
  const markup = useMemo(() => ({ __html: page.html }), [page])
  const navigate = useNavigate()
  const { hash } = useLocation()
  const [os, setOS] = useOS()
  const { isDone, toggle } = useSteps()
  const [notes, setNotes] = useStored('notes', NO_NOTES)
  const live = useRef()
  live.current = { title: page.title, notes, setNotes, setOS, toggle, navigate }

  useEffect(() => { document.title = page.title }, [page])
  useEffect(() => enhance(ref.current, live), [page])
  const [slot, setSlot] = useState(null)
  useEffect(() => setSlot(ref.current.querySelector('[data-figure]')), [page])
  useEffect(() => { drawProgress(ref.current, isDone) })
  useEffect(() => {
    ref.current.querySelectorAll('[data-set-os]').forEach(b => b.setAttribute('aria-pressed', b.dataset.setOs === os))
  }, [os, page])
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1))
    const el = id && [...ref.current.querySelectorAll('details')].find(d => d.id === id)
    if (el) { el.open = true; el.scrollIntoView() }
  }, [hash, page])

  return (
    <>
      <div ref={ref} className="labs" data-os={os} dangerouslySetInnerHTML={markup} />
      {slot && createPortal(<Figure name={slot.dataset.figure} />, slot)}
    </>
  )
}

export default function LabPage() {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '')
  const name = NAMES[path] || path.split('/').pop()
  const load = pages[`./content/${name}.json`]
  const [got, setGot] = useState({})

  useEffect(() => {
    let current = true
    load?.().then(page => current && setGot({ name, page }), () => current && setGot({ name, failed: true }))
    return () => { current = false }
  }, [load, name])

  if (!load) {
    return (
      <>
        <PageOpening title="There is no lab here" lead="Pick a week from the list of labs." />
        <div className="wrap"><p><Link className="btn main" to="/labs">See the labs</Link></p></div>
      </>
    )
  }
  if (got.name !== name) return <div className="wrap open" role="status">Loading</div>
  if (got.failed) return <div className="wrap open" role="alert">This page did not load. Check your connection and reload.</div>
  return <Doc key={name} page={got.page} />
}
