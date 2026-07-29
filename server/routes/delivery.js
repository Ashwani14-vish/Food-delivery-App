const express = require('express');
const Router = express.Router();
const { protect, deliveryOnly } = require('../middleware/auth');

function getStore(req) {
  return req.app.locals.useMemoryStore ? req.memoryStore : null;
}

// Get available orders for delivery
Router.get('/available-orders', protect, deliveryOnly, async (req, res) => {
  try {
    const store = getStore(req);
    if (store) {
      const orders = await store.findOrders({ status: 'confirmed' });
      return res.json(orders);
    }
    const Order = require('../models/Order');
    const orders = await Order.find({ status: 'confirmed' })
      .populate('restaurant', 'name image address')
      .populate('user', 'name phone address');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Accept an order
Router.put('/accept-order/:id', protect, deliveryOnly, async (req, res) => {
  try {
    const store = getStore(req);
    const io = req.io;

    if (store) {
      const order = await store.updateOrder(req.params.id, {
        deliveryPartner: req.user._id,
        status: 'out_for_delivery'
      });
      if (!order) return res.status(404).json({ message: 'Order not found' });
      io.to(`user_${order.user}`).emit('order_status', {
        orderId: order._id,
        status: 'out_for_delivery',
        deliveryPartner: { name: req.user.name, phone: req.user.phone }
      });
      return res.json(order);
    }
    const Order = require('../models/Order');
    const order = await Order.findByIdAndUpdate(req.params.id, {
      deliveryPartner: req.user._id,
      status: 'out_for_delivery'
    }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    io.to(`user_${order.user}`).emit('order_status', {
      orderId: order._id,
      status: 'out_for_delivery',
      deliveryPartner: { name: req.user.name, phone: req.user.phone }
    });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark order as delivered
Router.put('/deliver-order/:id', protect, deliveryOnly, async (req, res) => {
  try {
    const store = getStore(req);
    const io = req.io;

    if (store) {
      const order = await store.updateOrder(req.params.id, {
        status: 'delivered',
        deliveredAt: new Date()
      });
      if (!order) return res.status(404).json({ message: 'Order not found' });
      io.to(`user_${order.user}`).emit('order_status', {
        orderId: order._id,
        status: 'delivered'
      });
      return res.json(order);
    }
    const Order = require('../models/Order');
    const order = await Order.findByIdAndUpdate(req.params.id, {
      status: 'delivered',
      deliveredAt: new Date()
    }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    io.to(`user_${order.user}`).emit('order_status', {
      orderId: order._id,
      status: 'delivered'
    });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get delivery partner's orders
Router.get('/my-deliveries', protect, deliveryOnly, async (req, res) => {
  try {
    const store = getStore(req);
    if (store) {
      const orders = await store.findOrders({ deliveryPartner: req.user._id });
      return res.json(orders);
    }
    const Order = require('../models/Order');
    const orders = await Order.find({ deliveryPartner: req.user._id })
      .populate('restaurant', 'name image address')
      .populate('user', 'name phone address')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Toggle delivery partner availability
Router.put('/availability', protect, deliveryOnly, async (req, res) => {
  try {
    const { isAvailable } = req.body;
    const store = getStore(req);
    if (store) {
      const user = await store.updateUser(req.user._id, { isAvailable });
      if (!user) return res.status(404).json({ message: 'User not found' });
      return res.json({ isAvailable: user.isAvailable });
    }
    const User = require('../models/User');
    const user = await User.findByIdAndUpdate(req.user._id, { isAvailable }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ isAvailable: user.isAvailable });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update delivery location (real-time tracking)
Router.post('/update-location', protect, deliveryOnly, async (req, res) => {
  try {
    const { orderId, lat, lng } = req.body;
    const io = req.io;
    io.emit(`location_${orderId}`, { lat, lng, deliveryPartner: req.user.name });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = Router;

