import { useRef, useState } from 'react'
import { useOS } from './os.jsx'

export function CopyButton({ text, label = 'Copy' }) {
  const [said, setSaid] = useState(null)
  const timer = useRef()
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setSaid('Copied') } catch { setSaid('Select it') }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setSaid(null), 1600)
  }
  return <button type="button" className="btn copy" onClick={copy}>{said || label}</button>
}

/* A command with a copy button, and its output underneath.
   <Command mac="./lab.sh step 7 1" win=".\lab.ps1 step 7 1">total: <Blank /></Command>
   Pass only `mac` for a command that is the same on both. */
export function Command({ mac, win, children, note }) {
  const [os] = useOS()
  const cmd = os === 'win' ? (win ?? mac) : mac
  return (
    <div className="term-box">
      <div className="cmd"><code tabIndex={0}>{cmd}</code><CopyButton text={cmd} /></div>
      {children != null && <pre tabIndex={0}>{children}</pre>}
      {note && <p>{note}</p>}
    </div>
  )
}

/* A value the student has to find on their own laptop. Only its width shows. */
export const Blank = ({ width = 5 }) => <u aria-label="blank">{'0'.repeat(width)}</u>

/* A block of code or output with no command line. */
export function Code({ children, copy, title }) {
  return (
    <div className="term-box">
      {(title || copy) && <div className="cmd"><code>{title}</code>{copy && <CopyButton text={copy === true ? String(children) : copy} />}</div>}
      <pre tabIndex={0}>{children}</pre>
    </div>
  )
}
