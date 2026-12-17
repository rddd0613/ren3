(function () {
  'use strict';
  var shared = `
    .photo-page{box-sizing:border-box;position:relative;overflow:hidden;color:#111;background:#fff;font-family:"Space Mono",monospace}
    .film-svg{position:absolute;left:0;z-index:1;overflow:visible;pointer-events:none}
    .film-hit{pointer-events:stroke;cursor:grab;touch-action:none;outline:none}
    .film-hit:focus-visible{stroke:#111;stroke-opacity:.25}
    .film-svg.dragging .film-hit{cursor:grabbing}
    .film-frame text{font:700 13px "Space Mono",monospace;fill:#111;opacity:.5;user-select:none}
    .camera{position:absolute;left:540px;top:350px;width:360px;height:230px;border:3px solid #111;border-radius:22px;background:#fff;box-shadow:8px 8px 0 #111;z-index:2;box-sizing:border-box}
    .camera::before{content:"";position:absolute;left:34px;width:120px;top:-29px;height:26px;border:3px solid #111;border-bottom:0;border-radius:9px 9px 0 0;background:#fff}
    .camera::after{content:"";position:absolute;bottom:-3px;left:calc(50% - 44px);width:88px;height:9px;background:#111;border-radius:5px 5px 0 0}
    .camera-band{position:absolute;left:0;right:0;top:50px;height:92px;border-top:2px solid #111;border-bottom:2px solid #111;background:radial-gradient(#111 .8px,transparent 1px) 0 0/6px 6px}
    .camera-lens{position:absolute;width:136px;height:136px;left:109px;top:26px;border:3px solid #111;border-radius:50%;background:#fff;box-shadow:3px 3px 0 #111;display:grid;place-items:center}
    .camera-lens::before{content:"";width:104px;height:104px;border:11px double #111;border-radius:50%;box-sizing:border-box;background:#111}
    .camera-lens::after{content:"";position:absolute;width:22px;height:22px;left:50%;top:50%;transform:translate(-50%,-50%);box-sizing:border-box;border:2px solid #fff;border-radius:50%}
    .camera-flash{position:absolute;right:24px;top:18px;width:46px;height:22px;border:2px solid #111;border-radius:3px;background:repeating-linear-gradient(90deg,#fff 0 3px,#111 3px 4px)}
    .camera-name{position:absolute;left:22px;top:20px;font:700 12px "Space Mono",monospace;letter-spacing:.08em}
    .camera-bottom{position:absolute;bottom:18px;left:0;right:0;text-align:center;font:400 11px "Space Mono",IBM Plex Sans Arabic,monospace;letter-spacing:.04em}
    .camera-shutter{position:absolute;top:-25px;right:52px;width:76px;height:25px;padding:0;border:3px solid #111;border-bottom:0;border-radius:11px 11px 0 0;background:#111;cursor:pointer;transform-origin:50% 100%;transition:transform var(--motion-fast,180ms) var(--motion-ease,ease)}
    .camera-shutter::before{content:"";position:absolute;inset:-22px -16px -14px}
    .camera-shutter::after{content:"↓";position:absolute;left:0;right:0;top:-36px;text-align:center;font:700 20px/1 "Space Mono",monospace;color:#111;animation:shutter-cue 1.6s ease-in-out infinite}
    .camera-shutter:hover{transform:scaleY(.86)}.camera-shutter:active{transform:scaleY(.5)}
    .camera-shutter:focus-visible{outline:3px dashed #111;outline-offset:6px}
    @keyframes shutter-cue{0%,100%{transform:translateY(-5px)}50%{transform:translateY(3px)}}
    @keyframes dots{to{background-position:44px 44px}}
    .photo-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:6}
    .t{font-family:Unbounded,IBM Plex Sans Arabic,sans-serif;font-weight:800;color:#111;letter-spacing:-.03em;margin:0}
    @media(prefers-reduced-motion:reduce){.camera-shutter{transition:none}.camera-shutter::after{animation:none}.dot,.t{animation:none!important}}
    :host(.dark) .film-frame image{filter:url(#photo-keep-d)}
    @media(max-width:1023px){:host(.dark) .film-frame image{filter:url(#photo-keep-m)}}
  `;
  var css = shared + `
    .photo-page{height:1110px;padding:28px 72px}
    .film-svg{top:150px}
    .photo-navgap{height:70px}
    .pill{display:inline-block;border:2px solid #111;border-radius:12px;background:#fff;box-shadow:4px 4px 0 #111;padding:5px 12px;font:700 11.5px "Space Mono",IBM Plex Sans Arabic,monospace}
    .photo-band{position:relative;max-width:1040px;width:100%;margin:56px auto 0}
    .photo-band .dot{margin:0 40px;height:96px;border:2px solid #111;border-radius:14px;background:#fff radial-gradient(#111 1.1px,transparent 1.4px) 0 0/11px 11px;animation:rise .8s cubic-bezier(.22,.61,.36,1) backwards,dots 10s linear infinite}
    .photo-band .t{position:absolute;left:0;right:0;top:29px;text-align:center;font-size:38px;line-height:1;width:fit-content;margin:0 auto;background:#fff;padding:0 16px;animation:reveal 1.1s cubic-bezier(.16,1,.3,1) .1s backwards}
    @keyframes rise{from{opacity:0;transform:translateY(26px)}}
    @keyframes reveal{from{opacity:0;clip-path:inset(0 0 100% 0);transform:translateY(22px)}to{clip-path:inset(-20% -5% -20% -5%)}}
  `;
  var mobCss = shared + `
    .photo-page{width:390px;height:800px;padding:18px 20px 40px;background-image:radial-gradient(rgba(17,17,17,.1) 1px,transparent 1.3px);background-size:22px 22px}
    .film-svg{top:-115px}
    .hd{display:flex;flex-direction:column;align-items:center;gap:10px;margin-bottom:18px;text-align:center}
    .pill{display:inline-block;border:2px solid #111;border-radius:10px;background:#fff;box-shadow:2px 2px 0 #111;padding:2px 8px;font:700 8.5px "Space Mono",IBM Plex Sans Arabic,monospace;white-space:nowrap}
    .hd .dot{width:100%;height:36px;border:2px solid #111;border-radius:12px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;background-color:#fff;background-image:radial-gradient(#111 1px,transparent 1.3px);background-size:10px 10px;animation:dots 10s linear infinite}
    .hd h1{font-size:14px;line-height:1.1;padding:0 8px;background:#fff}
    .pg.photo-page{min-height:800px!important}
    .camera{left:85px;top:165px;width:221px;height:143px;border-radius:15px;box-shadow:5px 5px 0 #111;border-width:2px}
    .camera::before{left:20px;width:73px;top:-19px;height:17px;border-width:2px}
    .camera::after{left:calc(50% - 29px);width:58px;height:7px}
    .camera-band{top:31px;height:58px}
    .camera-lens{width:85px;height:85px;left:68px;top:15px;border-width:2px;box-shadow:2px 2px 0 #111}
    .camera-lens::before{width:65px;height:65px;border-width:7px}.camera-lens::after{width:14px;height:14px}
    .camera-flash{width:29px;height:14px;right:14px;top:11px}.camera-name{font-size:6px;letter-spacing:0;left:11px;top:13px}
    .camera-bottom{font-size:6.5px;bottom:9px}
    .camera-shutter{top:-17px;right:30px;width:49px;height:17px;border-width:2px}
    .camera-shutter::after{top:-28px;font-size:17px}
    .film-frame text{font-size:9px}
    @keyframes rise{from{opacity:0;transform:translateY(26px)}}
    @keyframes pop{0%{transform:scale(.9);opacity:0}100%{transform:none;opacity:1}}
    .hd h1{animation:pop .7s cubic-bezier(.16,1,.3,1) .1s backwards}
    .hd > .pill{animation:rise .6s cubic-bezier(.16,1,.3,1) backwards}
    .pg > .camera{animation:rise .7s cubic-bezier(.16,1,.3,1) .12s backwards}
  `;
  var body = '<svg class="film-svg" xmlns="http://www.w3.org/2000/svg"></svg>' +
    '<div class="camera"><button class="camera-shutter" type="button" aria-label="Take a photo"></button><span class="camera-band"></span><span class="camera-name">DAILY / 35mm</span><span class="camera-flash"></span><span class="camera-lens"></span><span class="camera-bottom">a little piece of my day</span></div>' +
    '<div class="photo-flash" aria-hidden="true"></div></div>';
  var PILL = 'Daily Photography';
  var html = '<div class="bgr photo-page"><div class="photo-navgap" aria-hidden="true"></div>' +
    '<div style="text-align:center"><span class="pill s photo-kicker">' + PILL + '</span></div>' +
    '<div class="photo-band"><div class="w dot"></div><h1 class="t photo-title">Daily Photography</h1></div>' + body;
  var mobHtml = '<div class="pg bgr photo-page"><div class="hd"><span class="pill photo-kicker" style="font-size: 7.5px">' + PILL + '</span>' +
    '<div class="dot"><h1 class="t photo-title">Daily Photography</h1></div></div>' + body;
  window.BOARDS['B-Photography'] = { w: 1440, h: 1110, css: css, html: html };
  window.BOARDS['Mob-Photography'] = { w: 390, h: 800, css: mobCss, html: mobHtml };
  var DESK = {
    w: 1440, h: 960, film: 56, flen: 50, pitch: 58, exit: 30, hm: 8, im: 20, fm: 24, dash: '6 8',
    d: 'M720 400V520C720 610 650 650 560 650C400 650 250 620 200 520C160 440 230 380 300 410C370 440 370 530 300 570C200 630 120 720 190 820C250 900 420 900 560 860C700 820 760 760 880 790C1000 820 1040 900 1160 880C1290 860 1340 740 1280 650C1230 570 1120 570 1110 650C1100 720 1180 750 1220 700C1270 640 1260 520 1190 460C1140 420 1080 440 1060 480'
  };
  var MOBL = {
    w: 390, h: 1000, film: 48, flen: 40, pitch: 45, exit: 24, hm: 6, im: 14, fm: 16, dash: '5 7',
    d: 'M195 403 V473C195 520 152 528 117 543C74 563 74 621 121 631C183 643 246 621 286 653C325 684 310 738 263 748C200 760 138 738 105 771C74 802 90 849 144 857C207 866 269 851 308 876'
  };
  var NS = 'http://www.w3.org/2000/svg';
  var PHOTOS = [
    'assets/daily-coffee-corner.jpg',
    'assets/daily-roses-lamp.jpg',
    'assets/daily-iced-coffee.jpg',
    'assets/daily-graduation-mug.jpg',
    'assets/daily-grad-cap-trays.jpg',
    'assets/daily-sea-shore.jpg',
    'assets/daily-coffee-tray.jpg',
    'assets/daily-candle-quote.jpg',
    'assets/daily-hoshi-camera.jpg',
    'assets/daily-car-flowers.jpg',
    'assets/daily-tablet-iced-coffee.jpg',
    'assets/daily-graduation-corner.jpg',
    'assets/daily-roses-book-music.jpg',
    'assets/daily-tea-cup-street.jpg',
    'assets/daily-eid-gifts.jpg',
    'assets/daily-bag-camera.jpg',
    'assets/daily-road-cup.jpg',
    'assets/daily-roses-candle.jpg',
    'assets/daily-gift-bouquet.jpg',
    'assets/daily-desk-coffee.jpg',
    'assets/daily-stone-walk.jpg',
    'assets/daily-senior-cups.jpg',
    'assets/daily-hot-chocolate.jpg',
    'assets/daily-cafe-roses.jpg',
    'assets/daily-koi-drawing.jpg',
    'assets/daily-restaurant-tree.jpg',
    'assets/daily-magazine-rack.jpg',
    'assets/daily-tv-corner.jpg',
    'assets/daily-qahwa-flag.jpg',
    'assets/daily-national-day.jpg',
    'assets/daily-marina-hat.jpg',
    'assets/daily-study-corner.jpg',
    'assets/daily-fence-cat.jpg',
    'assets/daily-rain-bouquets.jpg',
    'assets/daily-ebreez-cafe.jpg',
    'assets/daily-pilot-cup.jpg',
    'assets/daily-rainy-terrace.jpg',
    'assets/daily-fairy-lights.jpg',
    'assets/daily-cake-terrace.jpg',
    'assets/daily-steps-shoes.jpg',
    'assets/daily-beret-cafe.jpg',
    'assets/daily-winter-vibes.jpg',
    'assets/daily-kitten-tree.jpg',
    'assets/daily-window-roses-cafe.jpg',
    'assets/daily-boats-car-window.jpg',
    'assets/daily-beach-chair.jpg',
    'assets/daily-candle-tulip.jpg',
    'assets/daily-dior-lipstick.jpg',
    'assets/daily-makeup-tablet.jpg',
    'assets/daily-candle-pastries.jpg',
    'assets/daily-study-tablet.jpg',
    'assets/daily-fountain-tablet.jpg',
    'assets/daily-orange-cat-chair.jpg',
    'assets/daily-kodak-mirror.jpg',
    'assets/daily-grass-picnic.jpg',
    'assets/daily-black-cat-planter.jpg',
    'assets/daily-palm-walkway.jpg'
  ];

  window.__photography = function (root, lang) {
    var page = root.querySelector('.photo-page');
    if (!page) return;
    var host = root.host;
    var mob = (host.getAttribute('data-board') || '').indexOf('Mob') === 0;
    var C = mob ? MOBL : DESK;
    var ar = lang === 'ar';
    var shutter = root.querySelector('.camera-shutter');
    var camera = root.querySelector('.camera');
    var flash = root.querySelector('.photo-flash');
    var svg = root.querySelector('.film-svg');
    if (ar) {
      page.setAttribute('dir', 'rtl');
      root.querySelector('.photo-kicker').textContent = 'التصوير اليومي';
      var kicker = root.querySelector('.photo-kicker');
      kicker.style.fontFamily = '"IBM Plex Sans Arabic", sans-serif';
      kicker.style.fontWeight = '700';
      kicker.style.letterSpacing = '0';
      kicker.style.fontSize = mob ? '7.5px' : '11.5px';
      root.querySelector('.photo-title').textContent = 'التصوير اليومي';
      root.querySelector('.photo-title').style.cssText += ';font-family:Changa,"IBM Plex Sans Arabic",sans-serif;font-weight:800;letter-spacing:0';
      shutter.setAttribute('aria-label', 'التقاط صورة');
    }

    var W = C.film;
    svg.setAttribute('width', C.w);
    svg.setAttribute('height', C.h);
    svg.setAttribute('viewBox', '0 0 ' + C.w + ' ' + C.h);
    svg.innerHTML =
      '<defs><filter id="photo-keep-m" color-interpolation-filters="sRGB" x="0" y="0" width="1" height="1"><feColorMatrix type="hueRotate" values="180"/><feComponentTransfer><feFuncR type="table" tableValues="1 0"/><feFuncG type="table" tableValues="1 0"/><feFuncB type="table" tableValues="1 0"/></feComponentTransfer></filter>' +
      '<filter id="photo-keep-d" color-interpolation-filters="sRGB" x="0" y="0" width="1" height="1"><feColorMatrix type="hueRotate" values="180"/><feComponentTransfer><feFuncR type="table" tableValues="1 0"/><feFuncG type="table" tableValues="1 0"/><feFuncB type="table" tableValues="1 0"/></feComponentTransfer><feComponentTransfer><feFuncR type="linear" slope="1.1905" intercept="-0.09525"/><feFuncG type="linear" slope="1.1905" intercept="-0.09525"/><feFuncB type="linear" slope="1.1905" intercept="-0.09525"/></feComponentTransfer></filter>' +
      '<mask id="film-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="' + C.w + '" height="' + C.h + '">' +
      '<path class="film-mask" d="' + C.d + '" fill="none" stroke="#fff" stroke-width="' + (W + 6) + '"/></mask></defs>' +
      '<g mask="url(#film-reveal)" fill="none">' +
      '<path d="' + C.d + '" stroke="#111" stroke-width="' + W + '"/>' +
      '<path class="film-holes" d="' + C.d + '" stroke="#fff" stroke-width="' + (W - C.hm) + '" stroke-dasharray="' + C.dash + '"/>' +
      '<path d="' + C.d + '" stroke="#111" stroke-width="' + (W - C.im) + '"/></g>' +
      '<g class="film-frames"></g>' +
      '<path class="film-hit" d="' + C.d + '" fill="none" stroke="transparent" stroke-width="' + (W + 22) + '" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100" aria-label="' + (ar ? 'شريط الصور' : 'Photo strip') + '"/>';
    var mask = svg.querySelector('.film-mask');
    var holes = svg.querySelector('.film-holes');
    var hit = svg.querySelector('.film-hit');
    var framesG = svg.querySelector('.film-frames');
    var len = mask.getTotalLength();
    var STEP = 3, pts = [], i;
    for (i = 0; i <= len + STEP; i += STEP) pts.push(mask.getPointAtLength(Math.min(i, len)));
    function at(d) {
      var k = Math.max(0, Math.min(pts.length - 2, Math.floor(d / STEP)));
      var a = pts[k], b = pts[k + 1], t = Math.max(0, Math.min(1, d / STEP - k));
      var back = pts[Math.max(0, k - 2)], fwd = pts[Math.min(pts.length - 1, k + 3)];
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, r: Math.atan2(fwd.y - back.y, fwd.x - back.x) * 180 / Math.PI };
    }

    var LEAD = 30, FH = W - C.fm;
    var count = Math.max(1, parseInt(window.PHOTO_COUNT, 10) || PHOTOS.length || 60);
    var frames = [];
    for (i = 0; i < count; i++) {
      var g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'film-frame');
      g.innerHTML = '<rect x="' + (-C.flen / 2) + '" y="' + (-FH / 2) + '" width="' + C.flen + '" height="' + FH + '" fill="#fff"/>' +
        (PHOTOS[i]
          ? '<g transform="rotate(-90)"><svg x="' + (-(FH - 4) / 2) + '" y="' + (-(C.flen - 4) / 2) + '" width="' + (FH - 4) + '" height="' + (C.flen - 4) + '"><image href="' + PHOTOS[i] + '" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"/></svg></g>'
          : '<text transform="rotate(-90)" text-anchor="middle" dominant-baseline="central">' + (i < 9 ? '0' : '') + (i + 1) + '</text>');
      framesG.appendChild(g);
      frames.push(g);
    }

    var MIN = C.exit + 36, MAX = C.exit + LEAD + (count - 1) * C.pitch + C.flen + 8, FIRST = Math.min(MAX, C.exit + LEAD + 3 * C.pitch + 8);
    var L = MIN, raf = 0;
    function render() {
      var tail = Math.max(0, Math.min(1, (L - (MAX - LEAD)) / LEAD));
      var tip = L - LEAD * tail;
      var dash = Math.min(tip, len) + ' ' + (len + 10);
      mask.setAttribute('stroke-dasharray', dash);
      hit.setAttribute('stroke-dasharray', dash);
      holes.setAttribute('stroke-dashoffset', -(L % 14));
      for (var n = 0; n < frames.length; n++) {
        var d = L - LEAD - n * C.pitch - C.flen / 2;
        if (d < C.exit - C.flen || d > len - C.flen / 2) { frames[n].style.display = 'none'; continue; }
        var p = at(d);
        frames[n].style.display = '';
        frames[n].setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + p.r.toFixed(1) + ')');
      }
      hit.setAttribute('aria-valuenow', Math.round((L - MIN) / (MAX - MIN) * 100));
      page.setAttribute('data-film', Math.round(L));
    }
    function set(v) { L = Math.max(MIN, Math.min(MAX, v)); render(); }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    function reduced() { return window.__motion && window.__motion.reduced(); }
    function glide(target, ms) {
      stop();
      target = Math.max(MIN, Math.min(MAX, target));
      if (reduced()) { set(target); return; }
      var from = L, t0 = null;
      (function tick(t) {
        if (t0 === null) t0 = t;
        var p = Math.min(1, (t - t0) / ms);
        set(from + (target - from) * (1 - Math.pow(1 - p, 3)));
        raf = p < 1 ? requestAnimationFrame(tick) : 0;
      })(performance.now());
    }
    function coast(v) {
      stop();
      if (reduced() || Math.abs(v) < .08) return;
      var last = performance.now();
      (function tick(t) {
        var dt = Math.min(40, t - last); last = t;
        set(L + v * dt);
        v *= Math.pow(.94, dt / 16);
        raf = Math.abs(v) > .02 && L > MIN && L < MAX ? requestAnimationFrame(tick) : 0;
      })(last);
    }
    hit.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      stop();
      var zoom = parseFloat(host.style.zoom) || 1;
      var y = e.clientY, t = e.timeStamp, v = 0;
      try { hit.setPointerCapture(e.pointerId); } catch {}
      svg.classList.add('dragging');
      function move(ev) {
        var dy = (ev.clientY - y) / zoom * 1.5, dt = Math.max(1, ev.timeStamp - t);
        v = v * .6 + (dy / dt) * .4;
        y = ev.clientY; t = ev.timeStamp;
        set(L + dy);
      }
      function end(ev) {
        svg.classList.remove('dragging');
        hit.removeEventListener('pointermove', move);
        hit.removeEventListener('pointerup', end);
        hit.removeEventListener('pointercancel', end);
        if (ev.timeStamp - t < 80) coast(v);
      }
      hit.addEventListener('pointermove', move);
      hit.addEventListener('pointerup', end);
      hit.addEventListener('pointercancel', end);
    });
    hit.addEventListener('touchstart', function (e) { e.preventDefault(); }, { passive: false });
    hit.addEventListener('keydown', function (e) {
      var step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? C.pitch : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -C.pitch : 0;
      if (!step) return;
      e.preventDefault();
      glide(L + step, 260);
    });
    shutter.addEventListener('click', function () {
      if (!reduced()) {
        flash.animate([{ opacity: 0 }, { opacity: .92, offset: .12 }, { opacity: 0 }], { duration: 460, easing: 'ease-out' });
        camera.animate([{ transform: 'none' }, { transform: 'translateY(5px) rotate(-.8deg)', offset: .25 }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' });
      }
      if (L >= MAX - 2) glide(MIN, 1400);
      else if (L < FIRST - 2) glide(FIRST, 1000);
      else glide(L + C.pitch * 2, 700);
    });
    render();
  };
})();
