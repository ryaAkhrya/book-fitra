(function () {
  'use strict';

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
      '<svg viewBox="0 0 36 6" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="1" y="2" width="4" height="2" fill="currentColor"/><rect x="7" y="1" width="4" height="2" fill="currentColor"/>' +
      '<rect x="13" y="2" width="2" height="2" fill="currentColor"/><rect x="16" y="0" width="4" height="6" fill="#F5C531"/>' +
      '<rect x="17" y="1" width="2" height="4" fill="#FFF7C2"/><rect x="21" y="2" width="2" height="2" fill="currentColor"/>' +
      '<rect x="25" y="1" width="4" height="2" fill="currentColor"/><rect x="31" y="2" width="4" height="2" fill="currentColor"/></svg>',
    tocStar:
      '<svg viewBox="0 0 9 9" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="4" y="0" width="1" height="9" fill="currentColor"/><rect x="0" y="4" width="9" height="1" fill="currentColor"/>' +
      '<rect x="2" y="2" width="5" height="5" fill="currentColor"/><rect x="3" y="1" width="3" height="7" fill="currentColor"/>' +
      '<rect x="1" y="3" width="7" height="3" fill="currentColor"/></svg>',
    mapSvg:
      '<svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
      '<defs>' +
      '<mask id="mask-route-a"><path class="draw" pathLength="1" d="M46 178C74 158 80 192 108 166s38-40 46-56" stroke="#fff" stroke-width="10" fill="none"/></mask>' +
      '<mask id="mask-route-b"><path class="draw" pathLength="1" d="M254 44c-20 22-46 6-60 32s-24 24-40 34" stroke="#fff" stroke-width="10" fill="none"/></mask>' +
      '</defs>' +
      '<path d="M46 178C74 158 80 192 108 166s38-40 46-56" stroke="#3E1D0C" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="square" fill="none" mask="url(#mask-route-a)"/>' +
      '<path d="M254 44c-20 22-46 6-60 32s-24 24-40 34" stroke="#3E1D0C" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="square" fill="none" mask="url(#mask-route-b)"/>' +
      '<g shape-rendering="crispEdges">' +
      '<rect x="150" y="92" width="8" height="36" fill="#3E1D0C"/><rect x="136" y="106" width="36" height="8" fill="#3E1D0C"/>' +
      '<rect x="142" y="100" width="24" height="20" fill="#3E1D0C"/>' +
      '<rect x="152" y="95" width="4" height="30" fill="#E0533A"/><rect x="139" y="108" width="30" height="4" fill="#E0533A"/>' +
      '<rect x="145" y="103" width="18" height="14" fill="#E0533A"/><rect x="149" y="106" width="10" height="8" fill="#F5C531"/>' +
      '<rect x="151" y="107" width="4" height="4" fill="#FFF7C2"/>' +
      '</g></svg>',
    asideArrow:
      '<svg viewBox="0 0 16 10" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="12" y="7" width="3" height="2" fill="currentColor"/><rect x="9" y="5" width="4" height="2" fill="currentColor"/>' +
      '<rect x="4" y="3" width="6" height="2" fill="currentColor"/><rect x="1" y="4" width="4" height="2" fill="currentColor"/>' +
      '<rect x="3" y="1" width="2" height="2" fill="currentColor"/><rect x="3" y="6" width="2" height="2" fill="currentColor"/></svg>',
    sparkBullet:
      '<svg viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="3" y="0" width="2" height="8" fill="currentColor"/><rect x="0" y="3" width="8" height="2" fill="currentColor"/>' +
      '<rect x="2" y="2" width="4" height="4" fill="#F5C531"/></svg>',
    herbFlower:
      '<svg viewBox="0 0 16 26" shape-rendering="crispEdges" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
      '<rect x="7" y="11" width="2" height="14" fill="#3E1D0C"/><rect x="7" y="12" width="2" height="13" fill="#469632"/>' +
      '<rect x="3" y="16" width="4" height="3" fill="#3E1D0C"/><rect x="4" y="17" width="3" height="1" fill="#6EC248"/>' +
      '<rect x="9" y="14" width="4" height="3" fill="#3E1D0C"/><rect x="9" y="15" width="3" height="1" fill="#469632"/>' +
      '<rect x="5" y="1" width="6" height="11" fill="#3E1D0C"/><rect x="2" y="4" width="12" height="5" fill="#3E1D0C"/>' +
      '<rect x="6" y="2" width="4" height="9" fill="#E84B35"/><rect x="3" y="5" width="10" height="3" fill="#E84B35"/>' +
      '<rect x="5" y="3" width="6" height="7" fill="#F4896B"/>' +
      '<rect x="6" y="5" width="4" height="3" fill="#F5C531"/><rect x="7" y="5" width="2" height="1" fill="#FFF7C2"/></svg>',
    pauseWave:
      '<svg viewBox="0 0 36 10" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="1" y="4" width="5" height="2" fill="currentColor"/><rect x="6" y="2" width="5" height="2" fill="currentColor"/>' +
      '<rect x="11" y="4" width="5" height="2" fill="currentColor"/><rect x="16" y="6" width="5" height="2" fill="currentColor"/>' +
      '<rect x="21" y="4" width="5" height="2" fill="currentColor"/><rect x="26" y="2" width="5" height="2" fill="currentColor"/>' +
      '<rect x="31" y="4" width="4" height="2" fill="currentColor"/></svg>',
    followUser:
      '<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="3" y="1" width="4" height="4" fill="currentColor"/><rect x="1" y="6" width="8" height="4" fill="currentColor"/>' +
      '<rect x="9" y="2" width="1" height="4" fill="currentColor"/><rect x="8" y="3" width="3" height="2" fill="currentColor"/></svg>',
    flourish:
      '<svg viewBox="0 0 36 10" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="2" y="4" width="10" height="2" fill="currentColor"/><rect x="16" y="2" width="4" height="6" fill="#F5C531"/>' +
      '<rect x="15" y="3" width="6" height="4" fill="#F5C531"/><rect x="17" y="4" width="2" height="2" fill="#FFF7C2"/>' +
      '<rect x="24" y="4" width="10" height="2" fill="currentColor"/></svg>',
    audioNote:
      '<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="4" y="2" width="6" height="2" fill="currentColor"/><rect x="4" y="4" width="2" height="6" fill="currentColor"/>' +
      '<rect x="9" y="3" width="2" height="6" fill="currentColor"/><rect x="2" y="8" width="4" height="3" fill="currentColor"/>' +
      '<rect x="7" y="7" width="4" height="3" fill="currentColor"/></svg>'
  };

  /* Stiker pixel-art bergaya Stardew Valley per bab. */
  var STICKERS = {
    icecream:
      '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="7" y="0" width="2" height="2" fill="#3E1D0C"/><rect x="7" y="1" width="2" height="2" fill="#E84B35"/>' +
      '<rect x="5" y="2" width="6" height="2" fill="#3E1D0C"/><rect x="3" y="4" width="10" height="5" fill="#3E1D0C"/>' +
      '<rect x="6" y="3" width="4" height="2" fill="#F4A0B0"/><rect x="4" y="5" width="8" height="3" fill="#FFF3D4"/>' +
      '<rect x="5" y="4" width="6" height="2" fill="#F4A0B0"/><rect x="6" y="5" width="1" height="1" fill="#3E1D0C"/>' +
      '<rect x="9" y="5" width="1" height="1" fill="#3E1D0C"/>' +
      '<rect x="4" y="9" width="8" height="2" fill="#3E1D0C"/><rect x="5" y="11" width="6" height="2" fill="#3E1D0C"/>' +
      '<rect x="6" y="13" width="4" height="2" fill="#3E1D0C"/><rect x="7" y="15" width="2" height="1" fill="#3E1D0C"/>' +
      '<rect x="5" y="9" width="6" height="2" fill="#E89D42"/><rect x="6" y="11" width="4" height="2" fill="#D4842A"/>' +
      '<rect x="7" y="13" width="2" height="2" fill="#C47422"/></svg>',
    cheese:
      '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="7" y="2" width="5" height="2" fill="#3E1D0C"/><rect x="4" y="4" width="10" height="2" fill="#3E1D0C"/>' +
      '<rect x="1" y="6" width="14" height="8" fill="#3E1D0C"/>' +
      '<rect x="7" y="3" width="4" height="2" fill="#FFE680"/><rect x="4" y="5" width="9" height="2" fill="#FFE680"/>' +
      '<rect x="2" y="7" width="12" height="6" fill="#F5C531"/>' +
      '<rect x="4" y="9" width="2" height="2" fill="#D4941A"/><rect x="10" y="8" width="2" height="2" fill="#D4941A"/>' +
      '<rect x="8" y="11" width="2" height="1" fill="#D4941A"/>' +
      '<rect x="6" y="9" width="1" height="1" fill="#3E1D0C"/><rect x="9" y="9" width="1" height="1" fill="#3E1D0C"/></svg>',
    ramen:
      '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="10" y="1" width="4" height="2" fill="#8B491A"/><rect x="8" y="3" width="4" height="2" fill="#8B491A"/>' +
      '<rect x="4" y="2" width="1" height="3" fill="#FFF3D4"/><rect x="7" y="1" width="1" height="3" fill="#FFF3D4"/>' +
      '<rect x="1" y="6" width="14" height="4" fill="#3E1D0C"/><rect x="2" y="10" width="12" height="3" fill="#3E1D0C"/>' +
      '<rect x="4" y="13" width="8" height="2" fill="#3E1D0C"/>' +
      '<rect x="2" y="7" width="12" height="2" fill="#F5D376"/><rect x="4" y="6" width="3" height="2" fill="#FFFDF7"/>' +
      '<rect x="5" y="7" width="1" height="1" fill="#E84B35"/>' +
      '<rect x="2" y="9" width="12" height="2" fill="#C84B28"/><rect x="3" y="11" width="10" height="2" fill="#9E341C"/>' +
      '<rect x="5" y="13" width="6" height="1" fill="#7D2412"/><rect x="4" y="10" width="8" height="1" fill="#F5C531"/></svg>',
    heart:
      '<svg viewBox="0 0 13 12" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="2" y="0" width="3" height="1" fill="#3E1D0C"/><rect x="8" y="0" width="3" height="1" fill="#3E1D0C"/>' +
      '<rect x="1" y="1" width="1" height="1" fill="#3E1D0C"/><rect x="5" y="1" width="1" height="1" fill="#3E1D0C"/>' +
      '<rect x="7" y="1" width="1" height="1" fill="#3E1D0C"/><rect x="11" y="1" width="1" height="1" fill="#3E1D0C"/>' +
      '<rect x="0" y="2" width="1" height="4" fill="#3E1D0C"/><rect x="6" y="2" width="1" height="1" fill="#3E1D0C"/>' +
      '<rect x="12" y="2" width="1" height="4" fill="#3E1D0C"/><rect x="1" y="6" width="1" height="1" fill="#3E1D0C"/>' +
      '<rect x="11" y="6" width="1" height="1" fill="#3E1D0C"/><rect x="2" y="7" width="1" height="1" fill="#3E1D0C"/>' +
      '<rect x="10" y="7" width="1" height="1" fill="#3E1D0C"/><rect x="3" y="8" width="1" height="1" fill="#3E1D0C"/>' +
      '<rect x="9" y="8" width="1" height="1" fill="#3E1D0C"/><rect x="4" y="9" width="1" height="1" fill="#3E1D0C"/>' +
      '<rect x="8" y="9" width="1" height="1" fill="#3E1D0C"/><rect x="5" y="10" width="3" height="1" fill="#3E1D0C"/>' +
      '<rect x="6" y="11" width="1" height="1" fill="#3E1D0C"/>' +
      '<rect x="2" y="1" width="3" height="1" fill="#E84B35"/><rect x="8" y="1" width="3" height="1" fill="#E84B35"/>' +
      '<rect x="1" y="2" width="5" height="4" fill="#E84B35"/><rect x="7" y="2" width="5" height="4" fill="#E84B35"/>' +
      '<rect x="6" y="3" width="1" height="3" fill="#E84B35"/><rect x="2" y="6" width="9" height="1" fill="#D13622"/>' +
      '<rect x="3" y="7" width="7" height="1" fill="#D13622"/><rect x="4" y="8" width="5" height="1" fill="#B52718"/>' +
      '<rect x="5" y="9" width="3" height="1" fill="#B52718"/><rect x="2" y="2" width="2" height="1" fill="#FFB8A8"/>' +
      '<rect x="2" y="3" width="1" height="1" fill="#FFF3D4"/></svg>',
    plane:
      '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="11" y="1" width="4" height="3" fill="#3E1D0C"/><rect x="8" y="3" width="6" height="4" fill="#3E1D0C"/>' +
      '<rect x="4" y="5" width="9" height="4" fill="#3E1D0C"/><rect x="1" y="7" width="11" height="3" fill="#3E1D0C"/>' +
      '<rect x="6" y="10" width="5" height="4" fill="#3E1D0C"/>' +
      '<rect x="11" y="2" width="3" height="2" fill="#FFF3D4"/><rect x="8" y="4" width="5" height="2" fill="#FFF3D4"/>' +
      '<rect x="3" y="7" width="8" height="2" fill="#FFF3D4"/><rect x="7" y="9" width="4" height="2" fill="#8CCDF5"/>' +
      '<rect x="7" y="11" width="3" height="2" fill="#5BA6E0"/>' +
      '<rect x="1" y="12" width="2" height="1" fill="#3E1D0C"/><rect x="4" y="13" width="2" height="1" fill="#3E1D0C"/></svg>',
    pencil:
      '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="11" y="1" width="4" height="4" fill="#3E1D0C"/><rect x="9" y="3" width="4" height="4" fill="#3E1D0C"/>' +
      '<rect x="7" y="5" width="4" height="4" fill="#3E1D0C"/><rect x="5" y="7" width="4" height="4" fill="#3E1D0C"/>' +
      '<rect x="3" y="9" width="4" height="4" fill="#3E1D0C"/><rect x="1" y="11" width="4" height="4" fill="#3E1D0C"/>' +
      '<rect x="12" y="2" width="2" height="2" fill="#F4A0B0"/><rect x="10" y="4" width="2" height="2" fill="#F5C531"/>' +
      '<rect x="8" y="6" width="2" height="2" fill="#F5C531"/><rect x="6" y="8" width="2" height="2" fill="#E89D42"/>' +
      '<rect x="4" y="10" width="2" height="2" fill="#FCE8BC"/><rect x="2" y="12" width="2" height="2" fill="#3E1D0C"/></svg>',
    stamp:
      '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
      '<rect x="1" y="2" width="14" height="12" fill="#3E1D0C"/><rect x="2" y="3" width="12" height="10" fill="#FFF3D4"/>' +
      '<rect x="3" y="4" width="10" height="1" fill="#C77A28"/><rect x="4" y="5" width="2" height="1" fill="#C77A28"/>' +
      '<rect x="10" y="5" width="2" height="1" fill="#C77A28"/><rect x="6" y="6" width="4" height="2" fill="#E84B35"/>' +
      '<rect x="7" y="8" width="2" height="1" fill="#B52718"/><rect x="7" y="6" width="1" height="1" fill="#FFB8A8"/>' +
      '<rect x="3" y="11" width="10" height="1" fill="#E8C68A"/></svg>'
  };

  /* ---------- helpers ---------- */
  function hasText(v) {
    return typeof v === 'string' ? v.trim().length > 0 : v != null && String(v).trim().length > 0;
  }
  function trimText(v) { return v == null ? '' : String(v).trim(); }
  function isRealName(val, token) {
    var t = trimText(val);
    return t.length > 0 && t.toUpperCase() !== token.toUpperCase();
  }
  function normalizeParagraphs(input) {
    if (Array.isArray(input)) return input.map(trimText).filter(Boolean);
    if (typeof input === 'string') {
      return input.split(/\r?\n\s*\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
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
        else if (k === 'style' && typeof val === 'object') {
          Object.keys(val).forEach(function (sk) { node.style.setProperty(sk, val[sk]); });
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

  function svg(markup) {
    var tpl = document.createElement('template');
    tpl.innerHTML = markup;
    return tpl.content.firstChild;
  }

  /** Resolves name tokens and wraps remaining `[...]` placeholders in a highlight span. */
  function rich(rawText, book) {
    var text = rawText == null ? '' : String(rawText);
    if (book) {
      if (isRealName(book.recipientName, '[NAMA DIA]')) text = text.replace(/\[NAMA DIA\]/g, trimText(book.recipientName));
      if (isRealName(book.authorName, '[NAMAMU]')) text = text.replace(/\[NAMAMU\]/gi, trimText(book.authorName));
    }
    var frag = document.createDocumentFragment();
    var regex = /\[[^\[\]]+\]/g;
    var lastIndex = 0, match;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      frag.appendChild(el('span', { className: 'replace-this-text', text: match[0] }));
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) frag.appendChild(document.createTextNode(text.slice(lastIndex)));
    return frag;
  }

  function richEl(tag, attrs, text, book) {
    var node = el(tag, attrs);
    node.appendChild(rich(text, book));
    return node;
  }

  function buildSnapMedia(photo, options) {
    options = options || {};
    var pic = el('span', { className: options.develop ? 'snap-pic develop' : 'snap-pic' });
    var hasCustomSrc = photo && hasText(photo.src);
    var fallbackMarkup = photo && photo.placeholderKey && CONCEPT_SVGS[photo.placeholderKey];

    function mountPlaceholder() {
      pic.innerHTML = '';
      if (fallbackMarkup) {
        pic.setAttribute('role', 'img');
        pic.setAttribute('aria-label', trimText(photo.placeholderAria || photo.alt || 'Ilustrasi konsep'));
        pic.appendChild(svg(fallbackMarkup));
        pic.classList.remove('img-failed');
      } else {
        pic.classList.add('img-failed');
      }
    }

    if (hasCustomSrc) {
      var img = el('img', { src: trimText(photo.src), alt: trimText(photo.alt || 'Foto kenangan') });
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

  /* ---------- page shells ---------- */
  function applyTabAttrs(article, cfg) {
    if (hasText(cfg.tabLabel)) article.setAttribute('data-tab', trimText(cfg.tabLabel));
    if (hasText(cfg.tabShort)) article.setAttribute('data-tab-short', trimText(cfg.tabShort));
    if (hasText(cfg.tabMini)) article.setAttribute('data-tab-mini', trimText(cfg.tabMini));
    if (hasText(cfg.color)) article.setAttribute('data-tab-color', trimText(cfg.color));
    if (hasText(cfg.tabInk)) article.setAttribute('data-tab-ink', trimText(cfg.tabInk));
  }

  function createPage(opts) {
    var article = el('article', {
      className: opts.className || 'page',
      'data-chapter': opts.chapterName || '',
      'data-dot': opts.dotColor || '#FFFDF7'
    });
    if (opts.locked) article.setAttribute('data-locked', '');
    if (opts.tab) applyTabAttrs(article, opts.tab);
    if (opts.ariaSuffix) article.setAttribute('data-aria-suffix', opts.ariaSuffix);
    if (opts.anchor) article.setAttribute('data-anchor', opts.anchor);
    // The folio is always rendered last visually (CSS `order`), so content can simply be appended.
    var inner = el('div', { className: 'page-inner' }, folio());
    article.appendChild(inner);
    return { page: article, inner: inner };
  }

  // Placeholder number keeps the folio at its final height while pages are measured.
  function folio() { return el('p', { className: 'folio', 'aria-hidden': 'true', text: '00' }); }

  /* ---------- measuring (pages are laid out at their real on-screen size) ---------- */
  function createMeasurer() {
    var bookEl = document.getElementById('book');
    var box = document.getElementById('measure-slot');
    if (!box && bookEl) {
      box = el('div', { className: 'slot slot-right measure-slot', id: 'measure-slot', 'aria-hidden': 'true', inert: true });
      bookEl.appendChild(box);
    }
    var current = null;
    return {
      mount: function (page) {
        if (!box) return;
        if (current && current.parentNode === box) box.removeChild(current);
        current = page;
        page.setAttribute('data-side', 'right');
        box.appendChild(page);
      },
      fits: function () {
        if (!box || !current) return true;
        return current.scrollHeight <= current.clientHeight + 1;
      },
      release: function () {
        if (current && current.parentNode === box) box.removeChild(current);
        current = null;
      }
    };
  }

  function chapterLabel(ch) {
    return trimText(ch.tocTitle || ch.title || '');
  }

  function headingKicker(ch, extraClass) {
    return hasText(ch.heading) ? el('p', { className: 'kicker chapter-kicker' + (extraClass ? ' ' + extraClass : ''), text: trimText(ch.heading) }) : null;
  }

  function headingTitle(ch, book, cls) {
    return el('h2', { className: cls || 'chapter-title', 'data-focus': true, tabindex: '-1' }, [
      richEl('span', null, ch.title || '', book)
    ]);
  }

  /* ---------- isi lipatan: dua foto sejajar + pintu pameran ---------- */
  function framedImg(photo, cls) {
    var pic = el('span', { className: 'pair-pic' }, [
      el('img', { src: trimText(photo.src), alt: trimText(photo.alt || ''), loading: 'lazy', decoding: 'async' })
    ]);
    var fig = el('figure', { className: 'pair-frame ' + cls }, [pic]);
    if (hasText(photo.caption)) fig.appendChild(el('figcaption', { className: 'pair-cap', text: trimText(photo.caption) }));
    return { fig: fig, pic: pic };
  }

  /** Air mata Mona Lisa: titik awalnya tepat di kelopak bawah mata pada foto `monalisa-face.jpg`. */
  function monaTears(pic) {
    pic.classList.add('is-crying');
    pic.appendChild(el('span', { className: 'mona-shine', 'aria-hidden': 'true' }));
    [['l', '31.5%', '23.6%'], ['r', '53.6%', '23.2%']].forEach(function (eye) {
      var g = el('span', { className: 'tear-eye tear-' + eye[0], 'aria-hidden': 'true', style: { left: eye[1], top: eye[2] } }, [
        el('span', { className: 'tear-streak' }),
        el('span', { className: 'tear-well' })
      ]);
      for (var i = 0; i < 3; i++) g.appendChild(el('span', { className: 'tear', style: { '--i': String(i) } }));
      pic.appendChild(g);
    });
  }

  function foldPair(pair) {
    if (!pair || !pair.left || !pair.right) return null;
    var left = framedImg(pair.left, 'pair-left');
    var right = framedImg(pair.right, 'pair-right');
    monaTears(right.pic);
    return el('div', { className: 'pair' }, [left.fig, right.fig]);
  }

  function foldMuseumButton(b) {
    if (!hasText(b.museumButtonLabel)) return null;
    return el('button', { className: 'museum-door', type: 'button', 'data-action': 'museum' }, [
      el('span', { className: 'museum-door-txt', text: trimText(b.museumButtonLabel) }),
      el('span', { className: 'museum-door-arrow', 'aria-hidden': 'true', text: '→' })
    ]);
  }

  /* ---------- flow blocks ---------- */
  var BLOCKS = {
    p: function (b, book) { return richEl('p', null, b.text, book); },

    chat: function (b, book) {
      return el('div', { className: 'chat' }, [richEl('p', { className: 'chat-bubble' }, b.text, book)]);
    },

    notif: function (b, book) {
      return el('div', { className: 'notif' }, [
        el('span', { className: 'notif-icon', 'aria-hidden': 'true' }, svg(ICONS.followUser)),
        richEl('p', { className: 'notif-text' }, b.text, book)
      ]);
    },

    pull: function (b, book) {
      return el('figure', { className: 'pull' }, [
        svg(ICONS.flourish),
        richEl('blockquote', null, b.text, book)
      ]);
    },

    list: function (b, book) {
      var ul = el('ul', { className: 'facts' });
      (b.items || []).map(trimText).filter(Boolean).forEach(function (t) {
        var li = el('li', null, [svg(ICONS.sparkBullet)]);
        li.appendChild(richEl('span', null, t, book));
        ul.appendChild(li);
      });
      return el('div', { className: 'facts-card' }, ul);
    },

    fold: function (b, book) {
      return el('div', { className: 'discovery fold-zone' }, [
        el('div', { className: 'fold-card' }, [
          el('button', {
            className: 'fold-toggle', type: 'button', 'aria-expanded': 'false',
            'aria-controls': 'fold-body', 'data-discovery': 'lipatan'
          }, [
            el('span', { className: 't-main', text: trimText(b.title || 'Yang ini aku lipat dulu.') }),
            el('span', { className: 't-sub' }, [
              el('span', { className: 'when-closed', text: trimText(b.openPrompt || 'Buka lipatannya') }),
              el('span', { className: 'when-open', text: trimText(b.closePrompt || 'Lipat lagi') })
            ])
          ]),
          el('div', { className: 'fold-body', id: 'fold-body' }, [
            el('div', null, [richEl('p', null, b.body, book), foldPair(b.pair), foldMuseumButton(b)])
          ])
        ])
      ]);
    },

    photo: function (photo, book) {
      var hasBackNote = hasText(photo.backNote);
      var hasCaption = hasText(photo.caption);
      var conceptTagEl = null;

      var frontFace = el('span', {
        className: (hasBackNote ? 'flip-face flip-front snap' : 'snap static-photo') + (hasCaption ? '' : ' no-caption'),
        'data-show-when': hasBackNote ? 'closed' : null
      }, [el('span', { className: 'tape', 'aria-hidden': 'true' })]);

      var snapBuilt = buildSnapMedia(photo, { onFallback: function () { if (conceptTagEl) conceptTagEl.hidden = false; } });
      frontFace.appendChild(snapBuilt.node);
      if (hasCaption) frontFace.appendChild(richEl('span', { className: 'snap-cap' }, photo.caption, book));

      if (snapBuilt.isPlaceholder && hasText(photo.placeholderTag)) {
        conceptTagEl = el('p', { className: 'concept-tag', text: trimText(photo.placeholderTag) });
      }

      var row = el('div', { className: 'photo-row' + (photo.ratio ? ' has-ratio' : '') });
      if (photo.ratio) row.style.setProperty('--ratio', String(photo.ratio));
      if (hasBackNote) {
        var backFace = el('span', { className: 'flip-face flip-back', 'data-show-when': 'open' }, [
          el('span', { className: 'hand-sm', text: trimText(photo.backLabel || 'di balik foto:') }),
          richEl('span', { className: 'back-text' }, photo.backNote, book)
        ]);
        var flipBtn = el('button', {
          className: 'flip', type: 'button', 'aria-pressed': 'false',
          'data-discovery': 'foto', 'data-state-attr': 'aria-pressed'
        }, [
          el('span', { className: 'sr-only' }, [
            el('span', { className: 'when-closed', text: 'Balik foto untuk membaca tulisan di belakangnya' }),
            el('span', { className: 'when-open', text: 'Balik foto ke depan' })
          ]),
          el('span', { className: 'flip-inner' }, [frontFace, backFace])
        ]);
        row.appendChild(el('div', { className: 'discovery' }, flipBtn));
      } else {
        row.appendChild(frontFace);
      }

      var aside = [];
      if (hasBackNote) {
        aside.push(svg(ICONS.asideArrow));
        if (hasText(photo.flipHint)) aside.push(el('p', { className: 'hint', text: trimText(photo.flipHint) }));
      }
      if (conceptTagEl) aside.push(conceptTagEl);
      if (aside.length) row.appendChild(el('div', { className: 'photo-aside' }, aside));
      else row.classList.add('no-aside');
      return row;
    },

    envelope: function (letter, book) {
      if (!hasText(letter.body)) return null;
      var region = el('div', {
        className: 'letter', id: 'letter-1', tabindex: '-1', role: 'region', 'aria-label': 'Surat dari amplop'
      });
      if (hasText(letter.greeting)) region.appendChild(richEl('p', { className: 'greet' }, letter.greeting, book));
      normalizeParagraphs(letter.body).forEach(function (t) { region.appendChild(richEl('p', null, t, book)); });
      if (hasText(letter.signature)) region.appendChild(richEl('p', { className: 'sign' }, letter.signature, book));
      region.appendChild(el('button', {
        className: 'btn-plain', type: 'button', 'data-action': 'close-letter',
        text: trimText(letter.closeButtonLabel || 'Masukkan lagi ke amplop')
      }));

      var envBtn = el('button', {
        className: 'envelope', type: 'button', 'aria-expanded': 'false',
        'aria-controls': 'letter-1', 'data-discovery': 'amplop'
      }, [
        el('span', { className: 'env-back', 'aria-hidden': 'true' }),
        el('span', { className: 'env-letter', 'aria-hidden': 'true' }),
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
      return el('div', { className: 'discovery envelope-zone' }, [envBtn, region]);
    },

    quote: function (q, book) {
      var fig = el('figure', { className: 'quote-card' }, [el('span', { className: 'tape tape-sky', 'aria-hidden': 'true' })]);
      fig.appendChild(richEl('blockquote', null, q.text, book));
      if (hasText(q.date)) {
        var cap = el('figcaption');
        if (hasText(q.datePrefix)) cap.appendChild(document.createTextNode(trimText(q.datePrefix) + ' '));
        cap.appendChild(rich(q.date, book));
        fig.appendChild(cap);
      }
      return fig;
    },

    herbarium: function (herb, book) {
      if (herb.enabled === false) return null;
      var labels = herb.labels || {};
      var dl = el('dl');
      [[labels.from || 'Dari', herb.from], [labels.date || 'Tanggal', herb.date], [labels.note || 'Catatan', herb.note]].forEach(function (row) {
        if (!hasText(row[1])) return;
        dl.appendChild(el('dt', { text: row[0] }));
        dl.appendChild(richEl('dd', null, row[1], book));
      });
      var flowerBtn = el('button', {
        className: 'herb-flower', type: 'button', 'aria-pressed': 'false',
        'data-discovery': 'bunga', 'data-state-attr': 'aria-pressed'
      }, [
        el('span', { className: 'sr-only' }, [
          el('span', { className: 'when-closed', text: 'Tempelkan bunga kering ke kertas' }),
          el('span', { className: 'when-open', text: 'Lepas bunganya dari kertas' })
        ]),
        el('span', { className: 'tape', 'aria-hidden': 'true' }),
        svg(ICONS.herbFlower)
      ]);
      return el('div', { className: 'herbarium-zone discovery' }, [
        el('div', { className: 'herbarium' + (dl.children.length ? '' : ' no-label') }, [
          el('div', { className: 'herb-slot' }, [
            el('span', { className: 'herb-slot-label', 'aria-hidden': 'true', text: trimText(herb.slotLabel || 'tempel di sini') }),
            flowerBtn
          ]),
          dl.children.length ? el('div', { className: 'herb-label' }, dl) : null
        ]),
        hasText(herb.hint) ? el('p', { className: 'hint herb-hint', text: trimText(herb.hint) }) : null
      ]);
    }
  };

  function renderBlock(b, book) {
    var fn = BLOCKS[b && b.type];
    var node = fn ? fn(b, book) : null;
    if (node) node.classList.add('blk', 'blk-' + b.type);
    return node;
  }

  function stickerEl(ch, cls) {
    var markup = ch && ch.sticker && STICKERS[ch.sticker];
    if (!markup) return null;
    var node = el('span', { className: 'sticker' + (cls ? ' ' + cls : ''), 'aria-hidden': 'true' });
    node.appendChild(svg(markup));
    return node;
  }

  /* ---------- chapter openings ---------- */
  function openingLetter(ch, book) {
    var shell = createPage({ className: 'page page-letter', chapterName: chapterLabel(ch), dotColor: ch.color, tab: ch, anchor: ch.id + ':open' });
    shell.inner.appendChild(el('div', { className: 'letter-head' }, [
      headingTitle(ch, book, 'letter-title'),
      svg(ICONS.endpaperWave)
    ]));
    var st = stickerEl(ch, 'sticker-letter');
    if (st) shell.inner.appendChild(st);
    return { shell: shell, allowsFlow: true };
  }

  function openingMap(ch, book) {
    var shell = createPage({ className: 'page field-butter tex page-map', chapterName: chapterLabel(ch), dotColor: ch.color, tab: ch, anchor: ch.id + ':open' });
    var inner = shell.inner;
    inner.appendChild(headingKicker(ch));
    inner.appendChild(headingTitle(ch, book, 'chapter-title is-long'));
    if (hasText(ch.dateNote)) inner.appendChild(richEl('p', { className: 'annot' }, ch.dateNote, book));

    var m = ch.map || {};
    var mapDiv = el('div', { className: 'map', role: 'img', 'aria-label': trimText(m.ariaLabel || 'Peta coretan') });
    mapDiv.appendChild(svg(ICONS.mapSvg));
    [['pop-a', m.originRecipient], ['pop-b', m.originAuthor]].forEach(function (pair) {
      if (!hasText(pair[1])) return;
      mapDiv.appendChild(el('span', { className: 'map-pop ' + pair[0] }, [
        richEl('span', { className: 'map-pop-bob' }, pair[1], book)
      ]));
    });
    if (hasText(m.meetingPlace)) mapDiv.appendChild(richEl('span', { className: 'map-label l3' }, m.meetingPlace, book));
    inner.appendChild(mapDiv);
    return { shell: shell, allowsFlow: false };
  }

  function openingBand(ch, book) {
    var shell = createPage({ className: 'page page-band', chapterName: chapterLabel(ch), dotColor: ch.color, tab: ch, anchor: ch.id + ':open' });
    shell.inner.appendChild(el('div', { className: 'band-head band-' + (ch.band || 'sky') }, [
      headingKicker(ch),
      headingTitle(ch, book)
    ]));
    var st = stickerEl(ch, 'sticker-band');
    if (st) shell.inner.appendChild(st);
    return { shell: shell, allowsFlow: true };
  }

  function openingCollage(ch, book) {
    var shell = createPage({ className: 'page field-sky tex page-collage', chapterName: chapterLabel(ch), dotColor: ch.color, tab: ch, anchor: ch.id + ':open' });
    var inner = shell.inner;
    inner.appendChild(headingKicker(ch, 'kicker-cobalt'));
    var h2 = headingTitle(ch, book);
    h2.style.marginBottom = '0';
    inner.appendChild(h2);

    var c = ch.collage || {};
    var hero = c.heroPhoto;
    var sec = c.secondaryPhoto && c.secondaryPhoto.enabled !== false ? c.secondaryPhoto : null;
    var hasHero = hero && hero.enabled !== false;
    var collage = el('div', { className: 'collage' + (hasHero && !sec ? ' is-single-photo' : '') + (hasHero && !sec && hero.ratio ? ' is-natural' : '') });
    var placeholders = 0, tagEl = null;
    var sync = function () { if (tagEl) tagEl.hidden = placeholders <= 0; };

    function addFig(photo, cls, tapeCls) {
      var fig = el('figure', { className: 'snap ' + cls + (photo.ratio ? ' has-ratio' : '') }, [el('span', { className: 'tape' + (tapeCls ? ' ' + tapeCls : ''), 'aria-hidden': 'true' })]);
      if (photo.ratio) fig.style.setProperty('--ratio', String(photo.ratio));
      var media = buildSnapMedia(photo, { develop: true, onFallback: function () { placeholders += 1; sync(); } });
      if (media.isPlaceholder) placeholders += 1;
      fig.appendChild(media.node);
      if (hasText(photo.caption)) fig.appendChild(richEl('figcaption', { className: 'snap-cap' }, photo.caption, book));
      collage.appendChild(fig);
    }
    if (hasHero) addFig(hero, 'col-hero');
    if (sec) addFig(sec, 'col-small', 'tape-sky');

    if (hasText(c.ticketLabel) || hasText(c.placeholderTag)) {
      var ticket = el('div', { className: 'ticket' });
      if (hasText(c.ticketLabel)) ticket.appendChild(richEl('span', { className: 'snap-cap', style: { margin: '0' } }, c.ticketLabel, book));
      if (hasText(c.placeholderTag)) {
        tagEl = el('span', { className: 'concept-tag', text: trimText(c.placeholderTag), hidden: placeholders <= 0 });
        ticket.appendChild(tagEl);
      }
      collage.appendChild(el('div', { className: 'col-ticket' }, ticket));
    }
    inner.appendChild(collage);
    var st = stickerEl(ch, 'sticker-collage');
    if (st) inner.appendChild(st);
    return { shell: shell, allowsFlow: false };
  }

  function continuationPage(ch) {
    var shell = createPage({ className: 'page page-cont', chapterName: chapterLabel(ch), dotColor: ch.color });
    shell.inner.appendChild(el('p', { className: 'running-head', 'aria-hidden': 'true', text: trimText(ch.runningHead || ch.title) }));
    return shell;
  }

  var MIN_HEAD_WORDS = 5;  // never leave fewer words than this at the bottom of a page
  var MIN_TAIL_WORDS = 5;  // never carry fewer words than this to the next page

  /** Largest k such that the first k words fit, given a setter that renders k words. */
  function fitWords(count, render, fits) {
    var lo = 0, hi = count;
    while (lo < hi) {
      var mid = Math.ceil((lo + hi) / 2);
      render(mid);
      if (fits()) lo = mid; else hi = mid - 1;
    }
    return lo;
  }

  /**
   * Lays out a chapter's blocks after its opening page, measuring every page at its
   * real size. Paragraphs and list items that don't fit are split between words and
   * continue on the next page, so no text is ever cut off or changed.
   */
  function layoutFlowChapter(ch, book, opening, measure) {
    var pages = [opening.shell];
    var specs = ch.blocks || [];
    if (!specs.length) return pages;

    var shell = null, box = null, fresh = false;
    function startPage(useOpening) {
      shell = useOpening ? opening.shell : continuationPage(ch);
      if (!useOpening) pages.push(shell);
      box = el('div', { className: 'flow copy' });
      shell.inner.appendChild(box);
      fresh = !useOpening;
      measure.mount(shell.page);
    }
    function anchor(bi, w) {
      if (!shell.page.hasAttribute('data-anchor')) shell.page.setAttribute('data-anchor', ch.id + ':' + bi + ':' + w);
      fresh = false;
    }
    var fits = measure.fits;
    startPage(opening.allowsFlow);

    function placeWhole(node, bi) {
      box.appendChild(node);
      if (fits() || fresh) { anchor(bi, 0); return; }
      box.removeChild(node);
      startPage(false);
      box.appendChild(node);
      anchor(bi, 0);
    }

    /**
     * Flows one run of words. `make(words, isCont)` builds and attaches the element and
     * returns { node, target, detach } where `target` receives the text.
     */
    function flowWords(text, bi, offsetBase, make) {
      var words = text.split(' ');
      var splittable = text.indexOf('[') < 0;
      var start = 0;
      while (start < words.length) {
        var rest = words.slice(start);
        var part = make(start > 0);
        if (splittable) part.target.textContent = rest.join(' ');
        else part.target.appendChild(rich(text, book));
        if (fits()) { anchor(bi, offsetBase + start); return; }
        if (!splittable) {
          if (fresh) { anchor(bi, offsetBase); return; }
          part.detach();
          startPage(false);
          continue;
        }
        var k = fitWords(rest.length, function (n) { part.target.textContent = rest.slice(0, n).join(' '); }, fits);
        if (rest.length - k < MIN_TAIL_WORDS) k = Math.max(0, rest.length - MIN_TAIL_WORDS);
        if (k < MIN_HEAD_WORDS && !fresh) {
          part.detach();
          startPage(false);
          continue;
        }
        k = Math.max(k, 1);
        part.target.textContent = rest.slice(0, k).join(' ');
        anchor(bi, offsetBase + start);
        start += k;
        startPage(false);
      }
    }

    specs.forEach(function (spec, bi) {
      if (!spec) return;
      if (spec.type === 'p') {
        flowWords(trimText(spec.text), bi, 0, function (isCont) {
          var p = el('p', { className: 'blk blk-p' + (isCont ? ' cont' : '') });
          box.appendChild(p);
          return { node: p, target: p, detach: function () { box.removeChild(p); } };
        });
        return;
      }
      if (spec.type === 'list') {
        (spec.items || []).map(trimText).filter(Boolean).forEach(function (itemText, ii) {
          flowWords(itemText, bi, ii * 10000, function (isCont) {
            var card = box.lastElementChild;
            var ownCard = card && card.getAttribute('data-list') === String(bi);
            if (!ownCard) {
              card = el('div', { className: 'facts-card blk blk-list', 'data-list': String(bi) }, el('ul', { className: 'facts' }));
              box.appendChild(card);
            }
            var span = el('span');
            var li = el('li', isCont ? { className: 'cont' } : null, [svg(ICONS.sparkBullet), span]);
            card.firstChild.appendChild(li);
            return {
              node: li, target: span,
              detach: function () {
                card.firstChild.removeChild(li);
                if (!card.firstChild.children.length) box.removeChild(card);
              }
            };
          });
        });
        return;
      }
      var node = renderBlock(spec, book);
      if (node) placeWhole(node, bi);
    });

    // Drop a trailing empty page (can happen if the last split left nothing behind).
    var last = pages[pages.length - 1];
    if (last !== opening.shell && !last.page.querySelector('.flow > *')) pages.pop();
    measure.release();
    return pages;
  }

  function fillerPage(prevCh) {
    var shell = createPage({ className: 'page page-filler', chapterName: prevCh ? chapterLabel(prevCh) : '', dotColor: prevCh ? prevCh.color : '#FFFDF7', anchor: 'filler' });
    shell.inner.appendChild(el('div', { className: 'filler-mark', 'aria-hidden': 'true' }, svg(ICONS.flourish)));
    return shell;
  }

  function pauseAndNote(ch, book) {
    var pause = createPage({ className: 'page page-pause', chapterName: chapterLabel(ch), dotColor: ch.color, tab: ch, anchor: ch.id + ':open' });
    var pauseChildren = [headingKicker(ch, 'kicker-tomato'), headingTitle(ch, book)];
    if (hasText(ch.pauseLine)) pauseChildren.push(el('p', { className: 'pause-line', text: trimText(ch.pauseLine) }));
    pauseChildren.push(stickerEl(ch) || svg(ICONS.pauseWave));
    pause.inner.appendChild(el('div', { className: 'pause' }, pauseChildren));

    var n = ch.note || {};
    var np = createPage({ className: 'page page-note', chapterName: chapterLabel(ch), dotColor: ch.color, anchor: ch.id + ':note' });
    var sheet = el('div', { className: 'blank-sheet' }, [
      el('span', { className: 'tape', 'aria-hidden': 'true' }),
      el('span', { className: 'tape tape-b', 'aria-hidden': 'true' })
    ]);
    var lines = Array.isArray(n.lines) ? n.lines : [];
    lines.map(trimText).filter(Boolean).forEach(function (t, k) {
      sheet.appendChild(el('p', { className: 'blank-line' + (k === 0 ? ' is-first' : '') , text: t }));
    });
    sheet.appendChild(el('span', { className: 'blank-pencil', 'aria-hidden': 'true' }));
    var actions = el('div', { className: 'end-actions' }, [
      hasText(n.tocButtonLabel) ? el('button', { className: 'btn-plain', type: 'button', 'data-action': 'toc', text: trimText(n.tocButtonLabel) }) : null,
      hasText(n.closeButtonLabel) ? el('button', { className: 'btn-plain', type: 'button', 'data-action': 'close', text: trimText(n.closeButtonLabel) }) : null
    ]);
    np.inner.appendChild(el('div', { className: 'note-wrap' }, [sheet, actions]));
    return [pause, np];
  }

  function renderChapter(ch, book, measure) {
    switch (ch.layout) {
      case 'letter': return layoutFlowChapter(ch, book, openingLetter(ch, book), measure);
      case 'map': return layoutFlowChapter(ch, book, openingMap(ch, book), measure);
      case 'collage': return layoutFlowChapter(ch, book, openingCollage(ch, book), measure);
      case 'pause': return pauseAndNote(ch, book);
      default: return layoutFlowChapter(ch, book, openingBand(ch, book), measure);
    }
  }

  /* ---------- fixed pages ---------- */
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
      coverKicker.hidden = !hasText(book.kicker);
      if (hasText(book.kicker)) coverKicker.textContent = trimText(book.kicker);
    }

    var coverTitle = document.getElementById('cover-title');
    if (coverTitle && hasText(book.title)) {
      coverTitle.innerHTML = '';
      String(book.title).split('\n').forEach(function (line, k) {
        if (k > 0) coverTitle.appendChild(el('br'));
        coverTitle.appendChild(rich(line, book));
      });
    }

    var labelInner = document.getElementById('cover-label-inner');
    var labelCard = document.getElementById('cover-label');
    if (labelInner && labelCard) {
      labelInner.innerHTML = '';
      var keys = book.coverLabelKeys || { to: 'Untuk', from: 'Dari' };
      var rows = 0;
      [[keys.to || 'Untuk', book.recipientName], [keys.from || 'Dari', book.authorName]].forEach(function (r) {
        if (!hasText(r[1])) return;
        var row = el('p', { className: 'label-row' }, [el('span', { className: 'label-key', text: r[0] })]);
        row.appendChild(richEl('span', { className: 'label-val' }, r[1], book));
        labelInner.appendChild(row);
        rows += 1;
      });
      labelCard.hidden = rows === 0;
    }

    var openBtn = document.getElementById('btn-open');
    if (openBtn && hasText(book.openButtonLabel)) openBtn.textContent = trimText(book.openButtonLabel);

    var coverHelp = document.getElementById('cover-help');
    if (coverHelp) {
      coverHelp.hidden = !hasText(book.coverHelpText);
      if (hasText(book.coverHelpText)) coverHelp.textContent = trimText(book.coverHelpText);
    }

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
    setNavText('btn-close', nav.closeLabel, nav.closeAria);
    setNavText('btn-next', nav.nextLabel, nav.nextAria);

    var audioCfg = data.audio;
    var bookband = document.querySelector('.bookband');
    var existing = document.getElementById('btn-audio');
    if (existing) existing.remove();
    if (bookband && audioCfg && audioCfg.enabled && hasText(audioCfg.src)) {
      bookband.classList.add('has-audio');
      var audioEl = document.getElementById('story-audio');
      if (!audioEl) {
        audioEl = el('audio', { id: 'story-audio', preload: 'metadata', loop: true });
        document.body.appendChild(audioEl);
      }
      audioEl.src = trimText(audioCfg.src);
      var audioLabel = (audioCfg.playLabel || 'Putar lagu') + (hasText(audioCfg.title) ? ': ' + trimText(audioCfg.title) : '');
      var audioBtn = el('button', { className: 'band-btn', type: 'button', id: 'btn-audio', 'aria-pressed': 'false', 'aria-label': audioLabel }, [
        svg(ICONS.audioNote),
        el('span', { className: 'band-txt', 'aria-hidden': 'true' }, [
          el('span', { className: 'when-closed', text: trimText(audioCfg.playLabel || 'Musik') }),
          el('span', { className: 'when-open', text: trimText(audioCfg.pauseLabel || 'Jeda') })
        ])
      ]);
      bookband.insertBefore(audioBtn, document.getElementById('btn-next'));
    } else if (bookband) {
      bookband.classList.remove('has-audio');
    }
  }

  function renderEndpaper(data) {
    var book = data.book || {};
    var ep = data.endpaper || {};
    var article = el('article', {
      className: 'page page-endpaper',
      'data-chapter': ep.chapterName || 'Sampul dalam',
      'data-dot': ep.dotColor || '#2B4AA8',
      'data-anchor': 'endpaper',
      'aria-label': ep.chapterName || 'Sampul dalam'
    });
    var inner = el('div', { className: 'bookplate-inner' });
    if (hasText(ep.ownerPrefix)) inner.appendChild(el('p', { className: 'bp-small', text: trimText(ep.ownerPrefix) }));
    if (hasText(book.recipientName)) inner.appendChild(richEl('p', { className: 'bp-name' }, book.recipientName, book));
    inner.appendChild(svg(ICONS.endpaperWave));
    if (hasText(book.authorName)) {
      var byP = el('p', { className: 'bp-by' });
      if (hasText(ep.authorPrefix)) byP.appendChild(document.createTextNode(trimText(ep.authorPrefix) + ' '));
      byP.appendChild(rich(book.authorName, book));
      inner.appendChild(byP);
    }
    if (hasText(ep.date)) inner.appendChild(richEl('p', { className: 'bp-small', style: { 'margin-top': '6px' } }, ep.date, book));
    article.appendChild(el('div', { className: 'bookplate' }, inner));
    return article;
  }

  function renderTocShell(data) {
    var toc = data.toc || {};
    var shell = createPage({
      className: 'page page-toc',
      chapterName: toc.chapterName || 'Daftar isi',
      dotColor: toc.dotColor || '#FFFDF7',
      anchor: 'toc',
      tab: { tabLabel: toc.tabLabel || 'Daftar isi', tabShort: toc.tabShort || 'Isi', tabMini: toc.tabMini || 'Isi', color: toc.tabColor || '#FFFDF7' }
    });
    var inner = shell.inner;
    if (hasText(toc.note)) inner.appendChild(el('p', { className: 'annot', text: trimText(toc.note) }));
    inner.appendChild(el('h2', { className: 'toc-title', 'data-focus': true, tabindex: '-1', text: trimText(toc.title || 'Daftar isi') }));
    inner.appendChild(el('ol', { className: 'toc', id: 'toc-list' }));
    inner.appendChild(el('div', { className: 'toc-extra' }, [
      el('button', { className: 'link-btn', type: 'button', 'data-action': 'close', text: trimText(toc.closeBookLabel || 'Tutup buku') })
    ]));
    return shell.page;
  }

  function populateToc(tocPage, entries) {
    var ol = tocPage.querySelector('#toc-list');
    if (!ol) return;
    ol.innerHTML = '';
    entries.forEach(function (entry) {
      var btn = el('button', {
        className: 'toc-row', type: 'button',
        'data-goto': String(entry.pageIndex),
        style: { '--chip': entry.chip || 'var(--butter)', '--chip-ink': entry.chipInk || 'var(--ink)' }
      }, [
        el('span', { className: 'toc-chip', 'aria-hidden': 'true' }, entry.isStar ? svg(ICONS.tocStar) : document.createTextNode(entry.mini || '')),
        el('span', { className: 'toc-name', text: entry.title }),
        el('span', { className: 'toc-dots', 'aria-hidden': 'true' }),
        el('span', { className: 'toc-pg', text: String(entry.pageIndex) })
      ]);
      ol.appendChild(el('li', null, btn));
    });
  }

  /* ---------- main ---------- */
  function renderStory() {
    var data = window.STORY_CONTENT;
    var container = document.getElementById('pages');
    if (!data || !container) return;
    var book = data.book || {};
    var bookEl = document.getElementById('book');
    var spread = bookEl && bookEl.getAttribute('data-mode') === 'spread';
    var measure = createMeasurer();

    renderCoverAndChrome(data);
    container.innerHTML = '';

    var all = [renderEndpaper(data), renderTocShell(data)];
    var entries = [];
    var prevCh = null;
    (data.chapters || []).forEach(function (ch) {
      // In a two-page spread the Chapter VI title sits on the left and its note on the right.
      if (spread && ch.layout === 'pause' && all.length % 2 === 1) all.push(fillerPage(prevCh).page);
      var shells = renderChapter(ch, book, measure);
      if (!shells.length) return;
      entries.push({ pageIndex: all.length, title: chapterLabel(ch), mini: ch.tabMini, chip: ch.chipCssVar || ch.color, chipInk: ch.tabInk });
      shells.forEach(function (s) { all.push(s.page); });
      prevCh = ch;
    });

    all.forEach(function (p) { container.appendChild(p); });

    // Number pages and label them for assistive tech.
    all.forEach(function (p, i) {
      if (i === 0) return;
      var f = p.querySelector('.folio');
      if (f) f.textContent = String(i);
      var suffix = p.getAttribute('data-aria-suffix');
      p.setAttribute('aria-label', 'Halaman ' + i + (suffix ? ', ' + suffix : ''));
    });

    populateToc(all[1], entries);
  }

  window.renderStoryBookContent = renderStory;
})();
