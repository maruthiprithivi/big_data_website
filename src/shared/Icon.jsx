import icons from '../design/icons.json'

/* One of the design system's icons. It always sits beside a word, so it is hidden from screen readers.
   <Icon name="lab" size={34} />   color: pass a CSS colour to draw it in one colour, for blue or dark grounds. */
export default function Icon({ name, size = 34, color }) {
  const icon = icons.icons[name]
  if (!icon) return null
  const inner = icon.inner.replaceAll('TINT', color ? 'transparent' : 'var(--pale)').replaceAll('INK', color || 'var(--ink)')
  return <svg className="icon" viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" dangerouslySetInnerHTML={{ __html: inner }} />
}
