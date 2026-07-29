import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { cities } from './app-data';
import { useLocation } from '../../context/LocationContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const { city, selectCity, setLocationAsNearby } = useLocation();
  const [locating, setLocating] = useState(false);

  const handleCityChange = (e) => {
    const newCity = e.target.value;
    selectCity(newCity);
    if (window.location.pathname !== '/') {
      navigate('/');
    }
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocationAsNearby({ lat: latitude, lng: longitude });
        setLocating(false);
        if (window.location.pathname !== '/') {
          navigate('/');
        }
      },
      (error) => {
        setLocating(false);
        alert('Unable to retrieve your location. Please select a city manually.');
      }
    );
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          🍔 Food<span>Express</span>
        </Link>
        <div className="navbar-location">
          <span>📍</span>
          <select className="location-select" value={city} onChange={handleCityChange}>
            <option value="">{locating ? '⏳ Locating...' : '📍 Near Me'}</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
          <button
            className="location-btn"
            onClick={handleGetLocation}
            disabled={locating}
            title="Use my current location"
          >
            {locating ? '⏳' : '📍'}
          </button>
        </div>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          {user ? (
            <>
              {user.role === 'delivery' && <li><Link to="/delivery">Delivery</Link></li>}
              {user.role === 'admin' && <li><Link to="/admin">Admin</Link></li>}
              <li><Link to="/orders">My Orders</Link></li>
              <li>
                <Link to="/cart" style={{ position: 'relative' }}>
                  🛒 Cart
                  {cart.items.length > 0 && (
                    <span style={{
                      position: 'absolute', top: -8, right: -12,
                      background: '#e23744', color: 'white',
                      borderRadius: '50%', width: 20, height: 20,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.75rem', fontWeight: 700
                    }}>
                      {cart.items.reduce((s, i) => s + i.quantity, 0)}
                    </span>
                  )}
                </Link>
              </li>
              <li><span style={{ color: '#666' }}>Hi, {user.name}</span></li>
              <li><button onClick={handleLogout} className="nav-btn nav-btn-outline">Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register" className="nav-btn nav-btn-primary">Sign Up</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;