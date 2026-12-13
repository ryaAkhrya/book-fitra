/**
 * Latar belakang pemandangan pixel-art bergaya Stardew Valley (Pelican Valley).
 * Digambar di kanvas beresolusi rendah (320x180) lalu diskalakan dengan `image-rendering: pixelated`
 * sehingga tajam, ringan di HP, dan berhenti otomatis saat buku terbuka atau reduced-motion aktif.
 */
(function () {
  'use strict';

  var canvas = document.getElementById('valley-bg');
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext('2d');
  var W = 320;
  var H = 180;
  canvas.width = W;
  canvas.height = H;

  var reduceMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var desk = document.getElementById('desk');

  var clouds = [
    { x: 24, y: 18, w: 34, s: 0.16 },
    { x: 112, y: 11, w: 46, s: 0.11 },
    { x: 215, y: 22, w: 38, s: 0.14 },
    { x: 282, y: 14, w: 28, s: 0.18 }
  ];

  var puffs = [
    { x: 0, y: 0, age: 0 },
    { x: 2, y: -6, age: 18 },
    { x: 4, y: -12, age: 36 }
  ];

  var petals = [];
  for (var i = 0; i < 16; i++) {
    petals.push({
      x: (i * 23) % W,
      y: (i * 17) % (H - 36),
      vx: 0.18 + (i % 3) * 0.08,
      vy: 0.14 + (i % 2) * 0.07,
      c: i % 3 === 0 ? '#FFE7A1' : (i % 3 === 1 ? '#F9C6CF' : '#FFF8E2'),
      phase: i * 1.1
    });
  }

  function px(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function drawCloud(x, y, w) {
    var rx = Math.round(x);
    var ry = Math.round(y);
    px(rx + 4, ry, w - 8, 5, '#FFFFFF');
    px(rx, ry + 3, w, 6, '#FFFFFF');
    px(rx + 6, ry - 3, Math.floor(w * 0.45), 4, '#FFFFFF');
    px(rx + 2, ry + 8, w - 4, 2, '#D7EEFF');
    px(rx + 4, ry + 9, w - 8, 1, '#B3DBFA');
  }

  function drawMountainRange(baseY, peaks, color, hiColor) {
    for (var x = 0; x < W; x += 2) {
      var h = 0;
      for (var p = 0; p < peaks.length; p++) {
        var dist = Math.abs(x - peaks[p].x);
        var ph = peaks[p].h - dist * peaks[p].slope;
        if (ph > h) h = ph;
      }
      var topY = Math.round(baseY - Math.max(0, h));
      px(x, topY, 2, baseY - topY + 2, color);
      if (h > 4) px(x, topY, 2, 2, hiColor);
    }
  }

  function drawPine(x, y, scale) {
    var s = scale || 1;
    px(x - 1 * s, y, 3 * s, 6 * s, '#6E3818');
    px(x - 5 * s, y - 4 * s, 11 * s, 5 * s, '#1F5934');
    px(x - 4 * s, y - 8 * s, 9 * s, 5 * s, '#2C753C');
    px(x - 3 * s, y - 12 * s, 7 * s, 5 * s, '#3D9245');
    px(x - 1 * s, y - 15 * s, 3 * s, 4 * s, '#5BB347');
  }

  function drawFarmhouse(x, y, tick) {
    // Chimney
    px(x + 27, y - 14, 5, 12, '#7D3A24');
    px(x + 26, y - 15, 7, 2, '#4A2112');

    // Roof (terracotta shingles)
    for (var r = 0; r < 12; r++) {
      var inset = 11 - r;
      px(x - 2 + inset, y - 10 + r, 40 - inset * 2, 2, r % 3 === 0 ? '#E26A38' : '#C84B28');
    }
    px(x + 9, y - 11, 18, 2, '#8A2B14');

    // Wood cabin body
    px(x + 2, y + 2, 32, 18, '#B87234');
    px(x + 2, y + 2, 32, 2, '#6E3A18');
    for (var bx = x + 6; bx < x + 32; bx += 5) {
      px(bx, y + 4, 1, 16, '#8F5020');
    }
    // Stone foundation
    px(x + 1, y + 18, 34, 3, '#6B6A72');
    px(x + 1, y + 20, 34, 1, '#3E1D0C');

    // Door
    px(x + 6, y + 9, 7, 11, '#5E2D12');
    px(x + 7, y + 10, 5, 9, '#8C4920');
    px(x + 10, y + 14, 1, 1, '#F5C531');

    // Warm lit window
    var glow = (Math.floor(tick / 20) % 2 === 0) ? '#FFE584' : '#F8D264';
    px(x + 18, y + 8, 10, 7, '#4A2210');
    px(x + 19, y + 9, 8, 5, glow);
    px(x + 22, y + 9, 2, 5, '#6E3818');
    px(x + 19, y + 11, 8, 1, '#6E3818');

    // Chimney smoke puffs
    for (var k = 0; k < puffs.length; k++) {
      var pf = puffs[k];
      var a = pf.age / 54;
      if (a < 1) {
        var sz = a < 0.4 ? 3 : 4;
        ctx.globalAlpha = Math.max(0, 0.72 - a * 0.72);
        px(x + 28 + pf.x, y - 17 + pf.y, sz, sz - 1, '#FFF8E8');
        ctx.globalAlpha = 1;
      }
    }
  }

  function drawFence(startX, endX, y) {
    px(startX, y + 2, endX - startX, 2, '#9C5C2A');
    px(startX, y + 6, endX - startX, 2, '#80471D');
    for (var fx = startX; fx <= endX; fx += 9) {
      px(fx, y, 3, 10, '#B87234');
      px(fx, y, 3, 1, '#E09B4B');
      px(fx + 2, y + 1, 1, 9, '#5E2F12');
    }
  }

  function drawScene(tick) {
    // 1. Stepped Stardew Sky Bands
    var bands = ['#1B6AD6', '#2A7FE2', '#4498EE', '#65B4F7', '#8FD0FC', '#BBE5FF', '#DFF3FF'];
    var bandH = Math.ceil(106 / bands.length);
    for (var b = 0; b < bands.length; b++) {
      px(0, b * bandH, W, bandH + 1, bands[b]);
    }

    // Distant warm sun glow in top-left corner
    px(26, 20, 12, 12, '#FFF3B0');
    px(28, 18, 8, 16, '#FFF3B0');
    px(24, 22, 16, 8, '#FFF3B0');
    px(28, 22, 8, 8, '#FFFFFF');

    // 2. Drifting pixel clouds
    for (var c = 0; c < clouds.length; c++) {
      drawCloud(clouds[c].x, clouds[c].y, clouds[c].w);
    }

    // 3. Layered Pelican Valley mountains
    drawMountainRange(122, [
      { x: 28, h: 34, slope: 0.55 },
      { x: 96, h: 42, slope: 0.5 },
      { x: 175, h: 36, slope: 0.48 },
      { x: 256, h: 46, slope: 0.52 },
      { x: 310, h: 32, slope: 0.6 }
    ], '#468C7F', '#61A898');

    drawMountainRange(128, [
      { x: 52, h: 24, slope: 0.52 },
      { x: 138, h: 28, slope: 0.45 },
      { x: 222, h: 26, slope: 0.5 },
      { x: 294, h: 22, slope: 0.55 }
    ], '#2A6B56', '#3A8767');

    // 4. Rolling grass hills + golden dirt path
    px(0, 124, W, 56, '#5EA62B');
    px(0, 124, W, 4, '#84C93B');
    px(0, 146, W, 34, '#4B8E23');

    // Sparkling blue valley stream on the left
    px(16, 134, 28, 46, '#2E8CE0');
    px(20, 134, 18, 46, '#56B4F7');
    var shimmer = Math.floor(tick / 10) % 2;
    px(24 + shimmer * 2, 142, 6, 2, '#C7EEFF');
    px(28 - shimmer * 2, 156, 8, 2, '#C7EEFF');
    px(22 + shimmer * 2, 168, 5, 2, '#C7EEFF');

    // Golden Stardew dirt path across foreground
    px(0, 154, W, 26, '#D99330');
    px(0, 154, W, 3, '#F0B64A');
    px(0, 175, W, 5, '#B5721E');
    // Dirt speckles & stepping stones
    for (var sx = 8; sx < W; sx += 18) {
      px(sx, 160 + (sx % 3) * 2, 4, 2, '#F4C662');
      px(sx + 8, 167, 3, 2, '#BA7622');
    }

    // 5. Rustic wooden fences & trees framing both edges (book sits in center)
    drawFence(48, 118, 126);
    drawFence(206, 294, 126);

    drawPine(14, 136, 1.3);
    drawPine(44, 132, 1);
    drawPine(274, 134, 1.2);
    drawPine(302, 138, 1.4);

    // 6. Cozy Stardew farmhouse tucked at right side
    drawFarmhouse(222, 118, tick);

    // 7. Tiny wildflowers & crops on meadow
    var flowers = [
      { x: 56, y: 142, c: '#F5C531' },
      { x: 74, y: 146, c: '#F48CA0' },
      { x: 94, y: 140, c: '#FFFFFF' },
      { x: 202, y: 144, c: '#F5C531' },
      { x: 266, y: 146, c: '#F48CA0' },
      { x: 288, y: 141, c: '#FFF3B0' }
    ];
    for (var f = 0; f < flowers.length; f++) {
      var fl = flowers[f];
      px(fl.x, fl.y + 2, 2, 2, '#2D6B22');
      px(fl.x, fl.y, 2, 2, fl.c);
    }

    // 8. Drifting spring petals / sparkles
    for (var m = 0; m < petals.length; m++) {
      var pt = petals[m];
      px(pt.x, pt.y, 2, 2, pt.c);
    }
  }

  var tick = 0;
  var lastTime = 0;
  var STEP_MS = 100; // 10fps retro pixel cadence

  function step(now) {
    window.requestAnimationFrame(step);
    if (document.hidden) return;
    if (document.documentElement.classList.contains('museum-open')) return;
    if (desk && !desk.classList.contains('is-closed')) return;
    if (now - lastTime < STEP_MS) return;
    lastTime = now;
    tick += 1;

    for (var c = 0; c < clouds.length; c++) {
      clouds[c].x += clouds[c].s;
      if (clouds[c].x > W + 10) clouds[c].x = -clouds[c].w - 6;
    }

    for (var k = 0; k < puffs.length; k++) {
      puffs[k].age += 1;
      puffs[k].y -= 0.35;
      puffs[k].x += 0.14;
      if (puffs[k].age > 54) {
        puffs[k].age = 0;
        puffs[k].x = 0;
        puffs[k].y = 0;
      }
    }

    for (var m = 0; m < petals.length; m++) {
      var pt = petals[m];
      pt.x += pt.vx + Math.sin(tick * 0.12 + pt.phase) * 0.15;
      pt.y += pt.vy;
      if (pt.x > W + 4) pt.x = -2;
      if (pt.y > H - 24) { pt.y = -2; pt.x = (pt.x + 47) % W; }
    }

    drawScene(tick);
  }

  drawScene(0);
  if (!reduceMQ.matches) {
    window.requestAnimationFrame(step);
  }
})();
