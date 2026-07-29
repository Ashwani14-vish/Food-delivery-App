const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, address, role } = req.body;
    const store = req.app.locals.useMemoryStore ? req.memoryStore : null;

    let user;
    if (store) {
      const exists = await store.findUser({ email });
      if (exists) return res.status(400).json({ message: 'User already exists' });
      const bcrypt = require('bcryptjs');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      user = await store.createUser({ name, email, password: hashedPassword, phone, address: address || {}, role: role || 'user' });
    } else {
      const userExists = await User.findOne({ email });
      if (userExists) return res.status(400).json({ message: 'User already exists' });
      user = await User.create({ name, email, password, phone, address: address || {}, role: role || 'user' });
    }

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const store = req.app.locals.useMemoryStore ? req.memoryStore : null;

    let user;
    if (store) {
      user = await store.findUser({ email });
      if (user) {
        const match = await bcrypt.compare(password, user.password);
        if (!match) user = null;
      }
    } else {
      user = await User.findOne({ email });
      if (user && !(await user.matchPassword(password))) user = null;
    }

    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get profile
router.get('/profile', protect, async (req, res) => {
  const store = req.app.locals.useMemoryStore ? req.memoryStore : null;
  if (store) {
    const user = await store.findUser({ _id: req.user._id });
    if (user) {
      const { password, ...userData } = user;
      return res.json(userData);
    }
  }
  res.json(req.user);
});

module.exports = router;

