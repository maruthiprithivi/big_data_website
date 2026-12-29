import { useStored } from '../../shared/store.js'

// The old site saved finished levels under this key. Carry them over once.
let before = []
try { before = JSON.parse(localStorage.getItem('curriculumCompletedLevels')) || [] } catch { /* storage blocked */ }

export function useProgress() {
  const [done, set] = useStored('levels', before)
  const toggle = (id) => set((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))
  return [done, toggle]
}
