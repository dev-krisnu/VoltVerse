/* Simulate-X Electrical 3.0 shared runtime: rotating glass backgrounds, page info (i) button, ambient music toggle, scroll-safety. Loaded on every page. */
(function () {
  'use strict';
  var D = document, R = D.documentElement, W = window;
  var coarse = W.matchMedia && matchMedia('(pointer:coarse)').matches;
  var reduced = W.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (page.indexOf('.') < 0) page += '.html';

  /* ---------- 1. Background scenes: change every 75 s, same scene on every page (time-based) ---------- */
  var SCENES = [
    ['#050b1f', '#0b3a5c', '#00c6ff', '#7c3aed'], /* midnight ocean */
    ['#0a0618', '#3b0f5c', '#ff4fa3', '#22d3ee'], /* neon dusk */
    ['#03130f', '#0b4a3a', '#34d399', '#38bdf8'], /* aurora forest */
    ['#140805', '#5a1f0a', '#fb923c', '#f43f5e'], /* ember */
    ['#06081a', '#1e1b6b', '#818cf8', '#22d3ee'], /* deep indigo */
    ['#07131a', '#0e4f5c', '#2dd4bf', '#fde047']  /* lagoon */
  ];
  var SCENE_MS = 75000;
  function mkBg() {
    if (D.getElementById('vx-bg')) return;
    var b = D.createElement('div'); b.id = 'vx-bg'; b.setAttribute('aria-hidden', 'true');
    b.innerHTML = '<i class="vx-o o1"></i><i class="vx-o o2"></i><i class="vx-o o3"></i><i class="vx-grain"></i>';
    D.body.insertBefore(b, D.body.firstChild);
  }
  function applyScene() {
    var s = SCENES[Math.floor(Date.now() / SCENE_MS) % SCENES.length];
    R.style.setProperty('--vx-a', s[0]); R.style.setProperty('--vx-b', s[1]); R.style.setProperty('--vx-c', s[2]); R.style.setProperty('--vx-d', s[3]);
  }
  applyScene(); setInterval(function () { if (!D.hidden) applyScene(); }, 5000);

  /* ---------- 2. Page info ---------- */
  var G3D = { t: '3D model pages', s: ['Drag with one finger or the mouse to rotate the model.', 'Pinch or scroll to zoom. Right-drag or two fingers to pan.', 'Tap a part name below the model to highlight it and read how it works.', 'On a phone the model stays on top and only the description scrolls.', 'Use the bottom bar to go Home or to a related page.'] };
  var INFO = {
    'index.html': { t: 'Home', s: ['Tap a category to open it, tap a tool to read about it, then press Open to go inside.', 'Hobby Electronics and the Quiz are the two chips at the top.', 'The background changes every minute. Use the music button to turn ambient sound on or off.'] },
    'hobby-electronics.html': { t: 'Hobby Electronics', s: ['Two tabs: Components and Projects.', 'Components: the wheel and the details panel each scroll on their own. Drag the 3D board to rotate it.', 'Pin labels shows pin names and numbers on the model. Each part shows an approximate price in rupees and dollars.', 'Projects: pick a project to see parts, wiring, code idea and the circuit with current flow.'] },
    'quiz.html': { t: 'Quiz', s: ['Press Start. You get 10 questions per round.', 'Tap an answer to see right or wrong with a short explanation.', 'Your score is shown at the end of each round.'] },
    'faq.html': { t: 'FAQ & Interview', s: ['Use the two tabs: FAQ for quick answers, Interview for interview questions by subject.', 'Search or pick a subject chip, then tap a question to open its answer.', 'The list scrolls on its own, the tabs and search stay in place.'] },
    'transformer-calculator.html': { t: 'Transformer Calculator', s: ['Change turns, voltage, frequency or load with the sliders and boxes.', 'Results and the 3D transformer update live.', 'Drag the model to rotate it, scroll or pinch to zoom.'] },
    'transformer-design.html': { t: 'Transformer Design', s: ['Enter the rating, voltage and frequency, then read the core, winding and materials results.', 'Scroll down for the materials required list.'] },
    'wire-directory.html': { t: 'Wire Directory', s: ['Pick a wire size to see its current rating and use.', 'Use the voltage drop calculator with length, current and voltage.'] },
    'symbols.html': { t: 'Symbols Guide', s: ['Search or filter by group, tap a symbol to see its name and meaning.'] },
    'safety-guide.html': { t: 'Safety Guide', s: ['Read each rule card, then take the short safety quiz at the end.'] },
    'ppe.html': { t: 'Arc Flash PPE', s: ['Choose a PPE category. Drag the person to rotate, tap a gear piece to see what it protects.'] }
  };
  function infoFor() {
    if (INFO[page]) return INFO[page];
    if (/^switch/.test(page)) return { t: 'Switch pages', s: ['Drag to rotate the switch, tap it to toggle ON and OFF.', 'Pick a part name to see what it does.', 'The circuit symbol and a typical use are listed below.'] };
    if (D.querySelector('canvas')) return G3D;
    return { t: 'This page', s: ['Scroll to read. Use the bottom bar to go Home or to a related page.'] };
  }
  function openInfo() {
    var i = infoFor(), m = D.getElementById('vx-info'); if (m) m.remove();
    m = D.createElement('div'); m.id = 'vx-info'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = '<div class="vx-card"><div class="vx-ch"><b>How to use: ' + i.t + '</b><button type="button" aria-label="Close">&times;</button></div><ul>' + i.s.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
    D.body.appendChild(m); requestAnimationFrame(function () { m.classList.add('on'); });
    function close() { m.classList.remove('on'); setTimeout(function () { m.remove(); }, 220); }
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('button')) close(); });
    D.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); D.removeEventListener('keydown', esc); } });
  }

  /* ---------- 3. Ambient music: generated live with WebAudio (no files). Off until the person taps. ---------- */
  var AC = null, master = null, running = false, timer = 0;
  var CH = [[0, 7, 12, 16], [-3, 4, 9, 12], [-5, 2, 7, 11], [-7, 0, 5, 9]];
  function startMusic() {
    var Ctx = W.AudioContext || W.webkitAudioContext; if (!Ctx) return false;
    if (!AC) { AC = new Ctx(); master = AC.createGain(); master.gain.value = 0; var lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; master.connect(lp); lp.connect(AC.destination); }
    if (AC.resume) AC.resume(); master.gain.cancelScheduledValues(AC.currentTime); master.gain.linearRampToValueAtTime(.12, AC.currentTime + 3);
    running = true; var n = 0;
    function chord() {
      if (!running) return; var c = CH[n++ % CH.length], t = AC.currentTime;
      c.forEach(function (st, k) {
        var o = AC.createOscillator(), g = AC.createGain(); o.type = k % 2 ? 'triangle' : 'sine'; o.frequency.value = 110 * Math.pow(2, st / 12) * (k > 1 ? 2 : 1); o.detune.value = (k - 1.5) * 4;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + 3); g.gain.linearRampToValueAtTime(0, t + 9); o.connect(g); g.connect(master); o.start(t); o.stop(t + 9.5);
      });
      timer = setTimeout(chord, 6500);
    }
    chord(); return true;
  }
  function stopMusic() { running = false; clearTimeout(timer); if (AC && master) { master.gain.cancelScheduledValues(AC.currentTime); master.gain.linearRampToValueAtTime(0, AC.currentTime + 1); } }
  var musicPref = '0'; try { musicPref = localStorage.getItem('vx:music') || '0'; } catch (e) {}

  /* ---------- 4. Buttons ---------- */
  function mkTools() {
    if (D.getElementById('vx-tools')) return;
    var t = D.createElement('div'); t.id = 'vx-tools';
    t.innerHTML = '<button type="button" id="vx-music" aria-label="Ambient music" aria-pressed="false"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></button><button type="button" id="vx-i" aria-label="How to use this page"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v5.5M12 7.6v.1"/></svg></button><button type="button" id="vx-theme" aria-label="Switch theme"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button><button type="button" id="vx-bgm" aria-label="Background"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg></button>';
    var hd = D.querySelector('.vk-head') || D.querySelector('header');
    if (hd && getComputedStyle(hd).position !== 'fixed') { var dsp = getComputedStyle(hd).display; t.className = 'in-head' + (/flex|grid/.test(dsp) ? '' : ' abs'); if (t.className.indexOf('abs') > 0 && getComputedStyle(hd).position === 'static') hd.style.position = 'relative'; hd.appendChild(t); } else { D.body.appendChild(t); }
    t.querySelector('#vx-i').addEventListener('click', openInfo);
    var thBtn = t.querySelector('#vx-theme'), bgBtn = t.querySelector('#vx-bgm'), MODES = ['auto', 'animated', 'still', 'off'], MODE_LABEL = { auto: 'Background: automatic', animated: 'Background: animated', still: 'Background: still images', off: 'Background: off' };
    var SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', MOON = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
    function syncTheme() { var th = window.SXTheme ? SXTheme.get() : 'dark'; thBtn.setAttribute('aria-label', th === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); thBtn.querySelector('svg').innerHTML = th === 'dark' ? SUN : MOON; }
    function syncBg() { var m = localStorage.getItem('sx-bg-mode') || 'auto'; bgBtn.setAttribute('aria-label', MODE_LABEL[m] + '. Tap to change'); bgBtn.setAttribute('title', MODE_LABEL[m]); }
    thBtn.addEventListener('click', function () { if (window.SXTheme) SXTheme.toggle(); });
    bgBtn.addEventListener('click', function () { var m = localStorage.getItem('sx-bg-mode') || 'auto', n = MODES[(MODES.indexOf(m) + 1) % MODES.length]; if (window.SXBackdrop) SXBackdrop.setMode(n); else localStorage.setItem('sx-bg-mode', n); syncBg(); });
    window.addEventListener('sx-theme', syncTheme); syncTheme(); syncBg();
    if (matchMedia('(max-width:560px)').matches) {
      t.classList.add('compact');
      var more = D.createElement('button'); more.type = 'button'; more.id = 'vx-more'; more.setAttribute('aria-label', 'Page tools'); more.setAttribute('aria-expanded', 'false');
      more.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>';
      t.insertBefore(more, t.firstChild);
      more.addEventListener('click', function (e) { e.stopPropagation(); more.setAttribute('aria-expanded', t.classList.toggle('open') ? 'true' : 'false'); });
      D.addEventListener('click', function (e) { if (!t.contains(e.target)) { t.classList.remove('open'); more.setAttribute('aria-expanded', 'false'); } });
    }
    var mb = t.querySelector('#vx-music');
    function paint() { mb.setAttribute('aria-pressed', running ? 'true' : 'false'); mb.classList.toggle('on', running); }
    mb.addEventListener('click', function () { if (running) { stopMusic(); musicPref = '0'; } else { startMusic(); musicPref = '1'; } try { localStorage.setItem('vx:music', musicPref); } catch (e) {} paint(); });
    /* browsers only allow sound after a tap: resume on the first touch if it was on before */
    if (musicPref === '1') { var once = function () { if (!running) { startMusic(); paint(); } }; D.addEventListener('pointerdown', once, { once: true }); }
  }
  D.addEventListener('visibilitychange', function () { if (!AC) return; if (D.hidden) { if (running) master.gain.value = 0; } else if (running) master.gain.linearRampToValueAtTime(.12, AC.currentTime + 1); });

  function init() { mkBg(); mkTools(); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})();
