import { useState } from 'react'
import './Hero.css'

function Hero({ onSearch }) {
  const [listingType, setListingType] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [city, setCity] = useState('')

  const handleSearchClick = () => {
    onSearch({
      listing_type: listingType,
      property_type: propertyType,
      city: city
    })
  }

  return (
    <section className="hero-section glass-panel">
      <div className="hero-content">
        <h2>Find Your Dream Property</h2>
        <p>Search over thousands of properties in top Indian cities</p>
        
        <div className="search-bar">
          <select 
            value={listingType} 
            onChange={(e) => setListingType(e.target.value)}
            className="search-input"
          >
            <option value="">Buy or Rent?</option>
            <option value="buy">Buy</option>
            <option value="rent">Rent</option>
          </select>

          <select 
            value={propertyType} 
            onChange={(e) => setPropertyType(e.target.value)}
            className="search-input"
          >
            <option value="">Property Type?</option>
            <option value="flat">Flat</option>
            <option value="house">House</option>
          </select>

          <select 
            value={city} 
            onChange={(e) => setCity(e.target.value)}
            className="search-input"
          >
            <option value="">Select City</option>
            <option value="Mirzapur">Mirzapur</option>
            <option value="Varanasi">Varanasi</option>
            <option value="Prayagraj">Prayagraj</option>
          </select>

          <button onClick={handleSearchClick} className="btn-primary search-btn">
            Search
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
