(function () {
  'use strict';
  var BD = window.BOARDS;
  var DESK = [
    ['home', 'B-Hero'],
    ['about', 'B-About'],
    ['projects', 'B-Content'],
    ['skills', 'B-Languages'],
    ['certificates', 'B-Certificates'],
    ['experience', 'B-Experience'],
    ['photography', 'B-Photography'],
    ['contact', 'B-Contact'],
  ];
  var MOB = [
    ['home', 'Mob-Home'],
    ['about', 'Mob-About'],
    ['projects', 'Mob-Projects'],
    ['skills', 'Mob-Skills'],
    ['certificates', 'Mob-Certificates'],
    ['experience', 'Mob-Experience'],
    ['photography', 'Mob-Photography'],
    ['contact', 'Mob-Contact'],
  ];
  var PROJ = ['city-pulse', 'zhi', 'paic', 'parkly', 'voice-lock', 'tameenk', 'almam'];
  var MAP = {
    about: 'about',
    projects: 'projects',
    work: 'projects',
    'explore my work': 'projects',
    skills: 'skills',
    certificates: 'certificates',
    experience: 'experience',
    photography: 'photography',
    التصوير: 'photography',
    contact: 'contact',
    عني: 'about',
    المشاريع: 'projects',
    أعمالي: 'projects',
    'استعرض أعمالي': 'projects',
    المهارات: 'skills',
    الشهادات: 'certificates',
    الخبرة: 'experience',
    الخبرات: 'experience',
    تواصل: 'contact',
  };
  var app = document.getElementById('app'),
    menuEl = document.getElementById('menu'),
    wipe = document.querySelector('.wipe');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var curKind = '',
    mode = '',
    hosts = [],
    busy = false,
    navBusy = false,
    io = null,
    lang = 'en',
    curId = null;
  var theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  try {
    lang = localStorage.getItem('lang') === 'ar' ? 'ar' : 'en';
  } catch {}

  var ioOff = null;
  var BASE =
    ':host{display:block;-webkit-text-size-adjust:100%;text-size-adjust:100%}*{-webkit-text-size-adjust:100%;text-size-adjust:100%}' +
    ':host(:not(.go)) *,:host(:not(.go)) *::before,:host(:not(.go)) *::after{animation-play-state:paused!important}' +
    ':host(.off) *,:host(.off) *::before,:host(.off) *::after{animation-play-state:paused!important}' +
    ':host(.dark){filter:invert(.92) hue-rotate(180deg)}:host(.dark) img,:host(.dark) image{filter:hue-rotate(180deg) invert(1) contrast(1.1905) var(--sh,)}' +
    '@media(max-width:1023px){:host(.dark){filter:invert(1) hue-rotate(180deg)}:host(.dark) img,:host(.dark) image{filter:hue-rotate(180deg) invert(1) var(--sh,)}}' +
    'a,summary,.pill{-webkit-tap-highlight-color:transparent}' +
    '[dir=rtl]{unicode-bidi:plaintext}.pg{min-height:var(--mh,0)!important;padding-top:30px!important}' +
    '.bgr{min-height:var(--mh,0)!important}.pg{min-height:var(--mh,0)!important;box-sizing:border-box}' +
    '.bgr>*:not(.bgl){transition:opacity .9s ease,transform .9s cubic-bezier(.16,1,.3,1)}' +
    ':host(.still) .bgr>*:not(.bgl){transition:none!important}' +
    ':host(:not(.go)) .bgr>*:not(.bgl){opacity:0;transform:translateY(34px)}';

  function vw() {
    return document.documentElement.clientWidth || window.innerWidth;
  }

  function vh() {
    return document.documentElement.clientHeight || window.innerHeight;
  }
  function landscapeNow() {
    var mq = window.matchMedia && window.matchMedia('(orientation: landscape)');
    return mq ? mq.matches : vw() > vh();
  }
  function isMob() {
    return vw() < 1024;
  }
  function kind() {
    return isMob() ? 'm' : 'd';
  }
  function zoomFor(mob) {
    if (!mob) return Math.min(1.5, vw() / 1440);

    var base = vw();
    if (landscapeNow() && window.screen && screen.width && screen.height)
      base = Math.min(base, Math.min(screen.width, screen.height));
    return Math.min(base / 390, 1.5);
  }
  function bump(root) {
    if (!isMob()) return;
    var els = root.querySelectorAll('*'),
      i,
      e,
      f,
      n,
      has;
    for (i = 0; i < els.length; i++) {
      e = els[i];
      if (e.namespaceURI !== 'http://www.w3.org/1999/xhtml' || e.tagName === 'STYLE') continue;
      n = e.firstChild;
      has = false;
      while (n) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          has = true;
          break;
        }
        n = n.nextSibling;
      }
      if (
        !has ||
        e.closest('.stg3,.cbox,.gh,.lan,.pcw2') ||
        e.classList.contains('cn') ||
        e.classList.contains('one') ||
        e.classList.contains('bt') ||
        e.classList.contains('ic') ||
        e.classList.contains('dtp') ||
        e.classList.contains('hbtn') ||
        (e.tagName === 'A' &&
          e.classList.contains('btn') &&
          (e.getAttribute('target') === '_blank' || /^mailto/.test(e.getAttribute('href') || '')))
      )
        continue;
      f = parseFloat(getComputedStyle(e).fontSize);
      if (f < 12) e.style.setProperty('font-size', Math.min(11, Math.max(10, f * 1.4)) + 'px', 'important');
    }

    for (i = 0; i < els.length; i++) {
      e = els[i];
      if (
        e.namespaceURI !== 'http://www.w3.org/1999/xhtml' ||
        e.tagName === 'STYLE' ||
        e.closest('.stg3,.cbox')
      )
        continue;
      n = e.firstChild;
      has = false;
      while (n) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          has = true;
          break;
        }
        n = n.nextSibling;
      }
      if (!has) continue;
      var card = e.closest('.w');
      if (!card) continue;
      var tries = 0,
        fs = parseFloat(getComputedStyle(e).fontSize);
      while (tries++ < 8 && fs > 8) {
        var over = false,
          a = e,
          cr = card.getBoundingClientRect(),
          rg = document.createRange();
        rg.selectNodeContents(e);
        var er = rg.getBoundingClientRect();
        if (er.right > cr.right - 3) over = true;
        while (a && a !== card && !over) {
          if (a.scrollWidth > a.clientWidth + 1 && getComputedStyle(a).overflowX !== 'visible') over = true;
          a = a.parentElement;
        }
        if (!over) break;
        fs -= 0.75;
        e.style.setProperty('font-size', fs + 'px', 'important');
      }
    }
    for (i = 0; i < els.length; i++) {
      e = els[i];
      if (e.namespaceURI !== 'http://www.w3.org/1999/xhtml' || e.tagName === 'STYLE') continue;
      if (e.closest('.stg3,.sc,.dev,.dot,.kb,.cat')) continue;
      var cs = getComputedStyle(e);
      if (cs.position === 'absolute' || cs.position === 'fixed') continue;
      if (
        e.style.height &&
        /^[\d.]+px$/.test(e.style.height) &&
        parseFloat(e.style.height) > 8 &&
        e.classList.contains('w')
      ) {
        var mh0 = e.style.height;
        e.style.height = 'auto';
        e.style.minHeight = mh0;
        continue;
      }
      if (e.scrollHeight > e.clientHeight + 3 && (cs.overflowY !== 'visible' || e.style.height)) {
        e.style.height = 'auto';
        e.style.maxHeight = 'none';
        e.style.overflow = 'visible';
      }
    }
  }
  function fill(host) {
    var b = BD[host.getAttribute('data-board')];
    window.__BASE = BASE;
    host.shadowRoot.innerHTML = '<style>' + BASE + b.css + '</style>' + b.html.replace(/<img(?![^>]*loading=)/g, '<img loading="lazy"');
    host.shadowRoot.querySelectorAll('details img').forEach(function (img) {
      img.loading = 'eager';
    });
    if (window.__folders) window.__folders(host.shadowRoot);
    if (window.__photography) window.__photography(host.shadowRoot, lang);
    hideHdr(host.shadowRoot);
    bump(host.shadowRoot);
    fixLinks(host.shadowRoot);
    if (window.__i18n && lang === 'ar') {
      if (/About$/.test(host.getAttribute('data-board'))) {
        var tw = document.createTreeWalker(host.shadowRoot, NodeFilter.SHOW_TEXT),
          tn;
        while ((tn = tw.nextNode())) {
          var tv = tn.nodeValue.replace(/\u00a0/g, ' ').trim();
          if (tv === 'Arabic' || tv === 'English') {
            var par = tn.parentNode;
            if (par && par.closest && par.closest('a')) continue;
            tn.nodeValue = tv === 'Arabic' ? 'العربية ' : 'الإنجليزية ';
            if (par && par.setAttribute) par.setAttribute('dir', 'rtl');
          }
        }
      }
      window.__i18n(host.shadowRoot, true);
    }
    if (host.id === 'about') requestAnimationFrame(placeCats);
  }
  function hdrNode(root) {
    var bar = root.querySelector('.bar');
    if (bar && bar.querySelector('.hb')) return bar;
    var ps = root.querySelectorAll('.pill'),
      i;
    for (i = 0; i < ps.length; i++) {
      if (ps[i].textContent.trim() === 'RENAD' && ps[i].parentNode.querySelector('a.nl'))
        return ps[i].parentNode;
    }
    return null;
  }
  function hideHdr(root) {
    var n = hdrNode(root);
    if (n && n.classList.contains('bar')) {
      n.parentNode.removeChild(n);
      return;
    }
    if (n) {
      n.style.visibility = 'hidden';
      n.style.pointerEvents = 'none';
      n.setAttribute('aria-hidden', 'true');
    }
  }
  var hdrEl = null;
  function buildHdr() {
    if (hdrEl && hdrEl.parentNode) hdrEl.parentNode.removeChild(hdrEl);
    var mob = isMob(),
      b = BD[mob ? 'Mob-Home' : 'B-Hero'];
    var tmp = document.createElement('div');
    tmp.innerHTML = b.html;
    var node = hdrNode(tmp);
    if (!node) return;
    node.style.visibility = '';
    node.style.pointerEvents = '';
    var h = document.createElement('header');
    h.id = 'hdr';
    h.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:50;margin-inline:auto';
    h.attachShadow({ mode: 'open' });
    var inner;
    if (mob) {
      node.style.margin = '0';
      node.style.position = 'relative';
      inner = node.outerHTML;
    } else {
      inner =
        '<div class="hdw" style="padding:14px 72px;background:#fff;border-bottom:2px solid #111;box-sizing:border-box;position:relative;z-index:5;font-family:\'Space Mono\',monospace">' +
        node.outerHTML +
        '</div>';
    }
    h.shadowRoot.innerHTML =
      '<style>' + BASE + b.css + '.bar{position:relative!important;top:auto!important}</style>' + inner;
    if (window.__i18n && lang === 'ar') window.__i18n(h.shadowRoot, true);
    h.shadowRoot.addEventListener('click', onClick);
    document.body.insertBefore(h, document.body.firstChild);
    hdrEl = h;
    bump(h.shadowRoot);
    fixLinks(h.shadowRoot);
    h.classList.add('go');
    if (theme === 'dark') h.classList.add('dark');
    layoutHdr();
    markNavNow();
  }
  function layoutHdr() {
    if (!hdrEl) return;
    var mob = isMob(),
      z = zoomFor(mob);
    hdrEl.style.width = mob ? '390px' : '1440px';
    hdrEl.style.zoom = z;
    if (!mob) hdrEl.style.margin = '0 auto';
  }
  var NAVOF = {
    about: 'About',
    projects: 'Projects',
    almam: 'Projects',
    'city-pulse': 'Projects',
    paic: 'Projects',
    zhi: 'Projects',
    tameenk: 'Projects',
    parkly: 'Projects',
    'voice-lock': 'Projects',
    skills: 'Skills',
    certificates: 'Certificates',
    experience: 'Experience',
    photography: 'Photography',
    contact: 'Contact',
  };
  var NAVAR = {
    About: 'عني',
    Projects: 'المشاريع',
    Skills: 'المهارات',
    Certificates: 'الشهادات',
    Experience: 'الخبرة',
    Photography: 'التصوير',
    Contact: 'تواصل',
  };
  var navQ = false;
  function markNav() {
    if (navQ) return;
    navQ = true;
    requestAnimationFrame(function () {
      navQ = false;
      markNavNow();
    });
  }
  function markNavNow() {
    if (!hdrEl) return;
    var cur = '',
      y = 90,
      i,
      r;
    for (i = 0; i < hosts.length; i++) {
      r = hosts[i].getBoundingClientRect();
      if (r.top <= y && r.bottom > y) {
        cur = hosts[i].id;
        break;
      }
    }
    var want = NAVOF[cur] || '';
    hdrEl.shadowRoot.querySelectorAll('a.nl').forEach(function (n) {
      var t = n.textContent.trim(),
        on = (t === want || NAVAR[want] === t) && !!want;
      n.classList.toggle('on', on);
    });
  }
  function layout() {
    var mob = isMob(),
      z = zoomFor(mob);
    layoutHdr();
    var hh = hdrEl ? hdrEl.getBoundingClientRect().height : 0;
    hosts.forEach(function (h) {
      if (mob) {
        h.style.width = '390px';
        h.style.marginLeft = h.style.marginRight = 'auto';
        h.style.setProperty('--mh', Math.max(200, (window.innerHeight - hh) / z) + 'px');
      } else {
        h.style.width = '1440px';
        h.style.marginLeft = h.style.marginRight = 'auto';
        h.style.setProperty('--mh', window.innerHeight / z + 'px');
      }
      h.style.zoom = z;
    });
    if (menuEl.firstChild) {
      menuEl.firstChild.style.zoom = zoomFor(true);
    }
    requestAnimationFrame(placeCats);
  }

  var CAT_CSS =
    '.lazycat{position:absolute;pointer-events:none;z-index:6;overflow:visible;color:#111}' +
    '.lazycat .tail{transform-origin:70px 49px;animation:tailSwing 2.6s ease-in-out infinite alternate}' +
    '.lazycat .head{transform-origin:24px 46px;animation:headNod 5s ease-in-out infinite}' +
    '.lazycat .ears{transform-origin:24px 22px;animation:earFlick 4s ease-in-out infinite}' +
    '.lazycat .eyes{transform-origin:22px 33px;animation:blink 4.6s infinite}' +
    '.lazycat .body{transform-origin:50px 50px;animation:breathe 3.2s ease-in-out infinite}' +
    '@keyframes tailSwing{from{transform:rotate(-14deg)}to{transform:rotate(12deg)}}' +
    '@keyframes headNod{0%,60%,100%{transform:rotate(0)}70%,85%{transform:rotate(-5deg)}}' +
    '@keyframes earFlick{0%,88%,100%{transform:scaleY(1)}92%{transform:scaleY(.8)}}' +
    '@keyframes blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}' +
    '@keyframes breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.03)}}' +
    '.heartcat{position:absolute;pointer-events:none;z-index:6;background:url(assets/cv-cat.png) 0 0/400% 100% no-repeat;image-rendering:pixelated;animation:heartcat 2s steps(4) infinite}' +
    '.heartcat.red{background-image:url(assets/cat-heart.png);z-index:7}:host(.dark) .heartcat.red{background-image:url(assets/cat-heart-dark.png)}' +
    '@keyframes heartcat{to{background-position:133.333% 0}}' +
    '.almamplay{position:absolute;right:20px;bottom:calc(100% - 4px);height:64px;aspect-ratio:345/245;z-index:3;pointer-events:none;background:url(assets/almam-play.png) 0 0/800% 100% no-repeat;animation:almamplay 1.6s steps(8) infinite}' +
    '@keyframes almamplay{to{background-position:114.2857% 0}}' +
    '@media(max-width:600px){.almamplay{height:52px}}' +
    '.rowcat{position:absolute;right:16px;bottom:0;height:54px;aspect-ratio:128/90;pointer-events:none;background:url(assets/blinking-cat.png) 0 0/12900% 100% no-repeat;animation:rowcat 9s steps(129) infinite}' +
    '@keyframes rowcat{to{background-position:100.78125% 0}}' +
    '@media(max-width:600px){.rowcat{height:35px;right:10px}}' +
    '@media(min-width:601px) and (max-width:1023px){.rowcat{height:43px}}' +
    '.photogirl{position:absolute;aspect-ratio:165/126;pointer-events:none;z-index:3;background:url(assets/photo-girl.png) 0 0/2600% 100% no-repeat;animation:photogirl 5.2s steps(26) infinite}' +
    '@keyframes photogirl{to{background-position:104% 0}}' +
    '@media (prefers-reduced-motion:reduce){.lazycat *,.heartcat,.almamplay,.rowcat,.photogirl{animation:none!important}}';

  var CAT_SVG =
    '<g class="tail"><path d="M70 47C76 58 77 72 70 82C66 88 59 88 59 83" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></g>' +
    '<path class="body" d="M28 50C27 36 38 26 54 26C68 26 77 35 77 50Z" fill="currentColor"/>' +
    '<g class="head">' +
    '<g class="ears"><path d="M12 30L13 15L22 24Z M26 22L33 12L35 26Z" fill="currentColor"/></g>' +
    '<circle cx="24" cy="34" r="13" fill="currentColor"/>' +
    '<g class="eyes"><circle cx="18" cy="34" r="2" fill="#fff"/><circle cx="26" cy="32.5" r="2" fill="#fff"/></g>' +
    '</g>' +
    '<path d="M30 47H17C13 47 12 50 12 52" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>';

  function slimTitle(root) {
    var title = root.querySelector('h1.t');
    var box = title && title.parentElement;
    var frame = box && !box.classList.contains('dot') && box.querySelector(':scope > .dot');
    if (!frame) return;
    var height = 52;
    var before = box.dataset.tall ? Number(box.dataset.tall) : box.offsetHeight;
    box.dataset.tall = before;
    frame.style.height = height + 'px';
    frame.style.borderWidth = '3px';
    frame.style.borderColor = '#000';
    var real = frame.offsetHeight;
    box.style.height = real + 'px';
    Array.prototype.forEach.call(box.querySelectorAll(':scope > svg'), function (svg) {
      if (getComputedStyle(svg).position !== 'absolute') return;
      if (!svg.dataset.top) svg.dataset.top = parseFloat(getComputedStyle(svg).top) || svg.getBoundingClientRect().top;
      svg.style.top = Number(svg.dataset.top) - (before - real) + 'px';
    });
    var pill = box.parentElement.querySelector(':scope > .pill');
    if (pill && getComputedStyle(pill).position === 'absolute') {
      if (!pill.dataset.gap) pill.dataset.gap = pill.offsetTop - (box.offsetTop + before);
      pill.style.top = box.offsetTop + real + Number(pill.dataset.gap) + 'px';
    }
    title.style.fontSize = '20px';
    title.style.letterSpacing = '-0.6px';
    title.style.top = (real - title.offsetHeight) / 2 + 'px';
    var year = box.querySelector(':scope > div.t');
    if (year) {
      year.style.transform = 'scale(.6)';
      year.style.transformOrigin = 'right center';
      year.style.top = real - year.offsetHeight / 2 - 4 + 'px';
    }
  }

  function placeCats() {
    hosts.forEach(function (host) {
      if (host.shadowRoot) slimTitle(host.shadowRoot);
      if (host.id === 'home' && host.shadowRoot) placeHeartCat(host.shadowRoot);
      if (host.id === 'contact' && host.shadowRoot) {
        if (!host.shadowRoot.querySelector('#catcss')) {
          var sheet = document.createElement('style');
          sheet.id = 'catcss';
          sheet.textContent = CAT_CSS;
          host.shadowRoot.appendChild(sheet);
        }
      }
      if (host.id === 'photography' && host.shadowRoot) {
        if (!host.shadowRoot.querySelector('#catcss')) {
          var css = document.createElement('style');
          css.id = 'catcss';
          css.textContent = CAT_CSS;
          host.shadowRoot.appendChild(css);
        }
        placePhotoGirl(host.shadowRoot);
      }
      if (host.id === 'certificates' && host.shadowRoot) {
        if (!host.shadowRoot.querySelector('#catcss')) {
          var style = document.createElement('style');
          style.id = 'catcss';
          style.textContent = CAT_CSS;
          host.shadowRoot.appendChild(style);
        }
      }
      if (host.id === 'skills' && host.shadowRoot) {
        placeRowCat(host.shadowRoot);
      }
      if (host.id === 'projects' && host.shadowRoot) {
        placeAlmamScene(host.shadowRoot);
      }
      if (host.id !== 'about' || !host.shadowRoot) return;
      var root = host.shadowRoot;
      var card = root.querySelector('.aboutwin .info') || root.querySelector('.info');
      var win = root.querySelector('.aboutwin');
      if (!card || !win || !win.offsetParent) return;
      if (!root.querySelector('#catcss')) {
        var aboutSheet = document.createElement('style');
        aboutSheet.id = 'catcss';
        aboutSheet.textContent = CAT_CSS;
        root.appendChild(aboutSheet);
      }
      var cat = root.querySelector('.lazycat');
      if (!cat) {
        win.insertAdjacentHTML(
          'beforebegin',
          '<svg class="lazycat" aria-hidden="true" viewBox="0 0 100 90">' + CAT_SVG + '</svg>',
        );
        cat = root.querySelector('.lazycat');
      }
      var x = 0,
        y = 0,
        el = card;
      while (el && el !== win.offsetParent) {
        x += el.offsetLeft;
        y += el.offsetTop;
        el = el.offsetParent;
      }
      var size = card.offsetWidth * 0.42;
      cat.style.width = size + 'px';
      cat.style.height = size * 0.9 + 'px';
      cat.style.left = x + card.offsetWidth * 0.1 + 'px';
      cat.style.top = y - size * 0.5 + 3 + 'px';
    });
  }

  function placeAlmamScene(root) {
    var folders = root.querySelectorAll('.fd');
    var front = folders[6] && folders[6].querySelector('.fd-front');
    if (!front || front.querySelector('.almamplay')) return;
    if (!root.querySelector('#catcss')) {
      var style = document.createElement('style');
      style.id = 'catcss';
      style.textContent = CAT_CSS;
      root.appendChild(style);
    }
    front.insertAdjacentHTML('beforeend', '<div class="almamplay" aria-hidden="true"></div>');
  }

  function placePhotoGirl(root) {
    var title = root.querySelector('h1.t');
    var box = title && title.parentElement;
    if (!box || !box.offsetHeight || !title.firstChild) return;
    var frame = box.classList.contains('dot') ? box : box.querySelector('.dot') || box;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    var girl = box.querySelector('.photogirl');
    if (!girl) {
      box.insertAdjacentHTML('beforeend', '<div class="photogirl" aria-hidden="true"></div>');
      girl = box.querySelector('.photogirl');
    }
    var range = document.createRange();
    range.selectNodeContents(title);
    var boxRect = box.getBoundingClientRect();
    var textRect = range.getBoundingClientRect();
    if (!boxRect.width) return;
    var unit = box.offsetWidth / boxRect.width;
    var textLeft = (textRect.left - boxRect.left) * unit;
    var line = parseFloat(getComputedStyle(frame).borderTopWidth) || 2;
    var frameTop = frame === box ? 0 : frame.offsetTop;
    var height = isMob() ? (vw() > 600 ? 43 : 35) : 64;
    var width = (height * 165) / 126;
    girl.style.height = height + 'px';
    girl.style.left = textLeft - width - (frame.offsetHeight < 60 ? 26 : 70) + 'px';
    girl.style.top = frameTop + frame.offsetHeight - line - 1 - height + 'px';
  }

  function placeRowCat(root) {
    var name = Array.prototype.find.call(root.querySelectorAll('span.t'), function (el) {
      return /problem solving|حل المشكلات/i.test(el.textContent);
    });
    var row = name && name.parentElement;
    if (!row || row.querySelector('.rowcat')) return;
    if (!root.querySelector('#catcss')) {
      var sheet = document.createElement('style');
      sheet.id = 'catcss';
      sheet.textContent = CAT_CSS;
      root.appendChild(sheet);
    }
    if (getComputedStyle(row).position === 'static') row.style.position = 'relative';
    row.insertAdjacentHTML('beforeend', '<div class="rowcat" aria-hidden="true"></div>');
  }

  function placeHeartCat(root) {
    var title = root.querySelector('h1.t');
    var box = title && title.parentElement;
    if (!box || !box.offsetHeight) return;
    if (!root.querySelector('#catcss')) {
      var style = document.createElement('style');
      style.id = 'catcss';
      style.textContent = CAT_CSS;
      root.appendChild(style);
    }
    var cat = box.querySelector('.heartcat');
    if (!cat) {
      box.insertAdjacentHTML('beforeend', '<div class="heartcat" aria-hidden="true"></div><div class="heartcat red" aria-hidden="true"></div>');
      cat = box.querySelector('.heartcat');
    }
    var heart = box.querySelector('.heartcat.red');
    var frame = box.classList.contains('dot') ? box : box.querySelector('.dot') || box;
    var frameLeft = frame === box ? 0 : frame.offsetLeft;
    var frameTop = frame === box ? 0 : frame.offsetTop;
    var line = parseFloat(getComputedStyle(frame).borderLeftWidth) || 2;
    var height = isMob() ? 48 : 66;
    cat.style.width = '76px';
    cat.style.height = '80px';
    cat.style.transform = 'scale(' + height / 80 + ')';
    cat.style.transformOrigin = '0 0';
    cat.style.left = frameLeft + line - (frame.offsetHeight < 60 ? 3 : 1) + 'px';
    cat.style.top = frameTop + frame.offsetHeight - 3 - height * 0.7 + 'px';
    if (heart) {
      heart.style.cssText = cat.style.cssText;
    }
  }

  function mount() {
    mode = 'd';
    curKind = kind();
    var list = isMob() ? MOB : DESK;
    if (io) io.disconnect();
    app.innerHTML = '';
    hosts = [];
    list.forEach(function (p) {
      var h = document.createElement('section');
      h.className = 'bd';
      h.id = p[0];
      h.setAttribute('data-board', p[1]);
      h.attachShadow({ mode: 'open' });
      hosts.push(h);
      app.appendChild(h);
      fill(h);
      if (theme === 'dark') h.classList.add('dark');
      h.shadowRoot.addEventListener('click', onClick);
    });
    buildHdr();
    layout();
    lastSig = sigNow();
    document.body.style.overflow = lbEl ? 'hidden' : '';
    curId = null;
    io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            function (es) {
              es.forEach(function (e) {
                var t = e.target,
                  seen =
                    e.isIntersecting &&
                    (e.intersectionRatio >= 0.3 || e.intersectionRect.height >= window.innerHeight * 0.35);
                if (!seen || navBusy) return;
                t._done = true;
                t.classList.add('go');
                io.unobserve(t);
              });
            },
            { threshold: [0, 0.1, 0.3, 0.6] },
          )
        : null;
    hosts.forEach(function (h) {
      if (io) io.observe(h);
      else h.classList.add('go');
    });
    if (ioOff) {
      ioOff.disconnect();
      ioOff = null;
    }
    if ('IntersectionObserver' in window) {
      ioOff = new IntersectionObserver(
        function (es) {
          es.forEach(function (e) {
            e.target.classList.toggle('off', !e.isIntersecting);
          });
        },
        { rootMargin: '150px 0px' },
      );
      hosts.forEach(function (h) {
        ioOff.observe(h);
      });
    }
    buildMenu();
  }
  function buildMenu() {
    menuEl.innerHTML = '';
    var h = document.createElement('div');
    h.style.cssText = 'position:fixed;inset:0;z-index:100;display:none;width:390px';
    h.attachShadow({ mode: 'open' });
    var b = BD['Mob-Menu'];
    var mh = b.html
      .replace('width:195px', 'width:290px')
      .replace(
        'padding:18px 14px;display:flex;flex-direction:column;gap:14px',
        'padding:22px 20px;display:flex;flex-direction:column;gap:22px',
      )
      .replace(/font-size:5\.5px;height:14px/, 'font-size:13px;height:34px')
      .replace(
        /padding:0 6px;border-width:1\.5px;border-radius:4px;box-shadow:1px 1px 0 #111/,
        'padding:0 14px;border-width:2px;border-radius:8px;box-shadow:2px 2px 0 #111',
      )
      .replace(
        'width:14px;height:14px;border-width:1.5px;border-radius:4px;box-shadow:1px 1px 0 #111',
        'width:22px;height:22px;border-width:1.5px;border-radius:6px;box-shadow:1.5px 1.5px 0 #111',
      )
      .replace(/width="6"\s+height="6"/, 'width="11" height="11"')
      .replace(/font-size: 7px/, 'font-size:17px')
      .replace(
        /padding:6px 2px;border-bottom:1\.5px dashed #111;font:700 7px/g,
        'padding:17px 4px;border-bottom:2px dashed #111;font:700 17px',
      );
    h.shadowRoot.innerHTML = '<style>' + BASE + b.css + '</style>' + mh;
    fixLinks(h.shadowRoot);
    if (lang === 'ar' && window.__i18n) window.__i18n(h.shadowRoot, true);
    if (theme === 'dark') h.classList.add('dark');
    h.style.zoom = zoomFor(true);
    h.style.width = '';
    h.style.inset = '0';
    menuEl.appendChild(h);
    h.shadowRoot.addEventListener('click', function (e) {
      var a = e.target.closest('a'),
        sc = e.target.closest('.mnu');
      if (a) {
        e.preventDefault();
        if ((a.getAttribute('aria-label') || '') === 'Close') {
          closeMenu();
          return;
        }
        var k = key(a.textContent);
        if (k) {
          closeMenu();
          go(k);
        }
      } else if (sc && e.target === sc.firstElementChild) {
        closeMenu();
      }
    });
  }
  function openMenu() {
    var h = menuEl.firstChild;
    if (!h) return;
    h.style.display = 'block';
    menuEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    var h = menuEl.firstChild;
    if (!h) return;
    h.style.display = 'none';
    menuEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function key(txt) {
    var t = String(txt)
      .replace(/[→↓↗•]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
    if (MAP[t]) return MAP[t];
    for (var k in MAP) {
      if (t.indexOf(k) === 0) return MAP[k];
    }
    return '';
  }
  var MOON = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path>',
    SUN =
      '<circle cx="12" cy="12" r="4.2"></circle><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"></path>';
  function themeSync(root) {
    if (!root || !root.querySelectorAll) return;
    var as = root.querySelectorAll('a[data-theme],a[aria-label="Dark mode"],a[aria-label="Light mode"]'),
      i,
      sv,
      d = theme === 'dark';
    for (i = 0; i < as.length; i++) {
      sv = as[i].querySelector('svg');
      if (sv) sv.innerHTML = d ? SUN : MOON;
      as[i].setAttribute('aria-label', d ? 'Light mode' : 'Dark mode');
      as[i].setAttribute(
        'title',
        d ? (lang === 'ar' ? 'الوضع الفاتح' : 'Light mode') : lang === 'ar' ? 'الوضع الداكن' : 'Dark mode',
      );
    }
  }
  function setTheme(t) {
    theme = t;
    document.documentElement.setAttribute('data-theme', t);
    try {
      sessionStorage.setItem('theme', t);
    } catch {}
    hosts.forEach(function (h) {
      h.classList.toggle('dark', t === 'dark');
    });
    if (hdrEl) hdrEl.classList.toggle('dark', t === 'dark');
    if (menuEl.firstChild) menuEl.firstChild.classList.toggle('dark', t === 'dark');
    themeSync(document);
    hosts.forEach(function (h) {
      themeSync(h.shadowRoot);
    });
    if (hdrEl) themeSync(hdrEl.shadowRoot);
    if (menuEl.firstChild) themeSync(menuEl.firstChild.shadowRoot);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? (isMob() ? '#000000' : '#141414') : '#ffffff');
  }
  function setLang(l) {
    lang = l;
    try {
      localStorage.setItem('lang', l);
    } catch {}
    document.documentElement.lang = l;
    document.documentElement.dir = 'ltr';
    hosts.forEach(function (h) {
      fill(h);
    });
    buildHdr();
    requestAnimationFrame(placeCats);
    if (isMob()) buildMenu();
    setTitle();
  }
  function setTitle() {
    document.title =
      lang === 'ar'
        ? 'رناد — مهندسة حاسب · مطورة برمجيات · مصممة UI/UX'
        : 'Renad — Computer Engineer · Software Developer · UI/UX Designer';
  }

  function ring(root) {
    var scene = root.querySelector('.scene');
    if (!scene || scene._ring) return;
    scene._ring = true;
    var host = root.host,
      wheel = scene.querySelector('.ring'),
      items = Array.prototype.slice.call(scene.querySelectorAll('.it'));
    var step = 360 / items.length,
      angle = 0,
      target = null,
      speed = 12,
      velocity = 0,
      resumeAt = 0,
      hovering = false;
    var pressed = false,
      moved = false,
      startX = 0,
      lastX = 0,
      last = performance.now();
    function nearest(deg) {
      return Math.round(deg / step) * step;
    }
    function frontIndex() {
      return ((Math.round(-angle / step) % items.length) + items.length) % items.length;
    }
    var fcap = document.createElement('div');
    fcap.className = 'pill s cap fcap';
    scene.appendChild(fcap);
    function draw() {
      wheel.style.transform = 'rotateY(' + angle + 'deg)';
      var label = items[frontIndex()].querySelector('.cap').textContent;
      if (fcap.textContent !== label) fcap.textContent = label;
      items.forEach(function (item, i) {
        var base = i * step,
          world = (((base + angle) % 360) + 360) % 360,
          distance = Math.min(world, 360 - world);
        item.querySelector('figure').style.transform = 'rotateY(' + -(base + angle) + 'deg)';
        item.querySelector('.cap').style.opacity = Math.max(0, Math.min(1, 1 - (distance - 30) / 40));
      });
    }
    function goTo(index) {
      target = -index * step + Math.round((angle + index * step) / 360) * 360;
      resumeAt = performance.now() + 6000;
    }
    function shift(direction) {
      goTo(frontIndex() + direction);
    }
    function tick(now) {
      if (!scene.isConnected) return;
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (host.classList.contains('go') && !host.classList.contains('off')) {
        if (target !== null) {
          angle += (target - angle) * Math.min(1, dt * 7);
          if (Math.abs(target - angle) < 0.05) {
            angle = target;
            target = null;
          }
        } else if (!pressed && Math.abs(velocity) > 2) {
          angle += velocity * dt;
          velocity *= Math.pow(0.04, dt);
        } else if (!pressed && !reduce && !hovering && now > resumeAt) {
          angle -= speed * dt;
        }
        draw();
      }
      requestAnimationFrame(tick);
    }
    var downTarget = null;
    scene.addEventListener('pointerdown', function (e) {
      moved = false;
      downTarget = e.target;
      if (e.target.closest && e.target.closest('.turn')) return;
      pressed = true;
      target = null;
      velocity = 0;
      startX = lastX = e.clientX;
      scene.classList.add('dragging');
      if (scene.setPointerCapture) scene.setPointerCapture(e.pointerId);
    });
    scene.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'mouse' && !pressed) return;
      if (!pressed) return;
      var dx = e.clientX - lastX;
      lastX = e.clientX;
      if (Math.abs(e.clientX - startX) > 6) moved = true;
      if (moved) {
        angle += dx * 0.4;
        velocity = dx * 0.4 * 60;
      }
    });
    function release() {
      if (!pressed) return;
      pressed = false;
      scene.classList.remove('dragging');
      resumeAt = performance.now() + 3500;
      if (moved) {
        target = nearest(angle + velocity * 0.25);
        velocity = 0;
      }
    }
    scene.addEventListener('pointerup', release);
    scene.addEventListener('pointercancel', release);
    scene.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'mouse') hovering = false;
    });
    scene.addEventListener(
      'click',
      function (e) {
        if (moved) {
          e.stopPropagation();
          e.preventDefault();
          moved = false;
          return;
        }
        var tgt = downTarget || e.target;
        var button = tgt.closest && tgt.closest('.turn button');
        if (button) {
          shift(button.classList.contains('next') ? 1 : -1);
          return;
        }
        var item = tgt.closest && tgt.closest('.it');
        if (!item) return;
        if (host._preview) return;
        var index = items.indexOf(item);
        if (index !== frontIndex()) {
          e.stopPropagation();
          e.preventDefault();
          goTo(index);
          return;
        }
        var pic = item.querySelector('img');
        if (pic && tgt.closest('figure') && !tgt.closest('.cap')) {
          e.stopPropagation();
          e.preventDefault();
          openCert(pic.currentSrc || pic.src, pic.alt);
        }
      },
      true,
    );
    scene.setAttribute('tabindex', '0');
    scene.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        shift(-1);
        e.preventDefault();
      }
      if (e.key === 'ArrowRight') {
        shift(1);
        e.preventDefault();
      }
    });
    scene.classList.add('live');
    draw();
    requestAnimationFrame(tick);
  }
  window.__ring = ring;
  function fixLinks(root) {
    ring(root);
    var as = root.querySelectorAll('a'),
      i,
      a,
      href,
      lab,
      txt,
      k;
    for (i = 0; i < as.length; i++) {
      a = as[i];
      href = a.getAttribute('href') || '';
      lab = (a.getAttribute('aria-label') || '').toLowerCase();
      txt = a.textContent.trim();
      if (a.getAttribute('target') === '_blank') {
        a.setAttribute('rel', 'noopener noreferrer');
        continue;
      }
      if (href && href.charAt(0) !== '#') continue;
      if (
        lab.indexOf('arabic') === 0 ||
        lab.indexOf('dark') === 0 ||
        lab.indexOf('light') === 0 ||
        lab === 'menu' ||
        lab === 'close' ||
        a.hasAttribute('data-grp')
      ) {
        a.setAttribute('role', 'button');
        continue;
      }
      k = key(txt);
      if (k) a.setAttribute('href', '#' + k);
      else if (/^renad$/i.test(txt)) a.setAttribute('href', '#home');
    }
    if (isMob())
      Array.prototype.forEach.call(root.querySelectorAll('img'), function (im) {
        if (!PROJIMG.test(im.alt || '')) return;
        im.style.cursor = 'zoom-in';
        im.setAttribute('tabindex', '0');
        im.setAttribute('role', 'button');
        im.setAttribute('aria-label', (lang === 'ar' ? 'تكبير الصورة: ' : 'Enlarge: ') + im.alt);
        im.onkeydown = function (ev) {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            openCert(im.currentSrc || im.src, im.alt);
          }
        };
      });
    var ccs = Array.prototype.filter.call(root.querySelectorAll('.w'), function (w) {
      return w.querySelectorAll('img[alt^="Certificate"]').length === 1;
    });
    for (i = 0; i < ccs.length; i++) {
      (function (c) {
        var im = c.querySelector('img[alt^="Certificate"]');
        if (!im) return;
        c.setAttribute('tabindex', '0');
        c.setAttribute('role', 'button');
        c.setAttribute(
          'aria-label',
          (lang === 'ar' ? 'عرض الشهادة: ' : 'View certificate: ') +
            String(im.alt || '').replace(/^Certificate\s*[—-]\s*/i, ''),
        );
        c.style.cursor = 'zoom-in';
        c.onkeydown = function (ev) {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            openCert(im.currentSrc || im.src, im.alt);
          }
        };
      })(ccs[i]);
    }
    themeSync(root);
  }
  var lbEl = null,
    PROJIMG = /(screen \d|club website|city pulse .+ screen)/i,
    CPIMG = /city pulse .+ screen/i;
  function certCard(el) {
    var w = el.closest('.w');
    while (w) {
      var ims = w.querySelectorAll('img[alt^="Certificate"]');
      if (ims.length === 1) return w;
      if (ims.length > 1) return null;
      w = w.parentNode && w.parentNode.closest ? w.parentNode.closest('.w') : null;
    }
    return null;
  }
  function closeCert() {
    if (!lbEl) return;
    var n = lbEl;
    lbEl = null;
    n.classList.remove('on');
    setTimeout(function () {
      if (n.parentNode) n.parentNode.removeChild(n);
    }, 200);
    document.body.style.overflow = '';
  }
  function openCert(src, alt) {
    if (lbEl) return;
    var n = document.createElement('div');
    n.className = 'lb';
    n.setAttribute('role', 'dialog');
    n.setAttribute('aria-modal', 'true');
    var cap = String(alt || '').replace(/^Certificate\s*[—-]\s*/i, '');
    if (lang === 'ar' && window.__t) cap = window.__t(cap);
    var im = document.createElement('img');
    im.src = src;
    im.alt = alt || '';
    var x = document.createElement('button');
    x.type = 'button';
    x.className = 'lb-x';
    x.setAttribute('aria-label', lang === 'ar' ? 'إغلاق' : 'Close');
    x.textContent = '×';
    var c = document.createElement('div');
    c.className = 'lb-c';
    c.textContent = cap;
    n.appendChild(im);
    n.appendChild(x);
    if (cap) n.appendChild(c);
    n.addEventListener('click', closeCert);
    document.body.appendChild(n);
    lbEl = n;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () {
      n.classList.add('on');
    });
    x.focus();
  }
  window.__openImage = openCert;
  function onClick(e) {
    var t = e.target;
    if (!t.closest) return;
    {
      var pim = (e.composedPath ? e.composedPath() : []).filter(function (n) {
        return n && n.tagName === 'IMG' && (isMob() ? PROJIMG : CPIMG).test(n.alt || '');
      })[0];
      if (pim) {
        e.preventDefault();
        openCert(pim.currentSrc || pim.src, pim.alt);
        return;
      }
    }
    var cc = certCard(t);
    if (cc) {
      var ci = cc.querySelector('img[alt^="Certificate"]');
      if (ci) {
        e.preventDefault();
        openCert(ci.currentSrc || ci.src, ci.alt);
        return;
      }
    }
    var a = t.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '',
      lab = (a.getAttribute('aria-label') || '').toLowerCase(),
      txt = a.textContent.trim();
    if (href.charAt(0) !== '#' && href) return;
    e.preventDefault();
    if (a.hasAttribute('data-lang') || lab.indexOf('arabic') === 0) {
      setLang(lang === 'ar' ? 'en' : 'ar');
      return;
    }
    if (a.hasAttribute('data-theme') || lab.indexOf('dark') === 0 || lab.indexOf('light') === 0) {
      setTheme(theme === 'dark' ? 'light' : 'dark');
      return;
    }
    if (a.hasAttribute('data-grp') || lab === 'menu') {
      openMenu();
      return;
    }
    var k = key(txt);
    if (k) {
      go(k);
      return;
    }
    if (/^renad$/i.test(txt)) {
      go('home');
      return;
    }
  }

  function start(el) {
    void el.offsetWidth;
    el._done = true;
    el.classList.add('go');
  }
  function go(id, instant) {
    if (PROJ.indexOf(id) !== -1) id = 'projects';
    var el = document.getElementById(id);
    if (!el) return;
    var target = Math.max(
      0,
      el.getBoundingClientRect().top +
        (window.scrollY || 0) -
        (isMob() && hdrEl ? hdrEl.getBoundingClientRect().height : 0),
    );
    try {
      history.replaceState(null, '', '#' + id);
    } catch {}
    if (reduce || instant) {
      window.scrollTo(0, target);
      return;
    }
    wipeGo(el);
  }

  var wipeEl = null,
    wipeT = [];
  function wipeGo(el) {
    wipeEl = el;
    if (busy) return;
    busy = true;
    navBusy = true;
    var up = el.getBoundingClientRect().top < 0;
    wipe.firstChild.textContent = lang === 'ar' ? 'رناد' : 'RENAD';
    wipe.classList.toggle('ar', lang === 'ar');
    wipe.classList.remove('off', 'fromtop');
    wipe.classList.toggle('fromtop', up);
    void wipe.offsetWidth;
    wipe.classList.add('on');
    wipeT.push(
      setTimeout(function () {
        var t = wipeEl,
          hh = hdrEl ? hdrEl.getBoundingClientRect().height : 0;
        t.classList.remove('go');
        t._left = false;
        window.scrollTo(0, Math.max(0, t.getBoundingClientRect().top + (window.scrollY || 0) - hh));

        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            wipe.classList.remove('on');
            wipe.classList.add('off');
            wipeT.push(
              setTimeout(function () {
                start(t);
              }, 300),
            );
            wipeT.push(
              setTimeout(function () {
                wipe.classList.remove('off', 'fromtop');
                busy = false;
                navBusy = false;
                wipeT = [];
                if (!lbEl && menuEl.getAttribute('aria-hidden') !== 'false')
                  document.body.style.overflow = '';
              }, 820),
            );
          });
        });
      }, 900),
    );
  }
  var gestureAt = 0,
    pinching = false,
    vvScale = window.visualViewport ? window.visualViewport.scale : 1;
  function markGesture() {
    gestureAt = Date.now();
  }
  document.addEventListener(
    'touchstart',
    function (e) {
      if (e.touches.length > 1) {
        pinching = true;
        markGesture();
      }
    },
    { passive: true, capture: true },
  );
  document.addEventListener(
    'touchmove',
    function (e) {
      if (e.touches.length > 1) markGesture();
    },
    { passive: true, capture: true },
  );
  ['touchend', 'touchcancel'].forEach(function (n) {
    document.addEventListener(
      n,
      function (e) {
        if (pinching) markGesture();
        if (!e.touches.length) pinching = false;
      },
      { passive: true, capture: true },
    );
  });
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (n) {
    document.addEventListener(
      n,
      function (e) {
        e.preventDefault();
        markGesture();
      },
      { passive: false },
    );
  });
  if (window.visualViewport)
    window.visualViewport.addEventListener('resize', function () {
      var sc = window.visualViewport.scale;
      if (Math.abs(sc - vvScale) > 0.001) {
        vvScale = sc;
        markGesture();
      }
    });
  window.addEventListener(
    'click',
    function (e) {
      if (pinching || Date.now() - gestureAt < 450) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
  function settle(h) {
    if (!h.shadowRoot || !h.shadowRoot.getAnimations) return;
    h.shadowRoot.getAnimations({ subtree: true }).forEach(function (an) {
      var t = an.effect && an.effect.getComputedTiming();
      if (t && t.iterations !== Infinity) {
        try {
          an.finish();
        } catch {}
      }
    });
  }
  var lastY = 0;
  window.addEventListener(
    'scroll',
    function () {
      var y = window.scrollY || 0;
      if (y < lastY) {
        hosts.forEach(function (h) {
          var r = h.getBoundingClientRect();
          if (!h._done && !h.classList.contains('go') && r.top < window.innerHeight) {
            h.classList.add('still', 'go');
            h._done = true;
          }
          if (!h._calm && r.bottom > -200 && r.top < window.innerHeight + 200) {
            h._calm = true;
            h.classList.add('still');
            settle(h);
            setTimeout(function () {
              settle(h);
            }, 350);
          }
        });
      }
      lastY = y;
    },
    { passive: true },
  );
  window.addEventListener('keydown', function (e) {
    if (lbEl && e.key === 'Escape') closeCert();
  });
  document.querySelector('[data-top]').addEventListener('click', function (e) {
    e.preventDefault();
    var homeEl = document.getElementById('home');
    if (!isMob() && !reduce && !busy && homeEl) {
      try {
        history.replaceState(null, '', '#home');
      } catch {}
      wipeGo(homeEl);
      return;
    }
    go('home');
  });
  window.addEventListener(
    'scroll',
    function () {
      markNav();
      document.querySelector('.totop').classList.toggle('show', (window.scrollY || 0) > 700);
    },
    { passive: true },
  );

  var lastSig = '';
  function sigNow() {
    return kind() + '|' + vw() + '|' + landscapeNow();
  }
  function reflow() {
    var sg = sigNow();
    if (sg === lastSig && kind() === curKind) return;
    lastSig = sg;
    if (kind() === curKind) {
      layout();
      return;
    }
    var keep = '',
      i,
      r;
    for (i = 0; i < hosts.length; i++) {
      r = hosts[i].getBoundingClientRect();
      if (r.top <= 90 && r.bottom > 90) {
        keep = hosts[i].id;
        break;
      }
    }
    closeMenu();
    mount();
    if (lang === 'ar') document.documentElement.lang = 'ar';
    if (keep) {
      var el = document.getElementById(keep);
      if (el)
        window.scrollTo(
          0,
          Math.max(
            0,
            el.getBoundingClientRect().top +
              (window.scrollY || 0) -
              (isMob() && hdrEl ? hdrEl.getBoundingClientRect().height : 0),
          ),
        );
    }
  }
  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(reflow, 120);
  });
  window.addEventListener('orientationchange', function () {
    clearTimeout(rt);
    [60, 250, 600, 1200].forEach(function (d) {
      setTimeout(reflow, d);
    });
  });
  if (window.visualViewport)
    window.visualViewport.addEventListener('resize', function () {
      if (window.visualViewport.scale > 1.001) return;
      clearTimeout(rt);
      rt = setTimeout(reflow, 150);
    });
  if (window.matchMedia) {
    var oq = window.matchMedia('(orientation: landscape)');
    var onq = function () {
      [60, 300, 800].forEach(function (d) {
        setTimeout(reflow, d);
      });
    };
    if (oq.addEventListener) oq.addEventListener('change', onq);
    else if (oq.addListener) oq.addListener(onq);
  }
  window.__go = go;
  window.__lang = function () {
    return lang;
  };
  setTitle();
  function splash(done) {
    var seen = false;
    try {
      seen = sessionStorage.getItem('splash') === '1';
    } catch {}
    if (seen || reduce) {
      done();
      return;
    }
    var ar = lang === 'ar',
      s = document.createElement('div');
    s.className = 'splash';
    var star =
      '<svg class="sp-st" width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z" fill="currentColor"/></svg>';
    s.innerHTML =
      '<div class="sp-win"><div class="sp-b"><span>– ×</span><span>•••</span></div><div class="sp-in"><span class="sp-pill">' +
      (ar ? 'أهلاً بك!' : 'Welcome!') +
      '</span><div class="sp-h">RENAD</div><div class="sp-s">' +
      (ar ? 'ملف أعمالي · 2026' : 'Portfolio · 2026') +
      '</div><div class="sp-bar"><i></i></div><div class="sp-hint">' +
      (ar
        ? 'مهندسة حاسب · مطورة برمجيات · مصممة UI/UX'
        : 'Computer Engineer · Software Developer · UI/UX Designer') +
      '</div></div></div>' +
      '<span class="sp-s1">' +
      star +
      '</span><span class="sp-s2">' +
      star +
      '</span><span class="sp-skip">' +
      (ar ? 'اضغط للتخطي' : 'tap to skip') +
      '</span>';
    document.body.appendChild(s);
    var hint = s.querySelector('.sp-hint');
    function fitHint() {
      var room = hint.parentNode.clientWidth - 40;
      var size = 11;
      hint.style.fontSize = size + 'px';
      while (hint.getBoundingClientRect().width > room && size > 5) {
        size -= 0.25;
        hint.style.fontSize = size + 'px';
      }
    }
    fitHint();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHint);
    document.documentElement.classList.add('splashing');
    var over = false;
    function end() {
      if (over) return;
      over = true;
      s.classList.add('out');
      done();
      setTimeout(function () {
        if (s.parentNode) s.parentNode.removeChild(s);
        document.documentElement.classList.remove('splashing');
        try {
          sessionStorage.setItem('splash', '1');
        } catch {}
      }, 760);
    }
    setTimeout(end, 3000);
    s.addEventListener('click', end);
  }
  if (lang === 'ar') document.documentElement.lang = 'ar';
  window.addEventListener('hashchange', function () {
    var id = location.hash.slice(1);
    if (id && (document.getElementById(id) || PROJ.indexOf(id) !== -1) && id !== curId) go(id);
  });
  splash(function () {
    mount();
    if (mode === 'd' && location.hash.length > 1)
      setTimeout(function () {
        go(location.hash.slice(1), true);
      }, 60);
  });
  document.addEventListener(
    'click',
    function (e) {
      var path = e.composedPath ? e.composedPath() : [];
      for (var i = 0; i < path.length; i++) {
        var el = path[i];
        if (el && el.tagName === 'A' && /^mailto:/i.test(el.getAttribute('href') || '')) {
          var to = el.getAttribute('href').replace(/^mailto:/i, '');
          e.preventDefault();
          var web = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to);
          var ua = navigator.userAgent || '';
          var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
          if (ios) {
            var left = false;
            var started = Date.now();
            var onHide = function () {
              left = true;
            };
            document.addEventListener('visibilitychange', onHide);
            window.addEventListener('pagehide', onHide);
            window.addEventListener('blur', onHide);
            window.location.href = 'googlegmail:///co?to=' + encodeURIComponent(to);
            setTimeout(function () {
              document.removeEventListener('visibilitychange', onHide);
              window.removeEventListener('pagehide', onHide);
              window.removeEventListener('blur', onHide);
              if (!left && !document.hidden && document.hasFocus() && Date.now() - started < 4000) window.location.href = web;
            }, 2500);
          } else if (/Android/i.test(ua)) {
            window.location.href =
              'intent:#Intent;action=android.intent.action.SENDTO;data=mailto:' +
              to +
              ';package=com.google.android.gm;S.browser_fallback_url=' +
              encodeURIComponent(web) +
              ';end';
          } else {
            window.open(web, '_blank', 'noopener');
          }
          return;
        }
      }
    },
    true
  );
})();
