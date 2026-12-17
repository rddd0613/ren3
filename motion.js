(function () {
  'use strict';
  var query = window.matchMedia('(prefers-reduced-motion: reduce)');
  var cancelScroll = null;
  var easing = 'cubic-bezier(.22,1,.36,1)';
  function reduced() { return query.matches; }
  function animate(el, frames, duration, done) {
    if (reduced()) { if (done) done(); return null; }
    var a = el.animate(frames, { duration: duration, easing: easing });
    if (done) a.onfinish = done;
    return a;
  }
  function after(el, property, done) {
    var ended = false, timer;
    function finish(e) {
      if (e && (e.target !== el || e.propertyName !== property)) return;
      if (ended) return;
      ended = true;
      clearTimeout(timer);
      el.removeEventListener('transitionend', finish);
      done();
    }
    var style = getComputedStyle(el);
    var times = style.transitionDuration.split(',').map(function (v) { return parseFloat(v) * 1000; });
    var delays = style.transitionDelay.split(',').map(function (v) { return parseFloat(v) * 1000; });
    el.addEventListener('transitionend', finish);
    timer = setTimeout(finish, reduced() ? 0 : Math.max.apply(null, times) + Math.max.apply(null, delays) + 80);
  }
  function scrollTo(target, done, duration) {
    if (cancelScroll) cancelScroll();
    var start = window.scrollY, startTime = null, frame, ended = false;
    var max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    target = Math.max(0, Math.min(target, max));
    function finish(completed) {
      if (ended) return;
      ended = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('wheel', interrupt);
      window.removeEventListener('touchstart', interrupt);
      window.removeEventListener('keydown', key);
      cancelScroll = null;
      if (done) done(completed);
    }
    function interrupt() { finish(false); }
    function key(e) {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].indexOf(e.key) !== -1) interrupt();
    }
    cancelScroll = interrupt;
    if (reduced() || Math.abs(target - start) < 2) {
      window.scrollTo(0, target); finish(true); return;
    }
    var ms = duration || Math.min(760, 380 + Math.abs(target - start) * .045);
    window.addEventListener('wheel', interrupt, { passive: true });
    window.addEventListener('touchstart', interrupt, { passive: true });
    window.addEventListener('keydown', key);
    function tick(time) {
      if (ended) return;
      if (startTime === null) startTime = time;
      var p = Math.min(1, (time - startTime) / ms);
      window.scrollTo(0, start + (target - start) * (1 - Math.pow(1 - p, 4)));
      if (p < 1) frame = requestAnimationFrame(tick); else finish(true);
    }
    frame = requestAnimationFrame(tick);
  }
  window.__motion = { reduced: reduced, animate: animate, after: after, scrollTo: scrollTo };
})();