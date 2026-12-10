// Main UI logic for CodeAIBC Coffee Shop.
// Renders pages, handles routing and wires up buttons.

// Formats a number as Indian Rupees, for example Rs 180.00.
function money(value) {
  return "Rs " + Number(value).toFixed(2);
}

// Escapes text so user input is safe to show in HTML.
function escapeHTML(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Returns star markup for a rating from 0 to 5.
function stars(rating) {
  const full = Math.round(Number(rating) || 0);
  let out = "";
  for (let i = 1; i <= 5; i++) {
    out += i <= full ? "★" : "☆";
  }
  return out;
}

// Shows a short message at the bottom of the screen.
function toast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2000);
}

// Updates the cart count shown in the header.
function updateCartBadge() {
  const count = cart().reduce((sum, row) => sum + row.qty, 0);
  const badge = document.getElementById("cart-count");
  if (badge) badge.textContent = count;
}

// Renders the login / logout area in the header.
function renderAuthArea() {
  const area = document.getElementById("auth-area");
  if (!area) return;
  const user = currentUser();
  if (user) {
    area.innerHTML = `
      <span class="badge">${escapeHTML(user.name)} · ${getPoints(user.email)} pts</span>
      <button id="logout-btn" class="btn-ghost btn-small">Logout</button>`;
    document.getElementById("logout-btn").addEventListener("click", () => {
      logout();
      toast("Logged out");
      renderAuthArea();
      updateCartBadge();
      router();
    });
  } else {
    area.innerHTML = `<a href="#login" class="btn-ghost btn-small">Login</a>`;
  }
}

// Home page: hero section plus featured coffees.
function pageHome() {
  const featured = menu.slice(0, 3).map(productCard).join("");
  return `
    <section class="hero">
      <h1>Freshly brewed coffee, made for you</h1>
      <p>Pick your favourite drink and enjoy it in minutes.</p>
      <a href="#menu" class="btn">Order now</a>
    </section>
    <h2 class="section-title">Featured coffees</h2>
    <div class="grid">${featured}</div>`;
}

// Builds one product card with picture, price and actions.
function productCard(item) {
  const fav = favorites().includes(item.id);
  return `
    <article class="card">
      <img class="card-img" src="${item.image}" alt="${escapeHTML(item.name)} coffee" width="400" height="300" loading="lazy">
      <div class="card-body">
        <div class="card-meta">
          <span class="badge">${escapeHTML(item.category)}</span>
          <span class="rating">${stars(item.rating)}</span>
        </div>
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.description)}</p>
        <div class="card-actions">
          <span class="price">${money(item.price)}</span>
          <button class="btn btn-small" data-add="${item.id}">Add to cart</button>
          <button class="btn-ghost btn-small" data-fav="${item.id}">${fav ? "♥ Saved" : "♡ Save"}</button>
        </div>
      </div>
    </article>`;
}

// Menu page: search, sort and category filters.
function pageMenu() {
  return `
    <h2 class="section-title">Our menu</h2>
    <div class="toolbar">
      <input id="search" class="search" type="search" placeholder="Search coffee...">
      <select id="sort" class="sort">
        <option value="default">Sort: Default</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
      </select>
    </div>
    <div class="filters">
      <button class="chip active" data-cat="all">All</button>
      <button class="chip" data-cat="Hot Coffee">Hot Coffee</button>
      <button class="chip" data-cat="Cold Coffee">Cold Coffee</button>
    </div>
    <div id="menu-grid" class="grid">${menu.map(productCard).join("")}</div>`;
}

// Cart page: list of items with quantity controls and total.
function pageCart() {
  const rows = cart();
  if (rows.length === 0) {
    return `
      <h2 class="section-title">Your cart</h2>
      <div class="empty">Your cart is empty. <a href="#menu">Browse the menu</a></div>`;
  }
  let total = 0;
  const lines = rows.map(row => {
    const item = getMenuItem(row.id);
    if (!item) return "";
    const lineTotal = item.price * row.qty;
    total += lineTotal;
    return `
      <div class="cart-row">
        <img class="cart-img" src="${item.image}" alt="${escapeHTML(item.name)}" width="80" height="60" loading="lazy">
        <div class="cart-info">
          <strong>${escapeHTML(item.name)}</strong>
          <span class="price">${money(item.price)}</span>
        </div>
        <div class="qty">
          <button class="btn-ghost btn-small" data-dec="${item.id}">-</button>
          <span>${row.qty}</span>
          <button class="btn-ghost btn-small" data-inc="${item.id}">+</button>
        </div>
        <strong>${money(lineTotal)}</strong>
      </div>`;
  }).join("");
  return `
    <h2 class="section-title">Your cart</h2>
    <div class="cart-list">${lines}</div>
    <div class="toolbar">
      <button id="clear-cart" class="btn-ghost">Clear cart</button>
      <strong>Total: ${money(total)}</strong>
      <a href="#checkout" class="btn">Checkout</a>
    </div>`;
}

// Checkout page: delivery form and place order button.
function pageCheckout() {
  if (cart().length === 0) return pageCart();
  return `
    <h2 class="section-title">Checkout</h2>
    <form id="checkout-form" class="panel">
      <div class="form-row">
        <input name="name" placeholder="Your name" required>
        <input name="phone" placeholder="Phone number" required>
      </div>
      <input name="address" placeholder="Delivery address" required>
      <button class="btn" type="submit">Place order</button>
    </form>`;
}

// Orders page: list of past orders for the logged in user.
function pageOrders() {
  const user = currentUser();
  if (!user) return needLogin();
  const mine = orders().filter(o => o.email === user.email);
  if (mine.length === 0) {
    return `<h2 class="section-title">My orders</h2><div class="empty">No orders yet.</div>`;
  }
  return `<h2 class="section-title">My orders</h2>${mine.map(orderCard).join("")}`;
}

// Builds one order card with status progress.
function orderCard(order) {
  return `
    <div class="panel">
      <div class="toolbar">
        <strong>Order #${escapeHTML(order.id)}</strong>
        <span class="badge">${escapeHTML(order.status)}</span>
        <span class="price">${money(order.total)}</span>
      </div>
      <div class="progress">${escapeHTML(order.items.map(i => i.name + " x" + i.qty).join(", "))}</div>
    </div>`;
}

// Favorites page: saved coffees.
function pageFavorites() {
  const ids = favorites();
  if (ids.length === 0) {
    return `<h2 class="section-title">Saved coffees</h2><div class="empty">Nothing saved yet.</div>`;
  }
  const items = ids.map(getMenuItem).filter(Boolean);
  return `<h2 class="section-title">Saved coffees</h2><div class="grid">${items.map(productCard).join("")}</div>`;
}

// Reviews page: list of reviews plus a form for logged in users.
function pageReviews() {
  const list = reviews().map(r => `
    <div class="review-card">
      <div class="stars">${stars(r.rating)}</div>
      <p>${escapeHTML(r.text)}</p>
      <small>${escapeHTML(r.name)}</small>
    </div>`).join("") || `<div class="empty">No reviews yet.</div>`;
  const form = currentUser() ? `
    <form id="review-form" class="panel">
      <select name="rating">
        <option value="5">5 stars</option>
        <option value="4">4 stars</option>
        <option value="3">3 stars</option>
      </select>
      <textarea name="text" placeholder="Share your experience" required></textarea>
      <button class="btn" type="submit">Submit review</button>
    </form>` : `<p class="empty">Login to write a review.</p>`;
  return `<h2 class="section-title">Reviews</h2>${form}${list}`;
}

// Login page.
function pageLogin() {
  return `
    <h2 class="section-title">Login</h2>
    <form id="login-form" class="panel">
      <input name="email" type="email" placeholder="Email" required>
      <input name="password" type="password" placeholder="Password" required>
      <button class="btn" type="submit">Login</button>
    </form>`;
}

// Signup page.
function pageSignup() {
  return `
    <h2 class="section-title">Create account</h2>
    <form id="signup-form" class="panel">
      <input name="name" placeholder="Full name" required>
      <input name="email" type="email" placeholder="Email" required>
      <input name="password" type="password" placeholder="Password" required>
      <button class="btn" type="submit">Sign up</button>
    </form>`;
}

// Admin page: stats and order management.
function pageAdmin() {
  const all = orders();
  const revenue = all.reduce((sum, o) => sum + o.total, 0);
  return `
    <h2 class="section-title">Admin</h2>
    <div class="stats">
      <div class="stat"><span class="num">${all.length}</span><span class="label">Orders</span></div>
      <div class="stat"><span class="num">${users().length}</span><span class="label">Users</span></div>
      <div class="stat"><span class="num">${money(revenue)}</span><span class="label">Revenue</span></div>
    </div>
    ${all.length ? all.map(orderCard).join("") : `<div class="empty">No orders yet.</div>`}`;
}

// Shown when a page needs the user to log in first.
function needLogin() {
  return `<div class="empty">Please <a href="#login">login</a> to continue.</div>`;
}

// Simple hash router: picks the page from the URL and renders it.
function router() {
  const app = document.getElementById("app");
  if (!app) return;
  const page = (location.hash || "#home").slice(1);
  const pages = {
    home: pageHome,
    menu: pageMenu,
    cart: pageCart,
    checkout: pageCheckout,
    orders: pageOrders,
    favorites: pageFavorites,
    reviews: pageReviews,
    login: pageLogin,
    signup: pageSignup,
    admin: pageAdmin
  };
  const render = pages[page] || pageHome;
  app.innerHTML = render();
  updateCartBadge();
  renderAuthArea();
  bindPage(page);
}

// Attaches event handlers for the current page.
function bindPage(page) {
  bindCardButtons();

  if (page === "menu") {
    let activeCat = "all";
    let sortMode = "default";
    let term = "";
    const draw = () => {
      let list = menu.slice();
      if (activeCat !== "all") list = list.filter(i => i.category === activeCat);
      if (term) list = list.filter(i => i.name.toLowerCase().includes(term.toLowerCase()));
      if (sortMode === "low") list.sort((a, b) => a.price - b.price);
      if (sortMode === "high") list.sort((a, b) => b.price - a.price);
      const grid = document.getElementById("menu-grid");
      grid.innerHTML = list.length ? list.map(productCard).join("") : `<div class="empty">No coffee found.</div>`;
      bindCardButtons();
    };
    document.getElementById("search").addEventListener("input", e => {
      term = e.target.value;
      draw();
    });
    document.getElementById("sort").addEventListener("change", e => {
      sortMode = e.target.value;
      draw();
    });
    document.querySelectorAll(".chip").forEach(chip => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        activeCat = chip.dataset.cat;
        draw();
      });
    });
  }

  if (page === "cart") {
    document.querySelectorAll("[data-inc]").forEach(btn => {
      btn.addEventListener("click", () => {
        updateQty(Number(btn.dataset.inc), 1);
        updateCartBadge();
        router();
      });
    });
    document.querySelectorAll("[data-dec]").forEach(btn => {
      btn.addEventListener("click", () => {
        updateQty(Number(btn.dataset.dec), -1);
        updateCartBadge();
        router();
      });
    });
    const clear = document.getElementById("clear-cart");
    if (clear) {
      clear.addEventListener("click", () => {
        clearCart();
        updateCartBadge();
        toast("Cart cleared");
        router();
      });
    }
  }

  if (page === "checkout") {
    const form = document.getElementById("checkout-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        const order = placeOrder(data);
        if (!order) {
          toast("Please login to place an order");
          location.hash = "#login";
          return;
        }
        updateCartBadge();
        toast("Order placed! Total " + money(order.total));
        location.hash = "#orders";
      });
    }
  }

  if (page === "reviews") {
    const form = document.getElementById("review-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        addReview(Number(data.rating), data.text);
        toast("Thanks for your review!");
        router();
      });
    }
  }

  if (page === "login") {
    const form = document.getElementById("login-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        if (login(data.email, data.password)) {
          toast("Welcome back!");
          location.hash = "#home";
        } else {
          toast("Wrong email or password");
        }
      });
    }
  }

  if (page === "signup") {
    const form = document.getElementById("signup-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        if (signup(data.name, data.email, data.password)) {
          toast("Account created");
          location.hash = "#home";
        } else {
          toast("Email already registered");
        }
      });
    }
  }

  if (page === "admin") {
    document.querySelectorAll("[data-status]").forEach(btn => {
      btn.addEventListener("click", () => {
        updateOrderStatus(Number(btn.dataset.order), btn.dataset.status);
        router();
      });
    });
  }
}

// Wires the add to cart and save buttons on any product card.
function bindCardButtons() {
  document.querySelectorAll("[data-add]").forEach(btn => {
    btn.onclick = () => {
      addToCart(Number(btn.dataset.add));
      updateCartBadge();
      toast("Added to cart");
    };
  });
  document.querySelectorAll("[data-fav]").forEach(btn => {
    btn.onclick = () => {
      toggleFavorite(Number(btn.dataset.fav));
      router();
    };
  });
}

// Start the app once the page is ready.
window.addEventListener("hashchange", router);
document.addEventListener("DOMContentLoaded", router);