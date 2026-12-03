/* FAQ + Interview: two tabs, search, category chips, accordion. The list scrolls on its own; header, tabs and search stay put. */
(function () {
  'use strict';
  var SETS = { faq: window.FAQ || [], int: window.INTERVIEW || [] }, $ = function (id) { return document.getElementById(id); };
  var tab = 'faq', cat = 'All', term = '';
  try { if (location.hash === '#interview') tab = 'int'; } catch (e) {}
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hi(s) { var e = esc(s); if (!term) return e; var t = esc(term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return e.replace(new RegExp('(' + t + ')', 'ig'), '<mark>$1</mark>'); }
  function cats() { return ['All'].concat(SETS[tab].reduce(function (a, x) { if (a.indexOf(x.c) < 0) a.push(x.c); return a; }, [])); }
  function chips() { var D = SETS[tab]; $('faq-chips').innerHTML = cats().map(function (c) { var n = c === 'All' ? D.length : D.filter(function (x) { return x.c === c; }).length; return '<button type="button" data-c="' + esc(c) + '" aria-pressed="' + (c === cat) + '">' + esc(c) + ' <small>' + n + '</small></button>'; }).join(''); }
  function list() {
    var D = SETS[tab], t = term.toLowerCase(), items = D.filter(function (x) { return (cat === 'All' || x.c === cat) && (!t || (x.q + ' ' + x.a).toLowerCase().indexOf(t) >= 0); });
    $('faq-list').innerHTML = items.map(function (x) { return '<details class="faq-item"' + (t && items.length <= 3 ? ' open' : '') + '><summary><span class="faq-cat">' + esc(x.c) + '</span><span class="faq-q">' + hi(x.q) + '</span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></summary><div class="faq-a"><p>' + hi(x.a) + '</p>' + (x.m ? '<p class="faq-m"><b>Trick:</b> ' + esc(x.m.replace(/^Memory Trick:\s*/, '')) + '</p>' : '') + '</div></details>'; }).join('');
    $('faq-empty').hidden = items.length > 0; $('faq-count').textContent = items.length + (items.length === 1 ? ' question' : ' questions'); $('faq-scroll').scrollTop = 0;
  }
  function paintTabs() { document.querySelectorAll('.faq-tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.t === tab); }); }
  document.querySelector('.faq-tabs').addEventListener('click', function (e) { var b = e.target.closest('button[data-t]'); if (!b || b.dataset.t === tab) return; tab = b.dataset.t; cat = 'All'; term = ''; $('faq-q').value = ''; paintTabs(); chips(); list(); history.replaceState(null, '', tab === 'int' ? '#interview' : '#faq'); });
  $('faq-chips').addEventListener('click', function (e) { var b = e.target.closest('button[data-c]'); if (!b) return; cat = b.dataset.c; chips(); list(); });
  $('faq-q').addEventListener('input', function (e) { term = e.target.value.trim(); list(); });
  paintTabs(); chips(); list();
})();
