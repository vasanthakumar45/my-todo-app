const express = require('express');
const app = express();

// ─── Middleware ────────────────────────────────────
// Parse incoming JSON requests automatically
app.use(express.json());

// ─── Routes ───────────────────────────────────────
const todoRoutes = require('./routes/todos');
app.use('/todos', todoRoutes);

// ─── Health Check ─────────────────────────────────
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    message: 'Todo API is running!',
    version: '2.0.0',
    timestamp: new Date().toISOString()
  });
});

// ─── 404 Handler ──────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

module.exports = app;
