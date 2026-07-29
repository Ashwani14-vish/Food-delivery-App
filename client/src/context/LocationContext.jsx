import React, { createContext, useState, useContext, useEffect } from 'react';

const LocationContext = createContext();

export const useLocation = () => useContext(LocationContext);

export const LocationProvider = ({ children }) => {
  const [city, setCity] = useState(() => localStorage.getItem('selectedCity') || '');
  const [userLocation, setUserLocation] = useState(() => {
    const savedLoc = localStorage.getItem('userLocation');
    return savedLoc ? JSON.parse(savedLoc) : null;
  });
  const [isNearby, setIsNearby] = useState(!!localStorage.getItem('userLocation'));

  useEffect(() => {
    if (isNearby && userLocation) {
      localStorage.setItem('userLocation', JSON.stringify(userLocation));
      localStorage.removeItem('selectedCity');
      setCity('');
    } else {
      localStorage.removeItem('userLocation');
    }
  }, [isNearby, userLocation]);

  useEffect(() => {
    if (city) {
      localStorage.setItem('selectedCity', city);
      localStorage.removeItem('userLocation');
      setIsNearby(false);
      setUserLocation(null);
    } else if (!isNearby) {
      localStorage.removeItem('selectedCity');
    }
  }, [city, isNearby]);

  const selectCity = (newCity) => {
    setCity(newCity);
    setIsNearby(false);
  };

  const setLocationAsNearby = (coords) => {
    setUserLocation(coords);
    setIsNearby(true);
  };

  const clearLocation = () => {
    setIsNearby(false);
    setUserLocation(null);
    setCity('');
  };

  const value = { city, userLocation, isNearby, selectCity, setLocationAsNearby, clearLocation };

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
};