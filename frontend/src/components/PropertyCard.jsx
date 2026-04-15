import './PropertyCard.css'

function PropertyCard({ property }) {
  const formatPrice = (price, listing_type) => {
    if (listing_type === 'rent') {
      return `₹${price.toLocaleString()}/month`;
    }
    
    // Formatting buy prices nicely (Crores / Lakhs)
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    }
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} Lac`;
    }
    return `₹${price.toLocaleString()}`;
  }

  return (
    <div className="property-card glass-panel">
      <div className="card-image-wrapper">
        <img src={property.image_url} alt={property.title} className="card-image" />
        <span className="listing-badge">{property.listing_type.toUpperCase()}</span>
      </div>
      
      <div className="card-content">
        <h3 className="card-title">{property.title}</h3>
        <p className="card-city">
          <i className="location-icon">📍</i> {property.city}
        </p>
        
        <div className="card-stats">
          <div className="stat">
            <span className="stat-value">{property.bedrooms}</span>
            <span className="stat-label">BHK</span>
          </div>
          <div className="stat">
            <span className="stat-value">{property.bathrooms}</span>
            <span className="stat-label">Baths</span>
          </div>
          <div className="stat">
            <span className="stat-value">{property.area}</span>
            <span className="stat-label">sq.ft</span>
          </div>
        </div>
        
        <div className="card-footer">
          <div className="card-price">
            {formatPrice(property.price, property.listing_type)}
          </div>
          <button className="btn-primary view-btn">View Details</button>
        </div>
      </div>
    </div>
  )
}

export default PropertyCard
