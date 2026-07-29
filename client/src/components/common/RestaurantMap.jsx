import React from 'react';
import { useNavigate } from 'react-router-dom';

// Google Maps embed base URL (works without API key for simple embeds)
const getGoogleMapsEmbedUrl = (lat, lng, zoom = 14) => {
  return `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`;
};

// Get directions URL (opens in new tab)
const getDirectionsUrl = (lat, lng) => {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
};

// Get search URL for a city
const getCitySearchUrl = (city) => {
  return `https://www.google.com/maps/search/restaurants+in+${encodeURIComponent(city)}`;
};

const RestaurantMap = ({ restaurants = [], center, zoom = 12, height = '500px' }) => {
  const navigate = useNavigate();

  // If no restaurants, show placeholder
  if (!restaurants || restaurants.length === 0) {
    return (
      <div className="map-container" style={{ height, width: '100%', background: '#f5f5f5', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
        <div style={{ fontSize: '3rem', marginBottom: 12 }}>📍</div>
        <p>No restaurants to display on map</p>
      </div>
    );
  }

  // Get center coordinates for the map
  let centerLat, centerLng;
  if (Array.isArray(center) && center.length === 2) {
    [centerLat, centerLng] = center;
  } else {
    // Use the first restaurant's location
    const first = restaurants[0];
    if (first.location?.coordinates) {
      [centerLng, centerLat] = first.location.coordinates;
    } else {
      centerLat = 19.0760;
      centerLng = 72.8777;
    }
  }

  // Determine the city name from the first restaurant or center
  const cityName = restaurants[0]?.address?.city || 'Mumbai';

  return (
    <div className="map-container" style={{ height, width: '100%', borderRadius: 12, overflow: 'hidden', position: 'relative' }}>
      {/* Google Maps Embed */}
      <iframe
        title="Restaurant Locations"
        src={getGoogleMapsEmbedUrl(centerLat, centerLng, zoom)}
        width="100%"
        height="100%"
        style={{ border: 0, borderRadius: 12 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      {/* Overlay with restaurant info */}
      <div style={{
        position: 'absolute',
        bottom: 16,
        left: 16,
        right: 16,
        background: 'white',
        borderRadius: 12,
        padding: '12px 16px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        maxHeight: '180px',
        overflowY: 'auto',
        zIndex: 1000
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#333' }}>
            📍 {restaurants.length} restaurant{restaurants.length !== 1 ? 's' : ''} {cityName ? `in ${cityName}` : ''}
          </span>
          <a
            href={getCitySearchUrl(cityName)}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: '0.8rem', color: '#e23744', textDecoration: 'none', fontWeight: 600 }}
          >
            View on Google Maps →
          </a>
        </div>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
          {restaurants.slice(0, 10).map((r) => {
            let lat, lng;
            if (r.location?.coordinates) {
              [lng, lat] = r.location.coordinates;
            }
            return (
              <div
                key={r._id}
                style={{
                  minWidth: 200,
                  background: '#f8f8f8',
                  borderRadius: 8,
                  padding: '8px 12px',
                  cursor: 'pointer',
                  flexShrink: 0
                }}
                onClick={() => navigate(`/restaurant/${r._id}`)}
              >
                <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: 2 }}>{r.name}</div>
                <div style={{ fontSize: '0.75rem', color: '#666', display: 'flex', gap: 8 }}>
                  <span className="rating-badge" style={{ fontSize: '0.7rem', padding: '1px 6px' }}>★ {r.rating}</span>
                  <span>🚚 ₹{r.deliveryFee}</span>
                </div>
                {lat && lng && (
                  <a
                    href={getDirectionsUrl(lat, lng)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: '0.7rem', color: '#1a73e8', textDecoration: 'none', marginTop: 4, display: 'inline-block' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Get Directions ↗
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RestaurantMap;
