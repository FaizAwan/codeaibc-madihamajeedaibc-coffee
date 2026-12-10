// Shared UI helpers and page renderers for the coffee shop.

// Formats a number as a dollar price, e.g. 4.5 -> "$4.50".
function money(value) {
  return "$" + Number(value).toFixed(2);
}

// Escapes text so it can be safely placed inside HTML.
function escapeHTML(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Builds a star rating string, e.g. 4.5 -> "★★★★☆".
function stars(rating) {
  const full = Math.round(Number(rating));
  return "★".repeat(full) + "☆".repeat(5 - full);
}

// Shows a short message at the bottom of the screen.
function toast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}

// Updates the cart counter in the header.
function updateCartBadge() {
  const count = cart().reduce((sum, line) => sum + line.qty, 0);
  const badge = document.getElementById("cart-count");
  if (badge) badge.textContent = count;
}

// Shows login/signup links or the user's name and logout button.
function renderAuthArea() {
  const area = document.getElementById("auth-area");
  if (!area) return;
  const user = currentUser();
  if (user) {
    area.innerHTML = `
      <span class="badge">${escapeHTML(user.name)} · ${getPoints(user.email)} pts</span>
      <button id="logout-btn" class="btn-small btn-ghost">Logout</button>`;
    document.getElementById("logout-btn").addEventListener("click", () => {
      logout();
      toast("Logged out");
      router();
    });
  } else {
    area.innerHTML = `<a href="#/login" class="btn-small">Login</a>`;
  }
}

// Home page: hero section and a few featured drinks.
function pageHome() {
  const featured = MENU_ITEMS.slice(0, 3).map(productCard).join("");
  return `
    <section class="hero">
      <h1>Fresh coffee, every morning</h1>
      <p>Hand-crafted drinks made with locally roasted beans.</p>
      <a href="#/menu" class="btn">Order now</a>
    </section>
    <h2 class="section-title">Featured drinks</h2>
    <div class="grid">${featured}</div>`;
}

// Builds one product card used on the home, menu and favorites pages.
function productCard(item) {
  const fav = favorites().includes(item.id);
  return `
    <article class="card" data-id="${item.id}">
      <div class="card-body">
        <span class="badge">${escapeHTML(item.category)}</span>
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.description)}</p>
        <div class="card-meta">
          <span class="price">${money(item.price)}</span>
          <span class="stars" aria-label="Rating ${item.rating} out of 5">${stars(item.rating)}</span>
        </div>
        <div class="card-actions">
          <button class="btn-small add-cart" data-id="${item.id}">Add to cart</button>
          <button class="btn-small btn-ghost fav" data-id="${item.id}" aria-pressed="${fav}">
            ${fav ? "♥ Saved" : "♡ Save"}
          </button>
        </div>
      </div>
    </article>`;
}

// Menu page: search, sort and category filters.
function pageMenu() {
  const categories = ["All", ...new Set(MENU_ITEMS.map((i) => i.category))];
  const chips = categories
    .map((c) => `<button class="chip" data-cat="${escapeHTML(c)}">${escapeHTML(c)}</button>`)
    .join("");
  return `
    <h2 class="section-title">Menu</h2>
    <div class="toolbar">
      <input id="search" class="search" type="search" placeholder="Search drinks">
      <select id="sort" class="sort">
        <option value="default">Sort: default</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="rating">Top rated</option>
      </select>
    </div>
    <div class="filters">${chips}</div>
    <div id="menu-grid" class="grid"></div>`;
}

// Cart page: list of cart lines with quantity controls and totals.
function pageCart() {
  const lines = cart();
  if (lines.length === 0) {
    return `
      <h2 class="section-title">Your cart</h2>
      <div class="empty">Your cart is empty. <a href="#/menu">Browse the menu</a>.</div>`;
  }
  let total = 0;
  const rows = lines
    .map((line) => {
      const item = getMenuItem(line.id);
      if (!item) return "";
      const lineTotal = item.price * line.qty;
      total += lineTotal;
      return `
        <div class="cart-row">
          <div class="cart-info">
            <strong>${escapeHTML(item.name)}</strong>
            <span class="price">${money(item.price)}</span>
          </div>
          <div class="qty">
            <button class="btn-small btn-ghost qty-btn" data-id="${item.id}" data-delta="-1">−</button>
            <span>${line.qty}</span>
            <button class="btn-small btn-ghost qty-btn" data-id="${item.id}" data-delta="1">+</button>
          </div>
          <span class="price">${money(lineTotal)}</span>
        </div>`;
    })
    .join("");
  return `
    <h2 class="section-title">Your cart</h2>
    <div class="cart-list">${rows}</div>
    <div class="toolbar">
      <button id="clear-cart" class="btn-small btn-ghost">Clear cart</button>
      <strong class="price">Total: ${money(total)}</strong>
      <a href="#/checkout" class="btn">Checkout</a>
    </div>`;
}

// Checkout page: asks for a name and address, then places the order.
function pageCheckout() {
  if (cart().length === 0) return pageCart();
  return `
    <h2 class="section-title">Checkout</h2>
    <form id="checkout-form" class="panel">
      <div class="form-row">
        <label>Name <input name="name" required></label>
        <label>Phone <input name="phone" required></label>
      </div>
      <label>Pickup or delivery address <input name="address" required></label>
      <button type="submit" class="btn">Place order</button>
    </form>`;
}

// Orders page: the logged-in user's past orders.
function pageOrders() {
  const user = currentUser();
  if (!user) return needLogin("view your orders");
  const mine = orders().filter((o) => o.email === user.email);
  if (mine.length === 0) {
    return `<h2 class="section-title">Your orders</h2>
      <div class="empty">No orders yet. <a href="#/menu">Order something</a>.</div>`;
  }
  return `<h2 class="section-title">Your orders</h2>${mine.map(orderCard).join("")}`;
}

// Builds one order card with its status progress.
function orderCard(order) {
  const steps = ["Placed", "Preparing", "Ready", "Completed"];
  const current = steps.indexOf(order.status);
  const progress = steps
    .map((s, i) => `<li class="${i <= current ? "done" : ""}">${s}</li>`)
    .join("");
  return `
    <div class="panel">
      <div class="toolbar">
        <strong>Order #${escapeHTML(order.id)}</strong>
        <span class="badge">${escapeHTML(order.status)}</span>
        <span class="price">${money(order.total)}</span>
      </div>
      <ul class="progress">${progress}</ul>
    </div>`;
}

// Favorites page: drinks the user has saved.
function pageFavorites() {
  const ids = favorites();
  const items = ids.map((id) => getMenuItem(id)).filter(Boolean);
  if (items.length === 0) {
    return `<h2 class="section-title">Favorites</h2>
      <div class="empty">No favorites yet. Tap "Save" on any drink.</div>`;
  }
  return `<h2 class="section-title">Favorites</h2><div class="grid">${items
    .map(productCard)
    .join("")}</div>`;
}

// Reviews page: list of reviews and a form to add one.
function pageReviews() {
  const list = reviews();
  const items = list.length
    ? list
        .map(
          (r) => `
          <div class="review-card">
            <span class="stars" aria-label="${r.rating} out of 5">${stars(r.rating)}</span>
            <p>${escapeHTML(r.text)}</p>
            <small>${escapeHTML(r.name)}</small>
          </div>`
        )
        .join("")
    : `<div class="empty">No reviews yet.</div>`;
  const form = currentUser()
    ? `<form id="review-form" class="panel">
        <label>Rating
          <select name="rating">
            <option value="5">5</option><option value="4">4</option>
            <option value="3">3</option><option value="2">2</option>
            <option value="1">1</option>
          </select>
        </label>
        <label>Your review <textarea name="text" required></textarea></label>
        <button type="submit" class="btn">Submit review</button>
      </form>`
    : `<p class="empty">Please <a href="#/login">log in</a> to write a review.</p>`;
  return `<h2 class="section-title">Reviews</h2>${items}${form}`;
}

// Login page.
function pageLogin() {
  return `
    <h2 class="section-title">Login</h2>
    <form id="login-form" class="panel">
      <label>Email <input name="email" type="email" required></label>
      <label>Password <input name="password" type="password" required></label>
      <button type="submit" class="btn">Login</button>
      <p>No account? <a href="#/signup">Sign up</a></p>
    </form>`;
}

// Signup page.
function pageSignup() {
  return `
    <h2 class="section-title">Sign up</h2>
    <form id="signup-form" class="panel">
      <label>Name <input name="name" required></label>
      <label>Email <input name="email" type="email" required></label>
      <label>Password <input name="password" type="password" required></label>
      <button type="submit" class="btn">Create account</button>
      <p>Already a member? <a href="#/login">Login</a></p>
    </form>`;
}

// Admin page: simple sales stats and order status controls.
function pageAdmin() {
  const all = orders();
  const revenue = all.reduce((sum, o) => sum + o.total, 0);
  const customers = users().length;
  return `
    <h2 class="section-title">Admin</h2>
    <div class="stats">
      <div class="stat"><span class="num">${all.length}</span><span class="label">Orders</span></div>
      <div class="stat"><span class="num">${money(revenue)}</span><span class="label">Revenue</span></div>
      <div class="stat"><span class="num">${customers}</span><span class="label">Customers</span></div>
    </div>
    ${all.length ? all.map(orderCard).join("") : `<div class="empty">No orders yet.</div>`}`;
}

// Shown on pages that need a logged-in user.
function needLogin(what) {
  return `<div class="empty">Please <a href="#/login">log in</a> to ${what}.</div>`;
}

// Simple hash router: picks the page renderer for the current URL.
const routes = {
  "": pageHome,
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

function router() {
  const name = (location.hash || "#/").replace("#/", "");
  const render = routes[name] || pageHome;
  const app = document.getElementById("app");
  if (app) app.innerHTML = render();
  renderAuthArea();
  updateCartBadge();
  bindPage(name);
}

// Attaches event handlers after a page has been rendered.
function bindPage(name) {
  if (name === "menu") {
    draw();
    document.getElementById("search").addEventListener("input", draw);
    document.getElementById("sort").addEventListener("change", draw);
    document.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        draw();
      });
    });
  }

  if (name === "cart" || name === "checkout") {
    document.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateQty(Number(btn.dataset.id), Number(btn.dataset.delta));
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

  if (name === "checkout") {
    const form = document.getElementById("checkout-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        const order = placeOrder(data);
        if (!order) {
          toast("Please log in to place an order");
          location.hash = "#/login";
          return;
        }
        updateCartBadge();
        toast("Order placed: " + money(order.total));
        location.hash = "#/orders";
      });
    }
  }

  if (name === "reviews") {
    const form = document.getElementById("review-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        addReview({ rating: Number(data.rating), text: data.text });
        toast("Thanks for your review!");
        router();
      });
    }
  }

  if (name === "login") {
    const form = document.getElementById("login-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        const ok = login(data.email, data.password);
        if (ok) {
          toast("Welcome back!");
          location.hash = "#/menu";
        } else {
          toast("Wrong email or password");
        }
      });
    }
  }

  if (name === "signup") {
    const form = document.getElementById("signup-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        const ok = signup(data.name, data.email, data.password);
        if (ok) {
          toast("Account created");
          location.hash = "#/menu";
        } else {
          toast("That email is already registered");
        }
      });
    }
  }

  bindCardButtons();
}

// Fills the menu grid based on the search, sort and active category.
function draw() {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;
  const search = document.getElementById("search").value.trim().toLowerCase();
  const sort = document.getElementById("sort").value;
  const active = document.querySelector(".chip.active");
  const cat = active ? active.dataset.cat : "All";

  let list = MENU_ITEMS.filter((item) => {
    const matchesCat = cat === "All" || item.category === cat;
    const matchesText =
      item.name.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search);
    return matchesCat && matchesText;
  });

  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);

  grid.innerHTML = list.length
    ? list.map(productCard).join("")
    : `<div class="empty">No drinks match your search.</div>`;
  bindCardButtons();
}

// Wires the "Add to cart" and "Save" buttons on product cards.
function bindCardButtons() {
  document.querySelectorAll(".add-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToCart(Number(btn.dataset.id));
      updateCartBadge();
      toast("Added to cart");
    });
  });
  document.querySelectorAll(".fav").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleFavorite(Number(btn.dataset.id));
      router();
    });
  });
}

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", router);