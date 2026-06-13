# Mandonas Hotel & Restaurant

A professional restaurant website for **Mandonas Hotel & Restaurant** located on Siyana Road, Bulandshahr. Built with HTML, CSS, and JavaScript.

## Features

- **Homepage** — Hero with brand logo, about section, service cards, menu preview, room showcase, testimonials
- **Food Menu** — Categorized menu (Starters, Main Course, Breads, Rice, Desserts, Beverages) with filtering
- **Order Online** — Add items to cart, adjust quantities, place order via WhatsApp
- **Cart Page** — Dedicated cart with localStorage persistence across page reloads
- **Room Booking** — Select room type, dates, guests, and book via WhatsApp
- **Contact** — Google Maps embed, opening hours, contact form, direct WhatsApp chat
- **WhatsApp Float** — Floating button on every page with context-aware pre-filled messages

## Tech Stack

- HTML5, CSS3, Vanilla JavaScript
- Font Awesome 6 for icons
- Google Fonts (Cormorant Garamond + Inter)
- localStorage for cart persistence

## Setup

Open any `.html` file directly in a browser or serve with a local server:

```bash
# Using VS Code Live Server or:
npx serve .
```

## Customization

- **WhatsApp number** — update `917618666100` across all HTML/JS files
- **Menu items** — edit `menuData` array in `js/menu.js`
- **Room details** — edit room cards in `index.html` and `booking.html`
- **Brand images** — replace `assets/images/madonaimg.jpg` and `assets/images/mandonaheros.jpeg`
- **Colors** — edit CSS variables in `css/style.css`
