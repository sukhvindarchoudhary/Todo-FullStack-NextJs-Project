const express = require('express');
const cors = require('cors');
require('dotenv').config({ path: '.env.local' });
const connectDB = require('./config/db');
const todoRoutes = require('./routes/todoRoutes');

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'Server is running',
    timestamp: new Date(),
    mongodb: require('mongoose').connection.readyState === 1 ? 'Connected ✅' : 'Disconnected ⚠️'
  });
});

// API Routes
app.use('/api', todoRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: err.message,
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  const mongoose = require('mongoose');
  const dbStatus = mongoose.connection.readyState === 1 ? '✅ Connected' : '⏳ Connecting/Failed';
  
  console.log(`\n${'='.repeat(60)}`);
  console.log(`🚀 TODO APP SERVER IS RUNNING!`);
  console.log(`${'='.repeat(60)}`);
  console.log(`✓ Backend Server: http://localhost:${PORT}`);
  console.log(`✓ API Endpoint: http://localhost:${PORT}/api`);
  console.log(`✓ Health Check: http://localhost:${PORT}/api/health`);
  console.log(`✓ Database Status: ${dbStatus}`);
  console.log(`${'='.repeat(60)}\n`);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  server.close(() => {
    console.log('✓ Server closed');
    process.exit(0);
  });
});

