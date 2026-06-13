// Order page: render sidebar cart, place order, override menu item rendering

function placeOrder() {
  const name = document.getElementById('customerName')?.value.trim();
  const phone = document.getElementById('customerPhone')?.value.trim();
  const address = document.getElementById('customerAddress')?.value.trim();

  if (!name || !phone || !address) {
    showToast('Please fill in all required fields.', 'fa-exclamation-circle');
    return;
  }

  if (cart.length === 0) {
    showToast('Your cart is empty. Add items before ordering.', 'fa-exclamation-circle');
    return;
  }

  const { total } = getCartTotal();
  const itemsSummary = cart.map(i => `${i.name} × ${i.qty}`).join(', ');
  const notes = document.getElementById('orderNotes')?.value || '';

  showToast(`Order placed! Total: ₹${total}. We'll contact you shortly.`, 'fa-check-circle');

  const message = encodeURIComponent(
    `Hi Mandonas! I'd like to order:\n${itemsSummary}\n\nTotal: ₹${total}\nName: ${name}\nPhone: ${phone}\nAddress: ${address}${notes ? `\nNotes: ${notes}` : ''}`
  );
  window.open(`https://wa.me/917618666100?text=${message}`, '_blank');

  clearCart();
  ['customerName','customerPhone','customerAddress','orderNotes'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  updateCartBadge();
  renderCartUI();
  if (document.getElementById('orderItems')) {
    renderMenuItems(menuData, 'orderItems');
    setupMenuFiltering('orderCategories', 'orderItems');
  }
});
