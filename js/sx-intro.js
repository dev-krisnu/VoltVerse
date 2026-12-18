/* Simulate-X opening animation: plays one of the logo animations, never repeating until all have played (shuffle bag). */
(function () {
  'use strict';
  var A = window.SX_ASSETS, W = window;
  if (!A || !A.intros || !A.intros.length) return;
  var BAG = 'sx-intro-bag';
  function load(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function pick() {
    var ids = A.intros.map(function (i) { return i.id; }), bag = load(BAG);
    if (!Array.isArray(bag)) bag = [];
    bag = bag.filter(function (id) { return ids.indexOf(id) >= 0; });
    if (!bag.length) { bag = ids.slice(); for (var i = bag.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = bag[i]; bag[i] = bag[j]; bag[j] = t; } }
    var id = bag.shift(); save(BAG, bag);
    return A.intros.filter(function (i) { return i.id === id; })[0];
  }
  W.SXIntro = {
    /* Returns { el, seconds } for the overlay, or null. The caller removes el. */
    mount: function (root, theme) {
      var it = pick(); if (!it) return null;
      var th = theme || (W.SXTheme ? W.SXTheme.get() : 'dark');
      var el = document.createElement('div'); el.id = 'vn'; el.className = 'vn-sx'; el.setAttribute('role', 'presentation');
      var f = document.createElement('iframe'); f.title = 'Simulate-X Electrical'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true'); f.setAttribute('scrolling', 'no');
      f.src = it.file + '?theme=' + th + '&dpr=' + (matchMedia('(pointer:coarse)').matches ? '1.25' : '1.75');
      var b = document.createElement('button'); b.type = 'button'; b.className = 'vn-skip'; b.textContent = 'Skip';
      el.appendChild(f); el.appendChild(b); (root || document.documentElement).appendChild(el);
      return { el: el, seconds: it.seconds, id: it.id, skipBtn: b };
    }
  };
})();
