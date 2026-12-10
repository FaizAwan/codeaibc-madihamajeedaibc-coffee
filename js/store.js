// Store helpers: localStorage data, auth, cart, favorites, orders, reviews, points
const KEYS = {
  users: 'cs_users',
  session: 'cs_session',
  cart: 'cs_cart',
  favorites: 'cs_favorites',
  orders: 'cs_orders',
  reviews: 'cs_reviews'
};

// Starter reviews shown the first time the site opens
const SEED_REVIEWS = [
  { id: 1, name: 'Ayesha', rating: 5, text: 'The cappuccino is perfect and the croissants are fresh.', date: '2025-01-10' },
  { id: 2, name: 'Bilal', rating: 4, text: 'Great cold brew. Quick service at the counter.', date: '2025-01-12' }
];

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ---------- Users & Auth ----------
function users() {
  const list = readJSON(KEYS.users, null);
  if (list) return list;
  // Seed an admin account and a demo customer
  const seed = [
    { name: 'Admin', email: 'admin@coffeeshop.com', password: 'admin123', role: 'admin', points: 0 },
    { name: 'Demo User', email: 'demo@coffeeshop.com', password: 'demo123', role: 'customer', points: 50 }
  ];
  writeJSON(KEYS.users, seed);
  return seed;
}

function saveUsers(list) {
  writeJSON(KEYS.users, list);
}

function currentUser() {
  const email = localStorage.getItem(KEYS.session);
  if (!email) return null;
  return users().find(u => u.email === email) || null;
}

// Returns the user on success, or null on failure
function login(email, password) {
  const user = users().find(u => u.email === String(email).trim().toLowerCase() && u.password === password);
  if (!user) return null;
  localStorage.setItem(KEYS.session, user.email);
  return user;
}

// Returns { user } on success or { error } when the email is taken
function signup(name, email, password) {
  const clean = String(email).trim().toLowerCase();
  const list = users();
  if (list.some(u => u.email === clean)) {
    return { error: 'This email is already registered.' };
  }
  const user = { name: String(name).trim(), email: clean, password: password, role: 'customer', points: 10 };
  list.push(user);
  saveUsers(list);
  localStorage.setItem(KEYS.session, user.email);
  return { user: user };
}

function logout() {
  localStorage.removeItem(KEYS.session);
}

// ---------- Cart ----------
function cart() {
  return readJSON(KEYS.cart, []);
}

function saveCart(list) {
  writeJSON(KEYS.cart, list);
}

function addToCart(itemId) {
  const list = cart();
  const found = list.find(i => i.id === itemId);
  if (found) found.qty += 1;
  else list.push({ id: itemId, qty: 1 });
  saveCart(list);
}

function updateQty(itemId, delta) {
  let list = cart();
  const found = list.find(i => i.id === itemId);
  if (found) {
    found.qty += delta;
    if (found.qty <= 0) list = list.filter(i => i.id !== itemId);
  }
  saveCart(list);
}

function clearCart() {
  saveCart([]);
}

// ---------- Favorites ----------
function favorites() {
  return readJSON(KEYS.favorites, []);
}

function saveFavorites(list) {
  writeJSON(KEYS.favorites, list);
}

function toggleFavorite(itemId) {
  let list = favorites();
  if (list.includes(itemId)) list = list.filter(id => id !== itemId);
  else list.push(itemId);
  saveFavorites(list);
  return list.includes(itemId);
}

// ---------- Orders ----------
function orders() {
  return readJSON(KEYS.orders, []);
}

function saveOrders(list) {
  writeJSON(KEYS.orders, list);
}

function getOrderById(id) {
  return orders().find(o => o.id === id) || null;
}

// Takes the checkout form values and returns the new order, or null if the cart is empty
function placeOrder(info) {
  const user = currentUser();
  const items = cart();
  if (!items.length) return null;

  const detailed = items.map(i => {
    const item = getMenuItem(i.id);
    return { id: i.id, name: item.name, price: item.price, qty: i.qty };
  });
  const total = detailed.reduce((sum, i) => sum + i.price * i.qty, 0);

  const order = {
    id: 'ORD' + Date.now().toString().slice(-6),
    name: info.name,
    phone: info.phone,
    type: info.type,
    note: info.note || '',
    userEmail: user ? user.email : 'guest',
    items: detailed,
    total: Number(total.toFixed(2)),
    status: 'Received',
    createdAt: new Date().toISOString()
  };

  const list = orders();
  list.unshift(order);
  saveOrders(list);
  clearCart();

  // Loyalty points: 1 point per rupee spent
  if (user) addPoints(user.email, Math.floor(total));

  return order;
}

function updateOrderStatus(orderId, status) {
  const list = orders();
  const order = list.find(o => o.id === orderId);
  if (order) {
    order.status = status;
    saveOrders(list);
  }
}

// ---------- Reviews ----------
function reviews() {
  const list = readJSON(KEYS.reviews, null);
  if (list) return list;
  writeJSON(KEYS.reviews, SEED_REVIEWS);
  return SEED_REVIEWS.slice();
}

// Takes the rating and comment from the review form
function addReview(rating, text) {
  const user = currentUser();
  const list = reviews();
  list.unshift({
    id: Date.now(),
    name: user ? user.name : 'Guest',
    rating: Number(rating),
    text: String(text).trim(),
    date: new Date().toISOString().slice(0, 10)
  });
  writeJSON(KEYS.reviews, list);
}

// ---------- Loyalty points ----------
function addPoints(email, amount) {
  const list = users();
  const user = list.find(u => u.email === email);
  if (user) {
    user.points = (user.points || 0) + amount;
    saveUsers(list);
  }
}

function getPoints(email) {
  const user = users().find(u => u.email === email);
  return user ? user.points || 0 : 0;
}