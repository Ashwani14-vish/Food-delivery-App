const express = require('express');
const http = require('http');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const setupSocket = require('./socket');
const memoryStore = require('./config/memoryStore');

// Set defaults BEFORE loading .env so env file can override
process.env.JWT_SECRET = process.env.JWT_SECRET || 'foodexpress_super_secret_jwt_key_2024';
process.env.PORT = process.env.PORT || '5000';

dotenv.config();

const app = express();
const server = http.createServer(app);

// Socket.io setup
const io = setupSocket(server);
app.set('io', io);

// Middleware
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true }));

// Make memory store accessible globally
app.use((req, res, next) => {
  req.memoryStore = memoryStore;
  req.io = io;
  next();
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/restaurants', require('./routes/restaurants'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/delivery', require('./routes/delivery'));
app.use('/api/admin', require('./routes/admin'));

// Serve static frontend build
const path = require('path');
const clientBuild = path.join(__dirname, '..', 'client', 'build');
app.use(express.static(clientBuild));
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(clientBuild, 'index.html'));
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

// Dynamically detect LAN IP address
function getLocalIP() {
  const os = require('os');
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return '127.0.0.1';
}

async function startServer() {
  const dbConnected = await connectDB();
  if (!dbConnected) {
    // Initialize in-memory store with seed data
    await memoryStore.initialize();
    app.locals.useMemoryStore = true;
  } else {
    app.locals.useMemoryStore = false;
  }

  server.listen(PORT, '0.0.0.0', () => {
    const lanIP = getLocalIP();
    console.log(`\n======================================`);
    console.log(`Server running on http://0.0.0.0:${PORT}`);
    console.log(`Access via LAN: http://${lanIP}:${PORT}`);
    console.log(`======================================`);
  });
}

startServer(); 

