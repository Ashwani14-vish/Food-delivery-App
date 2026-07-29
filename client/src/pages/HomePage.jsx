import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import RestaurantMap from '../components/common/RestaurantMap';
import { cities, cuisines } from '../components/common/app-data';
import { useLocation } from '../context/LocationContext';

const HomePage = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [nearbyRadius, setNearbyRadius] = useState(10000);
  const navigate = useNavigate();
  const { city: cityFilter, userLocation, isNearby, selectCity, setLocationAsNearby, clearLocation } = useLocation();

  const getCityCenter = (city) => {
    const centers = {
      'Mumbai': [19.0760, 72.8777],
      'Delhi': [28.7041, 77.1025],
      'Bangalore': [12.9716, 77.5946],
      'Hyderabad': [17.3850, 78.4867],
      'Pune': [18.5204, 73.8567],
      'Kolkata': [22.5726, 88.3639],
      'Chennai': [13.0827, 80.2707],
      'Ahmedabad': [23.0225, 72.5714],
      'Jaipur': [26.9124, 75.7873],
      'Lucknow': [26.8467, 80.9462],
      'Surat': [21.1702, 72.8311],
      'Chandigarh': [30.7333, 76.7794],
      'Bhopal': [23.2599, 77.4126],
      'Indore': [22.7196, 75.8577],
      'Nagpur': [21.1458, 79.0882],
      'Patna': [25.5941, 85.1376],
      'Vadodara': [22.3072, 73.1812],
      'Guwahati': [26.1445, 91.7362],
      'Coimbatore': [11.0168, 76.9558],
      'Thiruvananthapuram': [8.5241, 76.9366],
      'Agra': [27.1767, 78.0081],
      'Varanasi': [25.3176, 82.9739],
      'Amritsar': [31.6340, 74.8723],
      'Kochi': [9.9312, 76.2673],
      'Visakhapatnam': [17.6868, 83.2185],
      'Ludhiana': [30.9010, 75.8573],
      'Kanpur': [26.4499, 80.3319],
      'Meerut': [28.9845, 77.7064],
      'Nashik': [19.9975, 73.7898],
      'Rajkot': [22.3039, 70.8022],
      'Bhubaneswar': [20.2961, 85.8245],
      'Dehradun': [30.3165, 78.0322],
      'Gurgaon': [28.4595, 77.0266],
      'Mysore': [12.2958, 76.6394],
      'Noida': [28.5355, 77.3910],
      'Udaipur': [24.5854, 73.7125],
    };
    return centers[city] || [19.0760, 72.8777];
  };

  const fetchRestaurants = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (cuisineFilter) params.cuisine = cuisineFilter;
      if (search) params.search = search;

      if (isNearby && userLocation) {
        const { data } = await API.get(`/restaurants/nearby/${userLocation.lng}/${userLocation.lat}`, {
          params: { ...params, maxDistance: nearbyRadius, limit: 50 }
        });
        setRestaurants(data);
      } else {
        if (cityFilter) params.city = cityFilter;
        const { data } = await API.get('/restaurants', { params });
        setRestaurants(data);
      }
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  }, [cuisineFilter, cityFilter, search, isNearby, userLocation, nearbyRadius]);

  useEffect(() => {
    fetchRestaurants();
  }, [fetchRestaurants]);

  const handleSearch = async (e) => {
    e.preventDefault();
    fetchRestaurants();
  };

  const handleRestaurantClick = (id) => {
    navigate('/restaurant/' + id);
  };

  const getMapCenter = () => {
    if (isNearby && userLocation) return [userLocation.lat, userLocation.lng];
    if (cityFilter) return getCityCenter(cityFilter);
    return null;
  };

  const getMapZoom = () => {
    if (isNearby) return 13;
    if (cityFilter) return 12;
    return 10;
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div></div>
    );
  }

  return (
    <div>
      <section className="hero">
        <h1>Delicious food, delivered to you</h1>
        <p>Choose from {restaurants.length} restaurants{cityFilter ? ' in ' + cityFilter : ''}{isNearby ? ' near you' : ' across India'} serving your favorite dishes</p>
        <form className="hero-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for restaurants, cuisines, or dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </section>

      <div className="container">
        <div className="filters-section">
          {isNearby && userLocation && (
            <div className="filter-group" style={{ background: '#e8f5e9', padding: '12px 16px', borderRadius: 12, marginBottom: 16 }}>
              <span style={{ fontSize: '0.9rem', color: '#2e7d32', display: 'flex', alignItems: 'center', gap: 8 }}>
                Showing restaurants near your location
                <button
                  className="filter-chip"
                  style={{ marginLeft: 8, padding: '4px 12px', fontSize: '0.8rem' }}
                  onClick={clearLocation}
                >
                  X Clear
                </button>
                <select
                  value={nearbyRadius}
                  onChange={(e) => setNearbyRadius(Number(e.target.value))}
                  style={{ marginLeft: 8, padding: '4px 8px', borderRadius: 6, border: '1px solid #ccc', fontSize: '0.8rem' }}
                >
                  <option value={3000}>Within 3 km</option>
                  <option value={5000}>Within 5 km</option>
                  <option value={10000}>Within 10 km</option>
                  <option value={20000}>Within 20 km</option>
                </select>
              </span>
            </div>
          )}

          <div className="filter-group">
            <span className="filter-label">City</span>
            <div className="filters">
              <button
                className={'filter-chip ' + (!cityFilter && !isNearby ? 'active' : '')}
                onClick={clearLocation}
              >
                All Cities
              </button>
              <button
                className={'filter-chip ' + (isNearby ? 'active' : '')}
                onClick={() => {
                  const savedLoc = JSON.parse(localStorage.getItem('userLocation'));
                  if (savedLoc) {
                    setLocationAsNearby(savedLoc);
                  } else {
                    alert('Please use the location button in the navbar to find your location first.');
                  }
                }}
              >
                Near Me
              </button>
              {cities.map((c) => (
                <button
                  key={c}
                  className={'filter-chip ' + (cityFilter === c ? 'active' : '')}
                  onClick={() => selectCity(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-label">Cuisine</span>
            <div className="filters">
              <button
                className={'filter-chip ' + (!cuisineFilter ? 'active' : '')}
                onClick={() => setCuisineFilter('')}
              >
                All
              </button>
              {cuisines.map((c) => (
                <button
                  key={c}
                  className={'filter-chip ' + (cuisineFilter === c ? 'active' : '')}
                  onClick={() => setCuisineFilter(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="view-toggle">
            <button
              className={'view-toggle-btn ' + (viewMode === 'grid' ? 'active' : '')}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              Grid
            </button>
            <button
              className={'view-toggle-btn ' + (viewMode === 'map' ? 'active' : '')}
              onClick={() => setViewMode('map')}
              title="Map View"
            >
              Map
            </button>
          </div>
        </div>

        {restaurants.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#666' }}>
            <h3>No restaurants found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : viewMode === 'map' ? (
          <div>
            <p style={{ marginBottom: 16, color: '#666' }}>
              Showing {restaurants.length} restaurant{restaurants.length !== 1 ? 's' : ''}
              {isNearby ? ' near you' : cityFilter ? ' in ' + cityFilter : ''}
              {cuisineFilter ? ' - ' + cuisineFilter : ''}
              <span style={{ marginLeft: 12, fontSize: '0.85rem', color: '#999' }}>
                Click markers to see details
              </span>
            </p>
            <RestaurantMap
              restaurants={restaurants}
              center={getMapCenter()}
              zoom={getMapZoom()}
              height="550px"
            />
          </div>
        ) : (
          <div>
            <p style={{ marginBottom: 16, color: '#666' }}>
              Showing {restaurants.length} restaurant{restaurants.length !== 1 ? 's' : ''}
              {isNearby ? ' near you' : cityFilter ? ' in ' + cityFilter : ''}
              {cuisineFilter ? ' - ' + cuisineFilter : ''}
            </p>
            <div className="restaurants-grid">
              {restaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant._id}
                  restaurant={restaurant}
                  onClick={() => handleRestaurantClick(restaurant._id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;