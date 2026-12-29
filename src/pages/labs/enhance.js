// What the generated lab pages can do: the macOS/Windows switch, copy buttons, finished steps,
// answer boxes, links within the site and the search on "Fix a problem".
// `live` is a ref holding the shared setters, so these listeners are attached once per page.

export function drawProgress(root, done) {
  const all = s => [...root.querySelectorAll(s)]
  all('[data-step]').forEach(b => {
    const [w, n] = b.dataset.step.split('-').map(Number)
    b.textContent = done(w, n) ? 'Finished. Undo' : 'Mark as finished'
    b.classList.toggle('main', !done(w, n))
  })
  all('[data-mark]').forEach(card => card.classList.toggle('done', done(...card.dataset.mark.split('-').map(Number))))
  all('[data-prog]').forEach(p => {
    const w = +p.dataset.prog, need = JSON.parse(p.dataset.all)
    p.innerHTML = `<span>${need.filter(x => done(w, x)).length} of ${need.length} finished</span>`
      + need.map(x => `<i class="${done(w, x) ? 'on' : ''}"></i>`).join('')
  })
  all('[data-week]').forEach(a => {
    const need = JSON.parse(a.dataset.need), n = need.filter(x => done(+a.dataset.week, x)).length
    a.classList.toggle('done', n === need.length)
    const s = a.querySelector('.state')
    if (s) s.textContent = n === need.length ? 'Finished' : n ? `${n} of ${need.length} steps` : ''
  })
  all('.lane').forEach(lane => {
    const cells = [...lane.querySelectorAll('.cells>*')], reader = lane.querySelector('.reader svg')
    if (!reader) return
    const at = cells.reduce((last, c, i) => (c.classList.contains('done') ? i : last), -1)
    reader.style.left = at < 0 ? '0' : `calc(${(at + .5) * 100 / cells.length}% - 10px)`
  })
}

export function enhance(root, live) {
  const all = s => [...root.querySelectorAll(s)]
  const timers = []

  function flash(button, text, back) {
    button.textContent = text
    timers.push(setTimeout(() => { button.textContent = back }, 1700))
  }
  async function copy(button, text, label, blocked) {
    try { await navigator.clipboard.writeText(text); flash(button, 'Copied', label) } catch { flash(button, blocked, label) }
  }

  function onClick(e) {
    const a = e.target.closest('a[href^="/"]')
    if (a) {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      live.current.navigate(a.getAttribute('href'))
      return
    }
    const b = e.target.closest('button')
    if (!b) return
    if (b.dataset.setOs) {
      live.current.setOS(b.dataset.setOs)
    } else if (b.classList.contains('copy')) {
      const code = [...b.parentNode.querySelectorAll('code')].find(x => x.offsetParent)
      if (code) copy(b, code.textContent, 'Copy', 'Select it')
    } else if (b.dataset.step) {
      live.current.toggle(...b.dataset.step.split('-').map(Number))
    } else if ('copyNotes' in b.dataset) {
      const text = all('textarea[data-note]').map((t, i) => `${i + 1}. ${t.value.trim() || '(no answer yet)'}`).join('\n\n')
      copy(b, `${live.current.title}\n\n${text}`, 'Copy my answers', 'Your browser blocked the copy')
    }
  }

  all('textarea[data-note]').forEach(t => {
    const [w, q] = t.dataset.note.split('-')
    t.value = live.current.notes[w]?.[q] || ''
  })

  function search(input) {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean), items = all('.labs-group details')
    let n = 0
    items.forEach(d => {
      const hit = words.every(w => d.textContent.toLowerCase().includes(w))
      d.hidden = !hit
      d.open = false
      if (hit) n++
    })
    all('.labs-group').forEach(group => {
      const hits = [...group.querySelectorAll('details')].some(d => !d.hidden)
      group.hidden = !hits
      group.open = hits && words.length > 0
    })
    if (words.length && n === 1) items.find(d => !d.hidden).open = true
    root.querySelector('#found').textContent = !words.length ? ''
      : n ? `${n} ${n === 1 ? 'fix' : 'fixes'} found`
        : 'Nothing matches. Try one word from the error, or run the doctor and post its report in the course Slack.'
  }

  function onInput(e) {
    const t = e.target
    if (t.dataset.note) {
      const [w, q] = t.dataset.note.split('-')
      live.current.setNotes(notes => ({ ...notes, [w]: { ...notes[w], [q]: t.value } }))
    } else if (t.id === 'find') search(t)
  }

  root.addEventListener('click', onClick)
  root.addEventListener('input', onInput)
  return () => {
    root.removeEventListener('click', onClick)
    root.removeEventListener('input', onInput)
    timers.forEach(clearTimeout)
  }
}
