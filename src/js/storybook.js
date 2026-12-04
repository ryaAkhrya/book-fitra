(function () {
  'use strict';

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function mq(q) { return window.matchMedia ? window.matchMedia(q) : { matches: false }; }

  var reduceMQ = mq('(prefers-reduced-motion: reduce)');
  var spreadMQ = mq('(min-width: 900px) and (min-height: 560px)');
  function reduce() { return reduceMQ.matches; }

  var DUR = { flip: 1100, chapter: 950, open: 1500, close: 1300 };

  /*
   * MOTION ENGINE
   * Every turning surface (page or cover) is animated with densely sampled keyframes
   * on a linear timeline. The easing is baked into the samples, which means:
   *  - the 90° point always lands exactly halfway, so the front face can be swapped for
   *    the back face at that instant (no reliance on `backface-visibility`, which some
   *    browsers drop and then show mirrored text), and
   *  - light, shadow and lift stay perfectly in sync with the angle.
   * The symmetric curve mimics a real page: it peels off slowly, swings fast across the
   * spine, and settles gently.
   */
  var SAMPLES = 36;
  function easeTurn(t) {
    var cubic = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    var sine = -(Math.cos(Math.PI * t) - 1) / 2;
    return cubic * .55 + sine * .45;
  }
  function sample(fn) {
    var frames = [];
    for (var i = 0; i <= SAMPLES; i++) {
      var t = i / SAMPLES;
      var f = fn(t, easeTurn(t));
      f.offset = t;
      frames.push(f);
    }
    return frames;
  }
  /** Face visibility that flips exactly at the halfway (90°) mark. */
  function faceFrames(visibleFirst) {
    var a = visibleFirst ? 'visible' : 'hidden', b = visibleFirst ? 'hidden' : 'visible';
    return [{ visibility: a, offset: 0 }, { visibility: a, offset: .5 }, { visibility: b, offset: .5 }, { visibility: b, offset: 1 }];
  }
  function r2(n) { return Math.round(n * 100) / 100; }

  /**
   * Page turn from angle `from` to `to` (degrees around the spine). The page lifts off
   * the paper (translateZ) and its free edge trails slightly (skew) like real paper.
   * `fade` fades the page out at the end (phones, where there is no left page) and
   * `fadeIn` fades it in at the start (turning back on phones).
   */
  function turnFrames(persp, from, to, fade, fadeIn) {
    var dir = to > from ? 1 : -1;
    return sample(function (t, e) {
      var deg = from + (to - from) * e;
      var travel = Math.abs(deg - from) / 180;
      var lift = Math.sin(Math.PI * travel) * 18;
      var skew = -dir * Math.sin(2 * Math.PI * travel) * 1.1;
      var f = { transform: 'perspective(' + persp + 'px) translateZ(' + r2(lift) + 'px) rotateY(' + r2(deg) + 'deg) skewY(' + r2(skew) + 'deg)' };
      if (fade) f.opacity = r2(travel > .8 ? 1 - (travel - .8) / .2 : 1);
      if (fadeIn) f.opacity = r2(travel < .2 ? travel / .2 : 1);
      return f;
    });
  }
  /** Shading of each face: darker the more it tilts away from the reader. */
  function shadeFrames(from, to, face) {
    return sample(function (t, e) {
      var a = Math.abs(from + (to - from) * e);           // 0..180
      var tilt = face === 'front' ? Math.min(a, 90) / 90 : Math.min(180 - a, 90) / 90;
      return { opacity: r2(tilt * (face === 'front' ? .42 : .5)) };
    });
  }
  function castFrames() {
    // Shadow the lifting page throws on the page underneath; gone once it passes 90°.
    return sample(function (t, e) {
      var p = Math.min(e * 2, 1);
      return { opacity: r2(Math.sin(Math.PI * p) * .8), transform: 'scaleX(' + r2(1 - p) + ')' };
    });
  }
  function sheenFrames() {
    return sample(function (t, e) {
      return { opacity: r2(Math.sin(Math.PI * e) * .9), backgroundPosition: r2(110 - 120 * e) + '% 0' };
    });
  }
  /** Cover swing; on phones the cover fades as it passes the spine. */
  function coverFrames(from, to, single) {
    var opening = to < from;
    return sample(function (t, e) {
      var deg = from + (to - from) * e;
      var travel = Math.abs(deg - from) / 180;
      var f = { transform: 'perspective(2600px) translateZ(' + r2(Math.sin(Math.PI * travel) * 30) + 'px) rotateY(' + r2(deg) + 'deg)' };
      if (single) {
        var a = Math.abs(deg); // 0 closed .. 180 open
        f.opacity = r2(a > 140 ? 1 - (a - 140) / 40 : 1);
      }
      return f;
    });
  }
  function bookSlideFrames(fromPct, toPct) {
    return sample(function (t, e) { return { transform: 'translateX(' + r2(fromPct + (toPct - fromPct) * e) + '%)' }; });
  }
  var EASE_SOFT = 'cubic-bezier(.2,.7,.2,1)';
  var STORE_KEY = 'buku-cerita-pembatas-v2';

  var book = $('#book'), desk = $('#desk'), source = $('#pages');
  var slotL = $('#slot-left'), slotR = $('#slot-right');
  var leaf = $('#leaf'), leafF = $('#leaf-front'), leafB = $('#leaf-back'), cast = $('#cast');
  var cover = $('#cover'), coverBackPage = $('#cover-back-page');
  var ribbon = $('#ribbon'), tabsEl = $('#tabs'), openBtn = $('#btn-open');
  var prevBtn = $('#btn-prev'), nextBtn = $('#btn-next'), tocBtn = $('#btn-toc'), markBtn = $('#btn-mark');
  var gotoMarkBtn = $('#btn-goto-mark'), closeBtn = $('#btn-close');
  var cornerPrev = $('#corner-prev'), cornerNext = $('#corner-next');
  var bandPage = $('#band-page'), bandChapter = $('#band-chapter'), bandDot = $('#band-dot'), announcer = $('#announcer');
  var stackL = $('.stack-l'), stackR = $('.stack-r');

  var state = { open: false, busy: false, cur: 0, mode: '', answer: null, mark: null, markAnchor: null, found: {} };

  // Page-dependent data, rebuilt whenever the pages are laid out again.
  var pages = [], LAST = 0, LOCK_FROM = 0, endingPage = null, chapters = [], discoveryBtns = [];

  /* ---------- util ---------- */
  function maxPage() { return state.answer ? LAST : LOCK_FROM - 1; }
  function leftOf(i) { return i - (i % 2); }
  function key() { return state.mode === 'spread' ? leftOf(state.cur) : state.cur; }
  function visible() {
    if (state.mode === 'spread') { var L = leftOf(state.cur); return L + 1 <= LAST ? [L, L + 1] : [L]; }
    return [state.cur];
  }
  function pageName(i) { return i === 0 ? 'sampul dalam' : 'hal. ' + i; }
  function announce(msg) { announcer.textContent = ''; window.setTimeout(function () { announcer.textContent = msg; }, 60); }
  function park(el) { if (el && el.parentNode !== source) source.appendChild(el); }
  function clearBox(box) { $$(':scope > .page', box).forEach(park); }
  function putPage(box, i) { clearBox(box); if (i == null || !pages[i]) return; box.insertBefore(pages[i], box.firstChild); }
  function clearAll() { [slotL, slotR, leafF, leafB, coverBackPage].forEach(clearBox); }
  function setSides() {
    pages.forEach(function (p, i) { p.setAttribute('data-side', state.mode === 'spread' ? (i % 2 ? 'right' : 'left') : 'right'); p.setAttribute('tabindex', '-1'); });
  }
  function focusEl(el) { if (!el) return; try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
  function focusPage(i) {
    var p = pages[i]; if (!p) return;
    focusEl($$('[data-focus]', p).filter(function (el) { return el.offsetParent !== null; })[0] || p);
  }

  /* ---------- anchors: keep the reading position when pages are re-laid out ---------- */
  function anchorKey(a) {
    var parts = String(a || '').split(':');
    if (parts[1] === 'open') return { id: parts[0], k: -1 };
    if (parts.length === 3) return { id: parts[0], k: (+parts[1]) * 100000 + (+parts[2] || 0) };
    return { id: parts[0], k: null };
  }
  function anchorOf(i) { return pages[i] ? pages[i].getAttribute('data-anchor') : null; }
  function pageForAnchor(a) {
    if (!a) return -1;
    for (var i = 0; i < pages.length; i++) if (anchorOf(i) === a) return i;
    var want = anchorKey(a), best = -1, first = -1;
    pages.forEach(function (p, idx) {
      var have = anchorKey(p.getAttribute('data-anchor'));
      if (have.id !== want.id) return;
      if (first < 0) first = idx;
      if (have.k != null && want.k != null && have.k <= want.k) best = idx;
    });
    return best >= 0 ? best : first;
  }

  /* ---------- tab bab ---------- */
  function chapterOf(i) { var c = null; chapters.forEach(function (ch) { if (ch.i <= i) c = ch; }); return c; }
  function buildTabs() {
    tabsEl.innerHTML = '';
    chapters = [];
    pages.forEach(function (p, i) {
      if (!p.hasAttribute('data-tab')) return;
      chapters.push({
        i: i, name: p.getAttribute('data-tab'),
        short: p.getAttribute('data-tab-short') || p.getAttribute('data-tab'),
        mini: p.getAttribute('data-tab-mini') || '',
        color: p.getAttribute('data-tab-color'), ink: p.getAttribute('data-tab-ink'),
        locked: p.hasAttribute('data-locked')
      });
    });
    tabsEl.style.setProperty('--n', String(chapters.length));
    chapters.forEach(function (c, k) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'tab';
      b.style.setProperty('--k', k);
      if (c.color) b.style.setProperty('--tab-color', c.color);
      if (c.ink) b.style.setProperty('--tab-ink', c.ink);
      b.setAttribute('aria-label', c.name + ', ' + pageName(c.i));
      b.innerHTML = '<span class="t-mini" aria-hidden="true"></span><span class="t-name" aria-hidden="true"></span>';
      b.querySelector('.t-mini').textContent = c.mini;
      b.querySelector('.t-name').textContent = c.short;
      b.addEventListener('click', function () { goTo(c.i, { chapter: true, focus: true }); });
      tabsEl.appendChild(b);
      c.btn = b;
    });
  }
  function layoutTabs(atKey, animate) {
    var k = atKey == null ? key() : atKey;
    var last = state.mode === 'spread' ? Math.min(k + 1, LAST) : k;
    var cur = chapterOf(last);
    chapters.forEach(function (c, idx) {
      var locked = c.locked && !state.answer;
      c.btn.classList.toggle('is-locked', locked);
      c.btn.tabIndex = locked ? -1 : 0;
      if (locked) c.btn.setAttribute('aria-hidden', 'true'); else c.btn.removeAttribute('aria-hidden');
      var side = state.mode === 'spread' && c.i <= k ? 'left' : 'right';
      var old = c.btn.getAttribute('data-side');
      if (animate && old && old !== side && state.mode === 'spread' && !reduce() && !locked) {
        var inOld = old === 'right' ? -36 : 36, inNew = side === 'right' ? -36 : 36;
        var a1 = c.btn.animate([{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(' + inOld + 'px)', opacity: 0 }], { duration: 260, easing: 'cubic-bezier(.5,0,.75,0)', delay: idx * 25 });
        a1.onfinish = function () {
          c.btn.setAttribute('data-side', side);
          c.btn.animate([{ transform: 'translateX(' + inNew + 'px)', opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }], { duration: 340, easing: EASE_SOFT });
        };
      } else {
        c.btn.setAttribute('data-side', side);
      }
      if (cur === c) c.btn.setAttribute('aria-current', 'true'); else c.btn.removeAttribute('aria-current');
    });
  }

  /* ---------- rangkaian gerak isi halaman ---------- */
  function revealPage(p, startDelay, budget) {
    if (!p) return;
    var first = !p.classList.contains('has-shown');
    p.classList.add('has-shown');
    if (reduce()) return;
    var inner = p.querySelector(':scope > .page-inner');
    var items = inner ? Array.prototype.slice.call(inner.children) : Array.prototype.slice.call(p.children);
    items = items.filter(function (el) { return el.offsetParent !== null || el.getClientRects().length; });
    var dur = 520;
    var gap = items.length > 1 ? Math.max(28, Math.min(80, (budget - startDelay - dur) / (items.length - 1))) : 0;
    items.forEach(function (el, i) {
      el.animate([{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], { duration: dur, delay: startDelay + i * gap, easing: EASE_SOFT, fill: 'backwards' });
    });
    if (!first) return;
    $$('.draw', p).forEach(function (path) {
      path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1300, delay: startDelay + 260, easing: 'cubic-bezier(.4,.1,.2,1)', fill: 'backwards' });
    });
    $$('.develop', p).forEach(function (ph, i) {
      ph.animate([{ filter: 'saturate(.1) brightness(1.5) blur(2px)', opacity: .5 }, { filter: 'saturate(1) brightness(1) blur(0px)', opacity: 1 }], { duration: 650, delay: startDelay + 300 + i * 120, easing: 'ease-out', fill: 'backwards' });
    });
  }

  /* ---------- tata letak ---------- */
  function placeClosed() {
    clearAll(); state.cur = 0;
    if (state.mode === 'spread') { putPage(coverBackPage, 0); putPage(slotR, 1); } else putPage(slotR, 0);
  }
  function placeOpen() {
    clearAll();
    if (state.mode === 'spread') { var L = leftOf(state.cur); putPage(slotL, L); putPage(slotR, L + 1 <= LAST ? L + 1 : null); }
    else putPage(slotR, state.cur);
    visible().forEach(function (i) { pages[i].classList.add('has-shown'); });
  }

  /** Lays the pages out again (new screen size or mode) and restores position, mark and answer. */
  var layoutSig = '';
  function currentSig() {
    // Layout size, not the on-screen box: the floating/tilting book must not count as a resize.
    return state.mode + ':' + slotR.offsetWidth + 'x' + slotR.offsetHeight;
  }
  function rebuild() {
    var curAnchor = state.open ? anchorOf(state.cur) : null;
    closeLetter(true);
    clearAll();
    if (typeof window.renderStoryBookContent === 'function') window.renderStoryBookContent();
    layoutSig = currentSig();

    pages = $$('.page', source);
    LAST = pages.length - 1;
    LOCK_FROM = pages.findIndex(function (p) { return p.hasAttribute('data-locked'); });
    if (LOCK_FROM < 0) LOCK_FROM = LAST + 1;
    endingPage = $('.page-ending', source);
    discoveryBtns = $$('[data-discovery]', source);
    buildTabs();
    setSides();
    discoveryBtns.forEach(function (b) { setDiscovery(b, false, true); });
    showEnding(state.answer);
    fillToday();

    var markIdx = pageForAnchor(state.markAnchor);
    state.mark = markIdx >= 0 && markIdx <= maxPage() ? markIdx : null;
    if (state.open) {
      var ci = pageForAnchor(curAnchor);
      state.cur = Math.max(0, Math.min(ci < 0 ? 0 : ci, maxPage()));
      placeOpen();
    } else {
      placeClosed();
    }
    updateFound();
    update();
  }
  function relayoutIfNeeded() {
    if (state.busy) { window.setTimeout(relayoutIfNeeded, 250); return; }
    if (currentSig() !== layoutSig) rebuild();
  }

  function applyMode() {
    var m = spreadMQ.matches ? 'spread' : 'single';
    if (m === state.mode) return;
    if (state.busy) { window.setTimeout(applyMode, 250); return; }
    state.mode = m;
    book.setAttribute('data-mode', m);
    desk.classList.toggle('is-spread', m === 'spread');
    rebuild();
  }

  /* ---------- kontrol ---------- */
  function step() { return state.mode === 'spread' ? 2 : 1; }
  function canNext() { return state.open && key() + step() <= maxPage(); }
  function canPrev() { return state.open && key() > 0; }
  function update() {
    var vis = visible();
    var last = vis[vis.length - 1];
    var label;
    if (state.mode === 'spread') label = vis[0] === 0 ? 'hal. 1' : 'hal. ' + vis[0] + '–' + last;
    else label = state.cur === 0 ? 'Sampul dalam' : 'hal. ' + state.cur;
    var newPage = state.mode === 'single' ? (state.cur === 0 ? label : label + ' / ' + LAST) : label + ' dari ' + LAST;
    var newChap = pages[last].getAttribute('data-chapter') || '';
    if (bandPage.textContent !== newPage || bandChapter.textContent !== newChap) {
      bandPage.textContent = newPage; bandChapter.textContent = newChap;
      if (!reduce() && state.open) $('.band-status').animate([{ opacity: 0, translate: '0 5px' }, { opacity: 1, translate: '0 0' }], { duration: 320, easing: EASE_SOFT });
    }
    bandDot.style.setProperty('--dot', pages[last].getAttribute('data-dot') || '#FFF6E6');

    prevBtn.disabled = !canPrev();
    nextBtn.disabled = !canNext();
    cornerPrev.classList.toggle('is-off', !canPrev());
    cornerNext.classList.toggle('is-off', !canNext());

    var marked = state.mark != null && vis.indexOf(state.mark) >= 0;
    markBtn.setAttribute('aria-pressed', marked ? 'true' : 'false');
    markBtn.setAttribute('aria-label', marked ? 'Lepas pita pembatas dari halaman ini' : 'Tandai halaman ini dengan pita pembatas');
    var showGoto = state.mark != null && !marked && state.mark <= maxPage();
    gotoMarkBtn.disabled = !showGoto;
    gotoMarkBtn.textContent = showGoto ? 'Ke pembatas, ' + pageName(state.mark) : 'Ke pembatas';
    gotoMarkBtn.setAttribute('aria-label', showGoto ? 'Buka halaman bertanda pembatas, ' + pageName(state.mark) : 'Belum ada halaman lain yang ditandai');

    stackR.style.setProperty('--stack', (1 + Math.round(7 * (LAST - last) / LAST)) + 'px');
    stackL.style.setProperty('--stack', (1 + Math.round(7 * vis[0] / LAST)) + 'px');

    layoutTabs();
    updateRibbon();
    updateToc();
  }
  function updateRibbon() {
    ribbon.className = 'ribbon';
    if (state.mark == null || !state.open || state.busy) return;
    if (visible().indexOf(state.mark) >= 0) ribbon.classList.add('is-on', state.mode === 'spread' ? (state.mark % 2 ? 'on-right' : 'on-left') : 'on-single');
  }
  function updateToc() {
    $$('[data-needs-answer]').forEach(function (b) { b.disabled = !state.answer; var l = $('.toc-lock', b); if (l) l.hidden = !!state.answer; });
    var tm = $('#toc-mark');
    if (tm) tm.hidden = state.mark == null || state.mark > maxPage() || (state.open && visible().indexOf(state.mark) >= 0);
    $$('.js-mark-page').forEach(function (el) { el.textContent = state.mark != null ? pageName(state.mark) : ''; });
  }

  /* ---------- buka & tutup buku ---------- */
  function openBook() {
    if (state.busy || state.open) return;
    state.busy = true;
    var anims = [];
    var done = function () {
      book.setAttribute('data-state', 'open');
      desk.classList.remove('is-closed');
      anims.forEach(function (a) { a.cancel(); });
      state.open = true; state.busy = false;
      cover.inert = true;
      placeOpen(); update();
      window.setTimeout(function () { var v = visible(); focusPage(v[v.length - 1]); }, 120);
      announce('Buku terbuka. ' + (state.mode === 'spread' ? 'Sampul dalam dan daftar isi.' : 'Sampul dalam.'));
    };
    if (reduce()) { done(); return; }
    book.setAttribute('data-state', 'opening');
    desk.classList.remove('is-closed');
    anims = animateCover(0, -180, DUR.open);
    if (state.mode === 'spread') revealPage(pages[1], 380, DUR.open - 60);
    else revealPage(pages[0], 420, DUR.open - 60);
    anims[0].onfinish = done;
  }
  openBtn.addEventListener('click', openBook);

  function closeBook() {
    if (state.busy || !state.open) return;
    state.busy = true;
    closeLetter(true);
    ribbon.className = 'ribbon';
    var anims = [];
    var finish = function () {
      resetStory();
      state.open = false; state.busy = false;
      book.setAttribute('data-state', 'closed');
      desk.classList.add('is-closed');
      anims.forEach(function (a) { a.cancel(); });
      placeClosed();
      cover.inert = false;
      update();
      focusEl(openBtn);
      announce('Buku ditutup.');
    };
    if (reduce()) { finish(); return; }
    state.cur = 0;
    clearAll();
    if (state.mode === 'spread') { putPage(coverBackPage, 0); putPage(slotR, 1); } else putPage(slotR, 0);
    book.setAttribute('data-state', 'closing');
    anims = animateCover(-180, 0, DUR.close);
    anims[0].onfinish = finish;
  }
  closeBtn.addEventListener('click', closeBook);

  /** Swings the cover between `from` and `to` degrees; returns the animations (cover first). */
  function animateCover(from, to, dur) {
    var spread = state.mode === 'spread';
    var opening = to < from;
    var opts = { duration: dur, easing: 'linear', fill: 'forwards' };
    var list = [cover.animate(coverFrames(from, to, !spread), opts)];
    if (spread) list.push(book.animate(opening ? bookSlideFrames(-25, 0) : bookSlideFrames(0, -25), opts));
    // Outside of the cover is visible until 90°, then the inside takes over.
    var frontFace = $('.cover-front'), backFace = $('.cover-back'), coverShade = $('.cover-shade');
    list.push(frontFace.animate(faceFrames(opening), { duration: dur, easing: 'linear' }));
    list.push(backFace.animate(faceFrames(!opening), { duration: dur, easing: 'linear' }));
    if (coverShade) list.push(coverShade.animate(shadeFrames(from, to, 'front'), { duration: dur, easing: 'linear' }));
    return list;
  }

  /* ---------- balik halaman ---------- */
  function goTo(target, opts) {
    opts = opts || {};
    if (state.busy || !state.open) return false;
    target = Math.max(0, Math.min(target, maxPage()));
    var from = key();
    var to = state.mode === 'spread' ? leftOf(target) : target;
    if (to === from) { if (opts.focus) focusPage(target); return false; }
    var dir = to > from ? 1 : -1;
    var dur = opts.chapter ? DUR.chapter : DUR.flip;
    var hadFocusInPage = !!(document.activeElement && document.activeElement.closest && document.activeElement.closest('.page'));

    var finish = function () {
      state.cur = target;
      leaf.className = 'leaf'; cast.className = 'cast';
      placeOpen();
      state.busy = false;
      update();
      var vis = visible();
      if (opts.focus) focusPage(target);
      else if (hadFocusInPage || document.activeElement === document.body) focusPage(vis[vis.length - 1]);
      var where = state.mode === 'spread' && vis.length > 1 ? (vis[0] === 0 ? 'Sampul dalam dan halaman 1' : 'Halaman ' + vis[0] + ' dan ' + vis[1]) : (vis[0] === 0 ? 'Sampul dalam' : 'Halaman ' + vis[0]);
      announce(where + ' dari ' + LAST + '. ' + (pages[vis[vis.length - 1]].getAttribute('data-chapter') || ''));
      if (opts.after) opts.after();
    };

    state.busy = true;
    ribbon.className = 'ribbon';
    if (reduce()) { finish(); return true; }

    // Angles: forward turns swing the page from 0° to -180° over the spine; turning back
    // in a spread swings the left page from 0° to +180°; on phones turning back brings the
    // previous page in from -180° to 0°.
    var angFrom = 0, angTo = -180, persp = 2800, fadeOut = false, fadeIn = false;
    if (state.mode === 'spread') {
      if (dir > 0) {
        leafF.className = 'leaf-face leaf-front face-right'; leafB.className = 'leaf-face leaf-back face-left';
        putPage(leafF, from + 1); putPage(leafB, to); putPage(slotR, to + 1 <= LAST ? to + 1 : null);
        leaf.className = 'leaf is-turning dir-fwd'; cast.className = 'cast on-right';
      } else {
        leafF.className = 'leaf-face leaf-front face-left'; leafB.className = 'leaf-face leaf-back face-right';
        putPage(leafF, from); putPage(leafB, to + 1 <= LAST ? to + 1 : null); putPage(slotL, to);
        leaf.className = 'leaf is-turning dir-back'; cast.className = 'cast on-left';
        angTo = 180;
      }
    } else {
      persp = 2400;
      leafF.className = 'leaf-face leaf-front face-right'; leafB.className = 'leaf-face leaf-back';
      clearBox(leafB);
      if (dir > 0) {
        putPage(leafF, from); putPage(slotR, to);
        fadeOut = true;
      } else {
        putPage(leafF, to);
        angFrom = -180; angTo = 0; fadeIn = true;
      }
      leaf.className = 'leaf is-turning'; cast.className = 'cast';
    }

    var lin = { duration: dur, easing: 'linear' };
    var frontFirst = Math.abs(angFrom) < 90;
    var a = leaf.animate(turnFrames(persp, angFrom, angTo, fadeOut, fadeIn), lin);
    leafF.animate(faceFrames(frontFirst), lin);
    leafB.animate(faceFrames(!frontFirst), lin);
    // Light and shadow follow the page angle exactly.
    var front = $('.shade', leafF), back = $('.shade', leafB);
    if (front) front.animate(shadeFrames(angFrom, angTo, 'front'), lin);
    if (back) back.animate(shadeFrames(angFrom, angTo, 'back'), lin);
    $$('.sheen', leaf).forEach(function (s) { s.animate(sheenFrames(), lin); });
    if (frontFirst) cast.animate(castFrames(), lin);
    var targets = state.mode === 'spread' ? [to, to + 1] : [to];
    targets.forEach(function (i, n) { if (pages[i]) revealPage(pages[i], state.mode === 'spread' && ((dir > 0) === (n === 0)) ? 300 : 140, dur - 60); });
    window.setTimeout(function () { layoutTabs(to, true); }, dur * .32);
    a.onfinish = finish;
    return true;
  }
  function next() { if (canNext()) goTo(key() + step()); }
  function prev() { if (canPrev()) goTo(key() - step()); }
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);
  cornerPrev.addEventListener('click', prev);
  cornerNext.addEventListener('click', next);
  tocBtn.addEventListener('click', function () { goTo(1, { chapter: true, focus: true }); });

  /* ---------- pita pembatas ---------- */
  try {
    var saved = window.localStorage.getItem(STORE_KEY);
    if (saved) state.markAnchor = saved;
  } catch (e) {}
  function saveMark() {
    state.markAnchor = state.mark != null ? anchorOf(state.mark) : null;
    try { if (!state.markAnchor) window.localStorage.removeItem(STORE_KEY); else window.localStorage.setItem(STORE_KEY, state.markAnchor); } catch (e) {}
  }
  markBtn.addEventListener('click', function () {
    if (!state.open || state.busy) return;
    var vis = visible();
    if (state.mark != null && vis.indexOf(state.mark) >= 0) { state.mark = null; announce('Pita pembatas dilepas.'); }
    else { state.mark = vis[vis.length - 1]; announce('Pita pembatas dipasang di ' + pageName(state.mark) + '.'); }
    saveMark(); update();
  });
  function gotoMark() { if (state.mark != null) goTo(state.mark, { chapter: true, focus: true }); }
  gotoMarkBtn.addEventListener('click', gotoMark);

  /* ---------- tombol di dalam halaman ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('button') : null;
    if (!t || !book.contains(t) || !t.closest('.page')) return;
    if (t.hasAttribute('data-goto')) { goTo(+t.getAttribute('data-goto'), { chapter: true, focus: true }); return; }
    var act = t.getAttribute('data-action');
    if (act === 'goto-mark') gotoMark();
    else if (act === 'toc') goTo(1, { chapter: true, focus: true });
    else if (act === 'close') closeBook();
    else if (act === 'close-letter') closeLetter();
    else if (t.hasAttribute('data-discovery')) {
      var attr = t.getAttribute('data-state-attr') || 'aria-expanded';
      var open = t.getAttribute(attr) !== 'true';
      setDiscovery(t, open);
      if (t.classList.contains('envelope') && open) {
        window.setTimeout(function () { var l = $('#letter-1'); if (l && l.classList.contains('is-open')) focusEl(l); }, 820);
      }
    }
    else if (t.id === 'answer-yes' || t.id === 'answer-talk') answer(t.id === 'answer-yes' ? 'iya' : 'ngobrol');
  });

  /* ---------- kejutan kecil ---------- */
  function updateFound() {
    var n = Object.keys(state.found).length;
    $$('.js-found').forEach(function (el) { el.textContent = String(n); });
    $$('.js-total').forEach(function (el) { el.textContent = String(discoveryBtns.length); });
  }
  function setDiscovery(btn, open, silent) {
    var host = btn.closest('.discovery');
    var attr = btn.getAttribute('data-state-attr') || 'aria-expanded';
    btn.setAttribute(attr, open ? 'true' : 'false');
    if (host) {
      host.classList.toggle('is-open', open);
      $$('[data-show-when]', host).forEach(function (f) { f.setAttribute('aria-hidden', (f.getAttribute('data-show-when') === 'open') === open ? 'false' : 'true'); });
    }
    var ctl = btn.getAttribute('aria-controls');
    if (ctl) { var el = document.getElementById(ctl); if (el) el.classList.toggle('is-open', open); }
    if (open && !silent) { var k = btn.getAttribute('data-discovery'); if (k && !state.found[k]) { state.found[k] = true; updateFound(); } }
  }
  function closeLetter(silent) {
    var env = $$('.envelope').filter(function (x) { return x.getAttribute('aria-expanded') === 'true'; })[0];
    if (!env) return;
    setDiscovery(env, false);
    if (!silent) focusEl(env);
  }

  /* ---------- jawaban ---------- */
  function showEnding(kind) {
    $$('.ending').forEach(function (el) { el.classList.toggle('is-open', el.getAttribute('data-ending') === kind); el.classList.remove('is-stamped'); });
    if (endingPage) { if (kind) endingPage.setAttribute('data-answer', kind); else endingPage.removeAttribute('data-answer'); }
  }
  function answer(kind) {
    if (state.busy) return;
    state.answer = kind;
    showEnding(kind);
    update();
    goTo(LOCK_FROM, {
      chapter: true, focus: true,
      after: function () {
        if (kind !== 'iya') return;
        window.setTimeout(function () {
          var y = $('.ending-yes'); if (y) { y.classList.remove('is-stamped'); void y.offsetWidth; y.classList.add('is-stamped'); }
          petals();
        }, 220);
      }
    });
  }

  function fillToday() {
    try {
      var today = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date());
      $$('.js-today').forEach(function (el) { el.textContent = today; });
    } catch (e) {}
  }

  var PETAL = ['<svg viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="5" ry="9" fill="currentColor"/></svg>', '<svg viewBox="0 0 20 20"><path d="M10 17.5S2 12.6 2 7.2C2 4.6 4 2.8 6.3 2.8c1.6 0 2.9.9 3.7 2.2.8-1.3 2.1-2.2 3.7-2.2C16 2.8 18 4.6 18 7.2c0 5.4-8 10.3-8 10.3z" fill="currentColor"/></svg>'];
  var PETAL_COLORS = ['#E0533A', '#F4CF57', '#C3B2E8', '#A9DEC6', '#F7C9BC'];
  function petals() {
    if (reduce()) return;
    var r = book.getBoundingClientRect();
    var layer = document.createElement('div');
    layer.className = 'petals'; layer.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 16; i++) {
      var s = document.createElement('span');
      s.innerHTML = PETAL[i % 4 === 0 ? 1 : 0];
      s.style.color = PETAL_COLORS[i % PETAL_COLORS.length];
      s.style.left = (r.left + 12 + Math.random() * (r.width - 40)) + 'px';
      var size = 12 + Math.round(Math.random() * 8);
      s.style.width = size + 'px'; s.style.height = size + 'px';
      layer.appendChild(s);
      if (typeof s.animate === 'function') {
        var dx = (Math.random() - .5) * 120, rot = (Math.random() - .5) * 400;
        s.animate([
          { transform: 'translate(0,-4vh) rotate(0deg)', opacity: 0 },
          { opacity: 1, offset: .15 }, { opacity: 1, offset: .75 },
          { transform: 'translate(' + dx + 'px,' + (r.bottom * .9) + 'px) rotate(' + rot + 'deg)', opacity: 0 }
        ], { duration: 2600 + Math.random() * 1200, delay: Math.random() * 500, easing: 'cubic-bezier(.3,.5,.4,1)', fill: 'forwards' });
      }
    }
    document.body.appendChild(layer);
    window.setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 4600);
  }

  function resetStory() {
    state.answer = null; state.found = {};
    discoveryBtns.forEach(function (b) { setDiscovery(b, false, true); });
    showEnding(null);
    pages.forEach(function (p) { p.classList.remove('has-shown'); p.scrollTop = 0; });
    if (state.mark != null && state.mark >= LOCK_FROM) { state.mark = null; saveMark(); }
    updateFound();
  }

  /* ---------- audio opsional ---------- */
  // Delegated: the button is re-created whenever the pages are rendered again.
  document.addEventListener('click', function (e) {
    var audioBtn = e.target.closest ? e.target.closest('#btn-audio') : null;
    var audioEl = $('#story-audio');
    if (!audioBtn || !audioEl) return;
    if (audioEl.paused) {
      var pr = audioEl.play();
      if (pr && typeof pr.then === 'function') pr.then(function () { audioBtn.setAttribute('aria-pressed', 'true'); }).catch(function () { audioBtn.setAttribute('aria-pressed', 'false'); });
      else audioBtn.setAttribute('aria-pressed', 'true');
    } else {
      audioEl.pause();
      audioBtn.setAttribute('aria-pressed', 'false');
    }
  });

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    var el = e.target;
    if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
    if (e.key === 'Escape') { closeLetter(); return; }
    if (e.shiftKey) return;
    if (e.key === 'ArrowRight') { if (!state.open) openBook(); else next(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { if (state.open) { prev(); e.preventDefault(); } }
  });

  /* ---------- geser (sentuh) ---------- */
  var sw = null, swallowClick = false;
  book.addEventListener('pointerdown', function (e) { if (!state.open || e.pointerType === 'mouse' || e.target.closest('.bookband')) return; sw = { x: e.clientX, y: e.clientY }; });
  book.addEventListener('pointerup', function (e) {
    if (!sw) return;
    var dx = e.clientX - sw.x, dy = e.clientY - sw.y; sw = null;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      swallowClick = true; window.setTimeout(function () { swallowClick = false; }, 350);
      if (dx < 0) next(); else prev();
    }
  });
  book.addEventListener('pointercancel', function () { sw = null; });
  book.addEventListener('click', function (e) { if (swallowClick) { e.stopPropagation(); e.preventDefault(); } }, true);

  /* ---------- mulai ---------- */
  if (spreadMQ.addEventListener) spreadMQ.addEventListener('change', applyMode); else if (spreadMQ.addListener) spreadMQ.addListener(applyMode);
  applyMode();

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(relayoutIfNeeded, 220);
  });
  // Web fonts change text metrics; lay the pages out again once they are ready.
  if (document.fonts && document.fonts.ready) {
    var fontTimer = null;
    var rebuildWhenIdle = function () {
      window.clearTimeout(fontTimer);
      fontTimer = window.setTimeout(function () {
        if (state.busy) rebuildWhenIdle(); else rebuild();
      }, 60);
    };
    document.fonts.ready.then(rebuildWhenIdle);
    // Some font faces only start loading once text using them is laid out.
    if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', rebuildWhenIdle);
  }
})();
