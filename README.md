# 🍕 FoodMaster — Online Food Ordering Page

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Font Awesome](https://img.shields.io/badge/Font_Awesome-6.5.1-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**FoodMaster** is a single-page restaurant website for a fictional Tashkent kitchen: browse a menu of 33 dishes, filter by category, fill a cart that survives page reloads, and send the order through a contact form. It is plain HTML, CSS and vanilla JavaScript — no build step, no framework, no backend.

The interface is in Uzbek (new Latin alphabet: ö, ğ, ş, ç) and all prices are in Uzbek söm.

![FoodMaster — home](screenshots/desktop-home.webp)

## ✨ Features

| | Feature | Details |
|---|---|---|
| 🍽️ | **Menu** | 33 dishes with photo, description, price and rating, rendered from one array in `script.js` |
| 🏷️ | **Categories & filters** | 5 categories (breakfast, lunch, dinner, drinks, desserts) + "all"; category cards show dish counts and stay in sync with the filter buttons |
| 🛒 | **Cart sidebar** | Add, increase, decrease, remove; live line totals, grand total and badge count |
| 💾 | **localStorage** | The cart is saved as `[{ id, qty }]` and validated on load — unknown dishes are dropped, quantities are capped at 99, broken JSON is ignored; names and prices always come from the menu, never from storage. Open tabs stay in sync |
| 📝 | **Checkout → contact form** | "Buyurtma beriş" copies the order (items, quantities, total) into the form; the form validates name, email, optional Uzbek phone number (`+998 90 123 45 67`) and message |
| 🔢 | **Animated counters** | Hero stats count up when they scroll into view; the dish counter always equals the real menu size |
| 🔔 | **Toasts** | Confirmation on every add-to-cart and on checkout |
| 📱 | **Responsive** | Hamburger menu under 900 px, single-column layout on phones, no horizontal scroll at 360 px |
| ♿ | **Accessibility** | Real `<button>`s with aria labels, `aria-live` toast and form status, focus outlines, Escape closes the cart and menu, `prefers-reduced-motion` respected |

> **Note:** there is no server. Sending the form is simulated in the browser (a short delay, then a success message and an emptied cart). Connect `handleContactSubmit()` in `script.js` to your own API or Telegram bot to receive real orders.

## 📸 Screenshots

| Menu with filters | Cart sidebar |
|---|---|
| ![Menu](screenshots/desktop-menu.webp) | ![Cart](screenshots/desktop-cart.webp) |

| Order copied into the contact form |
|---|
| ![Contact form](screenshots/desktop-contact.webp) |

| Mobile home | Mobile menu (desserts) | Mobile cart | Mobile navigation |
|---|---|---|---|
| ![Mobile home](screenshots/mobile-home.webp) | ![Mobile menu](screenshots/mobile-menu.webp) | ![Mobile cart](screenshots/mobile-cart.webp) | ![Mobile navigation](screenshots/mobile-nav.webp) |

## 🍲 Menu at a glance

| Category | Dishes | Examples | Price range |
|---|---|---|---|
| 🍳 Nonuşta (breakfast) | 6 | Quymoq, Avokado tost, Oilaviy nonuşta | 22 000 – 95 000 söm |
| 🍚 Tuşlik (lunch) | 7 | Oş, Lağmon, Şörva, Somsa | 9 000 – 55 000 söm |
| 🍢 Keçki ovqat (dinner) | 7 | Şaşlik, Ribay steyk, Losos baliq | 18 000 – 145 000 söm |
| 🥤 Içimliklar (drinks) | 7 | Kapuçino, Smuzi, Mevali şarbat | 9 000 – 26 000 söm |
| 🍰 Şirinliklar (desserts) | 6 | Şokoladli tort, Tiramisu, Muzqaymoq | 12 000 – 34 000 söm |

Dish photos are loaded from Unsplash; if one fails to load, the card shows the dish emoji instead.

## 📂 Project structure

```text
html-food-master/
├── index.html        # Page markup: navbar, hero, categories, menu, about, contact, cart sidebar, footer
├── style.css         # All styles, animations and breakpoints
├── script.js         # Menu data, rendering, filters, cart + localStorage, counters, toast, form validation
├── screenshots/      # WebP screenshots used in this README
├── LICENSE
└── README.md
```

## 🚀 Getting started

```bash
git clone https://github.com/Iqbolshoh/html-food-master.git
cd html-food-master
python3 -m http.server 8000   # or just open index.html in a browser
```

Then open <http://localhost:8000>. Fonts, icons and photos come from CDNs, so an internet connection is needed for the full look.

## 🔧 Customisation

**Add a dish** — append an object to `menuItems` in `script.js` (ids must be unique):

```js
{ id: 34, name: 'Manti', category: 'lunch', price: 36000, emoji: '🥟', rating: 4.8,
  desc: 'Buğda pişirilgan göştli manti', image: img('<unsplash-photo-id>') },
```

**Add a category** — add it to `categories` in `script.js` (id, name, Font Awesome icon) and a matching button in `.menu-filters` in `index.html`:

```html
<button class="filter-btn" data-category="salads">Salatlar</button>
```

**Change the currency label** — edit `CURRENCY` in `script.js`.

## 🎨 Colour palette

| Colour | Hex | Used for |
|---|---|---|
| Orange | `#ff6b35` | Accent, buttons, prices |
| Gold | `#facc15` | Gradient second stop |
| Red | `#ef4444` | Gradient third stop, errors |
| Cream | `#fff8f0` | Page background |
| Navy | `#1a1a2e` | Text, footer |

## 📜 License

Released under the [MIT License](LICENSE). © 2026 Iqbolshoh Ilhomjonov.

## 📬 Connect with Me

<div align="center">

[![Email](https://img.shields.io/badge/Email-iilhomjonov777%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![Phone](https://img.shields.io/badge/Phone-%2B998%2099%20779%2093%2033-34A853?style=for-the-badge&logo=phone&logoColor=white)](tel:+998997799333)
[![GitHub](https://img.shields.io/badge/GitHub-iqbolshoh-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-iqbolshoh-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-%2B998997799333-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-%2B998997799333-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-iqbolshoh.dev-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-iqbolshoh__dev-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-iqbolshoh__dev-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
