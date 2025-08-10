import React, { useState } from 'react'
import SolitaireCanvas from './components/SolitaireCanvas'
import CodePlayground from './components/CodePlayground'
import { mlConcepts } from './data/mlConcepts'

function App(){
  const [selected, setSelected] = useState(mlConcepts[0])
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-6">ML Odyssey — Dark Mode</h1>
        <SolitaireCanvas onCardClick={(id)=> {
          const found = mlConcepts.find(c=>c.id===id)
          if(found) setSelected(found)
        }} />
        <CodePlayground concept={selected} />
      </div>
    </div>
  )
}

export default App
