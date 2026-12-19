/* Simulate-X theme: dark (default) or light, or follow the system. Runs in <head> before first paint so the page never flashes the wrong theme. */
(function () {
  'use strict';
  var KEY = 'sx-theme', R = document.documentElement, mq = window.matchMedia ? matchMedia('(prefers-color-scheme: light)') : null;
  function pref() { try { var p = localStorage.getItem(KEY); return p === 'light' || p === 'system' ? p : 'dark'; } catch (e) { return 'dark'; } }
  function resolve(p) { return p === 'system' ? (mq && mq.matches ? 'light' : 'dark') : p; }
  function apply() {
    var p = pref(), t = resolve(p);
    R.setAttribute('data-theme', t); R.setAttribute('data-theme-pref', p); R.style.colorScheme = t;
    R.classList.toggle('dark', t === 'dark'); /* pages written with Tailwind dark: variants follow the theme too */
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', t === 'light' ? '#f4f7fc' : '#080c14');
    try { window.dispatchEvent(new CustomEvent('sx-theme', { detail: { theme: t, pref: p } })); } catch (e) {}
  }
  window.SXTheme = {
    pref: pref, get: function () { return resolve(pref()); },
    set: function (p) { try { localStorage.setItem(KEY, p); } catch (e) {} apply(); },
    toggle: function () { this.set(this.get() === 'dark' ? 'light' : 'dark'); }
  };
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { if (pref() === 'system') apply(); });
  window.addEventListener('storage', function (e) { if (e.key === KEY) apply(); });
  function markStages() {
    /* anything that holds a 3D canvas is a dark stage: it keeps its dark look in the light theme */
    var list = document.querySelectorAll('.vk-stage,.viewport-container,#canvas-container,[id$="-canvas-wrap"],[id*="callout"]');
    for (var i = 0; i < list.length; i++) list[i].setAttribute('data-sx-stage', '');
    var cv = document.querySelectorAll('canvas');
    for (var j = 0; j < cv.length; j++) {
      var par = cv[j].parentElement;
      /* a canvas wrapper holding little text is a viewer; a page wrapper that merely contains a decorative canvas is not */
      if (par && !cv[j].closest('#sx-bg') && (par.textContent || '').trim().length < 400) par.setAttribute('data-sx-stage', '');
    }
  }
  apply();
  document.addEventListener('DOMContentLoaded', function () { apply(); markStages(); setTimeout(markStages, 1500); });
})();
