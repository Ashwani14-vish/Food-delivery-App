const express = require('express');
const Router = express.Router();
const { protect, adminOnly } = require('../middleware/auth');

function getStore(req) {
  return req.app.locals.useMemoryStore ? req.memoryStore : null;
}

// Get analytics
Router.get('/analytics', protect, adminOnly, async (req, res) => {
  try {
    const store = getStore(req);
    if (store) {
      const analytics = store.getAnalytics();
      return res.json(analytics);
    }
    const Order = require('../models/Order');
    const Restaurant = require('../models/Restaurant');
    const User = require('../models/User');

    const [totalOrders, completedOrders, cancelledOrders, revenue, activeRestaurants, totalUsers, deliveryPartners] = await Promise.all([
      Order.countDocuments(),
      Order.countDocuments({ status: 'delivered' }),
      Order.countDocuments({ status: 'cancelled' }),
      Order.aggregate([{ $match: { status: 'delivered' } }, { $group: { _id: null, total: { $sum: '$total' } } }]),
      Restaurant.countDocuments({ isOpen: true }),
      User.countDocuments(),
      User.countDocuments({ role: 'delivery', isAvailable: true })
    ]);

    // Orders by status
    const ordersByStatus = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Orders by date (last 7 days) and daily revenue
    const last7Days = Array.from({length: 7}, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    const ordersByDate = await Promise.all(last7Days.map(async (date) => {
      const start = new Date(date);
      const end = new Date(date);
      end.setDate(end.getDate() + 1);
      const count = await Order.countDocuments({ createdAt: { $gte: start, $lt: end } });
      return { date, count };
    }));

    // Daily revenue (last 7 days)
    const dailyRevenue = await Promise.all(last7Days.map(async (date) => {
      const start = new Date(date);
      const end = new Date(date);
      end.setDate(end.getDate() + 1);
      const result = await Order.aggregate([
        { $match: { status: 'delivered', createdAt: { $gte: start, $lt: end } } },
        { $group: { _id: null, revenue: { $sum: '$total' }, count: { $sum: 1 } } }
      ]);
      return {
        _id: date,
        revenue: result.length > 0 ? result[0].revenue : 0,
        count: result.length > 0 ? result[0].count : 0
      };
    }));

    res.json({
      totalOrders,
      completedOrders,
      cancelledOrders,
      totalRevenue: revenue.length > 0 ? revenue[0].total : 0,
      activeRestaurants,
      totalUsers,
      totalRestaurants: await Restaurant.countDocuments(),
      activeDeliveryPartners: deliveryPartners,
      ordersByStatus,
      ordersByDate,
      dailyRevenue
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all users (admin)
Router.get('/users', protect, adminOnly, async (req, res) => {
  try {
    const store = getStore(req);
    if (store) {
      const users = await store.findUsers({});
      const safeUsers = users.map(({ password, ...u }) => u);
      return res.json(safeUsers);
    }
    const User = require('../models/User');
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all orders (admin)
Router.get('/orders', protect, adminOnly, async (req, res) => {
  try {
    const store = getStore(req);
    if (store) {
      const orders = await store.findOrders({});
      // Enrich with restaurant data
      const enriched = await Promise.all(orders.map(async (o) => {
        const rest = await store.findRestaurant({ _id: o.restaurant });
        const user = await store.findUser({ _id: o.user });
        return { 
          ...o, 
          restaurantData: rest ? { name: rest.name, image: rest.image } : null,
          userData: user ? { name: user.name, email: user.email } : null
        };
      }));
      return res.json(enriched);
    }
    const Order = require('../models/Order');
    const orders = await Order.find({})
      .populate('restaurant', 'name image')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update order status (admin)
Router.put('/orders/:id/status', protect, adminOnly, async (req, res) => {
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

// Update user role (admin)
Router.put('/users/:id/role', protect, adminOnly, async (req, res) => {
  try {
    const { role } = req.body;
    const store = getStore(req);
    if (store) {
      const user = await store.updateUser(req.params.id, { role });
      if (!user) return res.status(404).json({ message: 'User not found' });
      return res.json({ message: 'User role updated' });
    }
    const User = require('../models/User');
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = Router;

