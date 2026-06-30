const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data.json');

function readData() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      const initial = { products: [], rates: null, orders: [], contacts: [] };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
      return initial;
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw || '{}');
  } catch (err) {
    console.error('Failed to read data file', err);
    return { products: [], rates: null, orders: [], contacts: [] };
  }
}

function writeData(obj) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(obj, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to write data file', err);
  }
}

module.exports = {
  getAllProducts() {
    const d = readData();
    return d.products || [];
  },
  getRates() {
    const d = readData();
    return d.rates || null;
  },
  upsertRates(payload) {
    const d = readData();
    const now = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    d.rates = { ...payload, lastUpdated: now };
    writeData(d);
  },
  createOrder(order) {
    const d = readData();
    d.orders = d.orders || [];
    d.orders.push(order);
    writeData(d);
    return order;
  },
  getOrders() {
    const d = readData();
    return (d.orders || []).slice().reverse();
  },
  createContact(msg) {
    const d = readData();
    d.contacts = d.contacts || [];
    d.contacts.push({ ...msg, date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) });
    writeData(d);
  },
  seedDefaults(products, rates) {
    const d = readData();
    if (!d.products || d.products.length === 0) d.products = products;
    if (!d.rates) d.rates = { ...rates, lastUpdated: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) };
    writeData(d);
  }
};
