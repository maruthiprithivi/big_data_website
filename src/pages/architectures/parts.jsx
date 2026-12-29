import { TECH_URLS } from './data/tech.js'

export const Out = ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">{children}</a>

export const Tech = ({ names }) => (
  <ul className="arch-tech">
    {names.map(n => <li key={n}>{TECH_URLS[n] ? <Out href={TECH_URLS[n]}>{n}</Out> : n}</li>)}
  </ul>
)

export const Bullets = ({ items }) => <ul className="b">{items.map(t => <li key={t}>{t}</li>)}</ul>
