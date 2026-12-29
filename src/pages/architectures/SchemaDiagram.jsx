import { useLayoutEffect, useRef, useState } from 'react'

/* Tables on a grid. Point at, focus or press a foreign key and the line to its primary key stands out. */
export default function SchemaDiagram({ tables }) {
  const root = useRef(null)
  const [lines, setLines] = useState([])
  const [hover, setHover] = useState(null)
  const [pinned, setPinned] = useState(null)
  const [picked, setPicked] = useState(tables.find(t => t.kind === 'fact').id)
  const key = hover || pinned
  const table = tables.find(t => t.id === picked)

  useLayoutEffect(() => {
    const el = root.current
    const measure = () => {
      const o = el.getBoundingClientRect()
      const at = sel => el.querySelector(sel).getBoundingClientRect()
      const next = []
      // below 1100px the tables stack and the keys alone show the links
      if (matchMedia('(min-width: 1100px)').matches) for (const t of tables) for (const c of t.cols.filter(c => c.key === 'fk')) {
        const to = tables.find(u => u.cols.some(v => v.key === 'pk' && v.name === c.name))
        const a = at(`[data-row="${t.id}.${c.name}"]`), b = at(`[data-row="${to.id}.${c.name}"]`)
        const same = Math.abs(a.left - b.left) < 10
        const right = same ? true : b.left > a.left
        const x1 = (right ? a.right : a.left) - o.left, x2 = (same || !right ? b.right : b.left) - o.left
        const y1 = a.top + a.height / 2 - o.top, y2 = b.top + b.height / 2 - o.top
        const bend = same ? 26 : Math.max(18, Math.abs(x2 - x1) / 2) * (right ? 1 : -1)
        next.push({ id: `${t.id}.${c.name}`, name: c.name, d: `M${x1} ${y1} C${x1 + bend} ${y1} ${x2 + (same ? bend : -bend)} ${y2} ${x2} ${y2}` })
      }
      setLines(next)
    }
    const size = new ResizeObserver(measure)
    size.observe(el)
    document.fonts?.ready.then(measure)
    return () => size.disconnect()
  }, [tables])

  return (
    <>
      <p className="arch-hint">Press a table name to read about it. Point at or press a key to follow the link.</p>
      <div ref={root} className="arch-er" style={{ '--cols': Math.max(...tables.map(t => t.at[0])) }}>
        <svg aria-hidden="true">{[...lines].sort((a, b) => (a.name === key) - (b.name === key)).map(l => <path key={l.id} d={l.d} className={l.name === key ? 'on' : undefined} />)}</svg>
        {tables.map(t => (
          <div key={t.id} className={`arch-table arch-${t.kind}`} style={{ '--c': t.at[0], '--r': t.at[1], '--span': t.at[2] || 1 }}>
            <button type="button" className="arch-table-name" aria-pressed={picked === t.id} onClick={() => setPicked(t.id)}>{t.name}</button>
            <ul>
              {t.cols.map(c => (
                <li key={c.name} data-row={`${t.id}.${c.name}`} className={c.key && c.name === key ? 'on' : undefined}>
                  {c.key ? (
                    <button type="button" aria-pressed={pinned === c.name} onClick={() => setPinned(pinned === c.name ? null : c.name)}
                      onPointerEnter={e => e.pointerType === 'mouse' && setHover(c.name)} onPointerLeave={() => setHover(null)} onFocus={() => setHover(c.name)} onBlur={() => setHover(null)}>
                      <b>{c.key.toUpperCase()}</b><span>{c.name}</span><i>{c.type}</i>
                    </button>
                  ) : <div><b /><span>{c.name}</span><i>{c.type}</i></div>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="arch-picked" aria-live="polite">
        <h3>{table.name}</h3>
        {table.note && <p>{table.note}</p>}
        {table.details && <p>{table.details}</p>}
      </div>
    </>
  )
}
