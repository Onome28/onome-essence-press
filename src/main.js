/* ==========================================================
   ONOME ESSENCE PRESS — site behaviour
   Theme · menu filters · cart · checkout · newsletter · venue
   ========================================================== */
import './styles.css';
import { venue, drinks, spirits, classics, essences, stories } from './data/menu.js';

const root = document.documentElement;
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

/* ---------- Helpers ---------- */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));
const naira = (n) => '₦' + Number(n).toLocaleString('en-NG');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readJSON(key, fallback) {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v ?? fallback;
  } catch { return fallback; }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage blocked: cart still works this visit */ }
}

const toastEl = $('#toast');
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
}

/* ---------- Theme ---------- */
const themeBtn = $('#themeToggle');
const metaTheme = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  root.className = 't-' + theme;
  const next = theme === 'dark' ? 'light' : 'dark';
  themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
  themeBtn.title = next.charAt(0).toUpperCase() + next.slice(1) + ' mode';
  if (metaTheme) metaTheme.content = theme === 'dark' ? '#12100E' : '#F7F1E6';
}
applyTheme(root.classList.contains('t-light') ? 'light' : 'dark');

themeBtn.addEventListener('click', () => {
  const theme = root.classList.contains('t-light') ? 'dark' : 'light';
  applyTheme(theme);
  try { localStorage.setItem('onome-theme', theme); } catch { /* ignore */ }
});

/* ---------- Pressed tonight: filters + cards ---------- */
let currentSpirit = 'All';
const filtersEl = $('#filters');
const drinkGrid = $('#drinkGrid');

function renderFilters() {
  filtersEl.innerHTML = spirits.map((s) => (
    `<button type="button" class="filter" data-spirit="${esc(s)}" aria-pressed="${s === currentSpirit}">${esc(s)}</button>`
  )).join('');
}

function renderDrinks() {
  const list = currentSpirit === 'All' ? drinks : drinks.filter((d) => d.spirit === currentSpirit);
  if (!list.length) {
    drinkGrid.innerHTML = '<p class="empty">Nothing on the press for that spirit tonight. Ask at the bar.</p>';
    return;
  }
  drinkGrid.innerHTML = list.map((d) => `
    <article class="card">
      <div class="card__media" style="background:${esc(d.hex)}22">
        <img src="/${esc(d.img)}" alt="${esc(d.alt)}" loading="lazy" width="600" height="600">
      </div>
      <div class="card__body">
        <div class="card__top">
          <h3 class="card__title">${esc(d.name)}</h3>
          <span class="price">${d.price == null ? 'Ask at the bar' : naira(d.price)}</span>
        </div>
        <p class="card__kicker">${esc(d.spirit)}</p>
        <div class="chips">
          <span class="chip">Flavour: ${esc(d.flavour)}</span>
          <span class="chip"><span class="swatch" style="background:${esc(d.hex)}"></span>${esc(d.color)}</span>
        </div>
        <p class="card__text">${esc(d.notes)}</p>
        <div class="card__foot">
          <span class="card__profile">${esc(d.profile)}</span>
        </div>
      </div>
    </article>`).join('');
}

filtersEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter');
  if (!btn) return;
  currentSpirit = btn.dataset.spirit;
  renderFilters();
  renderDrinks();
  filtersEl.querySelector(`[data-spirit="${CSS.escape(currentSpirit)}"]`)?.focus();
});

/* ---------- Classics ---------- */
$('#classicsList').innerHTML = classics.map((c, i) => `
  <li class="classic">
    <span class="classic__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
    <div class="classic__main">
      <div class="card__top">
        <h3 class="classic__name">${esc(c.name)}</h3>
        <span class="price">${naira(c.price)}</span>
      </div>
      <p class="classic__ing">${esc(c.ing)}</p>
      <span class="classic__color"><span class="swatch" style="background:${esc(c.hex)}"></span>${esc(c.color)}</span>
    </div>
  </li>`).join('');

/* ---------- Journal ---------- */
$('#journalList').innerHTML = `<div class="journal__grid">${stories.map((s) => `
  <article class="story">
    <p class="story__kicker">${esc(s.kicker)}</p>
    <h3 class="story__title">${esc(s.title)}</h3>
  </article>`).join('')}</div>`;

/* ---------- Venue details (single source: data/menu.js) ---------- */
function fillVenue() {
  const set = (key, text) => {
    document.querySelectorAll(`[data-venue="${key}"]`).forEach((el) => { el.textContent = text; });
  };
  set('address', venue.address);
  set('hours', venue.hours);
  set('phone', venue.phoneDisplay);
  set('instagram', '@' + venue.instagram);
  set('email', venue.email);
  document.querySelectorAll('[data-venue-tel]').forEach((el) => { el.href = 'tel:' + venue.phoneHref; });
  document.querySelectorAll('[data-venue-email]').forEach((el) => { el.href = 'mailto:' + venue.email; });
  document.querySelectorAll('[data-venue-ig]').forEach((el) => { el.href = venue.instagramUrl; });
}
fillVenue();

/* ---------- Cart ----------
   Stored as { [essenceId]: quantity }. Only ids that exist in
   the menu are kept, so stale data can never break the page. */
const essenceById = Object.fromEntries(essences.map((e) => [e.id, e]));
let cart = {};
{
  const saved = readJSON('onome-cart', {});
  for (const [id, qty] of Object.entries(saved)) {
    if (essenceById[id] && Number.isInteger(qty) && qty > 0 && qty <= 20) cart[id] = qty;
  }
}

const essenceGrid = $('#essenceGrid');

function cartItemCount() {
  return Object.values(cart).reduce((sum, q) => sum + q, 0);
}
function cartTotal() {
  return Object.entries(cart).reduce((sum, [id, q]) => sum + essenceById[id].price * q, 0);
}
function saveCart() { writeJSON('onome-cart', cart); }

function renderEssences() {
  essenceGrid.innerHTML = essences.map((e) => `
    <article class="card essence">
      <div class="card__media" style="background:${esc(e.hex)}22">
        <img src="/${esc(e.img)}" alt="${esc(e.alt)}" loading="lazy" width="600" height="600">
        <span class="serve-tag">Serve: ${esc(e.serve)}</span>
        <div class="bottle" style="--c:${esc(e.hex)}" aria-hidden="true">
          <div class="bottle__cap"></div><div class="bottle__neck"></div>
          <div class="bottle__body"><span class="bottle__label">ONOME<br>ESSENCE</span></div>
        </div>
      </div>
      <div class="card__body">
        <div class="card__top">
          <h3 class="card__title">${esc(e.name)}</h3>
          <span class="price">${naira(e.price)}</span>
        </div>
        <div class="chips">
          <span class="chip">Flavour: ${esc(e.flavour)}</span>
          <span class="chip"><span class="swatch" style="background:${esc(e.hex)}"></span>${esc(e.color)}</span>
        </div>
        <p class="card__text">${esc(e.desc)}</p>
        ${e.size ? `<p class="bottle-size">${esc(e.size)}</p>` : ''}
        <button type="button" class="btn btn--gold cart-btn" data-id="${esc(e.id)}">Add to cart</button>
      </div>
    </article>`).join('');
}

function updateCartUI() {
  const n = cartItemCount();
  document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = n; });
  $('#cartButton').setAttribute('aria-label', `Cart, ${n} ${n === 1 ? 'item' : 'items'}`);
}

essenceGrid.addEventListener('click', (ev) => {
  const btn = ev.target.closest('.cart-btn');
  if (!btn) return;
  const id = btn.dataset.id;
  cart[id] = Math.min((cart[id] || 0) + 1, 20);
  saveCart();
  updateCartUI();
  renderCartLines();
  toast(`${essenceById[id].name} added to cart`);
});

/* ---------- Cart drawer ---------- */
const drawer = $('#cartDrawer');
const backdrop = $('#cartBackdrop');
const cartLines = $('#cartLines');
const cartEmpty = $('#cartEmpty');
const cartFoot = $('#cartFoot');
const cartTotalEl = $('#cartTotal');
let lastFocus = null;

function renderCartLines() {
  const ids = Object.keys(cart);
  cartEmpty.hidden = ids.length > 0;
  cartFoot.hidden = ids.length === 0;
  cartLines.innerHTML = ids.map((id) => {
    const e = essenceById[id];
    const q = cart[id];
    return `
      <li class="cart-line">
        <div class="cart-line__info">
          <span class="cart-line__name">${esc(e.name)}</span>
          <span class="cart-line__price">${naira(e.price)} each</span>
        </div>
        <div class="qty" role="group" aria-label="Quantity for ${esc(e.name)}">
          <button type="button" class="qty__btn" data-act="dec" data-id="${esc(id)}" aria-label="Decrease">−</button>
          <span class="qty__num" aria-live="polite">${q}</span>
          <button type="button" class="qty__btn" data-act="inc" data-id="${esc(id)}" aria-label="Increase">+</button>
        </div>
        <button type="button" class="link-btn" data-act="remove" data-id="${esc(id)}">Remove</button>
      </li>`;
  }).join('');
  cartTotalEl.textContent = naira(cartTotal());
}

cartLines.addEventListener('click', (ev) => {
  const btn = ev.target.closest('[data-act]');
  if (!btn) return;
  const id = btn.dataset.id;
  const act = btn.dataset.act;
  if (act === 'inc') cart[id] = Math.min((cart[id] || 0) + 1, 20);
  if (act === 'dec') cart[id] = (cart[id] || 1) - 1;
  if (act === 'remove' || cart[id] <= 0) delete cart[id];
  saveCart();
  updateCartUI();
  renderCartLines();
});

function openCart() {
  lastFocus = document.activeElement;
  renderCartLines();
  backdrop.hidden = false;
  drawer.hidden = false;
  requestAnimationFrame(() => drawer.classList.add('is-open'));
  (cartFoot.hidden ? $('#cartClose') : $('#checkoutEmail')).focus();
}
function closeCart() {
  drawer.classList.remove('is-open');
  backdrop.hidden = true;
  drawer.hidden = true;
  if (lastFocus) lastFocus.focus();
}

$('#cartButton').addEventListener('click', openCart);
$('#cartPill').addEventListener('click', openCart);
$('#cartClose').addEventListener('click', closeCart);
backdrop.addEventListener('click', closeCart);
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && !drawer.hidden) closeCart();
});
// Keep Tab focus inside the drawer while it is open
drawer.addEventListener('keydown', (ev) => {
  if (ev.key !== 'Tab') return;
  const items = $$('#cartDrawer button, #cartDrawer input');
  const visible = items.filter((el) => el.offsetParent !== null);
  if (!visible.length) return;
  const first = visible[0];
  const last = visible[visible.length - 1];
  if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
  else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
});

/* ---------- Checkout ---------- */
const checkoutForm = $('#checkoutForm');
const checkoutEmail = $('#checkoutEmail');
const checkoutMsg = $('#checkoutMsg');
const checkoutBtn = $('#checkoutBtn');

async function postJSON(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

checkoutForm.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const email = checkoutEmail.value.trim();
  if (!EMAIL_RE.test(email)) {
    checkoutMsg.textContent = 'Please enter a valid email address.';
    checkoutEmail.setAttribute('aria-invalid', 'true');
    checkoutEmail.focus();
    return;
  }
  checkoutEmail.removeAttribute('aria-invalid');
  checkoutBtn.disabled = true;
  checkoutMsg.textContent = 'Taking you to secure payment…';

  const items = Object.entries(cart).map(([id, qty]) => ({ id, qty }));
  try {
    const { ok, data } = await postJSON('/api/checkout', { email, items });
    if (!ok || !data.authorization_url) throw new Error(data.error || 'Checkout failed');
    window.location.assign(data.authorization_url);
  } catch (err) {
    checkoutBtn.disabled = false;
    checkoutMsg.textContent = navigator.onLine
      ? (err.message || 'Checkout is unavailable right now. Please try again or call us.')
      : 'You appear to be offline. Please reconnect and try again.';
  }
});

/* Returning from Paystack: confirm the payment on the server. */
async function handlePaymentReturn() {
  const params = new URLSearchParams(window.location.search);
  const reference = params.get('reference') || params.get('trxref');
  if (!reference) return;

  const banner = $('#orderBanner');
  banner.hidden = false;
  banner.textContent = 'Confirming your payment…';
  try {
    const res = await fetch('/api/verify?reference=' + encodeURIComponent(reference));
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.paid) {
      banner.textContent = 'Thank you! Your order is confirmed. A receipt is on its way to your email.';
      cart = {};
      saveCart();
      updateCartUI();
      renderCartLines();
    } else {
      banner.classList.add('order-banner--warn');
      banner.textContent = 'We could not confirm that payment yet. If money left your account, please contact us with reference ' + reference + '.';
    }
  } catch {
    banner.classList.add('order-banner--warn');
    banner.textContent = 'We could not reach the server to confirm your payment. Please contact us with reference ' + reference + '.';
  }
  // Remove the reference from the address bar so a refresh does not repeat the check
  window.history.replaceState({}, '', window.location.pathname + window.location.hash);
}

/* ---------- Newsletter ---------- */
const form = $('#newsletter');
const msg = $('#newsletterMsg');
const newsBtn = $('#newsletterBtn');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const input = form.elements.email;
  const value = input.value.trim();
  if (!EMAIL_RE.test(value)) {
    msg.textContent = 'Please enter a valid email address.';
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    return;
  }
  input.removeAttribute('aria-invalid');
  newsBtn.disabled = true;
  msg.textContent = 'Adding you to the list…';
  try {
    const { ok, data } = await postJSON('/api/subscribe', { email: value });
    if (!ok) throw new Error(data.error || 'Subscription failed');
    msg.textContent = "Thank you! You're on the list for new pressings.";
    form.reset();
  } catch (err) {
    msg.textContent = err.message || 'Could not subscribe right now. Please try again later.';
  } finally {
    newsBtn.disabled = false;
  }
});

/* ---------- Init ---------- */
renderFilters();
renderDrinks();
renderEssences();
updateCartUI();
renderCartLines();
handlePaymentReturn();
