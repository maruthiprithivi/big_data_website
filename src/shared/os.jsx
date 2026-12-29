import { useStored } from './store.js'

/* The macOS or Windows choice, shared by the whole site and remembered. */
const guess = typeof navigator !== 'undefined' && /Win/.test(navigator.platform) ? 'win' : 'mac'
export function useOS() {
  return useStored('os', guess)
}

export function OsSwitch({ label = 'Your laptop' }) {
  const [os, setOS] = useOS()
  return (
    <div className="seg" role="group" aria-label={label}>
      {[['mac', 'macOS'], ['win', 'Windows']].map(([k, name]) => (
        <button key={k} type="button" aria-pressed={os === k} onClick={() => setOS(k)}>{name}</button>
      ))}
    </div>
  )
}

/* <Os mac="./lab.sh check" win=".\lab.ps1 check" /> shows the one for the reader's laptop. */
export function Os({ mac, win }) {
  const [os] = useOS()
  return os === 'win' ? (win ?? mac) : mac
}
