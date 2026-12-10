// ===== Helpers =====
function money(n) {
  return "Rs. " + Number(n || 0).toFixed(2);
}

// Escape user text so it is safe inside HTML. Only converts characters.
function escapeHTML(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stars(n) {
  const v = Math.round(Number(n) || 0);
  return "★".repeat(v) + "☆".repeat(5 - v);
}

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => t.classList.remove("show"), 2200);
}

function updateCartBadge() {
  const count = cart().reduce((sum, i) => sum + i.qty, 0);
  document.getElementById("cart-count").textContent = count;
}

function renderAuthArea() {
  const area = document.getElementById("auth-area");
  const user = currentUser();
  if (user) {
    area.innerHTML =
      `<span class="hello">Hi, ${escapeHTML(user.name)} (${getPoints(user.email)} pts)</span>
       <button id="logout-btn" class="btn btn-small">Logout</button>`;
    document.getElementById("logout-btn").addEventListener("click", () => {
      logout();
      toast("Logged out");
      renderAuthArea();
      updateCartBadge();
      router();
    });
  } else {
    area.innerHTML = `<a href="index.html#/login" class="btn btn-small">Login</a>`;
  }
}

// ===== Pages =====
function pageHome() {
  const featured = menu.slice(0, 6);
  return `
    <section class="hero">
      <div>
        <h1>Freshly brewed, every day.</h1>
        <p>Hot and iced coffee, teas, bakery and sandwiches. Order online and track your drink live.</p>
        <a href="index.html#/menu" class="btn">Order now</a>
      </div>
    </section>
    <h2 class="section-title">Popular picks</h2>
    <div class="grid">${featured.map(productCard).join("")}</div>
  `;
}

function productCard(item) {
  const fav = favorites().includes(item.id);
  return `
    <article class="card">
      <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy" />
      <div class="card-body">
        <span class="badge">${escapeHTML(item.category)}</span>
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.description)}</p>
        <div class="card-meta">
          <span class="price">${money(item.price)}</span>
        </div>
        <div class="card-actions">
          <button class="fav-btn" data-id="${item.id}" title="Favorite">${fav ? "♥" : "♡"}</button>
          <button class="btn btn-small add-btn" data-id="${item.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}

function pageMenu() {
  const cats = ["All", ...new Set(menu.map((m) => m.category))];
  return `
    <h2 class="section-title">Our Menu</h2>
    <div class="toolbar">
      <input id="search" class="search" type="search" placeholder="Search drinks..." />
      <select id="sort" class="sort">
        <option value="">Sort: default</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="name">Name A-Z</option>
      </select>
    </div>
    <div class="filters">
      ${cats.map((c, i) => `<button class="chip${i === 0 ? " active" : ""}" data-cat="${escapeHTML(c)}">${escapeHTML(c)}</button>`).join("")}
    </div>
    <div id="menu-grid" class="grid" style="margin-top:22px">${menu.map(productCard).join("")}</div>
  `;
}

function pageCart() {
  const items = cart();
  if (!items.length) {
    return `<div class="empty">Your cart is empty. <a href="index.html#/menu">Browse the menu</a>.</div>`;
  }
  let total = 0;
  const rows = items.map((i) => {
    const item = getMenuItem(i.id);
    if (!item) return "";
    const line = item.price * i.qty;
    total += line;
    return `
      <tr>
        <td>${escapeHTML(item.name)}</td>
        <td>${money(item.price)}</td>
        <td class="qty">
          <button class="btn-small qty-btn" data-id="${item.id}" data-d="-1">-</button>
          ${i.qty}
          <button class="btn-small qty-btn" data-id="${item.id}" data-d="1">+</button>
        </td>
        <td>${money(line)}</td>
      </tr>`;
  });
  return `
    <h2 class="section-title">Your Cart</h2>
    <table>
      <thead><tr><th>Item</th><th>Price</th><th>Qty</th><th>Total</th></tr></thead>
      <tbody>${rows.join("")}</tbody>
    </table>
    <div class="toolbar" style="margin-top:20px">
      <button id="clear-cart" class="btn btn-ghost">Clear cart</button>
      <strong>Total: ${money(total)}</strong>
      <a href="index.html#/checkout" class="btn">Checkout</a>
    </div>`;
}

function pageCheckout() {
  const items = cart();
  if (!items.length) return pageCart();
  const user = currentUser();
  return `
    <h2 class="section-title">Checkout</h2>
    <form id="checkout-form" class="panel">
      <div class="form-row">
        <label>Name <input name="name" required value="${escapeHTML(user ? user.name : "")}" /></label>
        <label>Phone <input name="phone" required /></label>
        <label>Order type
          <select name="type">
            <option value="pickup">Pickup</option>
            <option value="dine-in">Dine-in</option>
            <option value="delivery">Delivery</option>
          </select>
        </label>
        <label>Note <textarea name="note" rows="2"></textarea></label>
      </div>
      <button class="btn" type="submit">Place order</button>
    </form>`;
}

function pageOrders() {
  const user = currentUser();
  if (!user) return needLogin("your orders");
  const mine = orders().filter((o) => o.userEmail === user.email);
  if (!mine.length) return `<div class="empty">No orders yet.</div>`;
  return `<h2 class="section-title">My Orders</h2>${mine.map(orderCard).join("")}`;
}

function orderCard(o) {
  const steps = ["Received", "Preparing", "Ready", "Completed"];
  const idx = Math.max(0, steps.indexOf(o.status));
  const pct = Math.round(((idx + 1) / steps.length) * 100);
  return `
    <div class="panel" style="margin-bottom:16px">
      <div class="toolbar">
        <strong>#${escapeHTML(o.id)}</strong>
        <span class="status ${escapeHTML(o.status.toLowerCase())}">${escapeHTML(o.status)}</span>
        <span>${money(o.total)}</span>
      </div>
      <div class="progress"><span style="width:${pct}%"></span></div>
      <small>${steps.map((s, i) => (i <= idx ? "● " : "○ ") + s).join("  ")}</small>
    </div>`;
}

function pageFavorites() {
  const favIds = favorites();
  const items = menu.filter((m) => favIds.includes(m.id));
  if (!items.length) return `<div class="empty">No favorites yet. Tap ♡ on any drink.</div>`;
  return `<h2 class="section-title">Favorites</h2><div class="grid">${items.map(productCard).join("")}</div>`;
}

function pageReviews() {
  const list = reviews();
  const user = currentUser();
  const form = user
    ? `<form id="review-form" class="panel" style="margin-bottom:24px">
         <label>Rating
           <select name="rating">
             <option value="5">5 - Loved it</option>
             <option value="4">4 - Good</option>
             <option value="3">3 - Okay</option>
             <option value="2">2 - Poor</option>
             <option value="1">1 - Bad</option>
           </select>
         </label>
         <label>Comment <textarea name="comment" rows="3" required></textarea></label>
         <button class="btn" type="submit">Submit review</button>
       </form>`
    : `<p><a href="index.html#/login">Login</a> to write a review.</p>`;
  const items = list.length
    ? list.map((r) => `
        <div class="review-card" style="margin-bottom:14px">
          <header><strong>${escapeHTML(r.name)}</strong> <span class="stars">${stars(r.rating)}</span></header>
          <p>${escapeHTML(r.text)}</p>
        </div>`).join("")
    : `<div class="empty">No reviews yet.</div>`;
  return `<h2 class="section-title">Reviews</h2>${form}${items}`;
}

function pageLogin() {
  return `
    <h2 class="section-title">Login</h2>
    <form id="login-form" class="panel" style="max-width:420px">
      <label>Email <input type="email" name="email" required /></label>
      <label>Password <input type="password" name="password" required /></label>
      <button class="btn" type="submit">Login</button>
    </form>
    <p style="margin-top:14px">New here? <a href="index.html#/signup">Create an account</a></p>`;
}

function pageSignup() {
  return `
    <h2 class="section-title">Sign up</h2>
    <form id="signup-form" class="panel" style="max-width:420px">
      <label>Name <input name="name" required /></label>
      <label>Email <input type="email" name="email" required /></label>
      <label>Password <input type="password" name="password" minlength="4" required /></label>
      <button class="btn" type="submit">Create account</button>
    </form>`;
}

function pageAdmin() {
  const all = orders();
  const revenue = all.reduce((s, o) => s + Number(o.total || 0), 0);
  const userCount = users().length;
  const rows = all.length
    ? all.map((o) => `
        <tr>
          <td>${escapeHTML(o.id)}</td>
          <td>${escapeHTML(o.name)}</td>
          <td>${money(o.total)}</td>
          <td>
            <select class="status-select" data-id="${escapeHTML(o.id)}">
              ${["Received", "Preparing", "Ready", "Completed"]
                .map((s) => `<option ${s === o.status ? "selected" : ""}>${s}</option>`).join("")}
            </select>
          </td>
        </tr>`).join("")
    : `<tr><td colspan="4" class="empty">No orders yet.</td></tr>`;
  return `
    <h2 class="section-title">Admin Panel</h2>
    <div class="stats">
      <div class="stat"><div class="num">${all.length}</div><div class="label">Orders</div></div>
      <div class="stat"><div class="num">${money(revenue)}</div><div class="label">Revenue</div></div>
      <div class="stat"><div class="num">${userCount}</div><div class="label">Users</div></div>
    </div>
    <table>
      <thead><tr><th>ID</th><th>Name</th><th>Total</th><th>Status</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
}

function needLogin(what) {
  return `<div class="empty">Please <a href="index.html#/login">login</a> to see ${escapeHTML(what)}.</div>`;
}

// ===== Router =====
function router() {
  const hash = (location.hash || "#/").replace("#", "");
  const app = document.getElementById("app");
  const [path] = hash.split("?");
  const routes = {
    "/": pageHome,
    "/menu": pageMenu,
    "/cart": pageCart,
    "/checkout": pageCheckout,
    "/orders": pageOrders,
    "/favorites": pageFavorites,
    "/reviews": pageReviews,
    "/login": pageLogin,
    "/signup": pageSignup,
    "/admin": pageAdmin,
  };
  const render = routes[path] || pageHome;
  app.innerHTML = render();
  updateCartBadge();
  renderAuthArea();
  bindPage(path);
  window.scrollTo(0, 0);
}

// ===== Page events =====
function bindPage(path) {
  // Global: add to cart and favorite buttons (works on any page with cards)
  document.querySelectorAll(".add-btn").forEach((b) =>
    b.addEventListener("click", () => {
      addToCart(Number(b.dataset.id));
      updateCartBadge();
      toast("Added to cart");
    })
  );
  document.querySelectorAll(".fav-btn").forEach((b) =>
    b.addEventListener("click", () => {
      toggleFavorite(Number(b.dataset.id));
      router();
    })
  );

  if (path === "/menu") {
    const grid = document.getElementById("menu-grid");
    const search = document.getElementById("search");
    const sort = document.getElementById("sort");
    let activeCat = "All";

    const draw = () => {
      let list = menu.slice();
      if (activeCat !== "All") list = list.filter((m) => m.category === activeCat);
      const q = search.value.trim().toLowerCase();
      if (q) list = list.filter((m) => m.name.toLowerCase().includes(q));
      if (sort.value === "price-asc") list.sort((a, b) => a.price - b.price);
      if (sort.value === "price-desc") list.sort((a, b) => b.price - a.price);
      if (sort.value === "name") list.sort((a, b) => a.name.localeCompare(b.name));
      grid.innerHTML = list.length
        ? list.map(productCard).join("")
        : `<div class="empty">No drinks match your search.</div>`;
      bindCardButtons();
    };

    search.addEventListener("input", draw);
    sort.addEventListener("change", draw);
    document.querySelectorAll(".chip").forEach((c) =>
      c.addEventListener("click", () => {
        activeCat = c.dataset.cat;
        document.querySelectorAll(".chip").forEach((x) => x.classList.toggle("active", x === c));
        draw();
      })
    );
  }

  if (path === "/cart") {
    document.querySelectorAll(".qty-btn").forEach((b) =>
      b.addEventListener("click", () => {
        updateQty(Number(b.dataset.id), Number(b.dataset.d));
        router();
      })
    );
    const clear = document.getElementById("clear-cart");
    if (clear) clear.addEventListener("click", () => {
      clearCart();
      toast("Cart cleared");
      router();
    });
  }

  if (path === "/checkout") {
    const form = document.getElementById("checkout-form");
    if (form) form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const order = placeOrder({
        name: fd.get("name"),
        phone: fd.get("phone"),
        type: fd.get("type"),
        note: fd.get("note"),
      });
      if (!order) {
        toast("Your cart is empty");
        return;
      }
      updateCartBadge();
      toast("Order placed! #" + order.id);
      location.hash = "#/orders";
    });
  }

  if (path === "/reviews") {
    const form = document.getElementById("review-form");
    if (form) form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      addReview(fd.get("rating"), fd.get("comment"));
      toast("Thanks for your review!");
      router();
    });
  }

  if (path === "/login") {
    document.getElementById("login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const user = login(fd.get("email"), fd.get("password"));
      if (!user) return toast("Wrong email or password");
      toast("Welcome back!");
      location.hash = "#/menu";
    });
  }

  if (path === "/signup") {
    document.getElementById("signup-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = signup(fd.get("name"), fd.get("email"), fd.get("password"));
      if (res.error) return toast(res.error);
      toast("Account created!");
      location.hash = "#/menu";
    });
  }

  if (path === "/admin") {
    document.querySelectorAll(".status-select").forEach((s) =>
      s.addEventListener("change", () => {
        updateOrderStatus(s.dataset.id, s.value);
        toast("Status updated");
      })
    );
  }
}

// Re-attach add and favorite buttons after the menu grid is redrawn
function bindCardButtons() {
  document.querySelectorAll(".add-btn").forEach((b) =>
    b.addEventListener("click", () => {
      addToCart(Number(b.dataset.id));
      updateCartBadge();
      toast("Added to cart");
    })
  );
  document.querySelectorAll(".fav-btn").forEach((b) =>
    b.addEventListener("click", () => {
      toggleFavorite(Number(b.dataset.id));
      router();
    })
  );
}

// ===== Boot =====
window.addEventListener("hashchange", router);
document.addEventListener("DOMContentLoaded", router);
if (document.readyState !== "loading") router();