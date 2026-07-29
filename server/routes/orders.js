const express = require('express');
const Router = express.Router();
const { protect } = require('../middleware/auth');

function getStore(req) {
  return req.app.locals.useMemoryStore ? req.memoryStore : null;
}

// Create order
Router.post('/', protect, async (req, res) => {
  try {
    const { restaurantId, items, deliveryAddress, paymentMethod } = req.body;
    const store = getStore(req);
    const io = req.io;

    if (store) {
      const restaurant = await store.findRestaurant({ _id: restaurantId });
      if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });

      const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const deliveryFee = restaurant.deliveryFee || 0;
      const total = subtotal + deliveryFee;

      const order = await store.createOrder({
        user: req.user._id,
        restaurant: restaurantId,
        items,
        subtotal,
        deliveryFee,
        total,
        status: 'pending',
        deliveryAddress: deliveryAddress || req.user.address,
        paymentMethod: paymentMethod || 'cash',
        paymentStatus: paymentMethod === 'cash' ? 'pending' : 'pending'
      });

      // Notify restaurant via socket
      io.to(`restaurant_${restaurantId}`).emit('new_order', order);
      res.status(201).json(order);
    } else {
      const Order = require('../models/Order');
      const Restaurant = require('../models/Restaurant');
      const restaurant = await Restaurant.findById(restaurantId);
      if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });

      const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const deliveryFee = restaurant.deliveryFee || 0;
      const total = subtotal + deliveryFee;

      const order = await Order.create({
        user: req.user._id,
        restaurant: restaurantId,
        items,
        subtotal,
        deliveryFee,
        total,
        deliveryAddress: deliveryAddress || req.user.address,
        paymentMethod: paymentMethod || 'cash',
        paymentStatus: paymentMethod === 'cash' ? 'pending' : 'pending'
      });

      io.to(`restaurant_${restaurantId}`).emit('new_order', order);
      res.status(201).json(order);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user orders
Router.get('/my-orders', protect, async (req, res) => {
  try {
    const store = getStore(req);
    if (store) {
      const orders = await store.findOrders({ user: req.user._id });
      // Enrich with restaurant data
      const enriched = await Promise.all(orders.map(async (o) => {
        const rest = await store.findRestaurant({ _id: o.restaurant });
        return { ...o, restaurantData: rest ? { name: rest.name, image: rest.image } : null };
      }));
      return res.json(enriched);
    }
    const Order = require('../models/Order');
    const orders = await Order.find({ user: req.user._id })
      .populate('restaurant', 'name image')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single order
Router.get('/:id', protect, async (req, res) => {
  try {
    const store = getStore(req);
    if (store) {
      const order = await store.findOrder({ _id: req.params.id });
      if (!order) return res.status(404).json({ message: 'Order not found' });
      const rest = await store.findRestaurant({ _id: order.restaurant });
      return res.json({ ...order, restaurantData: rest ? { name: rest.name, image: rest.image } : null });
    }
    const Order = require('../models/Order');
    const order = await Order.findById(req.params.id).populate('restaurant', 'name image');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update order status
Router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status } = req.body;
    const store = getStore(req);
    const io = req.io;

    if (store) {
      const order = await store.updateOrder(req.params.id, { status });
      if (!order) return res.status(404).json({ message: 'Order not found' });
      io.to(`user_${order.user}`).emit('order_status', { orderId: order._id, status });
      return res.json(order);
    }
    const Order = require('../models/Order');
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    io.to(`user_${order.user}`).emit('order_status', { orderId: order._id, status });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = Router;

