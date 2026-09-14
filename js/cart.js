
(function () {
  const STORAGE_KEY = "flCart";

  function getCart() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  function persist(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    renderCartCount();
    renderCartDropdown();
  }

  function addItem(item, qty) {
    qty = qty || 1;
    const cart = getCart();
    const existing = cart.find((c) => c.id === item.id);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image || "images/hero-food",
        qty: qty,
      });
    }

    persist(cart);
    showToast(`Added ${qty} × ${item.name} to cart`);
    openDropdown();
  }

  function removeItem(id) {
    const cart = getCart().filter((c) => c.id !== id);
    persist(cart);
  }

  function changeQty(id, delta) {
    const cart = getCart();
    const item = cart.find((c) => c.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      removeItem(id);
      return;
    }
    persist(cart);
  }

  function clearCart() {
    persist([]);
  }

  function getTotal(cart) {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function getCount(cart) {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function renderCartCount() {
    const count = getCount(getCart());
    document.querySelectorAll(".cart-count").forEach((el) => {
      el.textContent = count;
      el.style.display = count > 0 ? "flex" : "none";
    });
  }

  function renderCartDropdown() {
    const dropdown = document.getElementById("cartDropdown");
    if (!dropdown) return;

    const cart = getCart();

    if (!cart.length) {
      dropdown.innerHTML = `
        <div class="cart-empty">
          <i class="fa-solid fa-cart-shopping"></i>
          <p>Your cart is empty</p>
          <a href="menu.html" class="cart-empty-btn">Browse Menu</a>
        </div>
      `;
      return;
    }

    const itemsHtml = cart
      .map(
        (item) => `
        <div class="cart-item" data-id="${item.id}">
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-info">
            <h6>${item.name}</h6>
            <span class="cart-item-price">${item.price} EGP</span>
            <div class="cart-item-qty">
              <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}">-</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
            </div>
          </div>
          <button type="button" class="cart-item-remove" data-action="remove" data-id="${item.id}" aria-label="Remove item">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      `
      )
      .join("");

    dropdown.innerHTML = `
      <div class="cart-dropdown-header">
        <h5>Your Cart</h5>
        <button type="button" class="cart-clear" id="cartClearBtn">Clear all</button>
      </div>
      <div class="cart-items-list">${itemsHtml}</div>
      <div class="cart-dropdown-footer">
        <div class="cart-total-row">
          <span>Subtotal</span>
          <strong>${getTotal(cart)} EGP</strong>
        </div>
        <button type="button" class="cart-checkout-btn" id="cartCheckoutBtn">
          Checkout <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    `;

    dropdown.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = Number(btn.dataset.id);
        const action = btn.dataset.action;
        if (action === "inc") changeQty(id, 1);
        if (action === "dec") changeQty(id, -1);
        if (action === "remove") removeItem(id);
      });
    });

    const clearBtn = document.getElementById("cartClearBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        clearCart();
      });
    }

    const checkoutBtn = document.getElementById("cartCheckoutBtn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        showToast("Thanks! We'll contact you shortly to confirm your order.");
        clearCart();
        closeDropdown();
      });
    }
  }

  function openDropdown() {
    const dropdown = document.getElementById("cartDropdown");
    if (dropdown) dropdown.classList.add("show");
  }

  function closeDropdown() {
    const dropdown = document.getElementById("cartDropdown");
    if (dropdown) dropdown.classList.remove("show");
  }

  function toggleDropdown(e) {
    e.stopPropagation();
    const dropdown = document.getElementById("cartDropdown");
    if (dropdown) dropdown.classList.toggle("show");
  }

  function showToast(message) {
    let toast = document.getElementById("flToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "flToast";
      toast.className = "fl-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._flTimer);
    toast._flTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderCartCount();
    renderCartDropdown();

    const cartBtn = document.getElementById("cartBtn");
    if (cartBtn) cartBtn.addEventListener("click", toggleDropdown);

    document.addEventListener("click", (e) => {
      const dropdown = document.getElementById("cartDropdown");
      const btn = document.getElementById("cartBtn");
      if (!dropdown) return;
      if (dropdown.contains(e.target) || (btn && btn.contains(e.target))) return;
      dropdown.classList.remove("show");
    });
  });

  window.FLCart = {
    addItem,
    removeItem,
    changeQty,
    clearCart,
    getCart,
  };
})();
