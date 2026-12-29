import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import LabsHome from './LabsHome.jsx'
import PageOpening from '../../shared/PageOpening.jsx'
import { useOS } from '../../shared/os.jsx'
import { useSteps, useStored } from '../../shared/store.js'
import { drawProgress, enhance } from './enhance.js'
import Figure from '../motion/Figure.jsx'
import '../../shared/cards.css'
import './labs.css'

// Page text is made by scripts/labs/build_content.py from the labs repository, so it is our own HTML.
const pages = import.meta.glob('./content/*.json', { import: 'default' })
const NAMES = { '/setup': 'setup', '/fix': 'fix', '/learning-path': 'learning-path' }
const NO_NOTES = {}

function Doc({ page }) {
  const ref = useRef(null)
  const markup = useMemo(() => ({ __html: page.html }), [page])
  const navigate = useNavigate()
  const { hash } = useLocation()
  const [os, setOS] = useOS()
  const { steps, isDone, toggle } = useSteps()
  const [notes, setNotes] = useStored('notes', NO_NOTES)
  const live = useRef()
  live.current = { title: page.title, notes, setNotes, setOS, toggle, navigate }

  useEffect(() => { document.title = page.title }, [page])
  useEffect(() => enhance(ref.current, live), [page])
  const [slot, setSlot] = useState(null)
  useEffect(() => setSlot(ref.current.querySelector('[data-figure]')), [page])
  useEffect(() => { drawProgress(ref.current, isDone) })
  // A week opens at the first step still to do. Finishing a step closes it and opens the next one.
  useEffect(() => openNext(ref.current, isDone), [page]) // eslint-disable-line react-hooks/exhaustive-deps
  const before = useRef(steps)
  useEffect(() => {
    if (before.current === steps) return
    const finished = [...ref.current.querySelectorAll('[data-mark]')].find(card => {
      const [w, n] = card.dataset.mark.split('-').map(Number)
      return isDone(w, n) && !(before.current[w] || []).includes(n)
    })
    before.current = steps
    if (finished) {
      finished.open = false
      openNext(ref.current, isDone, finished)?.scrollIntoView({ block: 'nearest' })
    }
  }, [steps]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    ref.current.querySelectorAll('[data-set-os]').forEach(b => b.setAttribute('aria-pressed', b.dataset.setOs === os))
  }, [os, page])
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1))
    const el = id && [...ref.current.querySelectorAll('[id]')].find(x => x.id === id)
    if (el) reveal(el)
  }, [hash, page])

  return (
    <>
      <div ref={ref} className="labs" data-os={os} dangerouslySetInnerHTML={markup} />
      {slot && createPortal(<Figure name={slot.dataset.figure} />, slot)}
    </>
  )
}

/* Opens every closed box around an element, then brings it into view. */
function reveal(el) {
  for (let box = el.closest('details'); box; box = box.parentElement.closest('details')) box.open = true
  el.scrollIntoView()
}

/* In-class steps come first; homework is offered once they are done. */
function openNext(root, isDone, after) {
  const need = JSON.parse(root.querySelector('[data-prog]')?.dataset.all || '[]')
  const cards = [...root.querySelectorAll('[data-mark]')]
  if (!cards.length) return null
  const todo = cards.filter(card => !isDone(...card.dataset.mark.split('-').map(Number)))
  const inClass = todo.filter(card => need.includes(Number(card.dataset.mark.split('-')[1])))
  const later = list => list.find(card => !after || after.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING) || list[0]
  const next = later(inClass.length ? inClass : todo)
  if (next) next.open = true
  return next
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

  if (path === '/labs') return <LabsHome />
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
