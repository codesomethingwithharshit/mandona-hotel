function renderCartPage() {
  const container = document.getElementById('cartPageContent');
  const emptyEl = document.getElementById('cartEmpty');
  const fullEl = document.getElementById('cartFull');
  const summaryEl = document.getElementById('cartSummary');

  if (!container) return;
  loadCart();
  updateCartBadge();

  if (cart.length === 0) {
    if (emptyEl) emptyEl.style.display = 'block';
    if (fullEl) fullEl.style.display = 'none';
    if (summaryEl) summaryEl.style.display = 'none';
    return;
  }

  if (emptyEl) emptyEl.style.display = 'none';
  if (fullEl) fullEl.style.display = 'block';
  if (summaryEl) summaryEl.style.display = 'block';

  const itemsContainer = document.getElementById('cartPageItems');
  itemsContainer.innerHTML = cart.map(item => `
    <div class="cart-page-item">
      <div class="cart-page-item-left">
        <div class="cart-page-item-info">
          <h4>${item.name}</h4>
          <span class="cart-page-item-price">₹${item.price}</span>
        </div>
      </div>
      <div class="cart-page-item-right">
        <div class="cart-item-qty">
          <button onclick="updateQtyCart(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQtyCart(${item.id}, 1)">+</button>
        </div>
        <div class="cart-page-item-total">₹${item.price * item.qty}</div>
        <button class="cart-page-remove" onclick="removeFromCartPage(${item.id})"><i class="fas fa-trash-alt"></i></button>
      </div>
    </div>
  `).join('');

  const { subtotal, total } = getCartTotal();
  document.getElementById('cartPageSubtotal').textContent = `₹${subtotal}`;
  document.getElementById('cartPageTotal').textContent = `₹${total}`;
}

function updateQtyCart(id, delta) {
  updateQty(id, delta);
  renderCartPage();
}

function removeFromCartPage(id) {
  removeFromCart(id);
  renderCartPage();
}

function placeOrderFromCart() {
  const name = document.getElementById('cartName')?.value.trim();
  const phone = document.getElementById('cartPhone')?.value.trim();
  const address = document.getElementById('cartAddress')?.value.trim();

  if (!name || !phone || !address) {
    showToast('Please fill in name, phone, and address.', 'fa-exclamation-circle');
    return;
  }
  if (cart.length === 0) {
    showToast('Your cart is empty.', 'fa-exclamation-circle');
    return;
  }

  const { total } = getCartTotal();
  const itemsSummary = cart.map(i => `${i.name} × ${i.qty}`).join(', ');
  const notes = document.getElementById('cartNotes')?.value || '';

  showToast(`Order placed! Total: ₹${total}.`, 'fa-check-circle');

  const msg = encodeURIComponent(
    `Hi Mandonas! I'd like to order:\n${itemsSummary}\n\nTotal: ₹${total}\nName: ${name}\nPhone: ${phone}\nAddress: ${address}${notes ? `\nNotes: ${notes}` : ''}`
  );
  window.open(`https://wa.me/919XXXXXXXXX?text=${msg}`, '_blank');

  clearCart();
  renderCartPage();
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('cartPageContent')) renderCartPage();
});
