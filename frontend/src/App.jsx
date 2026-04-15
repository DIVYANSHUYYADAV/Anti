import { useState } from 'react'
import Hero from './components/Hero'
import PropertyList from './components/PropertyList'
import './App.css'

function App() {
  const [filters, setFilters] = useState({
    listing_type: '',
    property_type: '',
    city: ''
  })

  const handleSearch = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="app-container">
      <header>
        <h1 className="logo-text">Divyanshu Properties</h1>
      </header>
      
      <main>
        <Hero onSearch={handleSearch} />
        <PropertyList filters={filters} />
      </main>
    </div>
  )
}

export default App
