/* Simulate-X backdrop: rotating night scenes behind the page. Animated on capable desktops, still posters on phones and when motion is reduced. */
(function () {
  'use strict';
  var A = window.SX_ASSETS, D = document, W = window;
  if (!A || !A.backgrounds || !A.backgrounds.length || D.getElementById('sx-bg')) return;
  var coarse = matchMedia('(pointer:coarse)').matches, reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var conn = navigator.connection || {}, lowEnd = (navigator.hardwareConcurrency || 4) < 4 || (navigator.deviceMemory || 4) < 4 || conn.saveData;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; }
  function mode() { var m = ls('sx-bg-mode') || 'auto'; if (m === 'auto') return (coarse || reduced || lowEnd) ? 'still' : 'animated'; return m; }
  var ids = A.backgrounds.map(function (b) { return b.id; });
  function pickNext(exclude) {
    var bag; try { bag = JSON.parse(ls('sx-bg-bag') || '[]'); } catch (e) { bag = []; }
    bag = bag.filter(function (id) { return ids.indexOf(id) >= 0 && id !== exclude; });
    if (!bag.length) { bag = ids.filter(function (id) { return id !== exclude; }); for (var i = bag.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = bag[i]; bag[i] = bag[j]; bag[j] = t; } }
    var id = bag.shift(); ls('sx-bg-bag', JSON.stringify(bag)); return id;
  }
  function entry(id) { return A.backgrounds.filter(function (b) { return b.id === id; })[0]; }
  var root = D.createElement('div'); root.id = 'sx-bg'; root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '<div class="sx-bg-layer"></div><div class="sx-bg-layer"></div><div class="sx-bg-scrim"></div>';
  D.documentElement.appendChild(root);
  var layers = root.querySelectorAll('.sx-bg-layer'), active = 0, cur = null, timer = null, PERIOD_MIN = 50000, PERIOD_SPAN = 30000;

  function show(id, instant) {
    var e = entry(id); if (!e) return; var next = layers[1 - active], old = layers[active], m = mode();
    if (m === 'off') { root.className = 'sx-off'; return; } root.className = '';
    next.innerHTML = ''; next.classList.remove('on');
    var portrait = innerHeight > innerWidth, img = new Image(); img.alt = ''; img.decoding = 'async'; img.src = portrait ? e.poster.v : e.poster.h; next.appendChild(img);
    function reveal() {
      next.classList.add('on'); if (!instant) old.classList.remove('on'); active = 1 - active; cur = id;
      if (m === 'animated') {
        var f = D.createElement('iframe'); f.tabIndex = -1; f.title = ''; f.setAttribute('aria-hidden', 'true'); f.setAttribute('scrolling', 'no'); f.className = 'sx-bg-frame';
        f.src = e.file + '?theme=' + (W.SXTheme ? W.SXTheme.get() : 'dark') + '&dpr=1.25';
        f.onload = function () { setTimeout(function () { f.classList.add('on'); }, 300); };
        next.appendChild(f);
      }
      setTimeout(function () { if (old !== layers[active]) old.innerHTML = ''; }, instant ? 0 : 2800);
    }
    if (img.complete) reveal(); else { img.onload = reveal; img.onerror = reveal; }
  }
  function schedule(ms) {
    clearTimeout(timer);
    timer = setTimeout(function () { if (D.hidden) { schedule(5000); return; } var id = pickNext(cur); ss('sx-bg-cur', id + '|' + Date.now()); show(id); schedule(PERIOD_MIN + Math.random() * PERIOD_SPAN); }, ms);
  }
  /* continue the same scene across page loads until its time is up */
  var st = (ss('sx-bg-cur') || '').split('|'), id0 = st[0], age = Date.now() - (+st[1] || 0), period = PERIOD_MIN + PERIOD_SPAN / 2;
  if (!entry(id0) || age > period) { id0 = pickNext(id0); ss('sx-bg-cur', id0 + '|' + Date.now()); age = 0; }
  show(id0, true); schedule(Math.max(8000, period - age));
  W.SXBackdrop = {
    mode: mode, next: function () { var id = pickNext(cur); ss('sx-bg-cur', id + '|' + Date.now()); show(id); schedule(PERIOD_MIN + Math.random() * PERIOD_SPAN); },
    setMode: function (m) { ls('sx-bg-mode', m); show(cur || id0, true); },
    current: function () { return cur; }
  };
  W.addEventListener('sx-theme', function (e) { var f = root.querySelector('.sx-bg-frame'); if (f && f.contentWindow) try { f.contentWindow.postMessage({ type: 'sx-theme', value: e.detail.theme }, '*'); } catch (x) {} });
  D.addEventListener('visibilitychange', function () { var f = root.querySelector('.sx-bg-frame'); if (f && f.contentWindow) try { f.contentWindow.postMessage({ type: D.hidden ? 'sx-pause' : 'sx-resume' }, '*'); } catch (x) {} });
})();
