import { Link } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'

export default function Missing() {
  return (
    <>
      <PageOpening title="There is no page here" lead="The curriculum may have moved." />
      <div className="wrap learn-body"><Link className="btn main" to="/learn">Go to Learn</Link></div>
    </>
  )
}
