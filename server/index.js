// ──────────────────────────────────────────────
// Indian Cal-AI  •  Express Server
// ──────────────────────────────────────────────
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

const { initializeFirebase } = require('./config/firebase');
const analyzeRoutes = require('./routes/analyze');
const historyRoutes = require('./routes/history');
const { errorResponse } = require('./utils/helpers');

const app = express();
const PORT = process.env.PORT || 3000;

// ──────────────────────────────────────────────
// Middleware
// ──────────────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: false,      // Allow inline scripts in dev
  crossOriginEmbedderPolicy: false,
}));
app.use(cors());
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static frontend
app.use(express.static(path.join(__dirname, '..', 'public')));

// ──────────────────────────────────────────────
// API Routes
// ──────────────────────────────────────────────
app.use('/api/analyze', analyzeRoutes);
app.use('/api/history', historyRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Indian Cal-AI is running 🇮🇳',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// ──────────────────────────────────────────────
// 404 Handler
// ──────────────────────────────────────────────
app.use('/api/*', (req, res) => {
  res.status(404).json(errorResponse(`Route not found: ${req.method} ${req.originalUrl}`, 404));
});

// Serve frontend for all non-API routes (SPA fallback)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// ──────────────────────────────────────────────
// Global Error Handler
// ──────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('💥 Unhandled error:', err);
  res.status(500).json(errorResponse('Internal server error', 500));
});

// ──────────────────────────────────────────────
// Initialize Firebase on load
// ──────────────────────────────────────────────
initializeFirebase();

// ──────────────────────────────────────────────
// Start Server (local dev only, not on Vercel)
// ──────────────────────────────────────────────
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log('');
    console.log('┌─────────────────────────────────────────┐');
    console.log('│                                         │');
    console.log('│   🍛  Indian Cal-AI Server              │');
    console.log('│                                         │');
    console.log(`│   🌐  http://localhost:${PORT}              │`);
    console.log('│   📡  API: /api/analyze (POST)          │');
    console.log('│   📋  API: /api/history (GET)           │');
    console.log('│   💚  API: /api/health  (GET)           │');
    console.log('│                                         │');
    console.log('└─────────────────────────────────────────┘');
    console.log('');
  });
}

// Export for Vercel serverless
module.exports = app;
