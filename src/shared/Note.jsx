import Icon from './Icon.jsx'

/* <Note>...</Note> or <Note bad>...</Note> for something that fails or deletes. */
export default function Note({ children, bad, icon }) {
  return (
    <div className={bad ? 'note bad' : 'note'}>
      <Icon name={icon || (bad ? 'warning' : 'lightbulb')} size={36} color={bad ? 'var(--fault)' : undefined} />
      <div>{children}</div>
    </div>
  )
}
