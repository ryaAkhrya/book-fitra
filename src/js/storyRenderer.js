(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  var CONCEPT_SVGS = {
    'sunset-walk':
      '<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="sky-walk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6D27E"/><stop offset=".6" stop-color="#F09A85"/><stop offset="1" stop-color="#C97B8E"/></linearGradient></defs>' +
      '<rect width="400" height="400" fill="url(#sky-walk)"/>' +
      '<circle cx="276" cy="196" r="56" fill="#FFE7A8" opacity=".95"/>' +
      '<path d="M0 244h38v-42h30v30h30v-58h38v68h30v-34h46v44h30v-26h40v36h40v-52h30v62h48V400H0z" fill="#8E5A7A" opacity=".6"/>' +
      '<rect y="292" width="400" height="108" fill="#5E3F63"/>' +
      '<path d="M152 400 194 292h12l42 108z" fill="#76507A"/>' +
      '<rect x="78" y="138" width="5" height="160" fill="#2E2340"/><path d="M69 138h23l-5-15H74z" fill="#2E2340"/>' +
      '<g fill="#2E2340">' +
      '<circle cx="182" cy="318" r="10"/><path d="M169 333q13-8 26 0l4 40h-34z"/><rect x="172" y="370" width="7" height="22" rx="3"/><rect x="185" y="370" width="7" height="22" rx="3"/>' +
      '<circle cx="215" cy="314" r="11"/><path d="M200 330q15-9 30 0l4 44h-38z"/><rect x="204" y="370" width="8" height="24" rx="3"/><rect x="219" y="370" width="8" height="24" rx="3"/>' +
      '</g></svg>',
    'cafe-table':
      '<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<rect width="400" height="400" fill="#B27B52"/>' +
      '<g stroke="#9A6643" stroke-width="3" fill="none" opacity=".55"><path d="M0 70c100-12 220 16 400-6"/><path d="M0 190c140 10 260-20 400 4"/><path d="M0 320c100-14 260 18 400-8"/></g>' +
      '<circle cx="160" cy="180" r="64" fill="#F3EADD"/><circle cx="160" cy="180" r="40" fill="#FBF6EE"/><circle cx="160" cy="180" r="29" fill="#6A3E2A"/>' +
      '<path d="M150 182c6-16 16-16 21 0-6 13-15 13-21 0z" fill="#C99C74"/><rect x="196" y="172" width="26" height="15" rx="7.5" fill="#FBF6EE"/>' +
      '<circle cx="250" cy="250" r="56" fill="#E9C8B6"/><circle cx="250" cy="250" r="35" fill="#F7EEE4"/><circle cx="250" cy="250" r="25" fill="#7B4A30"/>' +
      '<rect x="186" y="243" width="24" height="14" rx="7" fill="#F7EEE4"/>' +
      '<circle cx="262" cy="124" r="34" fill="#F7F1E6"/><path d="M246 114l36 10-33 20z" fill="#F4CF57"/><path d="M246 114l36 10-2 5-33-8z" fill="#E0533A"/>' +
      '<g transform="rotate(-8 150 280)"><rect x="104" y="252" width="82" height="54" fill="#FBF3E4"/><path d="M114 268h60M114 280h50M114 292h36" stroke="#4A5072" stroke-width="3" stroke-linecap="round" opacity=".5"/></g>' +
      '</svg>',
    'flower-bouquet':
      '<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<rect width="300" height="300" fill="#F7E8D2"/>' +
      '<path d="M150 292c-4-60-2-110 0-150M150 210c-14-26-28-40-38-64M150 210c14-26 28-40 38-64" stroke="#2C7457" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<g fill="#E0533A"><circle cx="150" cy="122" r="22"/><circle cx="110" cy="138" r="17"/><circle cx="190" cy="138" r="17"/></g>' +
      '<g fill="#F4CF57"><circle cx="150" cy="122" r="8"/><circle cx="110" cy="138" r="6"/><circle cx="190" cy="138" r="6"/></g>' +
      '<ellipse cx="132" cy="238" rx="16" ry="7" transform="rotate(-30 132 238)" fill="#5E9E7E"/>' +
      '</svg>'
  };

  var ICONS = {
    endpaperWave:
      '<svg viewBox="0 0 120 18" aria-hidden="true" focusable="false"><path d="M4 9c14-8 22 8 36 0s22-8 36 0 22 8 40 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    tocStar:
      '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M10 1.5l2.3 5.6 6 .4-4.6 3.9 1.5 5.9L10 14.1l-5.2 3.2 1.5-5.9-4.6-3.9 6-.4z" fill="currentColor"/></svg>',
    mapSvg:
      '<svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
      '<defs>' +
      '<mask id="mask-route-a"><path class="draw" pathLength="1" d="M18 196C56 168 62 204 102 172s42-46 52-62" stroke="#fff" stroke-width="8" fill="none"/></mask>' +
      '<mask id="mask-route-b"><path class="draw" pathLength="1" d="M282 28c-26 30-58 6-74 40s-36 28-54 42" stroke="#fff" stroke-width="8" fill="none"/></mask>' +
      '</defs>' +
      '<path d="M18 196C56 168 62 204 102 172s42-46 52-62" stroke="#1F2347" stroke-width="2.6" stroke-dasharray="6 7" stroke-linecap="round" fill="none" mask="url(#mask-route-a)"/>' +
      '<path d="M282 28c-26 30-58 6-74 40s-36 28-54 42" stroke="#1F2347" stroke-width="2.6" stroke-dasharray="6 7" stroke-linecap="round" fill="none" mask="url(#mask-route-b)"/>' +
      '<circle cx="18" cy="196" r="7" fill="#2C7457"/><circle cx="282" cy="28" r="7" fill="#2B4AA8"/>' +
      '<path d="M154 94l5.2 10.6 11.7 1.7-8.5 8.2 2 11.6-10.4-5.5-10.4 5.5 2-11.6-8.5-8.2 11.7-1.7z" fill="#E0533A" stroke="#1F2347" stroke-width="1.5" stroke-linejoin="round"/>' +
      '</svg>',
    asideArrow:
      '<svg viewBox="0 0 40 24" aria-hidden="true" focusable="false"><path d="M36 18C28 6 16 4 6 10m0 0 6-5m-6 5 7 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sparkBullet:
      '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M10 2c1.4 3.6 3.6 6.4 8 8-4.4 1.6-6.6 4.4-8 8-1.4-3.6-3.6-6.4-8-8 4.4-1.6 6.6-4.4 8-8z" fill="currentColor"/></svg>',
    herbFlower:
      '<svg viewBox="0 0 120 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
      '<path d="M60 196c-4-40-2-80 2-120" stroke="#2C7457" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="44" cy="140" rx="17" ry="7" transform="rotate(-35 44 140)" fill="#5E9E7E"/>' +
      '<ellipse cx="76" cy="120" rx="16" ry="6.5" transform="rotate(32 76 120)" fill="#2C7457"/>' +
      '<g transform="translate(62 56)">' +
      '<ellipse cx="0" cy="-24" rx="13" ry="22" fill="#7C66BE"/><ellipse cx="0" cy="-24" rx="13" ry="22" transform="rotate(72)" fill="#9A86D6"/>' +
      '<ellipse cx="0" cy="-24" rx="13" ry="22" transform="rotate(144)" fill="#7C66BE"/><ellipse cx="0" cy="-24" rx="13" ry="22" transform="rotate(216)" fill="#9A86D6"/>' +
      '<ellipse cx="0" cy="-24" rx="13" ry="22" transform="rotate(288)" fill="#7C66BE"/>' +
      '<circle r="11" fill="#F4CF57"/><circle r="5" fill="#C9A23B"/>' +
      '</g></svg>',
    pauseWave:
      '<svg viewBox="0 0 90 40" aria-hidden="true" focusable="false"><path d="M4 22c10 0 12-12 22-12s10 20 20 20 10-18 20-18 10 10 20 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    teaCup:
      '<svg class="tea" viewBox="0 0 96 96" aria-hidden="true" focusable="false">' +
      '<path d="M20 44h46v14c0 13-10 22-23 22S20 71 20 58z" fill="#FFFDF7" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M66 50h6c6 0 9 4 9 8s-4 9-11 9h-5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M34 34c-4-6 4-8 0-14M46 34c-4-6 4-8 0-14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M14 84h66" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>',
    audioNote:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 18V6l11-2v12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="16" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
  };

  function hasText(v) {
    return typeof v === 'string' ? v.trim().length > 0 : v != null && String(v).trim().length > 0;
  }

  function trimText(v) {
    return v == null ? '' : String(v).trim();
  }

  function isRealName(val, token) {
    var t = trimText(val);
    return t.length > 0 && t.toUpperCase() !== token.toUpperCase();
  }

  function normalizeParagraphs(input) {
    if (Array.isArray(input)) {
      return input.map(trimText).filter(Boolean);
    }
    if (typeof input === 'string') {
      return input
        .split(/\r?\n\s*\r?\n/)
        .map(function (s) { return s.trim(); })
        .filter(Boolean);
    }
    return [];
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var val = attrs[k];
        if (val === undefined || val === null || val === false) return;
        if (k === 'className') node.className = val;
        else if (k === 'text') node.textContent = val;
        else if (k === 'html') node.innerHTML = val;
        else if (k === 'style' && typeof val === 'object') {
          Object.keys(val).forEach(function (sk) {
            node.style.setProperty(sk, val[sk]);
          });
        } else if (val === true) node.setAttribute(k, '');
        else node.setAttribute(k, String(val));
      });
    }
    if (children) {
      (Array.isArray(children) ? children : [children]).forEach(function (c) {
        if (c == null || c === false) return;
        if (typeof c === 'string') node.appendChild(document.createTextNode(c));
        else node.appendChild(c);
      });
    }
    return node;
  }

  function createSvgFromMarkup(markup) {
    var tpl = document.createElement('template');
    tpl.innerHTML = markup;
    return tpl.content.firstChild;
  }

  /**
   * Resolves `[NAMA DIA]` / `[NAMAMU]` when defined on `book` and renders any
   * remaining `[...]` placeholders inside `<span class="replace-this-text">`.
   */
  function createRichContent(rawText, book) {
    var text = rawText == null ? '' : String(rawText);
    if (book) {
      if (isRealName(book.recipientName, '[NAMA DIA]')) {
        text = text.replace(/\[NAMA DIA\]/g, trimText(book.recipientName));
      }
      if (isRealName(book.authorName, '[NAMAMU]')) {
        text = text.replace(/\[NAMAMU\]/gi, trimText(book.authorName));
      }
    }
    var frag = document.createDocumentFragment();
    var regex = /\[[^\[\]]+\]/g;
    var lastIndex = 0;
    var match;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      frag.appendChild(el('span', { className: 'replace-this-text', text: match[0] }));
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      frag.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
    return frag;
  }

  function appendRichParagraphs(container, paragraphs, book) {
    normalizeParagraphs(paragraphs).forEach(function (pText) {
      var p = el('p');
      p.appendChild(createRichContent(pText, book));
      container.appendChild(p);
    });
  }

  function buildSnapMedia(photo, options) {
    options = options || {};
    var pic = el('span', {
      className: options.develop ? 'snap-pic develop' : 'snap-pic'
    });
    var hasCustomSrc = photo && hasText(photo.src);
    var fallbackKey = photo && photo.placeholderKey;
    var fallbackMarkup = fallbackKey && CONCEPT_SVGS[fallbackKey];

    function mountPlaceholder() {
      pic.innerHTML = '';
      if (fallbackMarkup) {
        pic.setAttribute('role', 'img');
        pic.setAttribute('aria-label', trimText(photo.placeholderAria || photo.alt || 'Ilustrasi konsep'));
        pic.appendChild(createSvgFromMarkup(fallbackMarkup));
        pic.classList.remove('img-failed');
      } else {
        pic.classList.add('img-failed');
      }
    }

    if (hasCustomSrc) {
      var img = el('img', {
        src: trimText(photo.src),
        alt: trimText(photo.alt || 'Foto kenangan')
      });
      img.addEventListener('error', function () {
        mountPlaceholder();
        if (options.onFallback) options.onFallback();
      }, { once: true });
      pic.appendChild(img);
    } else {
      mountPlaceholder();
    }

    return { node: pic, isPlaceholder: !hasCustomSrc };
  }

  function applyTabAttrs(article, chapterCfg) {
    if (!chapterCfg) return;
    if (hasText(chapterCfg.tabLabel)) article.setAttribute('data-tab', trimText(chapterCfg.tabLabel));
    if (hasText(chapterCfg.tabShort)) article.setAttribute('data-tab-short', trimText(chapterCfg.tabShort));
    if (hasText(chapterCfg.tabMini)) article.setAttribute('data-tab-mini', trimText(chapterCfg.tabMini));
    if (hasText(chapterCfg.color)) article.setAttribute('data-tab-color', trimText(chapterCfg.color));
  }

  function createPage(opts) {
    var article = el('article', {
      className: opts.className || 'page',
      'data-chapter': opts.chapterName || '',
      'data-dot': opts.dotColor || '#FFFDF7',
      'aria-label': opts.ariaLabel || ''
    });
    if (opts.locked) article.setAttribute('data-locked', '');
    if (opts.tab) applyTabAttrs(article, opts.tab);
    return article;
  }

  function createFolio(num, extraStyle) {
    return el('p', {
      className: 'folio',
      'aria-hidden': 'true',
      style: extraStyle || null,
      text: String(num)
    });
  }

  function renderCoverAndChrome(data) {
    var book = data.book || {};
    var nav = data.navigation || {};

    if (hasText(book.pageTitle)) document.title = trimText(book.pageTitle);
    var srHeading = document.querySelector('#desk > h1.sr-only');
    if (srHeading && hasText(book.srTitle)) srHeading.textContent = trimText(book.srTitle);

    var spine = document.getElementById('cover-spine-title');
    if (spine) spine.textContent = trimText(book.spineTitle || book.srTitle || '');

    var coverKicker = document.getElementById('cover-kicker');
    if (coverKicker) {
      if (hasText(book.kicker)) {
        coverKicker.textContent = trimText(book.kicker);
        coverKicker.hidden = false;
      } else {
        coverKicker.hidden = true;
      }
    }

    var coverTitle = document.getElementById('cover-title');
    if (coverTitle && hasText(book.title)) {
      coverTitle.innerHTML = '';
      coverTitle.appendChild(createRichContent(book.title, book));
    }

    var labelInner = document.getElementById('cover-label-inner');
    var labelCard = document.getElementById('cover-label');
    if (labelInner && labelCard) {
      labelInner.innerHTML = '';
      var keys = book.coverLabelKeys || { to: 'Untuk', from: 'Dari' };
      var hasRows = false;
      if (hasText(book.recipientName)) {
        var r1 = el('p', { className: 'label-row' }, [
          el('span', { className: 'label-key', text: keys.to || 'Untuk' }),
          el('span', { className: 'label-val' })
        ]);
        r1.lastChild.appendChild(createRichContent(book.recipientName, book));
        labelInner.appendChild(r1);
        hasRows = true;
      }
      if (hasText(book.authorName)) {
        var r2 = el('p', { className: 'label-row' }, [
          el('span', { className: 'label-key', text: keys.from || 'Dari' }),
          el('span', { className: 'label-val' })
        ]);
        r2.lastChild.appendChild(createRichContent(book.authorName, book));
        labelInner.appendChild(r2);
        hasRows = true;
      }
      labelCard.hidden = !hasRows;
    }

    var openBtn = document.getElementById('btn-open');
    if (openBtn && hasText(book.openButtonLabel)) openBtn.textContent = trimText(book.openButtonLabel);

    var coverHelp = document.getElementById('cover-help');
    if (coverHelp) {
      if (hasText(book.coverHelpText)) {
        coverHelp.textContent = trimText(book.coverHelpText);
        coverHelp.hidden = false;
      } else {
        coverHelp.hidden = true;
      }
    }

    // Navigation band text labels
    var setNavText = function (id, txt, aria) {
      var btn = document.getElementById(id);
      if (!btn) return;
      var span = btn.querySelector('.band-txt');
      if (span && hasText(txt)) span.textContent = trimText(txt);
      else if (!span && hasText(txt)) btn.textContent = trimText(txt);
      if (hasText(aria)) btn.setAttribute('aria-label', trimText(aria));
    };
    setNavText('btn-prev', nav.prevLabel, nav.prevAria);
    setNavText('btn-toc', nav.tocLabel, nav.tocAria);
    setNavText('btn-goto-mark', nav.gotoMarkLabel);
    setNavText('btn-close', nav.closeLabel, nav.closeAria);
    setNavText('btn-next', nav.nextLabel, nav.nextAria);

    var markBtn = document.getElementById('btn-mark');
    if (markBtn) {
      var closedSpan = markBtn.querySelector('.when-closed');
      var openSpan = markBtn.querySelector('.when-open');
      if (closedSpan && hasText(nav.markLabel)) closedSpan.textContent = trimText(nav.markLabel);
      if (openSpan && hasText(nav.unmarkLabel)) openSpan.textContent = trimText(nav.unmarkLabel);
    }

    // Optional background audio control (only mounted when enabled and src is non-empty)
    var audioCfg = data.audio;
    var bookband = document.querySelector('.bookband');
    var existingAudioBtn = document.getElementById('btn-audio');
    if (existingAudioBtn) existingAudioBtn.remove();
    if (bookband && audioCfg && audioCfg.enabled && hasText(audioCfg.src)) {
      bookband.classList.add('has-audio');
      var audioEl = document.getElementById('story-audio');
      if (!audioEl) {
        audioEl = el('audio', { id: 'story-audio', preload: 'metadata', loop: true });
        document.body.appendChild(audioEl);
      }
      audioEl.src = trimText(audioCfg.src);
      var audioLabel = hasText(audioCfg.title)
        ? (audioCfg.playLabel || 'Putar lagu') + ': ' + trimText(audioCfg.title)
        : (audioCfg.playLabel || 'Putar lagu');
      var audioBtn = el('button', {
        className: 'band-btn',
        type: 'button',
        id: 'btn-audio',
        'aria-pressed': 'false',
        'aria-label': audioLabel
      }, [
        createSvgFromMarkup(ICONS.audioNote),
        el('span', { className: 'band-txt', 'aria-hidden': 'true' }, [
          el('span', { className: 'when-closed', text: trimText(audioCfg.playLabel || 'Musik') }),
          el('span', { className: 'when-open', text: trimText(audioCfg.pauseLabel || 'Jeda') })
        ])
      ]);
      var nextBtn = document.getElementById('btn-next');
      bookband.insertBefore(audioBtn, nextBtn);
    } else if (bookband) {
      bookband.classList.remove('has-audio');
    }
  }

  function renderEndpaper(data) {
    var book = data.book || {};
    var ep = data.endpaper || {};
    var page = createPage({
      className: 'page page-endpaper',
      chapterName: ep.chapterName || 'Sampul dalam',
      dotColor: ep.dotColor || '#2B4AA8',
      ariaLabel: ep.chapterName || 'Sampul dalam'
    });

    var inner = el('div', { className: 'bookplate-inner' });
    if (hasText(ep.ownerPrefix)) inner.appendChild(el('p', { className: 'bp-small', text: trimText(ep.ownerPrefix) }));

    if (hasText(book.recipientName)) {
      var nameP = el('p', { className: 'bp-name' });
      nameP.appendChild(createRichContent(book.recipientName, book));
      inner.appendChild(nameP);
    }

    inner.appendChild(createSvgFromMarkup(ICONS.endpaperWave));

    if (hasText(book.authorName)) {
      var byP = el('p', { className: 'bp-by' });
      if (hasText(ep.authorPrefix)) byP.appendChild(document.createTextNode(trimText(ep.authorPrefix) + ' '));
      byP.appendChild(createRichContent(book.authorName, book));
      inner.appendChild(byP);
    }

    if (hasText(ep.date)) {
      var dateP = el('p', { className: 'bp-small', style: { 'margin-top': '6px' } });
      dateP.appendChild(createRichContent(ep.date, book));
      inner.appendChild(dateP);
    }

    page.appendChild(el('div', { className: 'bookplate' }, inner));
    return page;
  }

  function renderTocShell(data) {
    var toc = data.toc || {};
    var page = createPage({
      className: 'page',
      chapterName: toc.chapterName || 'Daftar isi',
      dotColor: toc.dotColor || '#FFFDF7',
      ariaLabel: 'Halaman 1, daftar isi',
      tab: {
        tabLabel: toc.tabLabel || 'Daftar isi',
        tabShort: toc.tabShort || 'Isi',
        tabMini: toc.tabMini || 'Isi',
        color: toc.tabColor || '#FFFDF7'
      }
    });

    var inner = el('div', { className: 'page-inner' });
    if (hasText(toc.note)) inner.appendChild(el('p', { className: 'annot', text: trimText(toc.note) }));
    inner.appendChild(el('h2', { className: 'toc-title', 'data-focus': true, tabindex: '-1', text: trimText(toc.title || 'Daftar isi') }));
    inner.appendChild(el('ol', { className: 'toc', id: 'toc-list' }));

    var markP = el('p', { className: 'toc-mark', id: 'toc-mark', hidden: true }, [
      document.createTextNode(trimText(toc.markNoticePrefix || 'Pita pembatas ada di') + ' '),
      el('span', { className: 'js-mark-page', text: 'hal. 1' }),
      document.createTextNode('. '),
      el('button', { className: 'link-btn', type: 'button', 'data-action': 'goto-mark', text: trimText(toc.markGotoLabel || 'Buka halamannya') })
    ]);

    var extra = el('div', { className: 'toc-extra' }, [
      markP,
      el('button', { className: 'link-btn', type: 'button', 'data-action': 'close', text: trimText(toc.closeBookLabel || 'Tutup buku') })
    ]);
    inner.appendChild(extra);
    inner.appendChild(createFolio(1));
    page.appendChild(inner);
    return page;
  }

  function renderChapter01(data, folioNum) {
    var book = data.book || {};
    var ch = data.chapter01;
    if (!ch) return [];

    // Page 2: Opening + Map
    var pOpen = createPage({
      className: 'page field-butter tex',
      chapterName: ch.chapterName,
      dotColor: ch.color,
      ariaLabel: 'Halaman ' + folioNum + ', pembuka bab 1',
      tab: ch
    });
    var innerOpen = el('div', { className: 'page-inner' });
    if (hasText(ch.numberLabel)) innerOpen.appendChild(el('p', { className: 'kicker', text: trimText(ch.numberLabel) }));

    var h2 = el('h2', { className: 'chapter-title', 'data-focus': true, tabindex: '-1' }, [
      el('span', { className: 'sr-only', text: 'Bab 1: ' }),
      createRichContent(ch.title || 'Awal mulanya sederhana.', book)
    ]);
    innerOpen.appendChild(h2);

    if (hasText(ch.dateNote)) {
      var dateEl = el('p', { className: 'annot' });
      dateEl.appendChild(createRichContent(ch.dateNote, book));
      innerOpen.appendChild(dateEl);
    }

    var mapData = ch.map || {};
    var mapDiv = el('div', {
      className: 'map',
      role: 'img',
      'aria-label': trimText(mapData.ariaLabel || 'Peta coretan: dua jalur bertemu di satu titik')
    });
    mapDiv.appendChild(createSvgFromMarkup(ICONS.mapSvg));
    if (hasText(mapData.originAuthor)) {
      var l1 = el('span', { className: 'map-label l1' });
      l1.appendChild(createRichContent(mapData.originAuthor, book));
      mapDiv.appendChild(l1);
    }
    if (hasText(mapData.originRecipient)) {
      var l2 = el('span', { className: 'map-label l2' });
      l2.appendChild(createRichContent(mapData.originRecipient, book));
      mapDiv.appendChild(l2);
    }
    if (hasText(mapData.meetingPlace)) {
      var l3 = el('span', { className: 'map-label l3' });
      l3.appendChild(createRichContent(mapData.meetingPlace, book));
      mapDiv.appendChild(l3);
    }
    innerOpen.appendChild(mapDiv);
    innerOpen.appendChild(createFolio(folioNum));
    pOpen.appendChild(innerOpen);

    // Page 3: Photo + Story
    var pStory = createPage({
      className: 'page',
      chapterName: ch.chapterName,
      dotColor: ch.color,
      ariaLabel: 'Halaman ' + (folioNum + 1)
    });
    var innerStory = el('div', { className: 'page-inner' });
    if (hasText(ch.runningHead)) innerStory.appendChild(el('p', { className: 'running-head', 'aria-hidden': 'true', text: trimText(ch.runningHead) }));

    var photo = ch.photo;
    if (photo && photo.enabled !== false) {
      var hasBackNote = hasText(photo.backNote);
      var hasCaption = hasText(photo.caption);
      var conceptTagEl = null;

      var frontFace = el('span', {
        className: (hasBackNote ? 'flip-face flip-front snap' : 'snap static-photo') + (hasCaption ? '' : ' no-caption'),
        'data-show-when': hasBackNote ? 'closed' : null
      }, [
        el('span', { className: 'tape', 'aria-hidden': 'true' })
      ]);

      var snapBuilt = buildSnapMedia(photo, {
        onFallback: function () {
          if (conceptTagEl) conceptTagEl.hidden = false;
        }
      });
      frontFace.appendChild(snapBuilt.node);

      if (hasCaption) {
        var capSpan = el('span', { className: 'snap-cap' });
        capSpan.appendChild(createRichContent(photo.caption, book));
        frontFace.appendChild(capSpan);
      }

      var showConceptTag = snapBuilt.isPlaceholder && hasText(photo.placeholderTag);
      if (showConceptTag) {
        conceptTagEl = el('p', { className: 'concept-tag', text: trimText(photo.placeholderTag) });
      }

      var photoRow = el('div', { className: 'photo-row' });
      if (hasBackNote) {
        var backFace = el('span', { className: 'flip-face flip-back', 'data-show-when': 'open' }, [
          el('span', { className: 'hand-sm', text: trimText(photo.backLabel || 'di balik foto:') }),
          el('span', { className: 'back-text' })
        ]);
        backFace.lastChild.appendChild(createRichContent(photo.backNote, book));

        var flipBtn = el('button', {
          className: 'flip',
          type: 'button',
          'aria-pressed': 'false',
          'data-discovery': 'foto',
          'data-state-attr': 'aria-pressed'
        }, [
          el('span', { className: 'sr-only' }, [
            el('span', { className: 'when-closed', text: 'Balik foto untuk membaca tulisan di belakangnya' }),
            el('span', { className: 'when-open', text: 'Balik foto ke depan' })
          ]),
          el('span', { className: 'flip-inner' }, [frontFace, backFace])
        ]);
        photoRow.appendChild(el('div', { className: 'discovery' }, flipBtn));
      } else {
        photoRow.appendChild(frontFace);
      }

      var asideChildren = [];
      if (hasBackNote) {
        asideChildren.push(createSvgFromMarkup(ICONS.asideArrow));
        if (hasText(photo.flipHint)) asideChildren.push(el('p', { className: 'hint', text: trimText(photo.flipHint) }));
      }
      if (conceptTagEl) asideChildren.push(conceptTagEl);

      if (asideChildren.length > 0) {
        photoRow.appendChild(el('div', { className: 'photo-aside' }, asideChildren));
      } else {
        photoRow.classList.add('no-aside');
      }
      innerStory.appendChild(photoRow);
    }

    var paras = normalizeParagraphs(ch.paragraphs);
    if (paras.length > 0) {
      var copyDiv = el('div', { className: 'copy' });
      appendRichParagraphs(copyDiv, paras, book);
      innerStory.appendChild(copyDiv);
    }

    innerStory.appendChild(createFolio(folioNum + 1));
    pStory.appendChild(innerStory);
    return [pOpen, pStory];
  }

  function renderTimelineItem(item, book) {
    var li = el('li');
    if (hasText(item.when)) {
      var w = el('span', { className: 'tl-when' });
      w.appendChild(createRichContent(item.when, book));
      li.appendChild(w);
    }
    if (hasText(item.what)) {
      var what = el('span', { className: 'tl-what' });
      what.appendChild(createRichContent(item.what, book));
      li.appendChild(what);
    }
    return li;
  }

  function renderChapter02(data, folioNum) {
    var book = data.book || {};
    var ch = data.chapter02;
    if (!ch) return [];

    // Page 4: Mint header + Intro + Timeline start
    var pOpen = createPage({
      className: 'page',
      chapterName: ch.chapterName,
      dotColor: ch.color,
      ariaLabel: 'Halaman ' + folioNum + ', pembuka bab 2',
      tab: ch
    });
    var innerOpen = el('div', { className: 'page-inner' });

    var band = el('div', { className: 'band-mint' }, [
      hasText(ch.numberLabel) ? el('p', { className: 'kicker', text: trimText(ch.numberLabel) }) : null,
      el('h2', { className: 'chapter-title', 'data-focus': true, tabindex: '-1' }, [
        el('span', { className: 'sr-only', text: 'Bab 2: ' }),
        createRichContent(ch.title || 'Hal-hal kecil, satu per satu.', book)
      ])
    ]);
    innerOpen.appendChild(band);

    if (hasText(ch.intro)) {
      var introDiv = el('div', { className: 'copy' });
      appendRichParagraphs(introDiv, [ch.intro], book);
      innerOpen.appendChild(introDiv);
    }

    var items = (ch.items || []).filter(function (it) { return it && (hasText(it.when) || hasText(it.what)); });
    if (items.length > 0) {
      var ol1 = el('ol', { className: 'timeline' });
      items.forEach(function (it) { ol1.appendChild(renderTimelineItem(it, book)); });
      innerOpen.appendChild(ol1);
    }
    innerOpen.appendChild(createFolio(folioNum));
    pOpen.appendChild(innerOpen);

    // Page 5: Continued timeline + Fold card
    var pCont = createPage({
      className: 'page',
      chapterName: ch.chapterName,
      dotColor: ch.color,
      ariaLabel: 'Halaman ' + (folioNum + 1)
    });
    var innerCont = el('div', { className: 'page-inner' });
    if (hasText(ch.runningHead)) innerCont.appendChild(el('p', { className: 'running-head', 'aria-hidden': 'true', text: trimText(ch.runningHead) }));

    var contItems = (ch.continuedItems || []).filter(function (it) { return it && (hasText(it.when) || hasText(it.what)); });
    var fold = ch.foldedNote;
    var hasFold = fold && hasText(fold.body);

    if (contItems.length > 0 || hasFold) {
      var ol2 = el('ol', { className: 'timeline continues' });
      contItems.forEach(function (it) { ol2.appendChild(renderTimelineItem(it, book)); });

      if (hasFold) {
        var foldP = el('p');
        foldP.appendChild(createRichContent(fold.body, book));

        var foldLi = el('li', { className: 'tl-fold' }, [
          hasText(fold.when) ? el('span', { className: 'tl-when', text: trimText(fold.when) }) : null,
          el('div', { className: 'discovery' }, [
            el('div', { className: 'fold-card' }, [
              el('button', {
                className: 'fold-toggle',
                type: 'button',
                'aria-expanded': 'false',
                'aria-controls': 'fold-body',
                'data-discovery': 'lipatan'
              }, [
                el('span', { className: 't-main', text: trimText(fold.title || 'Yang ini aku lipat dulu.') }),
                el('span', { className: 't-sub' }, [
                  el('span', { className: 'when-closed', text: trimText(fold.openPrompt || 'Buka lipatannya') }),
                  el('span', { className: 'when-open', text: trimText(fold.closePrompt || 'Lipat lagi') })
                ])
              ]),
              el('div', { className: 'fold-body', id: 'fold-body' }, [
                el('div', null, foldP)
              ])
            ])
          ])
        ]);
        ol2.appendChild(foldLi);
      }
      innerCont.appendChild(ol2);
    }

    if (hasText(ch.closingNote)) {
      var endNote = el('p', { className: 'annot tl-end' });
      endNote.appendChild(createRichContent(ch.closingNote, book));
      innerCont.appendChild(endNote);
    }

    innerCont.appendChild(createFolio(folioNum + 1));
    pCont.appendChild(innerCont);
    return [pOpen, pCont];
  }

  function renderChapter03(data, folioNum) {
    var book = data.book || {};
    var ch = data.chapter03;
    if (!ch) return [];

    // Page 6: Sky + Collage
    var pOpen = createPage({
      className: 'page field-sky tex page-collage',
      chapterName: ch.chapterName,
      dotColor: ch.color,
      ariaLabel: 'Halaman ' + folioNum + ', pembuka bab 3',
      tab: ch
    });
    var innerOpen = el('div', { className: 'page-inner' });
    if (hasText(ch.numberLabel)) {
      innerOpen.appendChild(el('p', { className: 'kicker', style: { color: 'var(--cobalt-deep)' }, text: trimText(ch.numberLabel) }));
    }
    innerOpen.appendChild(el('h2', {
      className: 'chapter-title',
      'data-focus': true,
      tabindex: '-1',
      style: { 'margin-bottom': '0' }
    }, [
      el('span', { className: 'sr-only', text: 'Bab 3: ' }),
      createRichContent(ch.title || 'Kenangan favorit', book)
    ]));

    var hero = ch.heroPhoto;
    var sec = ch.secondaryPhoto && ch.secondaryPhoto.enabled !== false ? ch.secondaryPhoto : null;
    var hasHero = hero && hero.enabled !== false;
    var hasSec = Boolean(sec);

    if (hasHero || hasSec || hasText(ch.ticketLabel)) {
      var collage = el('div', {
        className: 'collage' + (hasHero && !hasSec ? ' is-single-photo' : '')
      });

      var placeholderActiveCount = 0;
      var collageTagEl = null;
      var syncCollageTag = function () {
        if (collageTagEl) collageTagEl.hidden = placeholderActiveCount <= 0;
      };

      if (hasHero) {
        var figHero = el('figure', { className: 'snap col-hero', style: { 'margin-bottom': '0' } }, [
          el('span', { className: 'tape', 'aria-hidden': 'true' })
        ]);
        var heroMedia = buildSnapMedia(hero, {
          develop: true,
          onFallback: function () {
            placeholderActiveCount += 1;
            syncCollageTag();
          }
        });
        if (heroMedia.isPlaceholder) placeholderActiveCount += 1;
        figHero.appendChild(heroMedia.node);
        if (hasText(hero.caption)) {
          var hCap = el('figcaption', { className: 'snap-cap' });
          hCap.appendChild(createRichContent(hero.caption, book));
          figHero.appendChild(hCap);
        }
        collage.appendChild(figHero);
      }

      if (hasSec) {
        var figSmall = el('figure', { className: 'snap col-small', style: { 'margin-top': '22px' } }, [
          el('span', { className: 'tape tape-lilac', 'aria-hidden': 'true' })
        ]);
        var secMedia = buildSnapMedia(sec, {
          develop: true,
          onFallback: function () {
            placeholderActiveCount += 1;
            syncCollageTag();
          }
        });
        if (secMedia.isPlaceholder) placeholderActiveCount += 1;
        figSmall.appendChild(secMedia.node);
        if (hasText(sec.caption)) {
          var sCap = el('figcaption', { className: 'snap-cap' });
          sCap.appendChild(createRichContent(sec.caption, book));
          figSmall.appendChild(sCap);
        }
        collage.appendChild(figSmall);
      }

      if (hasText(ch.ticketLabel) || (placeholderActiveCount > 0 && hasText(ch.placeholderTag))) {
        var ticketDiv = el('div', { className: 'ticket' });
        if (hasText(ch.ticketLabel)) {
          var tCap = el('span', { className: 'snap-cap', style: { margin: '0' } });
          tCap.appendChild(createRichContent(ch.ticketLabel, book));
          ticketDiv.appendChild(tCap);
        }
        if (hasText(ch.placeholderTag)) {
          collageTagEl = el('span', {
            className: 'concept-tag',
            text: trimText(ch.placeholderTag),
            hidden: placeholderActiveCount <= 0
          });
          ticketDiv.appendChild(collageTagEl);
        }
        collage.appendChild(el('div', { className: 'col-ticket' }, ticketDiv));
      }

      innerOpen.appendChild(collage);
    }

    innerOpen.appendChild(createFolio(folioNum, { color: 'var(--cobalt-deep)' }));
    pOpen.appendChild(innerOpen);

    // Page 7: Story + Envelope Letter
    var pStory = createPage({
      className: 'page',
      chapterName: ch.chapterName,
      dotColor: ch.color,
      ariaLabel: 'Halaman ' + (folioNum + 1)
    });
    var innerStory = el('div', { className: 'page-inner' });
    if (hasText(ch.runningHead)) innerStory.appendChild(el('p', { className: 'running-head', 'aria-hidden': 'true', text: trimText(ch.runningHead) }));
    if (hasText(ch.subheading)) {
      var sub = el('h3', { className: 'sub-title' });
      sub.appendChild(createRichContent(ch.subheading, book));
      innerStory.appendChild(sub);
    }

    var paras = normalizeParagraphs(ch.paragraphs);
    if (paras.length > 0) {
      var copyDiv = el('div', { className: 'copy' });
      appendRichParagraphs(copyDiv, paras, book);
      innerStory.appendChild(copyDiv);
    }

    var letter = ch.letter;
    if (letter && hasText(letter.body)) {
      var letterRegion = el('div', {
        className: 'letter',
        id: 'letter-1',
        tabindex: '-1',
        role: 'region',
        'aria-label': 'Surat dari amplop'
      });
      if (hasText(letter.greeting)) {
        var greetP = el('p', { className: 'greet' });
        greetP.appendChild(createRichContent(letter.greeting, book));
        letterRegion.appendChild(greetP);
      }
      appendRichParagraphs(letterRegion, letter.body, book);
      if (hasText(letter.signature)) {
        var signP = el('p', { className: 'sign' });
        signP.appendChild(createRichContent(letter.signature, book));
        letterRegion.appendChild(signP);
      }
      letterRegion.appendChild(el('button', {
        className: 'btn-plain',
        type: 'button',
        'data-action': 'close-letter',
        text: trimText(letter.closeButtonLabel || 'Masukkan lagi ke amplop')
      }));

      var envBtn = el('button', {
        className: 'envelope',
        type: 'button',
        'aria-expanded': 'false',
        'aria-controls': 'letter-1',
        'data-discovery': 'amplop'
      }, [
        el('span', { className: 'env-back', 'aria-hidden': 'true' }),
        el('span', { className: 'env-flap', 'aria-hidden': 'true' }, el('span', { className: 'env-seal' })),
        el('span', { className: 'env-front', 'aria-hidden': 'true' }),
        el('span', { className: 'env-label' }, [
          el('span', { className: 'to', text: trimText(letter.envelopeTo || 'untuk kamu') }),
          el('span', { className: 'act' }, [
            el('span', { className: 'when-closed', text: trimText(letter.openPrompt || 'Buka amplopnya') }),
            el('span', { className: 'when-open', text: trimText(letter.openedPrompt || 'Surat sedang dibuka') })
          ])
        ])
      ]);

      innerStory.appendChild(el('div', { className: 'discovery envelope-zone' }, [envBtn, letterRegion]));
    }

    innerStory.appendChild(createFolio(folioNum + 1));
    pStory.appendChild(innerStory);
    return [pOpen, pStory];
  }

  function renderChapter04(data, folioNum) {
    var book = data.book || {};
    var ch = data.chapter04;
    if (!ch) return [];

    // Page 8: Reflective quote
    var pOpen = createPage({
      className: 'page',
      chapterName: ch.chapterName,
      dotColor: ch.color,
      ariaLabel: 'Halaman ' + folioNum + ', pembuka bab 4',
      tab: ch
    });
    var innerOpen = el('div', { className: 'page-inner' });
    var reflectDiv = el('div', { className: 'reflect' }, [
      hasText(ch.numberLabel) ? el('p', { className: 'kicker', style: { color: 'var(--lilac-deep)' }, text: trimText(ch.numberLabel) }) : null,
      el('h2', { className: 'sub-title', 'data-focus': true, tabindex: '-1' }, [
        el('span', { className: 'sr-only', text: 'Bab 4: ' }),
        createRichContent(ch.title || 'Yang aku hargai', book)
      ])
    ]);

    var q = ch.quote;
    if (q && hasText(q.text)) {
      var fig = el('figure', { className: 'quote-card' }, [
        el('span', { className: 'tape tape-mint', 'aria-hidden': 'true' })
      ]);
      var bq = el('blockquote');
      bq.appendChild(createRichContent(q.text, book));
      fig.appendChild(bq);
      if (hasText(q.date)) {
        var cap = el('figcaption');
        if (hasText(q.datePrefix)) cap.appendChild(document.createTextNode(trimText(q.datePrefix) + ' '));
        cap.appendChild(createRichContent(q.date, book));
        fig.appendChild(cap);
      }
      reflectDiv.appendChild(fig);
    }

    innerOpen.appendChild(reflectDiv);
    innerOpen.appendChild(createFolio(folioNum));
    pOpen.appendChild(innerOpen);

    // Page 9: Reasons + Herbarium
    var pReasons = createPage({
      className: 'page',
      chapterName: ch.chapterName,
      dotColor: ch.color,
      ariaLabel: 'Halaman ' + (folioNum + 1)
    });
    var innerReasons = el('div', { className: 'page-inner' });
    if (hasText(ch.runningHead)) innerReasons.appendChild(el('p', { className: 'running-head', 'aria-hidden': 'true', text: trimText(ch.runningHead) }));
    if (hasText(ch.subheading)) {
      var sub = el('h3', { className: 'sub-title' });
      sub.appendChild(createRichContent(ch.subheading, book));
      innerReasons.appendChild(sub);
    }

    var reasonsList = (ch.reasons || []).map(trimText).filter(Boolean);
    if (reasonsList.length > 0) {
      var ul = el('ul', { className: 'reasons' });
      reasonsList.forEach(function (rText) {
        var span = el('span');
        span.appendChild(createRichContent(rText, book));
        ul.appendChild(el('li', null, [createSvgFromMarkup(ICONS.sparkBullet), span]));
      });
      innerReasons.appendChild(ul);
    }

    var herb = ch.herbarium;
    var hasHerbContent = herb && herb.enabled !== false && (hasText(herb.from) || hasText(herb.date) || hasText(herb.note));
    if (hasHerbContent) {
      var labels = herb.labels || {};
      var dl = el('dl');
      var addHerbRow = function (dtLabel, ddVal) {
        if (!hasText(ddVal)) return;
        dl.appendChild(el('dt', { text: dtLabel }));
        var dd = el('dd');
        dd.appendChild(createRichContent(ddVal, book));
        dl.appendChild(dd);
      };
      addHerbRow(labels.from || 'Dari', herb.from);
      addHerbRow(labels.date || 'Tanggal', herb.date);
      addHerbRow(labels.note || 'Catatan', herb.note);

      var flowerBtn = el('button', {
        className: 'herb-flower',
        type: 'button',
        'aria-pressed': 'false',
        'data-discovery': 'bunga',
        'data-state-attr': 'aria-pressed'
      }, [
        el('span', { className: 'sr-only' }, [
          el('span', { className: 'when-closed', text: 'Tempelkan bunga kering ke kertas' }),
          el('span', { className: 'when-open', text: 'Lepas bunganya dari kertas' })
        ]),
        el('span', { className: 'tape', 'aria-hidden': 'true' }),
        createSvgFromMarkup(ICONS.herbFlower)
      ]);

      var herbZone = el('div', { className: 'herbarium-zone discovery' }, [
        el('div', { className: 'herbarium' }, [
          el('div', { className: 'herb-slot' }, [
            el('span', { className: 'herb-slot-label', 'aria-hidden': 'true', text: trimText(herb.slotLabel || 'tempel di sini') }),
            flowerBtn
          ]),
          el('div', { className: 'herb-label' }, dl)
        ]),
        hasText(herb.hint) ? el('p', { className: 'hint herb-hint', text: trimText(herb.hint) }) : null
      ]);
      innerReasons.appendChild(herbZone);
    }

    innerReasons.appendChild(createFolio(folioNum + 1));
    pReasons.appendChild(innerReasons);
    return [pOpen, pReasons];
  }

  function renderChapter05(data, folioNum) {
    var book = data.book || {};
    var ch = data.chapter05;
    if (!ch) return [];

    // Page 10: Pause page
    var pPause = createPage({
      className: 'page',
      chapterName: ch.chapterName,
      dotColor: ch.color,
      ariaLabel: 'Halaman ' + folioNum + ', pembuka bab 5',
      tab: ch
    });
    var innerPause = el('div', { className: 'page-inner' });
    var pauseBox = el('div', { className: 'pause' }, [
      hasText(ch.numberLabel) ? el('p', { className: 'kicker', style: { color: 'var(--tomato-deep)' }, text: trimText(ch.numberLabel) }) : null,
      el('h2', { className: 'chapter-title', 'data-focus': true, tabindex: '-1' }, [
        el('span', { className: 'sr-only', text: 'Bab 5: ' }),
        createRichContent(ch.title || 'Pertanyaan', book)
      ]),
      hasText(ch.pauseLine) ? el('p', { className: 'pause-line', text: trimText(ch.pauseLine) }) : null,
      createSvgFromMarkup(ICONS.pauseWave)
    ]);
    innerPause.appendChild(pauseBox);
    innerPause.appendChild(createFolio(folioNum));
    pPause.appendChild(innerPause);

    // Page 11: Main Question
    var pQuestion = createPage({
      className: 'page field-dark tex framed',
      chapterName: ch.chapterName,
      dotColor: ch.color,
      ariaLabel: 'Halaman ' + (folioNum + 1) + ', pertanyaan'
    });
    var innerQ = el('div', { className: 'page-inner' });
    var qWrap = el('div', { className: 'question' });

    if (hasText(ch.questionKicker)) {
      var qk = el('p', { className: 'kicker' });
      qk.appendChild(createRichContent(ch.questionKicker, book));
      qWrap.appendChild(qk);
    }

    var qTitle = el('h3', { className: 'question-title', id: 'the-question' });
    qTitle.appendChild(createRichContent(ch.questionTitle || '[NAMA DIA], mau jadi pacarku?', book));
    qWrap.appendChild(qTitle);

    if (hasText(ch.questionBody)) {
      var qCopy = el('div', { className: 'copy' });
      appendRichParagraphs(qCopy, ch.questionBody, book);
      qWrap.appendChild(qCopy);
    }

    qWrap.appendChild(el('div', { className: 'answers', role: 'group', 'aria-labelledby': 'the-question' }, [
      el('button', { className: 'answer-btn answer-yes', type: 'button', id: 'answer-yes', text: trimText(ch.yesButtonLabel || 'Iya, mau') }),
      el('button', { className: 'answer-btn answer-talk', type: 'button', id: 'answer-talk', text: trimText(ch.talkButtonLabel || 'Aku mau ngobrol dulu') })
    ]));

    if (hasText(ch.answerNote)) {
      qWrap.appendChild(el('p', { className: 'answer-note', text: trimText(ch.answerNote) }));
    }

    innerQ.appendChild(qWrap);
    innerQ.appendChild(createFolio(folioNum + 1));
    pQuestion.appendChild(innerQ);
    return [pPause, pQuestion];
  }

  function renderEnding(data, folioNum, discoveryCount) {
    var book = data.book || {};
    var end = data.ending;
    if (!end) return [];

    // Page 12: Replies
    var pReply = createPage({
      className: 'page page-ending tex framed',
      chapterName: end.chapterName,
      dotColor: end.color,
      ariaLabel: 'Halaman ' + folioNum + ', penutup',
      locked: true,
      tab: end
    });
    var innerReply = el('div', { className: 'page-inner' });

    var yesData = end.yesReply || {};
    var yesHeadTitle = el('h2', { className: 'question-title', 'data-focus': true, tabindex: '-1' });
    yesHeadTitle.appendChild(createRichContent(yesData.title || 'Makasih, [NAMA DIA].', book));
    var stampEl = el('p', { className: 'stamp', 'aria-hidden': 'true' }, [
      el('span', null, [
        document.createTextNode(trimText(yesData.stampLabel || 'diterima')),
        el('small', { className: 'js-today', text: '[tanggal]' })
      ])
    ]);
    var yesCopy = el('div', { className: 'copy' });
    appendRichParagraphs(yesCopy, yesData.paragraphs, book);

    innerReply.appendChild(el('div', { className: 'ending ending-yes', 'data-ending': 'iya' }, [
      hasText(end.kicker) ? el('p', { className: 'kicker', style: { color: 'var(--tomato-deep)' }, text: trimText(end.kicker) }) : null,
      el('div', { className: 'ending-head' }, [yesHeadTitle, stampEl]),
      yesCopy
    ]));

    var talkData = end.talkReply || {};
    var talkHeadTitle = el('h2', { className: 'question-title', 'data-focus': true, tabindex: '-1' });
    talkHeadTitle.appendChild(createRichContent(talkData.title || 'Boleh banget. Kita ngobrol, ya.', book));
    var talkCopy = el('div', { className: 'copy' });
    appendRichParagraphs(talkCopy, talkData.paragraphs, book);

    innerReply.appendChild(el('div', { className: 'ending ending-talk', 'data-ending': 'ngobrol' }, [
      hasText(end.kicker) ? el('p', { className: 'kicker', style: { color: 'var(--mint-deep)' }, text: trimText(end.kicker) }) : null,
      el('div', { className: 'ending-head' }, [talkHeadTitle, createSvgFromMarkup(ICONS.teaCup)]),
      talkCopy
    ]));

    innerReply.appendChild(createFolio(folioNum));
    pReply.appendChild(innerReply);

    // Page 13: Tamat
    var tamat = end.tamat || {};
    var pTamat = createPage({
      className: 'page',
      chapterName: end.chapterName,
      dotColor: end.color,
      ariaLabel: 'Halaman ' + (folioNum + 1) + ', tamat',
      locked: true
    });
    var innerTamat = el('div', { className: 'page-inner' });

    var frameBox = el('div', { className: 'empty-frame' });
    var emptyText = el('span', { className: 'inside', text: trimText(tamat.emptyFrameText || 'halaman ini sengaja dikosongin') });
    if (tamat.photo && hasText(tamat.photo.src)) {
      var frameImg = el('img', {
        className: 'inside-photo',
        src: trimText(tamat.photo.src),
        alt: trimText(tamat.photo.alt || 'Foto penutup')
      });
      frameImg.addEventListener('error', function () {
        frameBox.innerHTML = '';
        frameBox.appendChild(emptyText);
      }, { once: true });
      frameBox.appendChild(frameImg);
    } else {
      frameBox.appendChild(emptyText);
    }

    var tamatWrap = el('div', { className: 'tamat-wrap' }, [
      el('p', { className: 'tamat', text: trimText(tamat.title || 'Tamat.') }),
      hasText(tamat.subtitle) ? el('p', { className: 'annot', text: trimText(tamat.subtitle) }) : null,
      frameBox
    ]);

    if (discoveryCount > 0) {
      tamatWrap.appendChild(el('p', { className: 'found-line' }, [
        document.createTextNode(trimText(tamat.foundPrefix || 'Kamu menemukan') + ' '),
        el('span', { className: 'js-found', text: '0' }),
        document.createTextNode(' ' + trimText(tamat.foundMiddle || 'dari') + ' '),
        el('span', { className: 'js-total', text: String(discoveryCount) }),
        document.createTextNode(' ' + trimText(tamat.foundSuffix || 'catatan tersembunyi.'))
      ]));
    }

    tamatWrap.appendChild(el('div', { className: 'end-actions' }, [
      el('button', { className: 'btn-plain', type: 'button', 'data-action': 'toc', text: trimText(tamat.tocButtonLabel || 'Ke daftar isi') }),
      el('button', { className: 'btn-plain', type: 'button', 'data-action': 'close', text: trimText(tamat.closeButtonLabel || 'Tutup buku') })
    ]));

    innerTamat.appendChild(tamatWrap);
    innerTamat.appendChild(createFolio(folioNum + 1));
    pTamat.appendChild(innerTamat);
    return [pReply, pTamat];
  }

  function populateTocRows(tocPage, chaptersList, tocCfg) {
    var ol = tocPage.querySelector('#toc-list');
    if (!ol) return;
    ol.innerHTML = '';
    chaptersList.forEach(function (entry) {
      var chipChildren = entry.isStar
        ? createSvgFromMarkup(ICONS.tocStar)
        : document.createTextNode(entry.number || '');
      var btn = el('button', {
        className: 'toc-row',
        type: 'button',
        'data-goto': String(entry.pageIndex),
        'data-needs-answer': entry.locked ? true : null,
        style: { '--chip': entry.chipColor || 'var(--butter)' }
      }, [
        el('span', { className: 'toc-chip', 'aria-hidden': 'true' }, chipChildren),
        el('span', { className: 'toc-name', text: entry.title }),
        el('span', { className: 'toc-dots', 'aria-hidden': 'true' }),
        el('span', { className: 'toc-pg', text: String(entry.pageIndex) }),
        entry.locked && hasText(tocCfg.lockNote) ? el('span', { className: 'toc-lock', text: trimText(tocCfg.lockNote) }) : null
      ]);
      ol.appendChild(el('li', null, btn));
    });
  }

  function renderStory() {
    var data = window.STORY_CONTENT;
    var pagesContainer = document.getElementById('pages');
    if (!data || !pagesContainer) return;

    renderCoverAndChrome(data);
    pagesContainer.innerHTML = '';

    var endpaperPage = renderEndpaper(data);
    var tocPage = renderTocShell(data);
    pagesContainer.appendChild(endpaperPage);
    pagesContainer.appendChild(tocPage);

    var tocEntries = [];
    var nextFolio = 2;

    var appendChapter = function (cfg, renderedPages, isStar, locked) {
      if (!renderedPages || !renderedPages.length) return;
      var startIndex = nextFolio;
      renderedPages.forEach(function (p) { pagesContainer.appendChild(p); });
      tocEntries.push({
        pageIndex: startIndex,
        number: cfg.tocNumber || '',
        title: trimText(cfg.tocTitle || cfg.tabLabel || cfg.chapterName),
        chipColor: cfg.chipCssVar || cfg.color,
        isStar: !!isStar,
        locked: !!locked
      });
      nextFolio += renderedPages.length;
    };

    if (data.chapter01) appendChapter(data.chapter01, renderChapter01(data, nextFolio), false, false);
    if (data.chapter02) appendChapter(data.chapter02, renderChapter02(data, nextFolio), false, false);
    if (data.chapter03) appendChapter(data.chapter03, renderChapter03(data, nextFolio), false, false);
    if (data.chapter04) appendChapter(data.chapter04, renderChapter04(data, nextFolio), false, false);
    if (data.chapter05) appendChapter(data.chapter05, renderChapter05(data, nextFolio), false, false);

    // Count active discoveries placed across chapters so far
    var discoveryCount = pagesContainer.querySelectorAll('[data-discovery]').length;
    if (data.ending) {
      appendChapter(data.ending, renderEnding(data, nextFolio, discoveryCount), true, true);
    }

    populateTocRows(tocPage, tocEntries, data.ending || {});
  }

  window.renderStoryBookContent = renderStory;
})();
