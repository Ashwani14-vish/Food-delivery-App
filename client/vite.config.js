import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Load environment variables from .env file
import dotenv from 'dotenv';
dotenv.config();

export default defineConfig({
  plugins: [react({ include: /src\/.*\.[jt]sx?$/ })],
  build: {
    outDir: 'build',
    sourcemap: false,
  },
  server: {
    port: parseInt(process.env.CLIENT_PORT || '3000'), // Use environment variable for port
    proxy: {
      '/api': process.env.SERVER_URL || 'http://localhost:5000', // Use environment variable for server URL
      '/socket.io': {
        target: process.env.SERVER_URL || 'http://localhost:5000', // Use environment variable for server URL
        ws: true,
      },
    },
  },
});
