import { useSyncExternalStore } from 'react'

/* Everything stays in this browser. Keys are prefixed is459-: os, theme, steps ({"7":[1,2]}), notes ({"7":{"1":"text"}}). */
const subs = new Set()
const cache = new Map()

function read(key, fallback) {
  if (!cache.has(key)) {
    let v = null
    try { v = JSON.parse(localStorage.getItem('is459-' + key)) } catch { /* storage blocked */ }
    cache.set(key, v ?? fallback)
  }
  return cache.get(key)
}

export function write(key, value) {
  cache.set(key, value)
  try { localStorage.setItem('is459-' + key, JSON.stringify(value)) } catch { /* storage blocked */ }
  subs.forEach(f => f())
}

const subscribe = f => { subs.add(f); return () => subs.delete(f) }

/* const [value, set] = useStored('notes', EMPTY)  The fallback must be a constant, not a new object on each render. */
export function useStored(key, fallback) {
  const value = useSyncExternalStore(subscribe, () => read(key, fallback))
  return [value, next => write(key, typeof next === 'function' ? next(read(key, fallback)) : next)]
}

const NO_STEPS = {}
/* Lab progress. The labs area calls toggle; the home page reads it. */
export function useSteps() {
  const [steps, set] = useStored('steps', NO_STEPS)
  const isDone = (week, step) => (steps[week] || []).includes(step)
  const toggle = (week, step) => set(all => {
    const list = all[week] || []
    return { ...all, [week]: list.includes(step) ? list.filter(x => x !== step) : [...list, step].sort((a, b) => a - b) }
  })
  return { steps, isDone, toggle }
}
