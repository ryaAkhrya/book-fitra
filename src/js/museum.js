/**
 * PAMERAN FOTO
 * Galeri layar penuh yang dibuka dari tombol "Lanjut ke pameran" di dalam lipatan Chapter II.
 * Isi galeri diambil dari `STORY_CONTENT.museum` (src/data/storyContent.js).
 *
 * Cara keliling: geser (sentuh), scroll / roda mouse, tombol panah di layar, atau tombol
 * panah kiri/kanan di keyboard. Klik sebuah karya untuk melihatnya lebih dekat.
 */
(function () {
  'use strict';

  var data = window.STORY_CONTENT && window.STORY_CONTENT.museum;
  if (!data || !Array.isArray(data.works) || !data.works.length) return;

  var reduceMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var FRAMES = ['gold', 'black', 'wood', 'white'];

  var root = null, hall = null, items = [], works = [], counter = null, progress = null;
  var prevBtn = null, nextBtn = null, zoom = null, zoomImg = null, zoomPlaque = null;
  var opener = null, zoomIndex = -1, current = 0, wheelLock = 0, scrollRaf = 0, observer = null;

  function txt(v) { return v == null ? '' : String(v).trim(); }
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- membangun galeri (sekali, saat pertama dibuka) ---------- */
  function plaque(w, i, extraCls) {
    var p = el('div', 'mz-plaque' + (extraCls ? ' ' + extraCls : ''));
    p.appendChild(el('span', 'mz-no', 'No. ' + pad(i + 1)));
    p.appendChild(el('span', 'mz-title', txt(w.title) || 'Tanpa judul'));
    p.appendChild(el('span', 'mz-artist', txt(data.artist) + (data.year ? ', ' + txt(data.year) : '')));
    if (txt(w.medium)) p.appendChild(el('span', 'mz-medium', txt(w.medium)));
    return p;
  }

  function rope() {
    var r = el('div', 'mz-rope');
    r.setAttribute('aria-hidden', 'true');
    r.innerHTML =
      '<svg viewBox="0 0 240 60" preserveAspectRatio="none" focusable="false">' +
      '<path d="M14 14 Q120 46 226 14" fill="none" stroke="#9E2A33" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M14 14 Q120 46 226 14" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1.5" stroke-linecap="round"/>' +
      '</svg><span class="mz-post mz-post-l"></span><span class="mz-post mz-post-r"></span>';
    return r;
  }

  function build() {
    root = el('div', 'museum');
    root.id = 'museum';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', txt(data.kicker) + ': ' + txt(data.title));
    root.hidden = true;

    var top = el('div', 'mz-top');
    var exit = el('button', 'mz-exit');
    exit.type = 'button';
    exit.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
    exit.appendChild(el('span', null, txt(data.exitLabel) || 'Keluar'));
    exit.addEventListener('click', close);
    var brand = el('p', 'mz-brand');
    brand.appendChild(el('span', 'mz-brand-k', txt(data.kicker)));
    brand.appendChild(el('span', 'mz-brand-t', txt(data.title)));
    top.appendChild(brand);
    top.appendChild(exit);
    root.appendChild(top);

    root.appendChild(el('div', 'mz-rail'));

    hall = el('div', 'mz-hall');
    hall.setAttribute('tabindex', '-1');

    // Dinding pembuka
    var intro = el('section', 'mz-item mz-wall mz-intro');
    intro.appendChild(el('span', 'mz-lamp'));
    var introText = el('div', 'mz-wall-text');
    introText.appendChild(el('p', 'mz-kicker', txt(data.kicker)));
    introText.appendChild(el('h2', 'mz-hero', txt(data.title)));
    introText.appendChild(el('p', 'mz-sub', txt(data.subtitle)));
    introText.appendChild(el('span', 'mz-rule'));
    introText.appendChild(el('p', 'mz-meta', txt(data.meta)));
    var hint = el('p', 'mz-hint');
    hint.appendChild(el('span', null, txt(data.enterHint)));
    hint.appendChild(el('span', 'mz-hint-arrow', '→'));
    introText.appendChild(hint);
    intro.appendChild(introText);
    var bench = el('span', 'mz-bench');
    bench.setAttribute('aria-hidden', 'true');
    intro.appendChild(bench);
    hall.appendChild(intro);

    // Karya
    data.works.forEach(function (w, i) {
      var fig = el('figure', 'mz-item mz-work frame-' + FRAMES[i % FRAMES.length]);
      fig.setAttribute('data-index', String(i));
      fig.appendChild(el('span', 'mz-lamp'));
      fig.appendChild(el('span', 'mz-glow'));
      var btn = el('button', 'mz-frame');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Lihat lebih dekat: ' + (txt(w.title) || 'karya ' + (i + 1)));
      var mat = el('span', 'mz-mat');
      var img = el('img');
      img.src = txt(w.src);
      img.alt = txt(w.alt) || ('Karya nomor ' + (i + 1) + ': ' + txt(w.title));
      img.loading = i < 3 ? 'eager' : 'lazy';
      img.decoding = 'async';
      mat.appendChild(img);
      btn.appendChild(mat);
      btn.addEventListener('click', function () { openZoom(i); });
      var piece = el('div', 'mz-piece');
      piece.appendChild(btn);
      var cap = el('figcaption');
      cap.appendChild(plaque(w, i));
      piece.appendChild(cap);
      fig.appendChild(piece);
      fig.appendChild(rope());
      hall.appendChild(fig);
      works.push(fig);
    });

    // Dinding penutup
    var outro = el('section', 'mz-item mz-wall mz-outro');
    outro.appendChild(el('span', 'mz-lamp'));
    var outroText = el('div', 'mz-wall-text');
    outroText.appendChild(el('h2', 'mz-closing', txt(data.closingTitle)));
    outroText.appendChild(el('span', 'mz-rule'));
    outroText.appendChild(el('p', 'mz-note', txt(data.closingNote)));
    var back = el('button', 'mz-back', txt(data.backLabel) || 'Kembali');
    back.type = 'button';
    back.addEventListener('click', close);
    outroText.appendChild(back);
    outro.appendChild(outroText);
    hall.appendChild(outro);

    root.appendChild(hall);
    root.appendChild(el('div', 'mz-floor'));

    // Navigasi bawah
    var nav = el('div', 'mz-nav');
    prevBtn = el('button', 'mz-arrow mz-prev');
    prevBtn.type = 'button';
    prevBtn.setAttribute('aria-label', txt(data.prevLabel) || 'Sebelumnya');
    prevBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    prevBtn.addEventListener('click', function () { go(current - 1); });
    nextBtn = el('button', 'mz-arrow mz-next');
    nextBtn.type = 'button';
    nextBtn.setAttribute('aria-label', txt(data.nextLabel) || 'Berikutnya');
    nextBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    nextBtn.addEventListener('click', function () { go(current + 1); });
    var mid = el('div', 'mz-count');
    counter = el('span', 'mz-count-txt');
    counter.setAttribute('aria-live', 'polite');
    var bar = el('span', 'mz-progress');
    progress = el('span', 'mz-progress-fill');
    bar.appendChild(progress);
    mid.appendChild(counter);
    mid.appendChild(bar);
    nav.appendChild(prevBtn);
    nav.appendChild(mid);
    nav.appendChild(nextBtn);
    root.appendChild(nav);

    // Lihat lebih dekat
    zoom = el('div', 'mz-zoom');
    zoom.hidden = true;
    zoom.setAttribute('role', 'dialog');
    zoom.setAttribute('aria-modal', 'true');
    zoom.setAttribute('aria-label', 'Karya diperbesar');
    var zoomClose = el('button', 'mz-zoom-close');
    zoomClose.type = 'button';
    zoomClose.setAttribute('aria-label', 'Tutup tampilan dekat');
    zoomClose.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
    zoomClose.addEventListener('click', closeZoom);
    var zoomBody = el('div', 'mz-zoom-body');
    zoomImg = el('img', 'mz-zoom-img');
    zoomImg.alt = '';
    zoomPlaque = el('div', 'mz-zoom-plaque');
    zoomBody.appendChild(zoomImg);
    zoomBody.appendChild(zoomPlaque);
    zoom.appendChild(zoomBody);
    zoom.appendChild(zoomClose);
    zoom.addEventListener('click', function (e) { if (e.target === zoom || e.target === zoomBody) closeZoom(); });
    root.appendChild(zoom);

    items = Array.prototype.slice.call(hall.querySelectorAll('.mz-item'));
    hall.addEventListener('scroll', onScroll, { passive: true });
    hall.addEventListener('wheel', onWheel, { passive: false });

    // Lampu sorot menyala saat karya berada di tengah layar.
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) en.target.classList.add('is-lit'); });
      }, { root: hall, threshold: 0.55 });
      items.forEach(function (it) { observer.observe(it); });
    } else {
      items.forEach(function (it) { it.classList.add('is-lit'); });
    }

    document.body.appendChild(root);
  }

  /* ---------- navigasi ---------- */
  function go(i, instant) {
    i = Math.max(0, Math.min(items.length - 1, i));
    var it = items[i];
    var left = it.offsetLeft - (hall.clientWidth - it.offsetWidth) / 2;
    hall.scrollTo({ left: left, behavior: instant || reduceMQ.matches ? 'auto' : 'smooth' });
    setCurrent(i);
  }

  function setCurrent(i) {
    current = i;
    var last = items.length - 1;
    prevBtn.disabled = i <= 0;
    nextBtn.disabled = i >= last;
    var label;
    if (i === 0) label = 'Pintu masuk';
    else if (i === last) label = 'Pintu keluar';
    else label = 'Karya ' + pad(i) + ' / ' + pad(works.length);
    if (counter.textContent !== label) counter.textContent = label;
    progress.style.transform = 'scaleX(' + (last ? i / last : 1) + ')';
    items.forEach(function (it, k) { it.classList.toggle('is-current', k === i); });
  }

  function onScroll() {
    if (scrollRaf) return;
    scrollRaf = window.requestAnimationFrame(function () {
      scrollRaf = 0;
      var mid = hall.scrollLeft + hall.clientWidth / 2;
      var best = 0, bestD = Infinity;
      items.forEach(function (it, k) {
        var d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - mid);
        if (d < bestD) { bestD = d; best = k; }
      });
      if (best !== current) setCurrent(best);
    });
  }

  // Roda mouse ke atas/bawah = pindah satu karya.
  function onWheel(e) {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    var now = Date.now();
    if (now < wheelLock || Math.abs(e.deltaY) < 8) return;
    wheelLock = now + 520;
    go(current + (e.deltaY > 0 ? 1 : -1));
  }

  /* ---------- lihat lebih dekat ---------- */
  function openZoom(i) {
    var w = data.works[i];
    zoomIndex = i;
    zoomImg.src = txt(w.src);
    zoomImg.alt = txt(w.alt) || txt(w.title);
    zoomPlaque.innerHTML = '';
    zoomPlaque.appendChild(plaque(w, i, 'is-large'));
    zoom.hidden = false;
    zoom.offsetWidth; // mulai transisi dari keadaan tertutup
    zoom.classList.add('is-open');
    zoom.querySelector('.mz-zoom-close').focus();
  }
  function closeZoom() {
    if (!zoom || zoom.hidden) return;
    zoom.classList.remove('is-open');
    zoom.hidden = true;
    var btn = works[zoomIndex] && works[zoomIndex].querySelector('.mz-frame');
    if (btn) btn.focus({ preventScroll: true });
  }

  /* ---------- buka & tutup ---------- */
  function open(fromBtn) {
    if (!root) build();
    opener = fromBtn || document.activeElement;
    root.hidden = false;
    document.documentElement.classList.add('museum-open');
    root.offsetWidth;
    root.classList.add('is-open');
    items.forEach(function (it) { it.classList.remove('is-lit'); });
    go(0, true);
    if (!observer) items.forEach(function (it) { it.classList.add('is-lit'); });
    else window.setTimeout(function () { items[0].classList.add('is-lit'); }, 350);
    window.setTimeout(function () { root.querySelector('.mz-exit').focus({ preventScroll: true }); }, 60);
  }

  function close() {
    if (!root || root.hidden) return;
    closeZoom();
    root.classList.remove('is-open');
    document.documentElement.classList.remove('museum-open');
    var finish = function () {
      root.hidden = true;
      if (opener && document.contains(opener)) {
        try { opener.focus({ preventScroll: true }); } catch (e) { opener.focus(); }
      }
    };
    if (reduceMQ.matches) finish(); else window.setTimeout(finish, 420);
  }

  function isOpen() { return root && !root.hidden && root.classList.contains('is-open'); }

  /* ---------- keyboard: ditangkap duluan supaya halaman buku tidak ikut terbalik ---------- */
  window.addEventListener('keydown', function (e) {
    if (!isOpen()) return;
    if (e.key === 'Escape') { e.preventDefault(); if (!zoom.hidden) closeZoom(); else close(); return; }
    if (!zoom.hidden) {
      if (e.key === 'Tab') { e.preventDefault(); zoom.querySelector('.mz-zoom-close').focus(); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') e.preventDefault();
      return;
    }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(items.length - 1); }
    else if (e.key === 'Tab') {
      // Fokus tetap di dalam galeri.
      var f = Array.prototype.slice.call(root.querySelectorAll('button:not([disabled])')).filter(function (b) { return b.offsetParent !== null && !b.closest('.mz-zoom'); });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }, true);

  // Pintu masuk: tombol di dalam lipatan Chapter II.
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-action="museum"]') : null;
    if (!t) return;
    e.preventDefault();
    open(t);
  });

  window.addEventListener('resize', function () { if (isOpen()) go(current, true); });
})();
