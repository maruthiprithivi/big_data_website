import { Route, Routes } from 'react-router-dom'
import Curriculum from './Curriculum.jsx'
import Level from './Level.jsx'
import Concept from './Concept.jsx'
import Concepts from './Concepts.jsx'
import Glossary from './Glossary.jsx'
import Missing from './Missing.jsx'
import './learn.css'

export default function Learn() {
  return (
    <Routes>
      <Route index element={<Curriculum />} />
      <Route path="level/:id" element={<Level />} />
      <Route path="concepts" element={<Concepts />} />
      <Route path="concepts/:slug" element={<Concept />} />
      <Route path="glossary" element={<Glossary />} />
      <Route path="*" element={<Missing />} />
    </Routes>
  )
}
