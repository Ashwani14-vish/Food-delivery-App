import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';
import { useCart } from '../context/CartContext';
import { menuCategories } from '../components/common/app-data';

const RestaurantDetailPage = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const { cart, addItem, removeItem, updateQuantity } = useCart();

  useEffect(() => {
    fetchRestaurant();
  }, [id]);

  const fetchRestaurant = async () => {
    try {
      const { data } = await API.get(`/restaurants/${id}`);
      setRestaurant(data);
    } catch (error) {
      console.error('Error fetching restaurant:', error);
    } finally {
      setLoading(false);
    }
  };

  const getItemQuantity = (menuItemId) => {
    if (cart.restaurant?._id !== restaurant?._id) return 0;
    const item = cart.items.find(i => i._id === menuItemId);
    return item ? item.quantity : 0;
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  if (!restaurant) {
    return <div className="container"><h2>Restaurant not found</h2></div>;
  }

  const hasLocation = restaurant.location && restaurant.location.coordinates && restaurant.location.coordinates.length === 2;
  const [lng, lat] = hasLocation ? restaurant.location.coordinates : [0, 0];

  return (
    <div className="container">
      <div className="restaurant-detail">
        <div className="restaurant-header">
          <img src={restaurant.image} alt={restaurant.name} />
          <div>
            <h1>{restaurant.name}</h1>
            <p style={{ color: '#666', marginBottom: 8 }}>{restaurant.description}</p>
            <div style={{ marginBottom: 8 }}>
              {restaurant.cuisine.map((c, i) => (
                <span key={i} className="cuisine-tag">{c}</span>
              ))}
            </div>
            <div className="restaurant-meta" style={{ justifyContent: 'flex-start', gap: 20 }}>
              <span className="rating-badge">★ {restaurant.rating}</span>
              <span style={{ fontSize: '0.9rem' }}>🕐 {restaurant.estimatedTime}</span>
              <span style={{ fontSize: '0.9rem' }}>🚚 ₹{restaurant.deliveryFee}</span>
              <span style={{ fontSize: '0.9rem' }}>📋 Min ₹{restaurant.minOrder}</span>
            </div>
            <div style={{ marginTop: 10, fontSize: '0.9rem', color: '#666' }}>
              <span>📍 </span>
              <span>{restaurant.address?.street ? `${restaurant.address.street}, ` : ''}{restaurant.address?.city}{restaurant.address?.state ? `, ${restaurant.address.state}` : ''} - {restaurant.address?.zip || ''}</span>
            </div>
          </div>
        </div>

{/* Location Map - Google Maps Embed like Zomato */}
        {hasLocation && (
          <div className="restaurant-detail-map">
            <h3 className="menu-section-title">📍 Location</h3>
            <div className="map-container" style={{ height: '250px', borderRadius: '12px', marginBottom: 12, overflow: 'hidden' }}>
              <iframe
                title={`${restaurant.name} location`}
                src={`https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: -8, marginBottom: 20 }}>
              <p style={{ fontSize: '0.85rem', color: '#888' }}>
                📍 {restaurant.address?.street ? `${restaurant.address.street}, ` : ''}{restaurant.address?.city}{restaurant.address?.state ? `, ${restaurant.address.state}` : ''} - {restaurant.address?.zip || ''}
              </p>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '0.85rem', color: '#e23744', textDecoration: 'none', fontWeight: 600, whiteSpace: 'nowrap' }}
              >
                Get Directions ↗
              </a>
            </div>
          </div>
        )}

        {menuCategories.map((category) => {
          const items = restaurant.menu.filter((item) => item.category === category && item.isAvailable);
          if (items.length === 0) return null;
          return (
            <div key={category}>
              <h3 className="menu-section-title">
                {category.charAt(0).toUpperCase() + category.slice(1)}s
              </h3>
              {items.map((item) => {
                const qty = getItemQuantity(item._id);
                return (
                  <div key={item._id} className="menu-item">
                    <div className="menu-item-info">
                      <h4>{item.name}</h4>
                      <p>{item.description}</p>
                      <div className="menu-item-price">₹{item.price}</div>
                    </div>
                    <div className="menu-item-actions">
                      {qty > 0 ? (
                        <>
                          <button className="qty-btn" onClick={() => updateQuantity(item._id, qty - 1)}>−</button>
                          <span className="qty-display">{qty}</span>
                          <button className="qty-btn" onClick={() => addItem(restaurant, item)}>+</button>
                        </>
                      ) : (
                        <button className="nav-btn nav-btn-primary" onClick={() => addItem(restaurant, item)}>
                          Add
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RestaurantDetailPage;