// Helpers

function money(value) {
  return "$" + Number(value).toFixed(2);
}

function escapeHTML(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stars(rating) {
  const full = Math.round(Number(rating) || 0);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function toast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => el.classList.remove("show"), 2200);
}

function updateCartBadge() {
  const el = document.getElementById("cart-count");
  if (!el) return;
  const count = cart().reduce((sum, line) => sum + line.qty, 0);
  el.textContent = count;
}

function renderAuthArea() {
  const area = document.getElementById("auth-area");
  if (!area) return;
  const user = currentUser();
  if (!user) {
    area.innerHTML = '<a class="btn btn-small" href="#/login">Login</a>';
    return;
  }
  area.innerHTML =
    `<span class="points">${escapeHTML(user.name)} · ${getPoints()} pts</span>` +
    ' <button id="logout-btn" class="btn btn-small btn-ghost">Logout</button>';
  document.getElementById("logout-btn").addEventListener("click", () => {
    logout();
    toast("Logged out");
    renderAuthArea();
    updateCartBadge();
    router();
  });
}

// Page renderers

function pageHome() {
  const featured = menu.slice(0, 3).map(productCard).join("");
  return `
    <section class="hero">
      <h1>Brewed fresh, every day</h1>
      <p>Hand-crafted coffee made with locally roasted beans.</p>
      <a class="btn" href="#/menu">Order now</a>
    </section>
    <h2 class="section-title">Popular right now</h2>
    <div class="grid">${featured}</div>
  `;
}

function productCard(item) {
  const fav = favorites().includes(item.id);
  return `
    <article class="card">
      <img class="card-img" src="${item.image}" alt="${escapeHTML(item.imageAlt || item.name)}" width="400" height="300" loading="lazy" decoding="async">
      <div class="card-body">
        <div class="card-meta">
          <span class="badge">${escapeHTML(item.category)}</span>
          <button class="fav-btn ${fav ? "active" : ""}" data-fav="${item.id}" aria-label="Toggle favorite">${fav ? "♥" : "♡"}</button>
        </div>
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.description)}</p>
        <div class="card-actions">
          <span class="price">${money(item.price)}</span>
          <button class="btn btn-small" data-add="${item.id}">Add to cart</button>
        </div>
      </div>
    </article>
  `;
}

function pageMenu() {
  return `
    <h2 class="section-title">Our Menu</h2>
    <div class="toolbar filters">
      <button class="chip active" data-cat="all">All</button>
      <button class="chip" data-cat="Hot Coffee">Hot Coffee</button>
      <button class="chip" data-cat="Iced Coffee">Iced Coffee</button>
      <button class="chip" data-cat="Specialty">Specialty</button>
    </div>
    <div class="toolbar">
      <input id="search" class="search" type="search" placeholder="Search coffee...">
      <select id="sort" class="sort">
        <option value="default">Sort: Default</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
      </select>
    </div>
    <div id="menu-grid" class="grid">${menu.map(productCard).join("")}</div>
  `;
}

function pageCart() {
  const lines = cart();
  if (!lines.length) {
    return `
      <h2 class="section-title">Your Cart</h2>
      <div class="empty">Your cart is empty. <a href="#/menu">Browse the menu</a>.</div>
    `;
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
          <img class="cart-img" src="${item.image}" alt="${escapeHTML(item.imageAlt || item.name)}" width="80" height="60" loading="lazy" decoding="async">
          <div class="cart-info">
            <strong>${escapeHTML(item.name)}</strong>
            <span>${money(item.price)} each</span>
          </div>
          <div class="qty">
            <button class="btn btn-small btn-ghost" data-qty="${item.id}" data-delta="-1">−</button>
            <span>${line.qty}</span>
            <button class="btn btn-small btn-ghost" data-qty="${item.id}" data-delta="1">+</button>
          </div>
          <span class="price">${money(lineTotal)}</span>
        </div>
      `;
    })
    .join("");
  return `
    <h2 class="section-title">Your Cart</h2>
    <div class="cart-list">${rows}</div>
    <div class="toolbar">
      <button id="clear-cart" class="btn btn-small btn-ghost">Clear cart</button>
      <strong>Total: ${money(total)}</strong>
      <a class="btn" href="#/checkout">Checkout</a>
    </div>
  `;
}

function pageCheckout() {
  const lines = cart();
  if (!lines.length) return pageCart();
  return `
    <h2 class="section-title">Checkout</h2>
    <form id="checkout-form" class="panel">
      <div class="form-row">
        <label>Name <input name="name" required></label>
        <label>Address <input name="address" required></label>
      </div>
      <button class="btn" type="submit">Place order</button>
    </form>
  `;
}

function pageOrders() {
  const user = currentUser();
  if (!user) return needLogin();
  const mine = orders().filter((o) => o.userId === user.id);
  if (!mine.length) {
    return `<h2 class="section-title">My Orders</h2><div class="empty">No orders yet.</div>`;
  }
  return `<h2 class="section-title">My Orders</h2>${mine.map(orderCard).join("")}`;
}

function orderCard(order) {
  return `
    <div class="panel">
      <div class="toolbar">
        <strong>Order #${escapeHTML(order.id)}</strong>
        <span class="price">${money(order.total)}</span>
      </div>
      <div class="progress">${escapeHTML(order.status)}</div>
    </div>
  `;
}

function pageFavorites() {
  const favIds = favorites();
  const items = menu.filter((item) => favIds.includes(item.id));
  if (!items.length) {
    return `<h2 class="section-title">Favorites</h2><div class="empty">No favorites yet.</div>`;
  }
  return `<h2 class="section-title">Favorites</h2><div class="grid">${items.map(productCard).join("")}</div>`;
}

function pageReviews() {
  const list = reviews()
    .map(
      (r) => `
      <div class="review-card">
        <div class="stars">${stars(r.rating)}</div>
        <p>${escapeHTML(r.text)}</p>
        <small>${escapeHTML(r.author)}</small>
      </div>`
    )
    .join("");
  const form = currentUser()
    ? `<form id="review-form" class="panel">
         <label>Rating <select name="rating"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></label>
         <label>Review <textarea name="text" required></textarea></label>
         <button class="btn" type="submit">Submit review</button>
       </form>`
    : `<div class="empty">Login to leave a review.</div>`;
  return `<h2 class="section-title">Reviews</h2>${form}${list || '<div class="empty">No reviews yet.</div>'}`;
}

function pageLogin() {
  return `
    <h2 class="section-title">Login</h2>
    <form id="login-form" class="panel">
      <label>Email <input name="email" type="email" required></label>
      <label>Password <input name="password" type="password" required></label>
      <button class="btn" type="submit">Login</button>
    </form>
    <p>New here? <a href="#/signup">Create an account</a></p>
  `;
}

function pageSignup() {
  return `
    <h2 class="section-title">Sign up</h2>
    <form id="signup-form" class="panel">
      <label>Name <input name="name" required></label>
      <label>Email <input name="email" type="email" required></label>
      <label>Password <input name="password" type="password" required></label>
      <button class="btn" type="submit">Create account</button>
    </form>
  `;
}

function pageAdmin() {
  const all = orders();
  const revenue = all.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const customers = users().length;
  const rows = all.length
    ? all.map(orderCard).join("")
    : '<div class="empty">No orders yet.</div>';
  return `
    <h2 class="section-title">Admin</h2>
    <div class="stats">
      <div class="stat"><span class="num">${all.length}</span><span class="label">Orders</span></div>
      <div class="stat"><span class="num">${money(revenue)}</span><span class="label">Revenue</span></div>
      <div class="stat"><span class="num">${customers}</span><span class="label">Customers</span></div>
    </div>
    ${rows}
  `;
}

function needLogin() {
  return `<div class="empty">Please <a href="#/login">login</a> first.</div>`;
}

// Router

function router() {
  updateCartBadge();
  renderAuthArea();
  const app = document.getElementById("app");
  const route = (location.hash || "#/").replace(/^#/, "");
  const pages = {
    "/": pageHome,
    "/menu": pageMenu,
    "/cart": pageCart,
    "/checkout": pageCheckout,
    "/orders": pageOrders,
    "/favorites": pageFavorites,
    "/reviews": pageReviews,
    "/login": pageLogin,
    "/signup": pageSignup,
    "/admin": pageAdmin
  };
  const render = pages[route] || pageHome;
  app.innerHTML = render();
  bindPage(route);
}

// Event binding

function bindPage(route) {
  bindCardButtons();

  if (route === "/menu") {
    const search = document.getElementById("search");
    const sort = document.getElementById("sort");
    let category = "all";

    const draw = () => {
      const term = search.value.trim().toLowerCase();
      let list = menu.filter(
        (item) =>
          (category === "all" || item.category === category) &&
          item.name.toLowerCase().includes(term)
      );
      if (sort.value === "low") list = list.slice().sort((a, b) => a.price - b.price);
      if (sort.value === "high") list = list.slice().sort((a, b) => b.price - a.price);
      const grid = document.getElementById("menu-grid");
      grid.innerHTML = list.length
        ? list.map(productCard).join("")
        : '<div class="empty">No coffee matches your search.</div>';
      bindCardButtons();
    };

    document.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        category = chip.dataset.cat;
        document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        draw();
      });
    });
    search.addEventListener("input", draw);
    sort.addEventListener("change", draw);
  }

  if (route === "/cart") {
    document.querySelectorAll("[data-qty]").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateQty(Number(btn.dataset.qty), Number(btn.dataset.delta));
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

  if (route === "/checkout") {
    const form = document.getElementById("checkout-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const result = placeOrder({
          name: data.get("name"),
          address: data.get("address")
        });
        if (result && result.error) {
          toast(result.error);
          return;
        }
        updateCartBadge();
        toast("Order placed!");
        location.hash = "#/orders";
      });
    }
  }

  if (route === "/favorites") {
    bindCardButtons();
  }

  if (route === "/reviews") {
    const form = document.getElementById("review-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = new FormData(form);
        addReview({
          rating: Number(data.get("rating")),
          text: data.get("text")
        });
        toast("Thanks for your review!");
        router();
      });
    }
  }

  if (route === "/login") {
    const form = document.getElementById("login-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const result = login(data.get("email"), data.get("password"));
      if (result && result.error) {
        toast(result.error);
        return;
      }
      toast("Welcome back!");
      location.hash = "#/";
    });
  }

  if (route === "/signup") {
    const form = document.getElementById("signup-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const result = signup(data.get("name"), data.get("email"), data.get("password"));
      if (result && result.error) {
        toast(result.error);
        return;
      }
      toast("Account created!");
      location.hash = "#/";
    });
  }

  if (route === "/admin") {
    document.querySelectorAll("[data-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateOrderStatus(btn.dataset.order, btn.dataset.status);
        router();
      });
    });
  }
}

function bindCardButtons() {
  document.querySelectorAll("[data-add]").forEach((btn) => {
    btn.onclick = () => {
      addToCart(Number(btn.dataset.add), 1);
      updateCartBadge();
      toast("Added to cart");
    };
  });
  document.querySelectorAll("[data-fav]").forEach((btn) => {
    btn.onclick = () => {
      toggleFavorite(Number(btn.dataset.fav));
      router();
    };
  });
}

window.addEventListener("hashchange", router);
document.addEventListener("DOMContentLoaded", router);