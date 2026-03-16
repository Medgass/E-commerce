import cors from 'cors';
import express from 'express';
import { randomUUID } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;
const ADMIN_EMAIL = 'admin@test.com';

const DATA_FILES = {
  users: 'users.json',
  products: 'products.json',
  categories: 'categories.json',
  orders: 'orders.json',
  coupons: 'coupons.json',
  shipping: 'shipping.json',
  payments: 'payments.json',
  siteSettings: 'site-settings.json',
  homepageSettings: 'homepage-settings.json',
  auditLog: 'audit-log.json',
};

const sessions = new Map();

app.use(cors());
app.use(express.json({ limit: '2mb' }));

const dataPath = (key) => path.join(__dirname, 'data', DATA_FILES[key]);

const readData = async (key) => {
  const raw = await readFile(dataPath(key), 'utf-8');
  return JSON.parse(raw);
};

const writeData = async (key, value) => {
  await writeFile(dataPath(key), JSON.stringify(value, null, 2), 'utf-8');
};

const toPublicUser = (user) => {
  const { password, ...safeUser } = user;
  return safeUser;
};

const nowIso = () => new Date().toISOString();

const generateId = (prefix) => `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

const addAudit = async (action, userEmail, meta = {}) => {
  const log = await readData('auditLog');
  log.unshift({ id: randomUUID(), action, userEmail, meta, createdAt: nowIso() });
  await writeData('auditLog', log.slice(0, 500));
};

const requireAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token || !sessions.has(token)) {
    return res.status(401).json({ message: 'Authentification requise' });
  }

  const session = sessions.get(token);
  const users = await readData('users');
  const user = users.find((item) => item.id === session.userId);

  if (!user || !user.active) {
    sessions.delete(token);
    return res.status(401).json({ message: 'Session invalide' });
  }

  req.auth = { token, user };
  next();
};

const requireAdmin = (req, res, next) => {
  if (req.auth.user.role !== 'admin' || req.auth.user.email !== ADMIN_EMAIL) {
    return res.status(403).json({ message: 'Acces admin requis' });
  }
  next();
};

app.get('/api/health', async (_req, res) => {
  res.json({ ok: true, service: 'ecommerce-backend', timestamp: nowIso() });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: 'Email et mot de passe requis' });
  }

  const users = await readData('users');
  const user = users.find((item) => item.email === email && item.password === password);

  if (!user || !user.active) {
    return res.status(401).json({ message: 'Identifiants invalides' });
  }

  const token = randomUUID();
  sessions.set(token, { userId: user.id, createdAt: nowIso() });
  await addAudit('auth.login', user.email);

  res.json({ token, user: toPublicUser(user) });
});

app.post('/api/auth/signup', async (req, res) => {
  const { email, password, name } = req.body || {};
  if (!email || !password || !name) {
    return res.status(400).json({ message: 'name, email, password requis' });
  }

  const users = await readData('users');
  if (users.some((item) => item.email === email)) {
    return res.status(409).json({ message: 'Email deja utilise' });
  }

  const newUser = {
    id: generateId('USR'),
    email,
    password,
    name,
    role: 'client',
    active: true,
    phone: '',
    address: '',
    createdAt: nowIso(),
  };

  users.push(newUser);
  await writeData('users', users);
  await addAudit('auth.signup', email);

  res.status(201).json({ user: toPublicUser(newUser) });
});

app.get('/api/auth/me', requireAuth, async (req, res) => {
  res.json({ user: toPublicUser(req.auth.user) });
});

app.post('/api/auth/logout', requireAuth, async (req, res) => {
  sessions.delete(req.auth.token);
  await addAudit('auth.logout', req.auth.user.email);
  res.json({ ok: true });
});

app.get('/api/users', requireAuth, requireAdmin, async (_req, res) => {
  const users = await readData('users');
  res.json(users.map(toPublicUser));
});

app.patch('/api/users/:id', requireAuth, requireAdmin, async (req, res) => {
  const { id } = req.params;
  const { role, active, phone, address, name } = req.body || {};

  const users = await readData('users');
  const index = users.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Utilisateur introuvable' });
  }

  const user = users[index];

  if (role) {
    if (role === 'admin' && user.email !== ADMIN_EMAIL) {
      return res.status(400).json({ message: 'Un seul compte admin autorise: admin@test.com' });
    }
    if (role !== 'admin' && user.email === ADMIN_EMAIL) {
      return res.status(400).json({ message: 'Le compte admin principal ne peut pas perdre son role admin' });
    }
    user.role = role;
  }

  if (typeof active === 'boolean') {
    if (user.email === ADMIN_EMAIL && !active) {
      return res.status(400).json({ message: 'Le compte admin principal ne peut pas etre desactive' });
    }
    user.active = active;
  }

  if (typeof phone === 'string') user.phone = phone;
  if (typeof address === 'string') user.address = address;
  if (typeof name === 'string') user.name = name;

  users[index] = user;
  await writeData('users', users);
  await addAudit('users.update', req.auth.user.email, { targetUserId: id });

  res.json(toPublicUser(user));
});

app.delete('/api/users/:id', requireAuth, requireAdmin, async (req, res) => {
  const { id } = req.params;
  const users = await readData('users');
  const targetUser = users.find((item) => item.id === id);
  if (!targetUser) {
    return res.status(404).json({ message: 'Utilisateur introuvable' });
  }

  if (targetUser.email === ADMIN_EMAIL) {
    return res.status(400).json({ message: 'Le compte admin principal ne peut pas etre supprime' });
  }

  const filtered = users.filter((item) => item.id !== id);
  await writeData('users', filtered);
  await addAudit('users.delete', req.auth.user.email, { targetUserId: id });

  res.json({ ok: true });
});

app.get('/api/products', async (_req, res) => {
  const products = await readData('products');
  res.json(products);
});

app.post('/api/products', requireAuth, requireAdmin, async (req, res) => {
  const products = await readData('products');
  const payload = req.body || {};

  const newProduct = {
    id: payload.id || Date.now(),
    name: payload.name || 'Nouveau produit',
    price: Number(payload.price || 0),
    image: payload.image || '',
    images: Array.isArray(payload.images) ? payload.images : payload.image ? [payload.image] : [],
    category: payload.category || 'General',
    description: payload.description || '',
    variants: Array.isArray(payload.variants) ? payload.variants : [],
    stock: Number.isFinite(Number(payload.stock)) ? Number(payload.stock) : 0,
    lowStockThreshold: Number.isFinite(Number(payload.lowStockThreshold)) ? Number(payload.lowStockThreshold) : 5,
    isFeatured: Boolean(payload.isFeatured),
    promotion: payload.promotion || null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };

  products.push(newProduct);
  await writeData('products', products);
  await addAudit('products.create', req.auth.user.email, { productId: newProduct.id });

  res.status(201).json(newProduct);
});

app.put('/api/products/:id', requireAuth, requireAdmin, async (req, res) => {
  const id = String(req.params.id);
  const products = await readData('products');
  const index = products.findIndex((item) => String(item.id) === id);
  if (index === -1) return res.status(404).json({ message: 'Produit introuvable' });

  products[index] = { ...products[index], ...req.body, updatedAt: nowIso() };
  await writeData('products', products);
  await addAudit('products.update', req.auth.user.email, { productId: id });

  res.json(products[index]);
});

app.delete('/api/products/:id', requireAuth, requireAdmin, async (req, res) => {
  const id = String(req.params.id);
  const products = await readData('products');
  const filtered = products.filter((item) => String(item.id) !== id);
  await writeData('products', filtered);
  await addAudit('products.delete', req.auth.user.email, { productId: id });
  res.json({ ok: true });
});

app.get('/api/categories', async (_req, res) => {
  const categories = await readData('categories');
  res.json(categories);
});

app.post('/api/categories', requireAuth, requireAdmin, async (req, res) => {
  const categories = await readData('categories');
  const newCategory = {
    id: generateId('CAT'),
    name: req.body?.name || 'Nouvelle categorie',
    parentId: req.body?.parentId || '',
    description: req.body?.description || '',
    image: req.body?.image || '',
    displayOrder: Number(req.body?.displayOrder || categories.length + 1),
  };
  categories.push(newCategory);
  await writeData('categories', categories);
  await addAudit('categories.create', req.auth.user.email, { categoryId: newCategory.id });
  res.status(201).json(newCategory);
});

app.put('/api/categories/:id', requireAuth, requireAdmin, async (req, res) => {
  const categories = await readData('categories');
  const idx = categories.findIndex((item) => item.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Categorie introuvable' });
  categories[idx] = { ...categories[idx], ...req.body };
  await writeData('categories', categories);
  res.json(categories[idx]);
});

app.delete('/api/categories/:id', requireAuth, requireAdmin, async (req, res) => {
  const categories = await readData('categories');
  await writeData('categories', categories.filter((item) => item.id !== req.params.id));
  res.json({ ok: true });
});

app.get('/api/orders', requireAuth, async (req, res) => {
  const orders = await readData('orders');
  if (req.auth.user.role === 'admin' && req.auth.user.email === ADMIN_EMAIL) {
    return res.json(orders);
  }
  return res.json(orders.filter((item) => item.userId === req.auth.user.id));
});

app.post('/api/orders', requireAuth, async (req, res) => {
  const orders = await readData('orders');
  const payload = req.body || {};

  const order = {
    id: generateId('ORD'),
    userId: req.auth.user.id,
    userEmail: req.auth.user.email,
    items: Array.isArray(payload.items) ? payload.items : [],
    total: Number(payload.total || 0),
    paymentMethod: payload.paymentMethod || 'Carte bancaire',
    deliveryStatus: 'pending',
    status: 'pending',
    createdAt: nowIso(),
  };

  orders.unshift(order);
  await writeData('orders', orders);
  await addAudit('orders.create', req.auth.user.email, { orderId: order.id });

  res.status(201).json(order);
});

app.patch('/api/orders/:id/status', requireAuth, requireAdmin, async (req, res) => {
  const { status, deliveryStatus } = req.body || {};
  const orders = await readData('orders');
  const idx = orders.findIndex((item) => item.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Commande introuvable' });

  if (status) orders[idx].status = status;
  if (deliveryStatus) orders[idx].deliveryStatus = deliveryStatus;

  await writeData('orders', orders);
  await addAudit('orders.updateStatus', req.auth.user.email, { orderId: req.params.id });
  res.json(orders[idx]);
});

app.get('/api/coupons', async (_req, res) => {
  const coupons = await readData('coupons');
  res.json(coupons);
});

app.post('/api/coupons', requireAuth, requireAdmin, async (req, res) => {
  const coupons = await readData('coupons');
  const coupon = {
    id: generateId('CPN'),
    code: String(req.body?.code || '').toUpperCase(),
    type: req.body?.type || 'percentage',
    value: Number(req.body?.value || 0),
    validUntil: req.body?.validUntil || null,
    usageLimit: Number(req.body?.usageLimit || 100),
    usedCount: 0,
    active: true,
  };
  coupons.unshift(coupon);
  await writeData('coupons', coupons);
  res.status(201).json(coupon);
});

app.put('/api/coupons/:id', requireAuth, requireAdmin, async (req, res) => {
  const coupons = await readData('coupons');
  const idx = coupons.findIndex((item) => item.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Coupon introuvable' });
  coupons[idx] = { ...coupons[idx], ...req.body };
  await writeData('coupons', coupons);
  res.json(coupons[idx]);
});

app.delete('/api/coupons/:id', requireAuth, requireAdmin, async (req, res) => {
  const coupons = await readData('coupons');
  await writeData('coupons', coupons.filter((item) => item.id !== req.params.id));
  res.json({ ok: true });
});

app.get('/api/shipping', async (_req, res) => {
  const shipping = await readData('shipping');
  res.json(shipping);
});

app.put('/api/shipping', requireAuth, requireAdmin, async (req, res) => {
  const shipping = {
    zones: Array.isArray(req.body?.zones) ? req.body.zones : [],
    carriers: Array.isArray(req.body?.carriers) ? req.body.carriers : [],
  };
  await writeData('shipping', shipping);
  res.json(shipping);
});

app.get('/api/payments', requireAuth, requireAdmin, async (_req, res) => {
  const payments = await readData('payments');
  const orders = await readData('orders');

  const refundedSet = new Set(payments.refundedOrderIds || []);
  const total = orders.reduce((sum, item) => sum + Number(item.total || 0), 0);
  const refunded = orders
    .filter((item) => refundedSet.has(item.id))
    .reduce((sum, item) => sum + Number(item.total || 0), 0);

  res.json({
    methods: payments.methods || [],
    refundedOrderIds: payments.refundedOrderIds || [],
    summary: { total, refunded, net: total - refunded },
  });
});

app.patch('/api/payments/methods/:id', requireAuth, requireAdmin, async (req, res) => {
  const payments = await readData('payments');
  payments.methods = (payments.methods || []).map((item) =>
    item.id === req.params.id ? { ...item, enabled: Boolean(req.body?.enabled) } : item
  );
  await writeData('payments', payments);
  res.json(payments.methods);
});

app.post('/api/payments/refunds/:orderId', requireAuth, requireAdmin, async (req, res) => {
  const payments = await readData('payments');
  const current = new Set(payments.refundedOrderIds || []);
  const { orderId } = req.params;

  if (current.has(orderId)) {
    current.delete(orderId);
  } else {
    current.add(orderId);
  }

  payments.refundedOrderIds = [...current];
  await writeData('payments', payments);
  res.json(payments);
});

app.get('/api/settings/site', async (_req, res) => {
  const settings = await readData('siteSettings');
  res.json(settings);
});

app.put('/api/settings/site', requireAuth, requireAdmin, async (req, res) => {
  const current = await readData('siteSettings');
  const next = { ...current, ...req.body };
  await writeData('siteSettings', next);
  await addAudit('settings.site.update', req.auth.user.email);
  res.json(next);
});

app.get('/api/settings/homepage', async (_req, res) => {
  const settings = await readData('homepageSettings');
  res.json(settings);
});

app.put('/api/settings/homepage', requireAuth, requireAdmin, async (req, res) => {
  const current = await readData('homepageSettings');
  const next = { ...current, ...req.body };
  await writeData('homepageSettings', next);
  await addAudit('settings.homepage.update', req.auth.user.email);
  res.json(next);
});

app.get('/api/reports/summary', requireAuth, requireAdmin, async (_req, res) => {
  const orders = await readData('orders');
  const users = await readData('users');

  const today = new Date().toDateString();
  const ordersToday = orders.filter((item) => new Date(item.createdAt).toDateString() === today);
  const salesToday = ordersToday.reduce((sum, item) => sum + Number(item.total || 0), 0);

  const productSales = new Map();
  orders.forEach((order) => {
    (order.items || []).forEach((item) => {
      const current = productSales.get(item.id) || { name: item.name, qty: 0 };
      productSales.set(item.id, { name: item.name, qty: current.qty + Number(item.quantity || 0) });
    });
  });

  const topProducts = [...productSales.values()].sort((a, b) => b.qty - a.qty).slice(0, 5);
  const newClients = users.filter((item) => new Date(item.createdAt).toDateString() === today).length;

  res.json({
    salesToday,
    ordersCount: orders.length,
    newClients,
    revenueTotal: orders.reduce((sum, item) => sum + Number(item.total || 0), 0),
    topProducts,
  });
});

app.get('/api/audit-log', requireAuth, requireAdmin, async (_req, res) => {
  const logs = await readData('auditLog');
  res.json(logs);
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
