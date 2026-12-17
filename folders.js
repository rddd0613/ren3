(function () {
  'use strict';
  var P = [
    { n: 'City Pulse', ar: 'City Pulse', d: 'B-CityPulse', m: 'Mob-CityPulse' },
    { n: 'Zhi', ar: 'Zhi', d: 'B-Zhi', m: 'Mob-Zhi' },
    { n: 'PAIC Platform', ar: 'PAIC Platform', d: 'B-PAIC', m: 'Mob-PAIC' },
    { n: 'Parkly', ar: 'Parkly', d: 'B-Parkly', m: 'Mob-Parkly' },
    { n: 'Voice Lock System', ar: 'Voice Lock System', d: 'B-VoiceLock', m: 'Mob-VoiceLock' },
    { n: 'Tameenk', ar: 'Tameenk', d: 'B-Tameenk', m: 'Mob-Tameenk' },
    { n: 'Almam', ar: 'Almam', d: 'B-Project', m: 'Mob-Project' },
  ];
  function ar() {
    try { return localStorage.getItem('lang') === 'ar'; } catch (e) { return false; }
  }
  var CSS =
    '.fds{position:relative;max-width:520px;margin:120px auto 10px;padding-top:70px;font-family:"Space Mono",monospace;color:#111}' +
    '.fds-h{text-align:center;margin:0;position:absolute;top:0;left:0;right:0}' +
    '.fds-h .pill{display:inline-block;border:2px solid #111;border-radius:12px;background:#fff;box-shadow:4px 4px 0 #111;padding:5px 12px;font:700 11.5px "Space Mono",IBM Plex Sans Arabic,monospace}' +
    '.fd{position:relative;height:130px;margin-top:-30px;cursor:pointer;transition:transform var(--motion-ui,280ms) var(--motion-ease,cubic-bezier(.22,1,.36,1));-webkit-tap-highlight-color:transparent}' +
    '.fd:first-of-type{margin-top:0}' +
    '.fd-back{position:absolute;inset:18px 0 0;background:#fff;border:2px solid #111;border-radius:0 12px 12px 12px;box-shadow:5px 5px 0 #111}' +
    '.fd-tab{position:absolute;top:-20px;left:-2px;height:20px;padding:0 14px;display:flex;align-items:center;background:#fff;border:2px solid #111;border-bottom:0;border-radius:10px 10px 0 0;font:700 11px "Space Mono",monospace;letter-spacing:.06em}' +
    '.fd-paper{position:absolute;left:22px;right:22px;top:26px;height:110px;border:2px solid #111;border-radius:3px 6px 6px 3px;padding:6px 14px 0 44px;box-sizing:border-box;overflow:hidden;color:#111;transition:transform var(--motion-panel,480ms) var(--motion-ease,cubic-bezier(.22,1,.36,1));background-color:#fff;background-image:linear-gradient(90deg,transparent 34px,#111 34px,#111 35.5px,transparent 35.5px),radial-gradient(circle,#fff 0 3.5px,#111 3.5px 4.6px,transparent 5px),repeating-linear-gradient(transparent 0 21px,rgba(17,17,17,.2) 21px 22px);background-size:auto,14px 26px,auto;background-position:0 0,9px 6px,0 2px;background-repeat:no-repeat,repeat-y,repeat}' +
    '.fds[dir=rtl] .fd-paper{padding:6px 44px 0 14px;background-image:linear-gradient(270deg,transparent 34px,#111 34px,#111 35.5px,transparent 35.5px),radial-gradient(circle,#fff 0 3.5px,#111 3.5px 4.6px,transparent 5px),repeating-linear-gradient(transparent 0 21px,rgba(17,17,17,.2) 21px 22px);background-position:0 0,calc(100% - 9px) 6px,0 2px}' +
    '.fd-paper b{display:block;font:800 14px/22px Unbounded,IBM Plex Sans Arabic,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#111}' +
    '.fd-paper{top:-6px;left:56px;cursor:pointer;transform:rotate(-1deg);transform-origin:bottom center}.fd-paper:focus-visible{outline:2px dashed #111;outline-offset:3px}' +
    '.fd-paper .wip{display:inline-block;margin:0 0 0 10px;padding:0 8px;border:1.5px solid #111;border-radius:10px;font:700 10px/16px "Space Mono",IBM Plex Sans Arabic,monospace;vertical-align:middle;letter-spacing:0}.fds[dir=rtl] .fd-paper .wip{margin:0 10px 0 0}' +
    '.fd-paper i{opacity:0;transition:opacity .4s ease .25s;display:block;font:400 10px/22px "Space Mono",IBM Plex Sans Arabic,monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-style:normal;color:#111}' +
    '.fd-front{position:absolute;left:0;right:0;bottom:0;height:96px;border:2px solid #111;border-radius:6px 6px 12px 12px;display:flex;align-items:flex-start;justify-content:space-between;padding:10px 16px 0;box-sizing:border-box;background:#fff radial-gradient(#111 1px,transparent 1.3px) 0 0/11px 11px}' +
    '.fd-front span{background:#fff;border:2px solid #111;border-radius:8px;padding:3px 8px;font:700 10px "Space Mono",IBM Plex Sans Arabic,monospace}' +
    '@media(hover:hover){.fd:hover{transform:translateY(-5px)}}' +
    '.fd.open{transform:translateY(-18px);z-index:20!important}' +
    '.fd.open .fd-paper i{opacity:1}' +
    '.fd.open .fd-paper{transform:translateY(-78px) rotate(-2deg);transition-duration:.7s;transition-timing-function:cubic-bezier(.34,1.3,.64,1)}' +
    '@keyframes fd-in{from{opacity:0;transform:translateY(56px)}to{opacity:1;transform:none}}' +
    '.fd.pre,.fds-h.pre{opacity:0}' +
    '.fd.vis,.fds-h.vis{animation:fd-in .9s cubic-bezier(.22,1,.36,1) var(--d,0ms) backwards}' +
    '@media(hover:hover){.fd:not(.open):hover .fd-paper{transform:translateY(-14px) rotate(-1.5deg)}}' +
    '.fd:focus-visible{outline:2px dashed #111;outline-offset:4px}' +
    '.fds[dir=rtl] .fd-tab{left:auto;right:-2px}' +
    '.fds[dir=rtl] .fd-paper{left:22px;right:56px}' +
    '.fds[dir=rtl] .fd-back{border-radius:12px 0 12px 12px}' +
    '@media(max-width:600px){.fds{max-width:500px;margin-top:70px;padding-top:60px}.fds-h .pill{border-radius:15px;box-shadow:3px 3px 0 #111;border-width:3px;padding:3px 12px;font-size:15.4px;letter-spacing:0}.fd{height:150px;margin-top:-34px}.fd-tab{height:26px;top:-26px;font-size:15px;padding:0 20px}.fd-back{inset:24px 0 0}.fd-front{height:100px;padding:12px 16px 0}.fd-front span{font-size:13px;padding:5px 10px}.fd-paper{height:124px;left:68px;right:18px;padding-top:6px}.fd-paper b{font-size:17px}.fd-paper i{font-size:12px}.fd-paper .wip{font-size:8px;padding:0 5px;margin-left:6px;line-height:14px}.fds[dir=rtl] .fd-paper .wip{margin:0 6px 0 0}.fd.open .fd-paper{transform:translateY(-92px) rotate(-2deg)}.fds[dir=rtl] .fd-paper{left:18px;right:68px}}' +
    '@media(prefers-reduced-motion:reduce){.fd,.fd-paper,.fds-h{transition:none;animation:none}}';

  var D = [
    ['An exploration of how satellite-derived indicators can help people understand urban change in Riyadh over time.', 'Status: Developed', 'Event: NASA Space Apps Challenge', 'Result: 1st place locally · Qualified for the global nomination'],
    ['A coffee application design project focused on a warm visual identity and an intuitive mobile experience.', 'Status: Design Project', 'Role: UI/UX design & interface exploration'],
    ['UI/UX design, visual organization, and leading a design session.', 'Home hero · Navigation · Footer · Dark & light themes'],
    ['A smart parking locator web app: save your exact parking pin, floor and notes, then walk straight back to your car.', 'Event: Namakkin AI Hackathon', 'Role: Solo, built with an AI agent (Claude, Lovable)'],
    ['A voice-controlled smart door lock: a voice recognition sensor and an Arduino send commands over UART to an ESP32, which drives a 12V electric lock through an L298N driver.', 'Voice sensor + Arduino: Elechouse V3 wired over UART', 'Arduino to ESP32: second UART link sends open/close commands', 'ESP32 + L298N: drives the 12V electric lock safely', 'Full system: all modules combined into one working lock'],
    ['UI/UX design and the motor insurance part. The rest was done by my team.', 'Home · Compare · Your details · Offers'],
    ['A mobile application concept designed to enhance the coffee shop experience through convenient ordering, branch discovery, and customer loyalty rewards.', 'Status: In Progress', 'Role: Mobile development & UI/UX'],
  ];
  var POP =
    '.note{position:absolute;z-index:1500;box-sizing:border-box;color:#111;font-family:"Space Mono",IBM Plex Sans Arabic,monospace;' +
    'background-color:#fff;background-image:linear-gradient(90deg,transparent 52px,#111 52px,#111 54px,transparent 54px),repeating-linear-gradient(transparent 0 19px,rgba(17,17,17,.2) 19px 20px);background-position:0 0,0 var(--pt,24px);' +
    'border:2px solid #111;border-radius:4px 8px 8px 4px;box-shadow:8px 8px 0 #111;padding:34px 22px 22px 72px;' +
    'transform-origin:top left;will-change:transform;transition:transform .7s cubic-bezier(.22,1,.36,1),opacity .3s ease;overflow:hidden}' +
    '.note .in{position:relative;z-index:2}' +
    '.note .holes{position:absolute;top:0;bottom:0;left:16px;width:18px;background:radial-gradient(circle,#fff 0 6px,#111 6px 7.5px,transparent 8px) 0 14px/18px 46px repeat-y}' +
    '.note .in{opacity:0;transition:opacity var(--motion-ui,280ms) ease .12s}.note.out .in{opacity:1;transition-delay:.12s}.note:not(.out) .in{transition-delay:0s}' +
    '.note .nm{font-size:9px;line-height:20px;letter-spacing:.06em;color:#111;display:inline-block}' +
    '.note h3{margin:0;font:800 15px/20px Unbounded,IBM Plex Sans Arabic,sans-serif;letter-spacing:-.03em;color:#111}' +
    '.note p{margin:0;font-size:10.5px;line-height:20px}' +
    '.note .ln{font-size:10px;line-height:20px}' +
    '.note .ln::before{content:"✓ ";color:#111}' +
    '.note .go{display:inline-block;margin-top:20px;font:700 11px/18px "Space Mono",IBM Plex Sans Arabic,monospace;color:#111;background:none;border:0;border-bottom:2px solid #111;padding:0;cursor:pointer}' +
    '.note .x{position:absolute;top:6px;right:10px;border:0;background:none;font:700 20px/1 "Space Mono",IBM Plex Sans Arabic,monospace;color:#111;cursor:pointer}' +
    '.note[dir=rtl],.note[dir=rtl] .go{font-family:IBM Plex Sans Arabic,sans-serif;letter-spacing:0}' +
    '.note[dir=rtl] h3{font-family:Changa,IBM Plex Sans Arabic,sans-serif;font-weight:800;letter-spacing:0}' +
    '.note[dir=rtl] .nm{padding-right:26px}' +
    '.note[dir=rtl] h3{font-size:17px}.note[dir=rtl] p,.note[dir=rtl] .ln{font-size:12.5px}' +
    '.shot{position:fixed;margin:0;background:none;border:0;box-shadow:none;padding:0 0 22px;box-sizing:border-box;cursor:grab;touch-action:none;transition:left .6s cubic-bezier(.2,1.25,.4,1),top .6s cubic-bezier(.2,1.25,.4,1),transform .6s cubic-bezier(.2,1.25,.4,1),opacity .3s}' +
    '.shot img{display:block;width:100%;height:auto;pointer-events:none;filter:drop-shadow(4px 6px 8px rgba(0,0,0,.25))}' +
    '.shot.miss img{display:none}.shot.miss::before{content:"";display:block;aspect-ratio:3/4;border:1.5px dashed #111;border-radius:4px;background:#fff radial-gradient(rgba(17,17,17,.2) 1px,transparent 1.3px) 0 0/10px 10px}' +
    '.shot figcaption{position:absolute;left:50%;bottom:-14px;transform:translateX(-50%);white-space:nowrap;display:inline-block;border:2px solid #111;border-radius:12px;background:#fff;box-shadow:3px 3px 0 #111;padding:4px 12px;font:600 12px/1.2 system-ui,sans-serif;color:#111}' +
    'html[data-theme=dark] .note{background-color:#141414;color:#f2f2f2;border-color:#f2f2f2;box-shadow:8px 8px 0 #f2f2f2;background-image:linear-gradient(90deg,transparent 52px,#f2f2f2 52px,#f2f2f2 54px,transparent 54px),repeating-linear-gradient(transparent 0 19px,rgba(255,255,255,.2) 19px 20px)}' +
    'html[data-theme=dark] .note .holes{background:radial-gradient(circle,#141414 0 6px,#f2f2f2 6px 7.5px,transparent 8px) 0 14px/18px 46px repeat-y}' +
    'html[data-theme=dark] .note .nm,html[data-theme=dark] .note h3,html[data-theme=dark] .note .go,html[data-theme=dark] .note .x,html[data-theme=dark] .note .ln::before{color:#f2f2f2}' +
    'html[data-theme=dark] .note .go{border-bottom-color:#f2f2f2}' +
    '@media(max-width:1023px){html[data-theme=dark] .note{background-color:#000}html[data-theme=dark] .note .holes{background:radial-gradient(circle,#000 0 6px,#f2f2f2 6px 7.5px,transparent 8px) 0 14px/18px 46px repeat-y}}' +
    '.note .shows{background:none;border-radius:10px}' +
    '.zoomback{position:fixed;inset:0;z-index:2500;background:rgba(0,0,0,.72);display:grid;place-items:center;opacity:0;transition:opacity .25s ease;cursor:zoom-out}' +
    '.zoomback.on{opacity:1}.zoomback .zbox{position:relative;background:#fff;border:2px solid #111;border-radius:12px;box-shadow:8px 8px 0 #111;overflow:hidden;transform:scale(.94);transition:transform .35s cubic-bezier(.22,1,.36,1)}.zoomback.on .zbox{transform:none}' +
    '@media(prefers-reduced-motion:reduce){.note,.note .in,.shows{transition:none!important}.note .in{transition-delay:0s}}';
  var popCss = false, cur = null;

  function close(n, back) {
    if (!n || n._closing) return;
    n._closing = true;
    clearShots(n);
    var r = back.getBoundingClientRect();
    var fd = back.closest('.fd');
    n.classList.remove('out');
    n.style.transition = 'transform .6s cubic-bezier(.65,0,.35,1), opacity .25s ease .3s';
    n.style.transform = 'translate(' + (r.left + scrollX - n.offsetLeft) + 'px,' + (r.top + scrollY - n.offsetTop) + 'px) scale(' + r.width / n.offsetWidth + ',' + r.height / n.offsetHeight + ')';
    n.style.opacity = '0';
    var wasCur = cur === n;
    if (wasCur) cur = null;
    setTimeout(function () { if (!cur || cur._paper !== back) back.style.visibility = ''; }, 320);
    window.__motion.after(n, 'transform', function () {
      n.remove();
      if (!cur || cur._paper !== back) back.style.visibility = '';
      if (wasCur && fd) setTimeout(function () { if (!cur) fd.classList.remove('open'); }, 60);
    });
  }

  window.addEventListener('scroll', function () {
    if (!cur || cur._closing) return;
    var y = window.scrollY || 0;
    if (cur._y0 === null || cur._y0 === undefined) { cur._y0 = y; return; }
    if (y - cur._y0 > 60) close(cur, cur._paper);
  }, { passive: true });

  var kept = [];
  var warmed = false;
  function warm() {
    if (warmed) return;
    warmed = true;
    P.forEach(function (p) {
      var b = window.BOARDS[p.d];
      if (!b) return;
      var doc = new DOMParser().parseFromString('<div>' + b.html + '</div>', 'text/html');
      var seen = [];
      var groups = [];
      doc.querySelectorAll('img').forEach(function (img) {
        var c = img.closest('.stg,.dev,.turn');
        if (!c) return;
        var kind = c.classList.contains('dev') ? 'dev' : 'stg';
        if (seen.indexOf(kind) < 0) { seen.push(kind); groups.push(c); }
      });
      if (!groups.length) { var f = doc.querySelector('img'); if (f) groups.push(f.parentElement); }
      groups.forEach(function (g) {
        g.querySelectorAll('img').forEach(function (img) {
          var src = img.getAttribute('src');
          if (!src) return;
          var im = new Image();
          im.src = src;
          if (im.decode) im.decode().catch(function () {});
          kept.push(im);
        });
      });
    });
  }

  function clearShots(n) {
    (n._shots || []).forEach(function (s) {
      s.style.transition = 'opacity .25s ease';
      s.style.opacity = '0';
      s.style.pointerEvents = 'none';
      window.__motion.after(s, 'opacity', function () { s.remove(); });
    });
    n._shots = [];
  }
  function scatter(n, i) {
    clearShots(n);
    var b = window.BOARDS[P[i].d]; if (!b) return;
    var doc = new DOMParser().parseFromString('<div>' + b.html + '</div>', 'text/html');
    var list = [], seen = [];
    doc.querySelectorAll('img').forEach(function (img) {
      var c = img.closest('.stg,.dev,.turn');
      if (!c) return;
      var kind = c.classList.contains('dev') ? 'dev' : 'stg';
      if (seen.indexOf(kind) < 0) { seen.push(kind); list.push(c); }
    });
    if (!list.length) { var f = doc.querySelector('img'); if (f) list.push(f.parentElement); }
    var cap = innerWidth < 700 ? 190 : 250;
    list.forEach(function (show) { addShow(n, b, show, 94, cap); });
  }

  function addShow(n, b, show, pct, cap) {
    var box = document.createElement('div');
    box.className = 'shows';
    box.style.cssText = 'position:relative;width:' + pct + '%;margin:10px auto 0;height:10px;overflow:visible';
    n.appendChild(box);
    var inner = document.createElement('div');
    inner.style.cssText = 'position:absolute;left:50%;top:0;width:1100px;transform-origin:top center';
    box.appendChild(inner);
    inner.className = 'go';
    var sr = inner.attachShadow({ mode: 'open' });
    sr.innerHTML = '<style>' + (window.__BASE || '') + b.css + ':host{display:block}.exp{display:none}.cap{visibility:visible!important}.it .cap{visibility:hidden!important}.turn{bottom:22px!important}.fcap{bottom:54px!important;zoom:'+(innerWidth<700?2.6:2.2)+'}.stg,.dev,.turn{zoom:1!important;margin:0!important;background:none!important}.stg::before,.stg::after,.dev::before,.dev::after{background:none!important}.stg>.w.dot,.dev>.w.dot,.stg>div[style*=dashed],.dev>div[style*=dashed]{display:none!important}*,*::before,*::after{transition:none!important}</style>' + show.outerHTML;
    function still() {
      sr.getAnimations().forEach(function (a) {
        var t = a.effect && a.effect.getComputedTiming();
        if (t && t.iterations !== Infinity) { try { a.finish(); } catch {} }
      });
    }
    inner._preview = true;
    if (show.querySelector('.scene')) box.style.marginTop = innerWidth < 700 ? '-26px' : '-60px';
    sr.querySelectorAll('.turn button').forEach(function (btn) {
      btn.style.zoom = innerWidth < 700 ? '2.7' : '2.4';
    });
    if (window.__ring) window.__ring(sr);
    still();
    var ih = (inner.offsetHeight || 700) + (show.classList.contains('dev') ? 40 : 70);
    var k = Math.min(1, box.clientWidth / 1100, cap / ih);
    inner.style.transform = 'translateX(-50%) scale(' + k + ')';
    var labels = show.querySelector('.scene') ? [] : labelsFor(sr);
    var extra = 0;
    if (labels.length) {
      var row = document.createElement('div');
      row.style.cssText = 'position:absolute;left:0;right:0;bottom:0;display:flex;flex-wrap:wrap;justify-content:center;gap:6px ' + (innerWidth < 700 ? 4 : 8) + 'px';
      labels.forEach(function (c) {
        var t = document.createElement('span');
        t.textContent = c;
        t.style.cssText = 'border:2px solid #111;border-radius:10px;background:#fff;color:#111;box-shadow:2px 2px 0 #111;padding:3px ' + (innerWidth < 700 ? 5 : 8) + 'px;font:600 ' + (innerWidth < 700 ? 9 : 10.5) + 'px/1.2 system-ui,sans-serif;white-space:nowrap';
        row.appendChild(t);
      });
      box.appendChild(row);
      var tags = [].slice.call(row.children);
      var widest = tagWidth(tags[0]);
      tags.forEach(function (t) { t.style.boxSizing = 'border-box'; t.style.width = widest + 'px'; t.style.textAlign = 'center'; });
      extra = row.offsetHeight + 10;
      var hide = document.createElement('style');
      hide.textContent = '.cap,.pill{display:none!important}';
      sr.appendChild(hide);
    }
    box.style.height = Math.ceil(ih * k) + extra + 'px';
    requestAnimationFrame(still);
    sr.querySelectorAll('img').forEach(function (im) { im.style.cursor = 'zoom-in'; });
    sr.addEventListener('click', function (e) {
      var im = e.composedPath().filter(function (t) { return t.tagName === 'IMG'; })[0];
      if (!im) {
        var hit = sr.elementFromPoint(e.clientX, e.clientY);
        im = hit && (hit.tagName === 'IMG' ? hit : hit.querySelector && hit.querySelector('img'));
      }
      if (!im || !window.__openImage) return;
      e.stopPropagation();
      window.__openImage(im.currentSrc || im.src, im.alt);
    }, true);
    n._shots.push(box);
    box.onclick = function (e) {
      e.stopPropagation();
    };
  }

  var SHORT = {
    '03 · Menu & community': '03 · Menu',
    '02 · Save parking': '02 · Save',
    '03 · Saved on map': '03 · Saved',
    '03 · New Arrivals': '03 · Arrivals',
    '02 · Your details': '02 · Details',
    'PAIC club website — dark mode': '01 · Dark mode',
    'PAIC club website — light mode': '02 · Light mode',
    'Voice Lock System image 1 — Voice sensor with Arduino': '01 · Sensor',
    'Voice Lock System image 2 — UART between Arduino and ESP32': '02 · UART',
    'Voice Lock System image 3 — Electric lock, L298N and ESP32': '03 · Lock',
    'Voice Lock System image 4 — All hardware combined': '04 · Full build',
    'Tameenk desktop screen 1 — Home': '01 · Home',
    'Tameenk desktop screen 2 — Compare offers': '02 · Compare'
  };
  function labelsFor(root) {
    var caps = [].slice.call(root.querySelectorAll('.cap'));
    var list = caps.length ? caps.map(function (c) { return c.textContent.replace(/\s+/g, ' ').trim(); })
      : [].slice.call(root.querySelectorAll('img')).map(function (i) { return i.getAttribute('alt') || ''; });
    return list.map(function (t) { return SHORT[t] || t; }).filter(Boolean);
  }

  var tagW = 0;
  function tagWidth(sample) {
    if (tagW) return tagW;
    var probe = sample.cloneNode(false);
    probe.style.visibility = 'hidden';
    probe.style.position = 'absolute';
    sample.parentNode.appendChild(probe);
    var widest = 0;
    P.forEach(function (p) {
      var b = window.BOARDS[p.d];
      if (!b) return;
      var doc = new DOMParser().parseFromString('<div>' + b.html + '</div>', 'text/html');
      doc.querySelectorAll('.stg,.dev').forEach(function (g) {
        if (g.closest('.scene')) return;
        labelsFor(g).forEach(function (t) {
          probe.textContent = t;
          widest = Math.max(widest, probe.offsetWidth);
        });
      });
    });
    probe.remove();
    tagW = widest || sample.offsetWidth;
    return tagW;
  }

  function zoomImage(src, alt) {
    var back = document.createElement('div');
    back.className = 'zoomback';
    var img = document.createElement('img');
    img.src = src;
    img.alt = alt || '';
    img.style.cssText = 'display:block;max-width:calc(100vw - 32px);max-height:calc(100vh - 32px);width:auto;height:auto;object-fit:contain;filter:drop-shadow(0 12px 30px rgba(0,0,0,.5))';
    back.appendChild(img);
    document.body.appendChild(back);
    function shut() {
      document.removeEventListener('keydown', onKey, true);
      back.classList.remove('on');
      setTimeout(function () { back.remove(); }, 260);
    }
    function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); shut(); } }
    document.addEventListener('keydown', onKey, true);
    back.onclick = shut;
    requestAnimationFrame(function () { back.classList.add('on'); });
  }

  window.__zoomImage = zoomImage;

  function pop(root, i, paper) {
    if (cur && cur._paper === paper && !cur._closing) return;
    popReady(root, i, paper);
  }

  function popReady(root, i, paper) {
    if (!popCss) {
      var st = document.createElement('style');
      st.textContent = POP;
      document.head.appendChild(st);
      popCss = true;
    }
    if (cur) close(cur, cur._paper);
    var a = ar(), p = P[i];
    var n = document.createElement('div');
    n.className = 'note';
    n.setAttribute('role', 'dialog');
    n.setAttribute('dir', a ? 'rtl' : 'ltr');
    var d = D[i];
    n.innerHTML = '<span class="holes"></span><button class="x" aria-label="Close">×</button><div class="in">' +
      '<span class="nm"></span><h3></h3><p></p><div class="ls"></div>' +
      '<button class="go">' + (a ? 'افتح المشروع ←' : 'open project →') + '</button></div>';
    n.querySelector('.nm').textContent = (a ? 'مشروع ' : 'project ') + '0' + (i + 1) + ' / 07';
    n.querySelector('h3').textContent = a ? p.ar : p.n;
    n.querySelector('p').textContent = d[0];
    d.slice(1).forEach(function (t) {
      var l = document.createElement('div'); l.className = 'ln'; l.textContent = t;
      n.querySelector('.ls').appendChild(l);
    });
    if (a && window.__i18n) try { window.__i18n(n, true); } catch {}
    var r = paper.getBoundingClientRect();
    document.body.appendChild(n);
    paper.style.visibility = 'hidden';
    n._paper = paper; cur = n; n._y0 = null;

    var vw = innerWidth, vh = innerHeight, mobile = vw < 700;
    var showTop = Math.max(76, Math.min(r.top - 40, vh - (mobile ? 520 : 450)));
    var w = Math.min(mobile ? 360 : 640, vw - (mobile ? 24 : 48)), h = Math.min(mobile ? 440 : 400, vh - showTop - 24);
    var x = (vw - w) / 2;
    var y = showTop;
    n.style.left = (x + scrollX) + 'px'; n.style.top = (y + scrollY) + 'px';
    n.style.width = w + 'px'; n.style.height = 'auto'; n.style.maxHeight = (vh - 92) + 'px';
    n.style.transition = 'none';
    n.style.padding = '14px 18px 12px 62px';
    n.style.setProperty('--pt', '11px');
    n.style.overflowY = 'auto';
    scatter(n, i);
    h = n.offsetHeight;
    y = Math.max(76, Math.min(showTop, vh - 16 - h));
    n.style.top = (y + scrollY) + 'px';
    n.style.maxHeight = (vh - y - 16) + 'px';
    n._showTop = y;
    n._geom = { x: x, y: y, w: w, h: h };
    n.style.transform = 'translate(' + (r.left - x) + 'px,' + (r.top - y) + 'px) scale(' + r.width / w + ',' + r.height / h + ')';
    n.offsetWidth;
    requestAnimationFrame(function () {
      if (n._closing) return;
      n.style.transition = ''; n.style.transform = 'none'; n.classList.add('out');
    });
    n.querySelector('.x').onclick = function (e) { e.stopPropagation(); close(n, paper); };
    var go = n.querySelector('.go'), bd = window.BOARDS[p.d];
    var demo = bd && (bd.html.match(/<a class="btn" href="(https?:[^"]+)"/) || [])[1];
    if (demo) {
      go.textContent = a ? 'شاهد الديمو ↗' : 'view demo ↗';
      go.onclick = function (e) { e.stopPropagation(); window.open(demo, '_blank', 'noopener'); };
    } else go.remove();
  }

  window.__folders = function (root) {
    var gh = root.querySelector('.gh');
    if (!gh || root.querySelector('.fds')) return;
    if (window.IntersectionObserver && root.host) {
      var near = new IntersectionObserver(function (es) {
        if (es.some(function (e) { return e.isIntersecting; })) { near.disconnect(); warm(); }
      }, { rootMargin: '200px 0px' });
      near.observe(root.host);
    } else warm();
    var a = ar();
    var st = document.createElement('style');
    st.textContent = CSS;
    root.appendChild(st);
    var box = document.createElement('div');
    box.className = 'fds';
    box.setAttribute('dir', 'ltr');
    var html = '<p class="fds-h"><span class="pill"' + (a ? ' style="font-family:\'IBM Plex Sans Arabic\',sans-serif;font-weight:700;letter-spacing:0"' : '') + '>' + (a ? 'ملفات المشاريع' : 'Project files') + '</span></p>';
    P.forEach(function (p, i) {
      html +=
        '<div class="fd" role="button" tabindex="0" style="z-index:' + (i + 1) + ';--i:' + i + '">' +
        '<div class="fd-back"><span class="fd-tab">0' + (i + 1) + '</span></div>' +
        '<div class="fd-paper" role="button" tabindex="0"><b></b><i>' + (a ? 'اضغط لإخراج المشروع' : 'pull it out') + '</i></div>' +
        '<div class="fd-front"><span></span><span>' + 'File' + '</span></div></div>';
    });
    box.innerHTML = html;
    var fds = box.querySelectorAll('.fd');
    fds.forEach(function (f, i) {
      var name = a ? P[i].ar : P[i].n;
      f.querySelector('.fd-paper').setAttribute('aria-label', (a ? 'افتح ورقة ' : 'Pull out ') + name);
      f.querySelector('.fd-paper b').textContent = name;
      if (P[i].d === 'B-PAIC') {
        var wip = document.createElement('span');
        wip.className = 'wip';
        wip.textContent = a ? 'تحت التطوير' : 'Under development';
        f.querySelector('.fd-paper b').appendChild(wip);
      }
      f.querySelector('.fd-front span').textContent = name;
      if (i === 0) {
        var nameSpan = f.querySelector('.fd-front span');
        var grp = document.createElement('div');
        grp.style.cssText = 'display:flex;gap:6px;align-items:flex-start;flex-wrap:wrap';
        var badge = document.createElement('span');
        badge.textContent = a ? 'المركز الأول محلياً' : 'First place locally';
        nameSpan.parentNode.insertBefore(grp, nameSpan);
        grp.appendChild(nameSpan);
        grp.appendChild(badge);
      }
      f.addEventListener('click', function (e) {
        e.stopPropagation();
        if (e.target.closest('.fd-paper')) { pop(root, i, f.querySelector('.fd-paper')); return; }
        var was = f.classList.contains('open');
        fds.forEach(function (o) { o.classList.remove('open'); });
        if (!was) f.classList.add('open');
      });
      f.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (e.target.closest('.fd-paper') || f.classList.contains('open')) pop(root, i, f.querySelector('.fd-paper')); else f.click();
        }
      });
    });
    var head = box.querySelector('.fds-h');
    var items = [head].concat([].slice.call(fds));
    items.forEach(function (el) { el.classList.add('pre'); });
    function show(list) {
      list.forEach(function (el, k) {
        el.style.setProperty('--d', k * 120 + 'ms');
        el.classList.remove('pre');
        el.classList.add('vis');
      });
    }
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var io = new IntersectionObserver(function (entries) {
        var hit = entries.filter(function (e) { return e.isIntersecting; });
        hit.sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
        show(hit.map(function (e) { io.unobserve(e.target); return e.target; }));
      }, { threshold: 0.35 });
      items.forEach(function (el) { io.observe(el); });
    } else show(items);
    gh.parentNode.insertBefore(box, gh.nextSibling);
  };
})();
