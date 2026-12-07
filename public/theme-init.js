/* Applies the saved light/dark theme before the page paints (avoids a flash). */
(function () {
  try {
    var t = localStorage.getItem('onome-theme');
    if (t === 'light' || t === 'dark') document.documentElement.className = 't-' + t;
  } catch (e) { /* storage blocked: default theme */ }
})();
