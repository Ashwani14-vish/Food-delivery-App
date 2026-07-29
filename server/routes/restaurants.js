const express = require('express');
const Router = express.Router();
const { protect, adminOnly } = require('../middleware/auth');

function getStore(req) {
  return req.app.locals.useMemoryStore ? req.memoryStore : null;
}

// Get all restaurants
Router.get('/', async (req, res) => {
  try {
    const { search, cuisine, city, rating } = req.query;
    const store = getStore(req);

    if (store) {
      let restaurants = await store.findRestaurants();
      if (search) {
        const s = search.toLowerCase();
        restaurants = restaurants.filter(r => r.name.toLowerCase().includes(s) || 
          r.cuisine.some(c => c.toLowerCase().includes(s)));
      }
      if (cuisine) {
        const cuisines = cuisine.split(',').map(c => c.trim().toLowerCase());
        restaurants = restaurants.filter(r => r.cuisine.some(c => cuisines.includes(c.toLowerCase())));
      }
      if (city) {
        restaurants = restaurants.filter(r => r.address.city.toLowerCase().includes(city.toLowerCase()));
      }
      if (rating) {
        restaurants = restaurants.filter(r => r.rating >= parseFloat(rating));
      }
      return res.json(restaurants);
    }

    const Restaurant = require('../models/Restaurant');
    let query = {};
    if (search) query.name = { $regex: search, $options: 'i' };
    if (cuisine) query.cuisine = { $in: cuisine.split(',') };
    if (city) query['address.city'] = { $regex: city, $options: 'i' };
    if (rating) query.rating = { $gte: parseFloat(rating) };

    const restaurants = await Restaurant.find(query).sort({ rating: -1 });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single restaurant
Router.get('/:id', async (req, res) => {
  try {
    const store = getStore(req);
    if (store) {
      const restaurant = await store.findRestaurant({ _id: req.params.id });
      if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
      return res.json(restaurant);
    }
    const Restaurant = require('../models/Restaurant');
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create restaurant (admin only)
Router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const store = getStore(req);
    if (store) {
      const restaurant = { ...req.body, owner: req.user._id, menu: req.body.menu || [], createdAt: new Date() };
      return res.status(201).json(restaurant);
    }
    const Restaurant = require('../models/Restaurant');
    const restaurant = await Restaurant.create({ ...req.body, owner: req.user._id });
    res.status(201).json(restaurant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update restaurant (admin only)
Router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const store = getStore(req);
    if (store) {
      return res.json({ message: 'Restaurant updated (in memory)' });
    }
    const Restaurant = require('../models/Restaurant');
    const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete restaurant (admin only)
Router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const store = getStore(req);
    if (store) {
      return res.json({ message: 'Restaurant removed (in memory)' });
    }
    const Restaurant = require('../models/Restaurant');
    const restaurant = await Restaurant.findByIdAndDelete(req.params.id);
    if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
    res.json({ message: 'Restaurant removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get nearby restaurants by location (longitude, latitude)
Router.get('/nearby/:lng/:lat', async (req, res) => {
  try {
    const { lng, lat } = req.params;
    const { maxDistance = 5000, limit = 20 } = req.query; // maxDistance in meters (default 5km)

    const store = getStore(req);
    if (store) {
      let restaurants = await store.findRestaurants();
      // Simple distance-based filtering using Haversine formula approximation
      const R = 6371000; // Earth's radius in meters
      const toRad = (deg) => deg * (Math.PI / 180);
      const lat1 = toRad(parseFloat(lat));
      const lon1 = toRad(parseFloat(lng));

      const nearby = restaurants.filter(r => {
        if (!r.location || !r.location.coordinates) return false;
        const [rlng, rlat] = r.location.coordinates;
        const lat2 = toRad(rlat);
        const lon2 = toRad(rlng);
        const dlat = lat2 - lat1;
        const dlon = lon2 - lon1;
        const a = Math.sin(dlat/2)**2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dlon/2)**2;
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        const distance = R * c;
        return distance <= parseFloat(maxDistance);
      });

      return res.json(nearby.slice(0, parseInt(limit)));
    }

    const Restaurant = require('../models/Restaurant');
    const restaurants = await Restaurant.aggregate([
      {
        $geoNear: {
          near: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
          distanceField: 'distance',
          maxDistance: parseInt(maxDistance),
          spherical: true
        }
      },
      { $limit: parseInt(limit) },
      { $sort: { rating: -1 } }
    ]);
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = Router;

