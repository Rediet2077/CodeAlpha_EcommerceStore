const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'mercy_secret_key_2024';

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// Serve product photos — works locally, in Docker, and on Render
const photosPath = process.env.PHOTOS_PATH
  ? process.env.PHOTOS_PATH
  : path.join(__dirname, '../public/ChatExport_2026-07-23/ChatExport_2026-07-23/photos');

app.use('/photos', express.static(photosPath));

// Product data — same flexible path
const dataPath = process.env.DATA_PATH
  ? process.env.DATA_PATH
  : path.join(__dirname, '../src/data/products.json');


const productsRaw = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// normalise image paths so the frontend can request /photos/<filename>
// Items flagged `hidden` in products.json (perfume, bags, makeup, watches...) are
// not jewellery, so they are kept in the data file but never served by the store.
const products = productsRaw
  .filter(p => !p.hidden)
  .map(p => ({
    ...p,
    image: `/photos/${path.basename(p.image)}`,
  }));

let users = [
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@mercy.com',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin',
    createdAt: new Date().toISOString(),
  },
];

let carts = {};   // { userId: [{ productId, quantity }] }
let wishlists = {}; // { userId: [productId] }
let orders = {};   // { userId: [order] }

// ─── Auth helpers ─────────────────────────────────────────────────────────────
function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: 'No token' });
  const token = header.split(' ')[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

// ─── Auth routes ──────────────────────────────────────────────────────────────
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: 'All fields required' });
  if (users.find(u => u.email === email))
    return res.status(400).json({ message: 'Email already registered' });

  const hashed = await bcrypt.hash(password, 10);
  const user = { id: uuidv4(), name, email, password: hashed, role: 'user', createdAt: new Date().toISOString() };
  users.push(user);
  const token = jwt.sign({ id: user.id, email: user.email, name: user.name, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, email: user.email, name: user.name, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

app.get('/api/auth/me', auth, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
});

// ─── Products routes ──────────────────────────────────────────────────────────
app.get('/api/products', (req, res) => {
  let result = [...products];
  const { category, search, sort, featured, minPrice, maxPrice, page = 1, limit = 24 } = req.query;

  if (minPrice !== undefined && minPrice !== '') result = result.filter(p => p.price >= Number(minPrice));
  if (maxPrice !== undefined && maxPrice !== '') result = result.filter(p => p.price <= Number(maxPrice));

  if (category && category.toLowerCase() !== 'all') {
    result = result.filter(p => p.category && p.category.toLowerCase() === category.toLowerCase());
  }
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p =>
      (p.name && p.name.toLowerCase().includes(q)) ||
      (p.category && p.category.toLowerCase().includes(q)) ||
      (p.description && p.description.toLowerCase().includes(q))
    );
  }
  if (featured === 'true') result = result.filter(p => p.isFeatured);
  if (sort === 'price_asc') result.sort((a, b) => a.price - b.price);
  else if (sort === 'price_desc') result.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
  else if (sort === 'newest') result.sort((a, b) => b.id - a.id);

  const total = result.length;
  const start = (parseInt(page) - 1) * parseInt(limit);
  const paginated = result.slice(start, start + parseInt(limit));

  res.json({ products: paginated, total, page: parseInt(page), totalPages: Math.ceil(total / parseInt(limit)) });
});

app.get('/api/products/featured', (req, res) => {
  const featured = products
    .filter(p => p.isFeatured)
    .sort((a, b) => (a.featuredRank ?? 999) - (b.featuredRank ?? 999))
    .slice(0, 8);
  res.json(featured);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });
  // related products
  const related = products.filter(p => p.category && p.category.toLowerCase() === product.category.toLowerCase() && p.id !== product.id).slice(0, 4);
  res.json({ ...product, related });
});

// ─── Categories routes ────────────────────────────────────────────────────────
app.get('/api/categories', (req, res) => {
  const cats = ['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Pendants', 'Sets'];
  const result = cats.map(name => ({
    name,
    count: products.filter(p => p.category && p.category.toLowerCase() === name.toLowerCase()).length,
    image: products.find(p => p.category && p.category.toLowerCase() === name.toLowerCase())?.image || '',
  }));
  res.json(result);
});

// ─── Cart routes ──────────────────────────────────────────────────────────────
function getCart(userId) {
  if (!carts[userId]) carts[userId] = [];
  return carts[userId];
}

app.get('/api/cart', auth, (req, res) => {
  const cart = getCart(req.user.id);
  const items = cart.map(item => {
    const product = products.find(p => p.id === item.productId);
    return { ...item, product };
  });
  res.json(items);
});

app.post('/api/cart', auth, (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const cart = getCart(req.user.id);
  const existing = cart.find(i => i.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }
  const items = cart.map(item => ({ ...item, product: products.find(p => p.id === item.productId) }));
  res.json(items);
});

app.put('/api/cart/:productId', auth, (req, res) => {
  const { quantity } = req.body;
  const productId = parseInt(req.params.productId);
  const cart = getCart(req.user.id);
  const item = cart.find(i => i.productId === productId);
  if (!item) return res.status(404).json({ message: 'Not in cart' });
  if (quantity <= 0) {
    carts[req.user.id] = cart.filter(i => i.productId !== productId);
  } else {
    item.quantity = quantity;
  }
  const items = carts[req.user.id].map(i => ({ ...i, product: products.find(p => p.id === i.productId) }));
  res.json(items);
});

app.delete('/api/cart/:productId', auth, (req, res) => {
  const productId = parseInt(req.params.productId);
  carts[req.user.id] = getCart(req.user.id).filter(i => i.productId !== productId);
  const items = carts[req.user.id].map(i => ({ ...i, product: products.find(p => p.id === i.productId) }));
  res.json(items);
});

app.delete('/api/cart', auth, (req, res) => {
  carts[req.user.id] = [];
  res.json([]);
});

// ─── Wishlist routes ──────────────────────────────────────────────────────────
function getWishlist(userId) {
  if (!wishlists[userId]) wishlists[userId] = [];
  return wishlists[userId];
}

app.get('/api/wishlist', auth, (req, res) => {
  const list = getWishlist(req.user.id);
  const items = list.map(id => products.find(p => p.id === id)).filter(Boolean);
  res.json(items);
});

app.post('/api/wishlist/:productId', auth, (req, res) => {
  const productId = parseInt(req.params.productId);
  const list = getWishlist(req.user.id);
  if (!list.includes(productId)) list.push(productId);
  const items = list.map(id => products.find(p => p.id === id)).filter(Boolean);
  res.json(items);
});

app.delete('/api/wishlist/:productId', auth, (req, res) => {
  const productId = parseInt(req.params.productId);
  wishlists[req.user.id] = getWishlist(req.user.id).filter(id => id !== productId);
  const items = wishlists[req.user.id].map(id => products.find(p => p.id === id)).filter(Boolean);
  res.json(items);
});

// ─── Orders routes ────────────────────────────────────────────────────────────
function getOrders(userId) {
  if (!orders[userId]) orders[userId] = [];
  return orders[userId];
}

app.get('/api/orders', auth, (req, res) => {
  res.json(getOrders(req.user.id));
});

app.post('/api/orders', auth, (req, res) => {
  const { billing, payment, items } = req.body;
  if (!billing || !items || items.length === 0)
    return res.status(400).json({ message: 'Missing order data' });

  const orderItems = items.map(item => {
    const product = products.find(p => p.id === item.productId);
    return { ...item, product };
  });

  const subtotal = orderItems.reduce((sum, i) => sum + (i.product?.price || 0) * i.quantity, 0);
  const shipping = subtotal > 1000 ? 0 : 100;
  const total = subtotal + shipping;

  const order = {
    id: `ORD-${uuidv4().slice(0, 8).toUpperCase()}`,
    userId: req.user.id,
    items: orderItems,
    billing,
    payment,
    subtotal,
    shipping,
    total,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };

  getOrders(req.user.id).unshift(order);
  // clear cart
  carts[req.user.id] = [];
  res.status(201).json(order);
});

app.get('/api/orders/:id', auth, (req, res) => {
  const order = getOrders(req.user.id).find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
});

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => console.log(`Mercy API running on http://localhost:${PORT}`));
