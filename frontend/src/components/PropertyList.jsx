import { useState, useEffect } from 'react'
import PropertyCard from './PropertyCard'
import './PropertyList.css'

function PropertyList({ filters }) {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true)
      try {
        const queryParams = new URLSearchParams()
        if (filters.city) queryParams.append('city', filters.city)
        if (filters.listing_type) queryParams.append('listing_type', filters.listing_type)
        if (filters.property_type) queryParams.append('property_type', filters.property_type)

        const apiBase = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'
        const url = `${apiBase}/properties?${queryParams.toString()}`
        const response = await fetch(url)
        
        if (!response.ok) {
          throw new Error('Failed to fetch properties')
        }
        
        const data = await response.json()
        setProperties(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProperties()
  }, [filters])

  if (loading) {
    return (
      <div className="status-container">
        <div className="loader"></div>
        <p>Finding the best properties...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="status-container error">
        <p>Error: {error}</p>
        <p className="hint">Make sure the FastAPI backend is running.</p>
      </div>
    )
  }

  return (
    <section className="property-list-section">
      <div className="list-header">
        <h2>{properties.length} Properties Found</h2>
        {filters.city && <span className="filter-badge">in {filters.city}</span>}
      </div>

      {properties.length === 0 ? (
        <div className="no-results glass-panel">
          <h3>No Properties Found</h3>
          <p>Try adjusting your search filters to find more properties.</p>
        </div>
      ) : (
        <div className="property-grid">
          {properties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </section>
  )
}

export default PropertyList
