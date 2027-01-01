'use strict';

// ========== MENU DATA ==========
const IMG = 'https://images.unsplash.com/';
const img = (id) => `${IMG}photo-${id}?w=640&h=440&fit=crop&auto=format&q=70`;

const categories = [
    { id: 'all', name: 'Barçasi', icon: 'fa-border-all' },
    { id: 'breakfast', name: 'Nonuşta', icon: 'fa-mug-saucer' },
    { id: 'lunch', name: 'Tuşlik', icon: 'fa-bowl-rice' },
    { id: 'dinner', name: 'Keçki ovqat', icon: 'fa-drumstick-bite' },
    { id: 'drinks', name: 'Içimliklar', icon: 'fa-glass-water' },
    { id: 'desserts', name: 'Şirinliklar', icon: 'fa-ice-cream' },
];

const menuItems = [
    // Breakfast
    { id: 1, name: 'Quymoq', category: 'breakfast', price: 28000, emoji: '🥞', rating: 4.7, desc: 'Asal, banan va qoraqat bilan yumşoq quymoqlar', image: img('1528207776546-365bb710ee93') },
    { id: 2, name: 'Tuxumli tost', category: 'breakfast', price: 22000, emoji: '🍳', rating: 4.5, desc: 'Qovurilgan tuxum, qarsildoq non va yangi köklar', image: img('1525351484163-7529414344d8') },
    { id: 3, name: 'Fransuzça tost', category: 'breakfast', price: 30000, emoji: '🍞', rating: 4.6, desc: 'Sutli tost, banan, qulupnay va asal sousi', image: img('1484723091739-30a097e8f929') },
    { id: 4, name: 'Avokado tost', category: 'breakfast', price: 34000, emoji: '🥑', rating: 4.8, desc: 'Javdar noni, avokado va qaynatilgan tuxum', image: img('1541519227354-08fa5d50c44d') },
    { id: 5, name: 'Oilaviy nonuşta', category: 'breakfast', price: 95000, emoji: '🥐', rating: 4.9, desc: '4 kişilik töplam: tuxum, pişiriqlar, mevalar va çoy', image: img('1493770348161-369560ae357d') },
    { id: 6, name: 'Tuxumli salat', category: 'breakfast', price: 26000, emoji: '🥗', rating: 4.4, desc: 'Ismaloq, avokado, qaynatilgan tuxum va zaytun moyi', image: img('1482049016688-2d3e1b311543') },

    // Lunch
    { id: 7, name: 'Oş', category: 'lunch', price: 35000, emoji: '🍚', rating: 4.9, desc: "An'anaviy özbek palovi: guruç, sabzi va qöy göşti", image: img('1603133872878-684f208fb84b') },
    { id: 8, name: 'Lağmon', category: 'lunch', price: 32000, emoji: '🍜', rating: 4.8, desc: 'Qöl tortilgan ugra, göşt va sabzavotli sous', image: img('1612929633738-8fe44f7ec841') },
    { id: 9, name: 'Şörva', category: 'lunch', price: 30000, emoji: '🍲', rating: 4.6, desc: 'Qöy göşti, kartoşka va sabzavotli issiq şörva', image: img('1559847844-5315695dadae') },
    { id: 10, name: 'Somsa', category: 'lunch', price: 9000, emoji: '🥟', rating: 4.7, desc: 'Tandirda yopilgan, göştli va piyozli somsa', image: img('1601050690597-df0568f70950') },
    { id: 11, name: 'Ramen', category: 'lunch', price: 42000, emoji: '🍜', rating: 4.5, desc: 'Tovuq şörvasi, ugra, tuxum va yaşil piyoz', image: img('1569718212165-3a8278d5f624') },
    { id: 12, name: 'Klassik burger', category: 'lunch', price: 38000, emoji: '🍔', rating: 4.6, desc: 'Mol göşti kotleti, pişloq, pomidor va maxsus sous', image: img('1568901346375-23c9450c58cd') },
    { id: 13, name: 'Pitsa Margarita', category: 'lunch', price: 55000, emoji: '🍕', rating: 4.7, desc: 'Pomidor sousi, mozzarella va rayhon, 30 sm', image: img('1513104890138-7c749659a591') },

    // Dinner
    { id: 14, name: 'Şaşlik', category: 'dinner', price: 18000, emoji: '🍢', rating: 4.9, desc: 'Kömirda pişirilgan qöy göşti, 1 six', image: img('1555939594-58d7cb561ad1') },
    { id: 15, name: 'Ribay steyk', category: 'dinner', price: 145000, emoji: '🥩', rating: 4.8, desc: '300 g mol göşti, kartoşka fri va yaşil sous', image: img('1600891964092-4316c288032e') },
    { id: 16, name: 'Qovurğa', category: 'dinner', price: 89000, emoji: '🍖', rating: 4.7, desc: 'BBQ sousida dimlangan mol qovurğasi', image: img('1544025162-d76694265947') },
    { id: 17, name: 'Tovuq grill', category: 'dinner', price: 48000, emoji: '🍗', rating: 4.5, desc: 'Grilda pişirilgan tovuq köksi va sabzavotlar', image: img('1598515214211-89d3c73ae83b') },
    { id: 18, name: 'Losos baliq', category: 'dinner', price: 118000, emoji: '🐟', rating: 4.8, desc: 'Pişirilgan losos, sabzavot salsasi va limon', image: img('1467003909585-2f8a72700288') },
    { id: 19, name: 'Qöfta', category: 'dinner', price: 44000, emoji: '🧆', rating: 4.4, desc: 'Ziravorli göşt qöftalari va rukkola', image: img('1529042410759-befb1204b468') },
    { id: 20, name: 'Tovuq karri', category: 'dinner', price: 52000, emoji: '🍛', rating: 4.5, desc: 'Kokos sutida karri sousi va tovuq bölaklari', image: img('1604908176997-125f25cc6f3d') },

    // Drinks
    { id: 21, name: 'Kapuçino', category: 'drinks', price: 22000, emoji: '☕', rating: 4.7, desc: 'Espresso va köpirtirilgan sut', image: img('1495474472287-4d71bcdd2085') },
    { id: 22, name: 'Latte', category: 'drinks', price: 24000, emoji: '☕', rating: 4.6, desc: 'Yumşoq espresso va köp sut', image: img('1509042239860-f550ce710b93') },
    { id: 23, name: 'Mojito limonad', category: 'drinks', price: 20000, emoji: '🍋', rating: 4.5, desc: 'Limon, yalpiz va gazlangan suv, alkogolsiz', image: img('1513558161293-cdaf765ed2fd') },
    { id: 24, name: 'Muzli çoy', category: 'drinks', price: 16000, emoji: '🧊', rating: 4.3, desc: 'Sovuq qora çoy, laym va muz', image: img('1556679343-c7306c1976bc') },
    { id: 25, name: 'Mevali şarbat', category: 'drinks', price: 18000, emoji: '🍹', rating: 4.6, desc: 'Qulupnay, apelsin va laymdan yangi şarbat', image: img('1497534446932-c925b458314e') },
    { id: 26, name: 'Smuzi', category: 'drinks', price: 26000, emoji: '🥤', rating: 4.7, desc: 'Banan, mango va yogurtli smuzi', image: img('1505252585461-04db1eb84625') },
    { id: 27, name: 'Coca-Cola', category: 'drinks', price: 9000, emoji: '🥤', rating: 4.2, desc: '0.33 l banka, muzdek', image: img('1622483767028-3f66f32aef97') },

    // Desserts
    { id: 28, name: 'Şokoladli tort', category: 'desserts', price: 32000, emoji: '🎂', rating: 4.9, desc: 'Qora şokolad kremli tort, 1 bölak', image: img('1578985545062-69928b1d9587') },
    { id: 29, name: 'Malinali tort', category: 'desserts', price: 30000, emoji: '🍰', rating: 4.7, desc: 'Vanil biskvit, qaymoq va yangi malina', image: img('1565958011703-44f9829ba187') },
    { id: 30, name: 'Tiramisu', category: 'desserts', price: 34000, emoji: '🍮', rating: 4.8, desc: 'Maskarpone, kofe va kakao', image: img('1571877227200-a0d98ea607e9') },
    { id: 31, name: 'Donut', category: 'desserts', price: 14000, emoji: '🍩', rating: 4.5, desc: 'Şokolad glazuri va rangli sepmalar', image: img('1551024601-bec78aea704b') },
    { id: 32, name: 'Pecenye', category: 'desserts', price: 12000, emoji: '🍪', rating: 4.4, desc: 'Şokolad bölakli uy pecenyesi, 3 dona', image: img('1558961363-fa8fdf82db35') },
    { id: 33, name: 'Muzqaymoq', category: 'desserts', price: 15000, emoji: '🍨', rating: 4.6, desc: 'Qoraqat va qaymoqli muzqaymoq', image: img('1488900128323-21503983a07e') },
];

const CART_KEY = 'foodmaster-cart';
const CURRENCY = 'söm';
const MAX_QTY = 99;

// ========== HELPERS ==========
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const groupDigits = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/** 35000 -> "35 000 söm" */
const formatPrice = (value) => `${groupDigits(value)} ${CURRENCY}`;

function categoryName(id) {
    const found = categories.find((c) => c.id === id);
    return found ? found.name : id;
}

/** Build an element; text always goes through textContent / text nodes (never innerHTML). */
function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
        if (key === 'class') node.className = value;
        else if (key === 'text') node.textContent = value;
        else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
        else node.setAttribute(key, value);
    }
    children.flat().forEach((child) => {
        if (child != null) node.append(child instanceof Node ? child : document.createTextNode(child));
    });
    return node;
}

const icon = (classes) => el('i', { class: classes, 'aria-hidden': 'true' });

/** Remote photo with an emoji placeholder if it fails to load. */
function foodImage(item, alt) {
    const image = el('img', { src: item.image, alt, loading: 'lazy', decoding: 'async', width: '640', height: '440' });
    image.addEventListener('error', () => {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110"><rect width="160" height="110" fill="#ffe8d6"/><text x="80" y="72" font-size="48" text-anchor="middle">${item.emoji}</text></svg>`;
        image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    }, { once: true });
    return image;
}

// ========== TOAST ==========
let toastTimer = null;
function showToast(message, type = 'success') {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.toggle('error', type === 'error');
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ========== CATEGORIES & MENU ==========
let activeCategory = 'all';

function renderCategories() {
    $('#categoriesGrid').replaceChildren(...categories.map((cat) => {
        const count = cat.id === 'all' ? menuItems.length : menuItems.filter((m) => m.category === cat.id).length;
        return el('button', {
            type: 'button',
            class: 'category-card',
            'data-category': cat.id,
            onclick: () => {
                setCategory(cat.id);
                $('#menu').scrollIntoView({ behavior: 'smooth' });
            },
        },
        el('div', { class: 'category-icon' }, icon(`fas ${cat.icon}`)),
        el('div', { class: 'category-name', text: cat.name }),
        el('div', { class: 'category-count', text: `${count} ta taom` }));
    }));
}

function renderRating(rating) {
    return el('span', { class: 'menu-rating', title: `Reyting: ${rating.toFixed(1)}` }, icon('fas fa-star'), ` ${rating.toFixed(1)}`);
}

function renderMenu() {
    const items = activeCategory === 'all' ? menuItems : menuItems.filter((m) => m.category === activeCategory);
    const grid = $('#menuGrid');

    grid.replaceChildren(...items.map((item) => el('article', { class: 'menu-card', 'data-id': item.id },
        el('div', { class: 'menu-image' }, foodImage(item, item.name)),
        el('div', { class: 'menu-content' },
            el('div', { class: 'menu-header' },
                el('h3', { class: 'menu-title', text: item.name }),
                el('span', { class: 'menu-price', text: formatPrice(item.price) })),
            el('p', { class: 'menu-desc', text: item.desc }),
            el('div', { class: 'menu-footer' },
                el('div', { class: 'menu-meta' },
                    el('span', { class: 'menu-category', text: categoryName(item.category) }),
                    renderRating(item.rating)),
                el('button', {
                    type: 'button',
                    class: 'add-to-cart',
                    'aria-label': `${item.name} — savatçaga qöşiş`,
                    title: 'Savatçaga qöşiş',
                    onclick: () => addToCart(item.id),
                }, icon('fas fa-plus')))))));

    if (!items.length) grid.append(el('p', { class: 'menu-empty', text: 'Bu kategoriyada hozirça taom yöq' }));
}

function setCategory(id) {
    activeCategory = categories.some((c) => c.id === id) ? id : 'all';
    $$('.filter-btn').forEach((btn) => {
        const on = btn.dataset.category === activeCategory;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', String(on));
    });
    $$('.category-card').forEach((card) => card.classList.toggle('active', card.dataset.category === activeCategory));
    renderMenu();
}

// ========== CART ==========
/** Stored as [{ id, qty }]; names and prices always come from menuItems, never from storage. */
let cart = loadCart();

function loadCart() {
    try {
        const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
        if (!Array.isArray(raw)) return [];
        const merged = new Map();
        raw.forEach((row) => {
            const id = Number(row && row.id);
            const qty = Math.floor(Number(row && row.qty));
            if (menuItems.some((m) => m.id === id) && qty > 0) {
                merged.set(id, Math.min((merged.get(id) || 0) + qty, MAX_QTY));
            }
        });
        return [...merged].map(([id, qty]) => ({ id, qty }));
    } catch {
        return [];
    }
}

function saveCart() {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
        // Storage can be unavailable (private mode); the cart still works for this visit.
    }
}

const findItem = (id) => menuItems.find((m) => m.id === id);
const cartCount = () => cart.reduce((sum, row) => sum + row.qty, 0);
const cartTotal = () => cart.reduce((sum, row) => sum + findItem(row.id).price * row.qty, 0);

function updateCart() {
    saveCart();
    renderCart();
}

function addToCart(id) {
    const row = cart.find((r) => r.id === id);
    if (row && row.qty >= MAX_QTY) {
        showToast(`Bitta taomdan eng köpi ${MAX_QTY} ta`, 'error');
        return;
    }
    if (row) row.qty += 1;
    else cart.push({ id, qty: 1 });
    updateCart();
    const item = findItem(id);
    showToast(`${item.emoji} ${item.name} savatçaga qöşildi`);
    bumpCartIcon();
}

function changeQty(id, delta) {
    const row = cart.find((r) => r.id === id);
    if (!row) return;
    row.qty = Math.min(row.qty + delta, MAX_QTY);
    if (row.qty <= 0) cart = cart.filter((r) => r.id !== id);
    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter((r) => r.id !== id);
    updateCart();
}

function clearCart() {
    cart = [];
    updateCart();
}

function bumpCartIcon() {
    const button = $('#cartIcon');
    button.classList.remove('bump');
    void button.offsetWidth; // restart the CSS animation
    button.classList.add('bump');
}

function renderCart() {
    const count = cartCount();
    $('#cartCount').textContent = count;
    $('#cartIcon').setAttribute('aria-label', `Savatça: ${count} ta taom`);
    $('#cartTotal').textContent = formatPrice(cartTotal());
    $('#checkoutBtn').disabled = cart.length === 0;

    const list = $('#cartItems');
    if (!cart.length) {
        list.replaceChildren(el('div', { class: 'cart-empty' },
            icon('fas fa-basket-shopping'),
            el('p', { text: 'Savatça böş' }),
            el('small', { text: 'Menyudan taom tanlang' })));
        return;
    }

    list.replaceChildren(...cart.map((row) => {
        const item = findItem(row.id);
        return el('div', { class: 'cart-item' },
            el('div', { class: 'cart-item-image' }, foodImage(item, '')),
            el('div', { class: 'cart-item-info' },
                el('div', { class: 'cart-item-title', text: item.name }),
                el('div', { class: 'cart-item-price', text: `${formatPrice(item.price)} × ${row.qty} = ${formatPrice(item.price * row.qty)}` }),
                el('div', { class: 'cart-item-quantity' },
                    el('button', { type: 'button', 'aria-label': 'Kamaytiriş', onclick: () => changeQty(item.id, -1) }, '−'),
                    el('span', { class: 'cart-item-qty', text: String(row.qty) }),
                    el('button', { type: 'button', 'aria-label': 'Köpaytiriş', onclick: () => changeQty(item.id, 1) }, '+'),
                    el('button', {
                        type: 'button',
                        class: 'cart-item-remove',
                        'aria-label': `${item.name} — öçiriş`,
                        title: 'Öçiriş',
                        onclick: () => removeFromCart(item.id),
                    }, icon('fas fa-trash-can')))));
    }));
}

function openCart() {
    $('#cartSidebar').classList.add('open');
    $('#cartSidebar').setAttribute('aria-hidden', 'false');
    $('#overlay').classList.add('active');
    closeNav();
    $('#cartClose').focus();
}

function closeCart() {
    $('#cartSidebar').classList.remove('open');
    $('#cartSidebar').setAttribute('aria-hidden', 'true');
    $('#overlay').classList.remove('active');
}

/** There is no backend: checkout copies the order into the contact form, which "sends" it. */
let pendingOrder = false;
function checkout() {
    if (!cart.length) {
        showToast('Savatça böş — avval taom tanlang', 'error');
        return;
    }
    const lines = cart.map((row) => {
        const item = findItem(row.id);
        return `• ${item.name} × ${row.qty} = ${formatPrice(item.price * row.qty)}`;
    });
    $('#message').value = `Buyurtma:\n${lines.join('\n')}\nJami: ${formatPrice(cartTotal())}`;
    pendingOrder = true;
    closeCart();
    $('#contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => $('#name').focus({ preventScroll: true }), 600);
    showToast("Buyurtma formaga qöşildi — ma'lumotlaringizni kiriting");
}

// ========== CONTACT FORM ==========
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?998[\s-]?\(?\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;

function setFormMessage(text, type) {
    const box = $('#formMessage');
    box.className = `form-message ${type}`;
    box.textContent = text;
}

function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = { name: $('#name'), email: $('#email'), phone: $('#phone'), message: $('#message') };
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const phone = fields.phone.value.trim();
    const message = fields.message.value.trim();

    Object.values(fields).forEach((f) => f.classList.remove('invalid'));
    const fail = (field, text) => {
        field.classList.add('invalid');
        field.focus();
        setFormMessage(text, 'error');
    };

    if (name.length < 2) return fail(fields.name, 'Ismingizni kiriting (kamida 2 ta harf)');
    if (!EMAIL_RE.test(email)) return fail(fields.email, 'Email manzil notöğri');
    if (phone && !PHONE_RE.test(phone)) return fail(fields.phone, 'Telefon raqam formati: +998 90 123 45 67');
    if (message.length < 5) return fail(fields.message, 'Xabaringizni yozing');

    const submitBtn = $('button[type="submit"]', form);
    submitBtn.disabled = true;
    // Demo only: there is no server, so sending is simulated.
    setTimeout(() => {
        const firstName = name.split(/\s+/)[0];
        setFormMessage(pendingOrder
            ? `Rahmat, ${firstName}! Buyurtmangiz qabul qilindi, tez orada boğlanamiz.`
            : `Rahmat, ${firstName}! Xabaringiz yuborildi.`, 'success');
        if (pendingOrder) clearCart();
        pendingOrder = false;
        form.reset();
        submitBtn.disabled = false;
    }, 500);
}

// ========== NAVIGATION ==========
function closeNav() {
    $('#navMenu').classList.remove('active');
    $('#hamburger').classList.remove('active');
    $('#hamburger').setAttribute('aria-expanded', 'false');
}

function toggleNav() {
    const open = $('#navMenu').classList.toggle('active');
    $('#hamburger').classList.toggle('active', open);
    $('#hamburger').setAttribute('aria-expanded', String(open));
}

function watchSections() {
    const links = $$('.nav-link');
    const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
    const update = () => {
        const y = window.scrollY + 120;
        let current = sections[0];
        sections.forEach((s) => { if (s.offsetTop <= y) current = s; });
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = sections[sections.length - 1];
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current.id}`));
        $('.navbar').classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
}

// ========== COUNTERS ==========
function animateCounter(node) {
    const target = Number(node.dataset.target) || 0;
    const suffix = node.dataset.suffix || '';
    const show = (n) => { node.textContent = groupDigits(n) + suffix; };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        show(target);
        return;
    }
    const duration = 1600;
    const start = performance.now();
    const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        show(target * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

function initCounters() {
    const counters = $$('.stat-number');
    if (!('IntersectionObserver' in window)) {
        counters.forEach(animateCounter);
        return;
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach((c) => observer.observe(c));
}

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
    // The dish counter always matches the real menu size.
    const dishCounter = $('#dishCount');
    if (dishCounter) dishCounter.dataset.target = menuItems.length;

    renderCategories();
    setCategory('all');
    renderCart();
    initCounters();
    watchSections();

    $$('.filter-btn').forEach((btn) => btn.addEventListener('click', () => setCategory(btn.dataset.category)));
    $('#cartIcon').addEventListener('click', openCart);
    $('#cartClose').addEventListener('click', closeCart);
    $('#overlay').addEventListener('click', closeCart);
    $('#checkoutBtn').addEventListener('click', checkout);
    $('#hamburger').addEventListener('click', toggleNav);
    $$('#navMenu a').forEach((a) => a.addEventListener('click', closeNav));
    $('#contactForm').addEventListener('submit', handleContactSubmit);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCart();
            closeNav();
        }
    });
    // Keep several open tabs in sync.
    window.addEventListener('storage', (e) => {
        if (e.key === CART_KEY) {
            cart = loadCart();
            renderCart();
        }
    });

    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();
});
