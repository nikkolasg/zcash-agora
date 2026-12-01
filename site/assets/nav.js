// Marks the current page in the navigation; paths are relative to the page's <base>.
(function () {
  var base = new URL(document.baseURI).pathname;
  var here = location.pathname.replace(/index\.html$/, '');
  document.querySelectorAll('nav.main a').forEach(function (a) {
    var p = new URL(a.getAttribute('href'), document.baseURI).pathname.replace(/index\.html$/, '');
    if (p === here || (p !== base && here.indexOf(p) === 0)) a.setAttribute('aria-current', 'page');
  });
})();
// After the close (data-closes on the navigation, Unix time) nobody votes: "Vote" becomes "Results",
// and a page shows its [data-closed] parts in place of its [data-open] ones. Checked again at the close.
(function () {
  var nav = document.querySelector('nav.main[data-closes]');
  var closes = nav ? Number(nav.getAttribute('data-closes')) * 1000 : 0;
  if (!closes) return;
  function apply() {
    if (Date.now() < closes) return false;
    var cta = nav.querySelector('a.cta');
    if (cta) cta.textContent = 'Results';
    document.querySelectorAll('[data-open]').forEach(function (e) { e.hidden = true; });
    document.querySelectorAll('[data-closed]').forEach(function (e) { e.hidden = false; });
    return true;
  }
  if (!apply()) { var left = closes - Date.now(); if (left < 2147483647) setTimeout(apply, left + 1000); }
})();
