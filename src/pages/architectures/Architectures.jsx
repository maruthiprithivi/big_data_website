import { Routes, Route, Link } from 'react-router-dom'
import PageOpening from '../../shared/PageOpening.jsx'
import Index from './Index.jsx'
import Pattern from './Pattern.jsx'
import Schemas from './Schemas.jsx'
import Schema from './Schema.jsx'
import Companies from './Companies.jsx'
import Company from './Company.jsx'
import FlashSale from './FlashSale.jsx'
import './arch.css'

export const Missing = () => (
  <>
    <PageOpening title="There is no page here" lead="The design or company you asked for is not on this site." />
    <div className="wrap arch-end"><Link className="btn main" to="/architectures">See all architectures</Link></div>
  </>
)

export default function Architectures() {
  return (
    <Routes>
      <Route index element={<Index />} />
      <Route path="flash-sale" element={<FlashSale />} />
      <Route path="schemas" element={<Schemas />} />
      <Route path="schemas/:id" element={<Schema />} />
      <Route path="companies" element={<Companies />} />
      <Route path="companies/:id" element={<Company />} />
      <Route path=":id" element={<Pattern />} />
    </Routes>
  )
}
