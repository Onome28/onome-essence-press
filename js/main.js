/* ==========================================================
   ONOME ESSENCE PRESS — page behaviour
   Theme toggle · spirit filter · cart · newsletter
   ========================================================== */
(function () {
  'use strict';

  var data = window.ONOME;
  var root = document.documentElement;
  var $ = function (sel) { return document.querySelector(sel); };

  /* ---------- Helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function store(key, value) {
    try {
      if (value === undefined) return JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { return null; }
  }

  var toastEl = $('#toast');
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 2200);
  }

  /* ---------- Theme ---------- */
  var themeBtn = $('#themeToggle');
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.className = 't-' + theme;
    var next = theme === 'dark' ? 'light' : 'dark';
    themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
    themeBtn.title = next.charAt(0).toUpperCase() + next.slice(1) + ' mode';
    if (metaTheme) metaTheme.content = theme === 'dark' ? '#12100E' : '#F7F1E6';
  }
  applyTheme(root.classList.contains('t-light') ? 'light' : 'dark');

  themeBtn.addEventListener('click', function () {
    var theme = root.classList.contains('t-light') ? 'dark' : 'light';
    applyTheme(theme);
    try { localStorage.setItem('onome-theme', theme); } catch (e) {}
  });

  /* ---------- Pressed tonight: filters + cards ---------- */
  var currentSpirit = 'All';
  var filtersEl = $('#filters');
  var drinkGrid = $('#drinkGrid');

  function renderFilters() {
    filtersEl.innerHTML = data.spirits.map(function (s) {
      return '<button type="button" class="filter" data-spirit="' + esc(s) + '" aria-pressed="' + (s === currentSpirit) + '">' + esc(s) + '</button>';
    }).join('');
  }

  function renderDrinks() {
    var list = currentSpirit === 'All'
      ? data.drinks
      : data.drinks.filter(function (d) { return d.spirit === currentSpirit; });

    if (!list.length) {
      drinkGrid.innerHTML = '<p class="empty">Nothing on the press for that spirit tonight. Ask at the bar.</p>';
      return;
    }

    drinkGrid.innerHTML = list.map(function (d) {
      return (
        '<article class="card">' +
          '<div class="card__media" style="background:' + esc(d.hex) + '22">' +
            '<img src="' + esc(d.img) + '" alt="' + esc(d.alt) + '" loading="lazy">' +
          '</div>' +
          '<div class="card__body">' +
            '<div class="card__top">' +
              '<h3 class="card__title">' + esc(d.name) + '</h3>' +
              '<span class="price">' + esc(d.price) + '</span>' +
            '</div>' +
            '<p class="card__kicker">' + esc(d.spirit) + '</p>' +
            '<div class="chips">' +
              '<span class="chip">Flavour: ' + esc(d.flavour) + '</span>' +
              '<span class="chip"><span class="swatch" style="background:' + esc(d.hex) + '"></span>' + esc(d.color) + '</span>' +
            '</div>' +
            '<p class="card__text">' + esc(d.notes) + '</p>' +
            '<div class="card__foot">' +
              '<span class="card__profile">' + esc(d.profile) + '</span>' +
              '<a href="#menu" class="link-gold">View recipe →</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  filtersEl.addEventListener('click', function (e) {
    var btn = e.target.closest('.filter');
    if (!btn) return;
    currentSpirit = btn.getAttribute('data-spirit');
    renderFilters();
    renderDrinks();
    var active = filtersEl.querySelector('[data-spirit="' + currentSpirit + '"]');
    if (active) active.focus();
  });

  /* ---------- Classics ---------- */
  $('#classicsList').innerHTML = data.classics.map(function (c, i) {
    var num = String(i + 1).padStart(2, '0');
    return (
      '<li class="classic">' +
        '<span class="classic__num" aria-hidden="true">' + num + '</span>' +
        '<div class="classic__main">' +
          '<div class="card__top">' +
            '<h3 class="classic__name">' + esc(c.name) + '</h3>' +
            '<span class="price">' + esc(c.price) + '</span>' +
          '</div>' +
          '<p class="classic__ing">' + esc(c.ing) + '</p>' +
          '<span class="classic__color"><span class="swatch" style="background:' + esc(c.hex) + '"></span>' + esc(c.color) + '</span>' +
        '</div>' +
      '</li>'
    );
  }).join('');

  /* ---------- Shop essences + cart ---------- */
  var cart = store('onome-cart') || {};
  var essenceGrid = $('#essenceGrid');

  function cartCount() {
    return Object.keys(cart).filter(function (k) { return cart[k]; }).length;
  }

  function updateCartUI() {
    var n = cartCount();
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = n; });
    $('#cartButton').setAttribute('aria-label', 'Cart, ' + n + (n === 1 ? ' item' : ' items'));
  }

  function renderEssences() {
    essenceGrid.innerHTML = data.essences.map(function (e) {
      var added = !!cart[e.id];
      return (
        '<article class="card essence">' +
          '<div class="card__media" style="background:' + esc(e.hex) + '22">' +
            '<img src="' + esc(e.img) + '" alt="' + esc(e.alt) + '" loading="lazy">' +
            '<span class="serve-tag">Serve: ' + esc(e.serve) + '</span>' +
            '<div class="bottle" style="--c:' + esc(e.hex) + '" aria-hidden="true">' +
              '<div class="bottle__cap"></div><div class="bottle__neck"></div>' +
              '<div class="bottle__body"><span class="bottle__label">ONOME<br>ESSENCE</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="card__body">' +
            '<div class="card__top">' +
              '<h3 class="card__title">' + esc(e.name) + '</h3>' +
              '<span class="price">' + esc(e.price) + '</span>' +
            '</div>' +
            '<div class="chips">' +
              '<span class="chip">Flavour: ' + esc(e.flavour) + '</span>' +
              '<span class="chip"><span class="swatch" style="background:' + esc(e.hex) + '"></span>' + esc(e.color) + '</span>' +
            '</div>' +
            '<p class="card__text">' + esc(e.desc) + '</p>' +
            '<p class="bottle-size">' + esc(e.size) + '</p>' +
            '<button type="button" class="btn btn--gold cart-btn" data-id="' + esc(e.id) + '" aria-pressed="' + added + '">' +
              (added ? 'Added ✓ · Remove' : 'Add to cart') +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  essenceGrid.addEventListener('click', function (ev) {
    var btn = ev.target.closest('.cart-btn');
    if (!btn) return;
    var id = btn.getAttribute('data-id');
    var item = data.essences.filter(function (e) { return e.id === id; })[0];
    cart[id] = !cart[id];
    if (!cart[id]) delete cart[id];
    store('onome-cart', cart);

    var added = !!cart[id];
    btn.setAttribute('aria-pressed', added);
    btn.textContent = added ? 'Added ✓ · Remove' : 'Add to cart';
    updateCartUI();
    toast(added ? item.name + ' added to cart' : item.name + ' removed');
  });

  /* ---------- Newsletter ---------- */
  var form = $('#newsletter');
  var msg = $('#newsletterMsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var input = form.elements.email;
    var value = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      msg.textContent = 'Please enter a valid email address.';
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    input.removeAttribute('aria-invalid');
    // TODO: send `value` to your mailing-list provider here.
    msg.textContent = 'Thank you! You\'re on the list for new pressings.';
    form.reset();
  });

  /* ---------- Init ---------- */
  renderFilters();
  renderDrinks();
  renderEssences();
  updateCartUI();
})();
