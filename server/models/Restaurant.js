const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  category: { type: String, enum: ['starter', 'main', 'dessert', 'beverage'], default: 'main' },
  image: { type: String, default: 'https://via.placeholder.com/150' },
  isAvailable: { type: Boolean, default: true }
});

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String },
  cuisine: [{ type: String }],
  address: {
    street: { type: String },
    city: { type: String, required: true },
    state: { type: String },
    zip: { type: String }
  },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [longitude, latitude]
  },
  rating: { type: Number, default: 4.0, min: 0, max: 5 },
  deliveryFee: { type: Number, default: 0 },
  minOrder: { type: Number, default: 0 },
  estimatedTime: { type: String, default: '30-40 min' },
  image: { type: String, default: 'https://via.placeholder.com/300x200?text=Restaurant' },
  isOpen: { type: Boolean, default: true },
  menu: [menuItemSchema],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

restaurantSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Restaurant', restaurantSchema);

