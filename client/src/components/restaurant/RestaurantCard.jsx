import React from 'react';

const RestaurantCard = ({ restaurant, onClick }) => {
  return (
    <div className="restaurant-card" onClick={onClick}>
      <img src={restaurant.image} alt={restaurant.name} />
      <div className="restaurant-card-body">
<h3>{restaurant.name}</h3>
        <div className="restaurant-location">
          <span>📍 {restaurant.address?.city}{restaurant.address?.street ? `, ${restaurant.address.street}` : ''}</span>
        </div>
        <div className="restaurant-meta">
          <span className="rating-badge">★ {restaurant.rating}</span>
          <span style={{ fontSize: '0.9rem', color: '#666' }}>
            {restaurant.estimatedTime}
          </span>
        </div>
        <div>
          {restaurant.cuisine.slice(0, 3).map((c, i) => (
            <span key={i} className="cuisine-tag">{c}</span>
          ))}
        </div>
        <div className="restaurant-info" style={{ marginTop: 8 }}>
          <span>🚚 ₹{restaurant.deliveryFee} delivery</span>
          <span>📋 Min ₹{restaurant.minOrder}</span>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;