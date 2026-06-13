const menuData = [
  { id: 1, name: 'Paneer Tikka', desc: 'Smoky grilled cottage cheese marinated in aromatic spices.', price: 280, cat: 'starters', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300' },
  { id: 2, name: 'Chicken Tikka', desc: 'Tender chicken pieces marinated in yogurt and spices, grilled to perfection.', price: 320, cat: 'starters', img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300' },
  { id: 3, name: 'Spring Rolls', desc: 'Crispy vegetable spring rolls served with sweet chili dip.', price: 220, cat: 'starters', img: 'https://images.unsplash.com/photo-1606525437817-0055ae15dbce?w=300' },
  { id: 4, name: 'Samosa', desc: 'Golden fried pastry filled with spiced potato and peas.', price: 180, cat: 'starters', img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300' },
  { id: 5, name: 'Butter Chicken', desc: 'Tender chicken in a rich, creamy tomato gravy.', price: 420, cat: 'main', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300' },
  { id: 6, name: 'Dal Makhani', desc: 'Slow-cooked black lentils in a creamy butter gravy.', price: 320, cat: 'main', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300' },
  { id: 7, name: 'Paneer Butter Masala', desc: 'Rich and creamy paneer curry with butter and spices.', price: 350, cat: 'main', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300' },
  { id: 8, name: 'Chicken Curry', desc: 'Traditional spiced chicken curry cooked with onion-tomato base.', price: 380, cat: 'main', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300' },
  { id: 9, name: 'Garlic Naan', desc: 'Soft oven-baked flatbread with garlic and butter.', price: 60, cat: 'breads', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300' },
  { id: 10, name: 'Butter Naan', desc: 'Soft fluffy naan brushed with melted butter.', price: 50, cat: 'breads', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300' },
  { id: 11, name: 'Tandoori Roti', desc: 'Whole wheat bread baked in tandoor.', price: 35, cat: 'breads', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300' },
  { id: 12, name: 'Veg Biryani', desc: 'Fragrant basmati rice cooked with mixed vegetables and spices.', price: 280, cat: 'rice', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300' },
  { id: 13, name: 'Chicken Biryani', desc: 'Aromatic basmati rice layered with spiced chicken and saffron.', price: 380, cat: 'rice', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300' },
  { id: 14, name: 'Jeera Rice', desc: 'Steamed basmati rice tempered with cumin seeds.', price: 180, cat: 'rice', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300' },
  { id: 15, name: 'Gulab Jamun', desc: 'Soft milk dumplings soaked in rose-flavored sugar syrup.', price: 150, cat: 'desserts', img: 'https://images.unsplash.com/photo-1668236543090-82bbe735b830?w=300' },
  { id: 16, name: 'Ice Cream', desc: 'Creamy vanilla, chocolate, or mango ice cream.', price: 120, cat: 'desserts', img: 'https://images.unsplash.com/photo-1668236543090-82bbe735b830?w=300' },
  { id: 17, name: 'Masala Chai', desc: 'Traditional Indian spiced tea with ginger and cardamom.', price: 60, cat: 'beverages', img: 'https://images.unsplash.com/photo-1563822249366-3efb23b8e0c7?w=300' },
  { id: 18, name: 'Cold Coffee', desc: 'Chilled blended coffee with cream and ice.', price: 120, cat: 'beverages', img: 'https://images.unsplash.com/photo-1563822249366-3efb23b8e0c7?w=300' },
  { id: 19, name: 'Fresh Lime Soda', desc: 'Refreshing lime soda sweet or salted.', price: 80, cat: 'beverages', img: 'https://images.unsplash.com/photo-1563822249366-3efb23b8e0c7?w=300' },
  { id: 20, name: 'Mango Lassi', desc: 'Creamy yogurt drink blended with ripe mango.', price: 110, cat: 'beverages', img: 'https://images.unsplash.com/photo-1563822249366-3efb23b8e0c7?w=300' },
  { id: 21, name: 'Fish Curry', desc: 'Tangy and spicy traditional fish curry with coconut base.', price: 450, cat: 'main', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300' },
  { id: 22, name: 'Mixed Vegetable Curry', desc: 'Assorted vegetables cooked in a mild spiced gravy.', price: 280, cat: 'main', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300' },
];

function renderMenuItems(items, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:60px 20px;color:var(--text-light);">No items found in this category.</div>';
    return;
  }

  container.innerHTML = items.map(item => `
    <div class="menu-item fade-in" onclick="addToCart(${item.id}, '${item.name.replace(/'/g, "\\'")}', ${item.price})" style="cursor:pointer;">
      <div class="menu-item-image" style="background-image:url('${item.img}')"></div>
      <div class="menu-item-info">
        <div class="menu-item-header">
          <h3>${item.name}</h3>
          <span class="price">₹${item.price}</span>
        </div>
        <p>${item.desc}</p>
        <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();addToCart(${item.id}, '${item.name.replace(/'/g, "\\'")}', ${item.price})" style="margin-top:10px;">
          <i class="fas fa-shopping-bag"></i> Add to Cart
        </button>
      </div>
    </div>
  `).join('');

  requestAnimationFrame(() => {
    document.querySelectorAll(`#${containerId} .fade-in`).forEach(el => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      observer.observe(el);
    });
  });
}

function setupMenuFiltering(categoryContainerId, itemsContainerId) {
  const container = document.getElementById(categoryContainerId);
  if (!container) return;

  const buttons = container.querySelectorAll('.menu-cat-btn');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.cat;
      const filtered = cat === 'all' ? menuData : menuData.filter(item => item.cat === cat);
      renderMenuItems(filtered, itemsContainerId);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('menuItems')) {
    renderMenuItems(menuData, 'menuItems');
    setupMenuFiltering('menuCategories', 'menuItems');
  }
});
