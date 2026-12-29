import Icon from '../../shared/Icon.jsx'
import { TECH_URLS } from './data/tech.js'

export const Out = ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">{children}</a>

export const Tech = ({ names }) => (
  <ul className="arch-tech">
    {names.map(n => <li key={n}>{TECH_URLS[n] ? <Out href={TECH_URLS[n]}>{n}</Out> : n}</li>)}
  </ul>
)

export const Bullets = ({ items }) => <ul className="b">{items.map(t => <li key={t}>{t}</li>)}</ul>

/* Three short points, each an icon and a few words. */
export const Points = ({ items }) => (
  <ul className="wrap arch-points">
    {items.map(([icon, head, text]) => (
      <li key={head}><Icon name={icon} size={44} /><div><h2>{head}</h2><p>{text}</p></div></li>
    ))}
  </ul>
)

/* The long reading, closed until asked for. */
export const Longer = ({ children }) => (
  <div className="wrap">
    <details className="arch-longer"><summary>Read the longer version</summary><div className="prose">{children}</div></details>
  </div>
)
