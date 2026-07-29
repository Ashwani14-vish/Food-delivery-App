const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/fooddelivery');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`MongoDB not available: ${error.message}`);
    console.log('Server will run with in-memory data store fallback');
    return false;
  }
};

module.exports = connectDB;

