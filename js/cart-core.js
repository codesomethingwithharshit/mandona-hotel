// Shared cart state & functions — persisted via localStorage
let cart = [];
const DELIVERY_FEE = 50;
const CART_KEY = 'mandonas_cart';

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function loadCart() {
  try {
    const saved = localStorage.getItem(CART_KEY);
    cart = saved ? JSON.parse(saved) : [];
  } catch { cart = []; }
}

function updateCartBadge() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'inline-flex' : 'none';
  });
}

function addToCart(id, name, price) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, qty: 1 });
  }
  saveCart();
  renderCartUI();
  showToast(`${name} added to cart!`, 'fa-check-circle');
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCartUI();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  saveCart();
  renderCartUI();
}

function getCartTotal() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { subtotal, total: subtotal + (subtotal > 0 ? DELIVERY_FEE : 0) };
}

function clearCart() {
  cart = [];
  saveCart();
  renderCartUI();
}

// Renders the sidebar cart (on order.html) — no-op on other pages
function renderCartUI() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartSummaryEl = document.getElementById('cartSummary');
  if (!cartItemsEl) return;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="icon"><i class="fas fa-shopping-bag"></i></div>
        <p>Your cart is empty</p>
        <p style="font-size:0.82rem;">Add items from the menu to get started.</p>
      </div>
    `;
    if (cartSummaryEl) cartSummaryEl.style.display = 'none';
    return;
  }

  if (cartSummaryEl) cartSummaryEl.style.display = 'block';

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>₹${item.price} × ${item.qty}</p>
      </div>
      <div class="cart-item-qty">
        <button onclick="updateQty(${item.id}, -1)">−</button>
        <span>${item.qty}</span>
        <button onclick="updateQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join('');

  const { subtotal, total } = getCartTotal();
  const subEl = document.getElementById('cartSubtotal');
  const totalEl = document.getElementById('cartTotal');
  if (subEl) subEl.textContent = `₹${subtotal}`;
  if (totalEl) totalEl.textContent = `₹${total}`;
}

document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  updateCartBadge();
});
