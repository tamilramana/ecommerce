const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend (project root)
app.use(express.static(path.join(__dirname)));

// API: Products
app.get('/api/products', (req, res) => {
  try {
    const products = db.getAllProducts();
    res.json({ ok: true, products });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// API: Rates
app.get('/api/rates', (req, res) => {
  try {
    const rates = db.getRates();
    res.json({ ok: true, rates });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Update rates (simple passkey protection)
app.post('/api/rates', (req, res) => {
  const passkey = req.header('x-admin-key') || req.body.adminKey;
  if (!passkey || passkey !== process.env.ADMIN_PASSKEY) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }
  try {
    const payload = req.body;
    db.upsertRates(payload);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Orders
app.get('/api/orders', (req, res) => {
  const passkey = req.header('x-admin-key');
  if (!passkey || passkey !== process.env.ADMIN_PASSKEY) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }
  try {
    const orders = db.getOrders();
    res.json({ ok: true, orders });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/orders', (req, res) => {
  try {
    const order = req.body;
    const created = db.createOrder(order);
    res.status(201).json({ ok: true, order: created });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Contact messages
app.post('/api/contact', (req, res) => {
  try {
    const msg = req.body;
    db.createContact(msg);
    res.status(201).json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Fallback for SPA routes - serve index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
