import { useEffect } from 'react'

/* The top of every page except home: breadcrumb, one h1, lead. It also sets the browser tab title. */
export default function PageOpening({ crumb, title, lead, children, tabTitle, small }) {
  useEffect(() => { document.title = `${tabTitle || title} · IS459` }, [title, tabTitle])
  return (
    <div className={small ? 'wrap open small-open' : 'wrap open'}>
      {crumb && <p className="crumb muted">{crumb}</p>}
      <h1>{title}</h1>
      {lead && <p className="lead muted">{lead}</p>}
      {children}
    </div>
  )
}
