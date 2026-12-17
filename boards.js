function board(width, height, css, html) {
  return { w: width, h: height, css: css.trim(), html: html.trim() };
}

window.BOARDS = {
  'B-Hero': board(
    1440,
    960,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
svg[aria-hidden="true"][style*="absolute"][width="26"],
svg[aria-hidden="true"][style*="absolute"][width="22"],
svg[aria-hidden="true"][style*="absolute"][width="20"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="32"] {
  animation: nudge 3s ease-in-out infinite;
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-inline-end: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:900px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(16.7% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(50.0% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(83.3% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>

  <div style="display:flex;justify-content:space-between;align-items:center;position:relative">
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl" href="#">About</a><a class="nl" href="#">Projects</a><a class="nl" href="#">Skills</a
      ><a class="nl" href="#">Certificates</a><a class="nl" href="#">Experience</a><a class="nl" href="#">Photography</a
      ><a class="nl" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" aria-label="Arabic / English" style="display:inline-flex;align-items:center;gap:0"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        ></a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>
  <div style="position: relative; max-width: 1040px; width: 1145px; margin: 80px auto 0; height: 98px">
    <div class="w dot" style="margin:0 40px;height:96px;box-shadow:none"></div>
    <h1 class="t" style="position:absolute;left:0;right:0;top:29px;text-align:center;font-size:38px;width:fit-content;margin:0 auto;background:#fff;padding:0 16px">
      Renad
    </h1>

    <div
      class="t"
      style="position: absolute; right: 0; top: 66px; font-size: 46px; -webkit-text-stroke: 2px #111; transform: rotate(-8deg); font-weight: 700; font-style: italic"
    >
      2026
    </div>

    <svg
      aria-hidden="true"
      width="32"
      height="32"
      viewBox="0 0 24 24"
      style="position:absolute;left:600px;top:148px"
    >
      <path
        d="M4 2l15 9-6.5 1.5L9 19z"
        fill="#111"
        stroke="#111"
        stroke-width="1.6"
        stroke-linejoin="round"
      ></path>
    </svg>
  </div>
  <div style="max-width:600px;margin:80px auto 0;position:relative;z-index:1">
  <div class="w">
    <div class="wb"><span>– ×</span><span>•••</span></div>
    <div style="padding:20px 28px">
    <div class="sm" style="letter-spacing:.12em;font-size:11.5px;margin-bottom:10px">
      COMPUTER ENGINEER · SOFTWARE DEVELOPER · UI/UX DESIGNER
    </div>
    <h2 style="margin:0 0 20px;font:800 20px/1.25 Unbounded,sans-serif;letter-spacing:-.03em">
      Where Engineering Meets Creativity.
    </h2>
    <div style="display:flex;gap:16px">
      <a href="#" class="btn">Explore My Work</a
      >
    </div>
    </div>
  </div>
  <div
    class="sm"
    style="display:flex;justify-content:space-between;margin-top:16px;font-size:12px;letter-spacing:.14em"
  >
    <span>SAUDI ARABIA</span><span>SCROLL ↓</span>
  </div>
  </div>
  <div
    class="pill"
    style="position: absolute; left: 0; right: 0; margin: 0 auto; width: max-content; top: 267px; font-weight: 700"
  >
    Renad
  </div>
</div>
`
  ),

  'B-About': board(
    1440,
    1020,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-inline-end: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}

svg.abl {
  animation: none !important;
  transform: none !important;
}
@keyframes abBrush {
  0.0000% {
    transform: translate(733px, 20px);
  }
  21.0005% {
    transform: translate(733px, 20px);
  }
  25.1870% {
    transform: translate(601px, 109.2px);
  }
  25.6757% {
    transform: translate(616.9px, 109.2px);
  }
  26.1644% {
    transform: translate(632.8px, 109.2px);
  }
  26.6531% {
    transform: translate(648.8px, 109.2px);
  }
  27.1418% {
    transform: translate(664.7px, 109.2px);
  }
  27.6305% {
    transform: translate(680.6px, 109.2px);
  }
  28.1192% {
    transform: translate(696.5px, 109.2px);
  }
  28.6079% {
    transform: translate(712.4px, 109.2px);
  }
  29.0966% {
    transform: translate(728.3px, 109.2px);
  }
  29.5853% {
    transform: translate(744.3px, 109.2px);
  }
  30.0740% {
    transform: translate(760.2px, 109.2px);
  }
  30.5627% {
    transform: translate(776.1px, 109.2px);
  }
  31.0514% {
    transform: translate(792px, 109.2px);
  }
  31.5401% {
    transform: translate(801px, 116.1px);
  }
  32.0288% {
    transform: translate(794.2px, 125.2px);
  }
  32.5174% {
    transform: translate(778.3px, 125.2px);
  }
  33.0061% {
    transform: translate(762.4px, 125.2px);
  }
  33.4948% {
    transform: translate(746.4px, 125.2px);
  }
  33.9835% {
    transform: translate(730.5px, 125.2px);
  }
  34.4722% {
    transform: translate(714.6px, 125.2px);
  }
  34.9609% {
    transform: translate(698.7px, 125.2px);
  }
  35.4496% {
    transform: translate(682.8px, 125.2px);
  }
  35.9383% {
    transform: translate(666.9px, 125.2px);
  }
  36.4270% {
    transform: translate(650.9px, 125.2px);
  }
  36.9157% {
    transform: translate(635px, 125.2px);
  }
  37.4044% {
    transform: translate(619.1px, 125.2px);
  }
  37.8931% {
    transform: translate(603.2px, 125.2px);
  }
  38.3818% {
    transform: translate(601px, 138.9px);
  }
  38.8705% {
    transform: translate(614.6px, 141.2px);
  }
  39.3592% {
    transform: translate(630.5px, 141.2px);
  }
  39.8479% {
    transform: translate(646.4px, 141.2px);
  }
  40.3366% {
    transform: translate(662.4px, 141.2px);
  }
  40.8253% {
    transform: translate(678.3px, 141.2px);
  }
  41.3139% {
    transform: translate(694.2px, 141.2px);
  }
  41.8026% {
    transform: translate(710.1px, 141.2px);
  }
  42.2913% {
    transform: translate(726px, 141.2px);
  }
  42.7800% {
    transform: translate(741.9px, 141.2px);
  }
  43.2687% {
    transform: translate(757.9px, 141.2px);
  }
  43.7574% {
    transform: translate(773.8px, 141.2px);
  }
  44.2461% {
    transform: translate(789.7px, 141.2px);
  }
  44.7348% {
    transform: translate(801px, 145.8px);
  }
  45.2235% {
    transform: translate(796.5px, 157.3px);
  }
  45.7122% {
    transform: translate(780.6px, 157.3px);
  }
  46.2009% {
    transform: translate(764.7px, 157.3px);
  }
  46.6896% {
    transform: translate(748.8px, 157.3px);
  }
  47.1783% {
    transform: translate(732.8px, 157.3px);
  }
  47.6670% {
    transform: translate(716.9px, 157.3px);
  }
  48.1557% {
    transform: translate(701px, 157.3px);
  }
  48.6444% {
    transform: translate(685.1px, 157.3px);
  }
  49.1331% {
    transform: translate(669.2px, 157.3px);
  }
  49.6218% {
    transform: translate(653.2px, 157.3px);
  }
  50.1104% {
    transform: translate(637.3px, 157.3px);
  }
  50.5991% {
    transform: translate(621.4px, 157.3px);
  }
  51.0878% {
    transform: translate(605.5px, 157.3px);
  }
  51.5765% {
    transform: translate(601px, 168.7px);
  }
  52.0652% {
    transform: translate(612.3px, 173.3px);
  }
  52.5539% {
    transform: translate(628.2px, 173.3px);
  }
  53.0426% {
    transform: translate(644.1px, 173.3px);
  }
  53.5313% {
    transform: translate(660.1px, 173.3px);
  }
  54.0200% {
    transform: translate(676px, 173.3px);
  }
  54.5087% {
    transform: translate(691.9px, 173.3px);
  }
  54.9974% {
    transform: translate(707.8px, 173.3px);
  }
  55.4861% {
    transform: translate(723.7px, 173.3px);
  }
  55.9748% {
    transform: translate(739.6px, 173.3px);
  }
  56.4635% {
    transform: translate(755.6px, 173.3px);
  }
  56.9522% {
    transform: translate(771.5px, 173.3px);
  }
  57.4409% {
    transform: translate(787.4px, 173.3px);
  }
  57.9296% {
    transform: translate(801px, 175.6px);
  }
  58.4183% {
    transform: translate(798.8px, 189.3px);
  }
  58.9069% {
    transform: translate(782.9px, 189.3px);
  }
  59.3956% {
    transform: translate(767px, 189.3px);
  }
  59.8843% {
    transform: translate(751.1px, 189.3px);
  }
  60.3730% {
    transform: translate(735.1px, 189.3px);
  }
  60.8617% {
    transform: translate(719.2px, 189.3px);
  }
  61.3504% {
    transform: translate(703.3px, 189.3px);
  }
  61.8391% {
    transform: translate(687.4px, 189.3px);
  }
  62.3278% {
    transform: translate(671.5px, 189.3px);
  }
  62.8165% {
    transform: translate(655.6px, 189.3px);
  }
  63.3052% {
    transform: translate(639.6px, 189.3px);
  }
  63.7939% {
    transform: translate(623.7px, 189.3px);
  }
  64.2826% {
    transform: translate(607.8px, 189.3px);
  }
  64.7713% {
    transform: translate(601px, 198.4px);
  }
  65.2600% {
    transform: translate(610px, 205.4px);
  }
  65.7487% {
    transform: translate(625.9px, 205.4px);
  }
  66.2374% {
    transform: translate(641.8px, 205.4px);
  }
  66.7261% {
    transform: translate(657.7px, 205.4px);
  }
  67.2148% {
    transform: translate(673.7px, 205.4px);
  }
  67.7035% {
    transform: translate(689.6px, 205.4px);
  }
  68.1921% {
    transform: translate(705.5px, 205.4px);
  }
  68.6808% {
    transform: translate(721.4px, 205.4px);
  }
  69.1695% {
    transform: translate(737.3px, 205.4px);
  }
  69.6582% {
    transform: translate(753.2px, 205.4px);
  }
  70.1469% {
    transform: translate(769.2px, 205.4px);
  }
  70.6356% {
    transform: translate(785.1px, 205.4px);
  }
  71.1243% {
    transform: translate(801px, 205.4px);
  }
  73.7494% {
    transform: translate(733px, 20px);
  }
  100.0000% {
    transform: translate(733px, 20px);
  }
}
@keyframes abArm {
  0.0000% {
    d: path("M717.0 -1.0Q732.2 -8.7 746.6 -10.6");
  }
  21.0005% {
    d: path("M717.0 -1.0Q732.2 -8.7 746.6 -10.6");
  }
  25.1870% {
    d: path("M717.0 -1.0Q676.9 51.7 614.6 78.6");
  }
  25.6757% {
    d: path("M717.0 -1.0Q684.8 49.8 630.5 78.6");
  }
  26.1644% {
    d: path("M717.0 -1.0Q692.8 47.9 646.4 78.6");
  }
  26.6531% {
    d: path("M717.0 -1.0Q700.7 46.0 662.4 78.6");
  }
  27.1418% {
    d: path("M717.0 -1.0Q708.7 44.1 678.3 78.6");
  }
  27.6305% {
    d: path("M717.0 -1.0Q716.7 42.2 694.2 78.6");
  }
  28.1192% {
    d: path("M717.0 -1.0Q724.6 40.3 710.1 78.6");
  }
  28.6079% {
    d: path("M717.0 -1.0Q732.6 38.4 726.0 78.6");
  }
  29.0966% {
    d: path("M717.0 -1.0Q740.5 36.5 741.9 78.6");
  }
  29.5853% {
    d: path("M717.0 -1.0Q748.5 34.5 757.9 78.6");
  }
  30.0740% {
    d: path("M717.0 -1.0Q756.4 32.6 773.8 78.6");
  }
  30.5627% {
    d: path("M717.0 -1.0Q764.4 30.7 789.7 78.6");
  }
  31.0514% {
    d: path("M717.0 -1.0Q772.4 28.8 805.6 78.6");
  }
  31.5401% {
    d: path("M717.0 -1.0Q777.7 31.2 814.6 85.5");
  }
  32.0288% {
    d: path("M717.0 -1.0Q775.4 36.6 807.8 94.6");
  }
  32.5174% {
    d: path("M717.0 -1.0Q767.4 38.5 791.9 94.6");
  }
  33.0061% {
    d: path("M717.0 -1.0Q759.5 40.4 776.0 94.6");
  }
  33.4948% {
    d: path("M717.0 -1.0Q751.5 42.3 760.0 94.6");
  }
  33.9835% {
    d: path("M717.0 -1.0Q743.5 44.2 744.1 94.6");
  }
  34.4722% {
    d: path("M717.0 -1.0Q735.6 46.1 728.2 94.6");
  }
  34.9609% {
    d: path("M717.0 -1.0Q727.6 48.0 712.3 94.6");
  }
  35.4496% {
    d: path("M717.0 -1.0Q719.7 49.9 696.4 94.6");
  }
  35.9383% {
    d: path("M717.0 -1.0Q711.7 51.9 680.5 94.6");
  }
  36.4270% {
    d: path("M717.0 -1.0Q703.8 53.8 664.5 94.6");
  }
  36.9157% {
    d: path("M717.0 -1.0Q695.8 55.7 648.6 94.6");
  }
  37.4044% {
    d: path("M717.0 -1.0Q687.8 57.6 632.7 94.6");
  }
  37.8931% {
    d: path("M717.0 -1.0Q679.9 59.5 616.8 94.6");
  }
  38.3818% {
    d: path("M717.0 -1.0Q680.4 66.6 614.6 108.3");
  }
  38.8705% {
    d: path("M717.0 -1.0Q687.5 66.1 628.2 110.6");
  }
  39.3592% {
    d: path("M717.0 -1.0Q695.5 64.2 644.1 110.6");
  }
  39.8479% {
    d: path("M717.0 -1.0Q703.4 62.3 660.0 110.6");
  }
  40.3366% {
    d: path("M717.0 -1.0Q711.4 60.4 676.0 110.6");
  }
  40.8253% {
    d: path("M717.0 -1.0Q719.3 58.5 691.9 110.6");
  }
  41.3139% {
    d: path("M717.0 -1.0Q727.3 56.6 707.8 110.6");
  }
  41.8026% {
    d: path("M717.0 -1.0Q735.3 54.7 723.7 110.6");
  }
  42.2913% {
    d: path("M717.0 -1.0Q743.2 52.8 739.6 110.6");
  }
  42.7800% {
    d: path("M717.0 -1.0Q751.2 50.9 755.5 110.6");
  }
  43.2687% {
    d: path("M717.0 -1.0Q759.1 48.9 771.5 110.6");
  }
  43.7574% {
    d: path("M717.0 -1.0Q767.1 47.0 787.4 110.6");
  }
  44.2461% {
    d: path("M717.0 -1.0Q775.1 45.1 803.3 110.6");
  }
  44.7348% {
    d: path("M717.0 -1.0Q781.3 46.1 814.6 115.2");
  }
  45.2235% {
    d: path("M717.0 -1.0Q780.4 52.3 810.1 126.7");
  }
  45.7122% {
    d: path("M717.0 -1.0Q772.4 54.2 794.2 126.7");
  }
  46.2009% {
    d: path("M717.0 -1.0Q764.5 56.2 778.3 126.7");
  }
  46.6896% {
    d: path("M717.0 -1.0Q756.5 58.1 762.4 126.7");
  }
  47.1783% {
    d: path("M717.0 -1.0Q748.5 60.0 746.4 126.7");
  }
  47.6670% {
    d: path("M717.0 -1.0Q740.6 61.9 730.5 126.7");
  }
  48.1557% {
    d: path("M717.0 -1.0Q732.6 63.8 714.6 126.7");
  }
  48.6444% {
    d: path("M717.0 -1.0Q724.7 65.7 698.7 126.7");
  }
  49.1331% {
    d: path("M717.0 -1.0Q716.7 67.6 682.8 126.7");
  }
  49.6218% {
    d: path("M717.0 -1.0Q708.8 69.5 666.8 126.7");
  }
  50.1104% {
    d: path("M717.0 -1.0Q700.8 71.4 650.9 126.7");
  }
  50.5991% {
    d: path("M717.0 -1.0Q692.8 73.3 635.0 126.7");
  }
  51.0878% {
    d: path("M717.0 -1.0Q684.9 75.3 619.1 126.7");
  }
  51.5765% {
    d: path("M717.0 -1.0Q684.0 81.5 614.6 138.1");
  }
  52.0652% {
    d: path("M717.0 -1.0Q690.2 82.5 625.9 142.7");
  }
  52.5539% {
    d: path("M717.0 -1.0Q698.2 80.5 641.8 142.7");
  }
  53.0426% {
    d: path("M717.0 -1.0Q706.1 78.6 657.7 142.7");
  }
  53.5313% {
    d: path("M717.0 -1.0Q714.1 76.7 673.7 142.7");
  }
  54.0200% {
    d: path("M717.0 -1.0Q722.0 74.8 689.6 142.7");
  }
  54.5087% {
    d: path("M717.0 -1.0Q730.0 72.9 705.5 142.7");
  }
  54.9974% {
    d: path("M717.0 -1.0Q738.0 71.0 721.4 142.7");
  }
  55.4861% {
    d: path("M717.0 -1.0Q745.9 69.1 737.3 142.7");
  }
  55.9748% {
    d: path("M717.0 -1.0Q753.9 67.2 753.2 142.7");
  }
  56.4635% {
    d: path("M717.0 -1.0Q761.8 65.3 769.2 142.7");
  }
  56.9522% {
    d: path("M717.0 -1.0Q769.8 63.4 785.1 142.7");
  }
  57.4409% {
    d: path("M717.0 -1.0Q777.8 61.4 801.0 142.7");
  }
  57.9296% {
    d: path("M717.0 -1.0Q784.8 61.0 814.6 145.0");
  }
  58.4183% {
    d: path("M717.0 -1.0Q785.4 68.1 812.4 158.7");
  }
  58.9069% {
    d: path("M717.0 -1.0Q777.4 70.0 796.5 158.7");
  }
  59.3956% {
    d: path("M717.0 -1.0Q769.5 71.9 780.6 158.7");
  }
  59.8843% {
    d: path("M717.0 -1.0Q761.5 73.8 764.7 158.7");
  }
  60.3730% {
    d: path("M717.0 -1.0Q753.6 75.7 748.7 158.7");
  }
  60.8617% {
    d: path("M717.0 -1.0Q745.6 77.6 732.8 158.7");
  }
  61.3504% {
    d: path("M717.0 -1.0Q737.6 79.5 716.9 158.7");
  }
  61.8391% {
    d: path("M717.0 -1.0Q729.7 81.5 701.0 158.7");
  }
  62.3278% {
    d: path("M717.0 -1.0Q721.7 83.4 685.1 158.7");
  }
  62.8165% {
    d: path("M717.0 -1.0Q713.8 85.3 669.2 158.7");
  }
  63.3052% {
    d: path("M717.0 -1.0Q705.8 87.2 653.2 158.7");
  }
  63.7939% {
    d: path("M717.0 -1.0Q697.8 89.1 637.3 158.7");
  }
  64.2826% {
    d: path("M717.0 -1.0Q689.9 91.0 621.4 158.7");
  }
  64.7713% {
    d: path("M717.0 -1.0Q687.6 96.4 614.6 167.8");
  }
  65.2600% {
    d: path("M717.0 -1.0Q692.9 98.8 623.6 174.8");
  }
  65.7487% {
    d: path("M717.0 -1.0Q700.9 96.9 639.5 174.8");
  }
  66.2374% {
    d: path("M717.0 -1.0Q708.8 94.9 655.4 174.8");
  }
  66.7261% {
    d: path("M717.0 -1.0Q716.8 93.0 671.3 174.8");
  }
  67.2148% {
    d: path("M717.0 -1.0Q724.7 91.1 687.3 174.8");
  }
  67.7035% {
    d: path("M717.0 -1.0Q732.7 89.2 703.2 174.8");
  }
  68.1921% {
    d: path("M717.0 -1.0Q740.7 87.3 719.1 174.8");
  }
  68.6808% {
    d: path("M717.0 -1.0Q748.6 85.4 735.0 174.8");
  }
  69.1695% {
    d: path("M717.0 -1.0Q756.6 83.5 750.9 174.8");
  }
  69.6582% {
    d: path("M717.0 -1.0Q764.5 81.6 766.8 174.8");
  }
  70.1469% {
    d: path("M717.0 -1.0Q772.5 79.7 782.8 174.8");
  }
  70.6356% {
    d: path("M717.0 -1.0Q780.4 77.8 798.7 174.8");
  }
  71.1243% {
    d: path("M717.0 -1.0Q788.4 75.8 814.6 174.8");
  }
  73.7494% {
    d: path("M717.0 -1.0Q732.2 -8.7 746.6 -10.6");
  }
  100.0000% {
    d: path("M717.0 -1.0Q732.2 -8.7 746.6 -10.6");
  }
}
@keyframes abP0 {
  0%,
  25.1870% {
    stroke-dashoffset: 1;
    opacity: 1;
  }
  71.1243%,
  91.8331% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  98.8333% {
    stroke-dashoffset: 0;
    opacity: 0;
  }
  98.8916%,
  100% {
    stroke-dashoffset: 1;
    opacity: 0;
  }
}
@keyframes abRise {
  0% {
    transform: translateY(48px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.2, 1);
  }
  21.0005%,
  77.8328% {
    transform: translateY(0);
    animation-timing-function: cubic-bezier(0.5, 0, 0.7, 1);
  }
  90.6664%,
  100% {
    transform: translateY(48px);
  }
}
@keyframes abTool {
  0%,
  18.0838% {
    opacity: 0;
  }
  19.2505%,
  74.0410% {
    opacity: 1;
  }
  77.2495%,
  100% {
    opacity: 0;
  }
}
@keyframes abPeek {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-2.4px);
  }
}
@keyframes abBlink {
  0%,
  92%,
  100% {
    transform: scaleY(1);
  }
  95% {
    transform: scaleY(0.1);
  }
}
.abpaint {
  fill: none;
  stroke: #ffd21f;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation-duration: 17.14244848969311s;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
.abarm {
  fill: none;
  stroke: #111;
  stroke-width: 8;
  stroke-linecap: round;
  animation: abArm 17.14244848969311s linear infinite;
}
.abbrush {
  animation: abBrush 17.14244848969311s linear infinite;
}
.abtool {
  animation: abTool 17.14244848969311s linear infinite;
}
.abhead {
  animation: abRise 17.14244848969311s linear infinite;
}
.abbob {
  animation: abPeek 3.2s ease-in-out infinite;
}
.abeye {
  transform-box: view-box;
  transform-origin: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .abpaint {
    stroke-dashoffset: 0 !important;
    opacity: 1;
  }
  .abtool {
    display: none;
  }
  .abhead {
    transform: none !important;
  }
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:900px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(16.7% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(50.0% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(83.3% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>
  <div
    style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:40px"
  >
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl on" href="#">About</a><a class="nl" href="#">Projects</a><a class="nl" href="#">Skills</a
      ><a class="nl" href="#">Certificates</a><a class="nl" href="#">Experience</a><a class="nl" href="#">Photography</a
      ><a class="nl" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" style="display:inline-flex;align-items:center;gap:8px"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        >Arabic</a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>

  <div style="text-align:center"><span class="pill" style="font-size:11.5px;padding:5px 12px">Welcome!</span></div>
  <div class="aboutwrap" style="position:relative;max-width:1120px;margin:48px auto 0">
    <div class="w aboutwin" style="min-height:360px">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div style="display:flex;gap:28px;align-items:center;justify-content:center;padding:32px 32px">
        <div
          style="position:relative;width:340px;padding:26px 26px;text-align:center;border:1.5px solid #111"
        >
          <i class="q" style="background:#111;left:-6px;top:-6px"></i
          ><i class="q" style="background:#111;right:-6px;top:-6px"></i
          ><i class="q" style="background:#111;left:-6px;bottom:-6px"></i
          ><i class="q" style="background:#111;right:-6px;bottom:-6px"></i>
          <h2 style="margin:0 0 14px;font:800 24px Unbounded,sans-serif">Hi!</h2>
          <p class="sm" style="font-size:12px;line-height:1.7;margin-bottom:10px">
            I’m Renad, a Computer Engineering graduate from Taif University.
          </p>
          <p class="sm" style="font-size:12px;line-height:1.7;margin-bottom:10px">
            I mix engineering basics with hands-on learning in apps, interface design, and team projects.
          </p>
          <p class="sm" style="font-size:12px;line-height:1.7">
            I love learning, building, and seeing how tech and good design come together.
          </p>
        </div>
        <div class="w info" style="width:230px;box-shadow:5px 5px 0 #111;align-self:center">
          <div class="wb"><span></span><span>•••</span></div>
          <div style="padding:16px">
            <div class="sm" style="font-weight:700;margin-bottom:4px">Major</div>
            <div class="sm" style="font-size:12px;margin-bottom:12px">
              Computer Engineering · Taif University
            </div>
            <div class="sm" style="font-weight:700;margin-bottom:4px">Grade</div>
            <div class="sm" style="font-size:12px;margin-bottom:12px">Excellent, with Honors</div>
            <div class="sm" style="font-weight:700;margin-bottom:4px">Languages</div>
            <div class="sm" style="font-size:12px">Arabic&nbsp;<br />English&nbsp;</div>
          </div>
        </div>
      </div>
    </div>
    <div
      class="w"
      style="position:absolute;left:-70px;top:36px;width:170px;box-shadow:6px 6px 0 #111;text-align:center"
    >
      <div class="wb"><span></span><span>•••</span></div>
      <div style="padding:14px;font-weight:700">&nbsp;ME</div>
    </div>
  </div>
</div>
`
  ),

  'B-Content': board(
    1440,
    1280,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
.tw {
  display: block;
  width: 0;
  overflow: hidden;
  white-space: nowrap;
  border-right: 2px solid transparent;
  animation:
    typing calc(var(--n) * 0.07s) steps(var(--n), end) var(--d) forwards,
    tcaret 0.7s step-end var(--d) infinite,
    thide 0s var(--e) forwards;
}
.tw.last {
  animation:
    typing calc(var(--n) * 0.07s) steps(var(--n), end) var(--d) forwards,
    tcaret 0.7s step-end var(--d) infinite;
}
@keyframes typing {
  from {
    width: 0;
  }
  to {
    width: calc(var(--n) * 1ch);
  }
}
@keyframes tcaret {
  0%,
  100% {
    border-right-color: #fff;
  }
  50% {
    border-right-color: transparent;
  }
}
@keyframes thide {
  to {
    border-right-color: transparent;
  }
}
.nd {
  width: 22px;
  height: 22px;
  border: 2px solid #111;
  border-radius: 50%;
  flex: none;
  display: grid;
  place-items: center;
  background: #fff;
}
.nd.done {
  background: #111;
}
.nd.so {
  border-style: dashed;
}
.nd.pr::after {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #111;
  animation: ghp 1.4s ease-in-out infinite;
}
.sl {
  flex: 1;
  height: 0;
  border-top: 2px solid #111;
}
.fl {
  flex: 1;
  height: 2px;
  background: repeating-linear-gradient(90deg, #111 0 8px, transparent 8px 16px);
  background-size: 16px 2px;
  animation: ghf 1s linear infinite;
}
@keyframes ghf {
  to {
    background-position: 16px 0;
  }
}
@keyframes ghp {
  0%,
  100% {
    transform: scale(0.6);
    opacity: 0.5;
  }
  50% {
    transform: scale(1.25);
    opacity: 1;
  }
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-inline-end: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}
.cbox .cr {
  display: block;
  white-space: nowrap;
  color: #fff;
  letter-spacing: 0;
  font:
    400 15px/2.1 "Space Mono",
    monospace;
}
.cbox .L {
  opacity: 0;
  animation-duration: 34.39s;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
.cbox .G {
  position: absolute;
  opacity: 0;
  color: #fff;
  font:
    400 15px/2.1 "Space Mono",
    monospace;
  white-space: nowrap;
  pointer-events: none;
  z-index: 4;
  animation-duration: 34.39s;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  width: 9.18px;
  text-align: left;
}
.cbox .cat {
  position: absolute;
  left: 0;
  top: 0;
  width: 44.2px;
  height: 26px;
  z-index: 3;
  pointer-events: none;
  animation: ct 34.39s linear infinite;
}
.cbox .cat .cf {
  width: 100%;
  height: 100%;
  animation: cf 34.39s step-end infinite;
}
.cbox .cat svg {
  display: block;
  width: 100%;
  height: 100%;
  animation: cwalk 0.28s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
@keyframes cwalk {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-1.8px);
  }
}
.cbox .kb {
  position: absolute;
  z-index: 1;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 9.9px;
  box-sizing: border-box;
}
.cbox .tile {
  position: absolute;
  border: 1px solid #fff;
  border-radius: 4px;
  box-sizing: border-box;
  width: 22px;
  height: 22px;
  color: #fff;
  font:
    700 12.1px/20px "Space Mono",
    monospace;
  text-align: center;
  background: #151515;
}
@media (prefers-reduced-motion: reduce) {
  .cbox .L {
    opacity: 1 !important;
  }
  .cbox .cat,
  .cbox .G,
  .cbox .tile {
    display: none;
  }
}
@keyframes ct {
  0.0000% {
    transform: translate(317.2px, 329.5px);
    animation-timing-function: linear;
  }
  0.7361% {
    transform: translate(317.2px, 329.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  1.3377% {
    transform: translate(135.9px, 326.14px);
    animation-timing-function: linear;
  }
  1.4685% {
    transform: translate(135.9px, 326.14px);
    animation-timing-function: ease-in-out;
  }
  1.6866% {
    transform: translate(173.47px, 326.14px);
    animation-timing-function: linear;
  }
  1.7448% {
    transform: translate(173.47px, 326.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  2.2500% {
    transform: translate(74.59px, 26.5px);
    animation-timing-function: linear;
  }
  2.3954% {
    transform: translate(74.59px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  2.8698% {
    transform: translate(223.4px, 276.14px);
    animation-timing-function: linear;
  }
  3.0006% {
    transform: translate(223.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  3.2187% {
    transform: translate(260.97px, 276.14px);
    animation-timing-function: linear;
  }
  3.2769% {
    transform: translate(260.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  3.7821% {
    transform: translate(83.77px, 26.5px);
    animation-timing-function: linear;
  }
  3.9275% {
    transform: translate(83.77px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  4.4019% {
    transform: translate(148.4px, 276.14px);
    animation-timing-function: linear;
  }
  4.5328% {
    transform: translate(148.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  4.7509% {
    transform: translate(185.97px, 276.14px);
    animation-timing-function: linear;
  }
  4.8090% {
    transform: translate(185.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  5.3142% {
    transform: translate(92.95px, 26.5px);
    animation-timing-function: linear;
  }
  5.4597% {
    transform: translate(92.95px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  5.9340% {
    transform: translate(173.4px, 276.14px);
    animation-timing-function: linear;
  }
  6.0649% {
    transform: translate(173.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  6.2830% {
    transform: translate(210.97px, 276.14px);
    animation-timing-function: linear;
  }
  6.3411% {
    transform: translate(210.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  6.8463% {
    transform: translate(102.13px, 26.5px);
    animation-timing-function: linear;
  }
  6.9918% {
    transform: translate(102.13px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  7.4661% {
    transform: translate(273.4px, 276.14px);
    animation-timing-function: linear;
  }
  7.5970% {
    transform: translate(273.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  7.8151% {
    transform: translate(310.97px, 276.14px);
    animation-timing-function: linear;
  }
  7.8732% {
    transform: translate(310.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  8.3785% {
    transform: translate(120.49px, 26.5px);
    animation-timing-function: linear;
  }
  8.5239% {
    transform: translate(120.49px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  8.9982% {
    transform: translate(198.4px, 276.14px);
    animation-timing-function: linear;
  }
  9.1291% {
    transform: translate(198.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  9.3472% {
    transform: translate(235.97px, 276.14px);
    animation-timing-function: linear;
  }
  9.4053% {
    transform: translate(235.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  9.9106% {
    transform: translate(129.67px, 26.5px);
    animation-timing-function: linear;
  }
  10.0560% {
    transform: translate(129.67px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  10.5303% {
    transform: translate(260.9px, 301.14px);
    animation-timing-function: linear;
  }
  10.6612% {
    transform: translate(260.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  10.8793% {
    transform: translate(298.47px, 301.14px);
    animation-timing-function: linear;
  }
  10.9375% {
    transform: translate(298.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  11.4427% {
    transform: translate(138.85px, 26.5px);
    animation-timing-function: linear;
  }
  11.5881% {
    transform: translate(138.85px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  12.0625% {
    transform: translate(85.9px, 301.14px);
    animation-timing-function: linear;
  }
  12.1933% {
    transform: translate(85.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  12.4114% {
    transform: translate(123.47px, 301.14px);
    animation-timing-function: linear;
  }
  12.4696% {
    transform: translate(123.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  12.9748% {
    transform: translate(148.03px, 26.5px);
    animation-timing-function: linear;
  }
  13.1202% {
    transform: translate(148.03px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  13.5946% {
    transform: translate(98.4px, 276.14px);
    animation-timing-function: linear;
  }
  13.7254% {
    transform: translate(98.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  13.9435% {
    transform: translate(135.97px, 276.14px);
    animation-timing-function: linear;
  }
  14.0017% {
    transform: translate(135.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  14.5069% {
    transform: translate(157.21px, 26.5px);
    animation-timing-function: linear;
  }
  14.6523% {
    transform: translate(157.21px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  15.1267% {
    transform: translate(85.9px, 326.14px);
    animation-timing-function: linear;
  }
  15.2575% {
    transform: translate(85.9px, 326.14px);
    animation-timing-function: ease-in-out;
  }
  15.4756% {
    transform: translate(123.47px, 326.14px);
    animation-timing-function: linear;
  }
  15.5338% {
    transform: translate(123.47px, 326.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  16.0390% {
    transform: translate(74.59px, 58px);
    animation-timing-function: linear;
  }
  16.1844% {
    transform: translate(74.59px, 58px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  16.6588% {
    transform: translate(185.9px, 301.14px);
    animation-timing-function: linear;
  }
  16.7897% {
    transform: translate(185.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  17.0077% {
    transform: translate(223.47px, 301.14px);
    animation-timing-function: linear;
  }
  17.0659% {
    transform: translate(223.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  17.5711% {
    transform: translate(83.77px, 58px);
    animation-timing-function: linear;
  }
  17.7165% {
    transform: translate(83.77px, 58px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  18.1909% {
    transform: translate(223.4px, 276.14px);
    animation-timing-function: linear;
  }
  18.3218% {
    transform: translate(223.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  18.5399% {
    transform: translate(260.97px, 276.14px);
    animation-timing-function: linear;
  }
  18.5980% {
    transform: translate(260.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  19.1032% {
    transform: translate(92.95px, 58px);
    animation-timing-function: linear;
  }
  19.2487% {
    transform: translate(92.95px, 58px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  19.7230% {
    transform: translate(273.4px, 276.14px);
    animation-timing-function: linear;
  }
  19.8539% {
    transform: translate(273.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  20.0720% {
    transform: translate(310.97px, 276.14px);
    animation-timing-function: linear;
  }
  20.1301% {
    transform: translate(310.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  20.6354% {
    transform: translate(74.59px, 89.5px);
    animation-timing-function: linear;
  }
  20.7808% {
    transform: translate(74.59px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  21.2551% {
    transform: translate(60.9px, 301.14px);
    animation-timing-function: linear;
  }
  21.3860% {
    transform: translate(60.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  21.6041% {
    transform: translate(98.47px, 301.14px);
    animation-timing-function: linear;
  }
  21.6622% {
    transform: translate(98.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  22.1675% {
    transform: translate(83.77px, 89.5px);
    animation-timing-function: linear;
  }
  22.3129% {
    transform: translate(83.77px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  22.7872% {
    transform: translate(223.4px, 276.14px);
    animation-timing-function: linear;
  }
  22.9181% {
    transform: translate(223.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  23.1362% {
    transform: translate(260.97px, 276.14px);
    animation-timing-function: linear;
  }
  23.1944% {
    transform: translate(260.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  23.6996% {
    transform: translate(92.95px, 89.5px);
    animation-timing-function: linear;
  }
  23.8450% {
    transform: translate(92.95px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  24.3193% {
    transform: translate(135.9px, 326.14px);
    animation-timing-function: linear;
  }
  24.4502% {
    transform: translate(135.9px, 326.14px);
    animation-timing-function: ease-in-out;
  }
  24.6683% {
    transform: translate(173.47px, 326.14px);
    animation-timing-function: linear;
  }
  24.7265% {
    transform: translate(173.47px, 326.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  25.2317% {
    transform: translate(102.13px, 89.5px);
    animation-timing-function: linear;
  }
  25.3771% {
    transform: translate(102.13px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  25.8515% {
    transform: translate(273.4px, 276.14px);
    animation-timing-function: linear;
  }
  25.9823% {
    transform: translate(273.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  26.2004% {
    transform: translate(310.97px, 276.14px);
    animation-timing-function: linear;
  }
  26.2586% {
    transform: translate(310.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  26.7638% {
    transform: translate(120.49px, 89.5px);
    animation-timing-function: linear;
  }
  26.9092% {
    transform: translate(120.49px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  27.3836% {
    transform: translate(260.9px, 301.14px);
    animation-timing-function: linear;
  }
  27.5144% {
    transform: translate(260.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  27.7325% {
    transform: translate(298.47px, 301.14px);
    animation-timing-function: linear;
  }
  27.7907% {
    transform: translate(298.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  28.2959% {
    transform: translate(129.67px, 89.5px);
    animation-timing-function: linear;
  }
  28.4413% {
    transform: translate(129.67px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  28.9157% {
    transform: translate(60.9px, 301.14px);
    animation-timing-function: linear;
  }
  29.0466% {
    transform: translate(60.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  29.2646% {
    transform: translate(98.47px, 301.14px);
    animation-timing-function: linear;
  }
  29.3228% {
    transform: translate(98.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  29.8280% {
    transform: translate(138.85px, 89.5px);
    animation-timing-function: linear;
  }
  29.9734% {
    transform: translate(138.85px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  30.4478% {
    transform: translate(148.4px, 276.14px);
    animation-timing-function: linear;
  }
  30.5787% {
    transform: translate(148.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  30.7968% {
    transform: translate(185.97px, 276.14px);
    animation-timing-function: linear;
  }
  30.8549% {
    transform: translate(185.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  31.3601% {
    transform: translate(148.03px, 89.5px);
    animation-timing-function: linear;
  }
  31.5056% {
    transform: translate(148.03px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  31.9799% {
    transform: translate(135.9px, 301.14px);
    animation-timing-function: linear;
  }
  32.1108% {
    transform: translate(135.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  32.3289% {
    transform: translate(173.47px, 301.14px);
    animation-timing-function: linear;
  }
  32.3870% {
    transform: translate(173.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  32.8923% {
    transform: translate(157.21px, 89.5px);
    animation-timing-function: linear;
  }
  33.0377% {
    transform: translate(157.21px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  33.5120% {
    transform: translate(248.4px, 276.14px);
    animation-timing-function: linear;
  }
  33.6429% {
    transform: translate(248.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  33.8610% {
    transform: translate(285.97px, 276.14px);
    animation-timing-function: linear;
  }
  33.9191% {
    transform: translate(285.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  34.4244% {
    transform: translate(166.39px, 89.5px);
    animation-timing-function: linear;
  }
  34.5698% {
    transform: translate(166.39px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  35.0441% {
    transform: translate(123.4px, 276.14px);
    animation-timing-function: linear;
  }
  35.1750% {
    transform: translate(123.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  35.3931% {
    transform: translate(160.97px, 276.14px);
    animation-timing-function: linear;
  }
  35.4513% {
    transform: translate(160.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  35.9565% {
    transform: translate(175.57px, 89.5px);
    animation-timing-function: linear;
  }
  36.1019% {
    transform: translate(175.57px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  36.5762% {
    transform: translate(235.9px, 326.14px);
    animation-timing-function: linear;
  }
  36.7071% {
    transform: translate(235.9px, 326.14px);
    animation-timing-function: ease-in-out;
  }
  36.9252% {
    transform: translate(273.47px, 326.14px);
    animation-timing-function: linear;
  }
  36.9834% {
    transform: translate(273.47px, 326.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  37.4886% {
    transform: translate(184.75px, 89.5px);
    animation-timing-function: linear;
  }
  37.6340% {
    transform: translate(184.75px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  38.1084% {
    transform: translate(273.4px, 276.14px);
    animation-timing-function: linear;
  }
  38.2392% {
    transform: translate(273.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  38.4573% {
    transform: translate(310.97px, 276.14px);
    animation-timing-function: linear;
  }
  38.5155% {
    transform: translate(310.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  39.0207% {
    transform: translate(74.59px, 121px);
    animation-timing-function: linear;
  }
  39.1661% {
    transform: translate(74.59px, 121px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  39.6405% {
    transform: translate(60.9px, 301.14px);
    animation-timing-function: linear;
  }
  39.7713% {
    transform: translate(60.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  39.9894% {
    transform: translate(98.47px, 301.14px);
    animation-timing-function: linear;
  }
  40.0476% {
    transform: translate(98.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  40.5528% {
    transform: translate(83.77px, 121px);
    animation-timing-function: linear;
  }
  40.6982% {
    transform: translate(83.77px, 121px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  41.1726% {
    transform: translate(123.4px, 276.14px);
    animation-timing-function: linear;
  }
  41.3035% {
    transform: translate(123.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  41.5215% {
    transform: translate(160.97px, 276.14px);
    animation-timing-function: linear;
  }
  41.5797% {
    transform: translate(160.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  42.0849% {
    transform: translate(92.95px, 121px);
    animation-timing-function: linear;
  }
  42.2303% {
    transform: translate(92.95px, 121px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  42.7047% {
    transform: translate(235.9px, 301.14px);
    animation-timing-function: linear;
  }
  42.8356% {
    transform: translate(235.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  43.0537% {
    transform: translate(273.47px, 301.14px);
    animation-timing-function: linear;
  }
  43.1118% {
    transform: translate(273.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  43.6170% {
    transform: translate(102.13px, 121px);
    animation-timing-function: linear;
  }
  43.7625% {
    transform: translate(102.13px, 121px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  44.2368% {
    transform: translate(260.9px, 301.14px);
    animation-timing-function: linear;
  }
  44.3677% {
    transform: translate(260.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  44.5858% {
    transform: translate(298.47px, 301.14px);
    animation-timing-function: linear;
  }
  44.6439% {
    transform: translate(298.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  45.1492% {
    transform: translate(111.31px, 121px);
    animation-timing-function: linear;
  }
  45.2946% {
    transform: translate(111.31px, 121px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  45.7689% {
    transform: translate(173.4px, 276.14px);
    animation-timing-function: linear;
  }
  45.8998% {
    transform: translate(173.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  46.1179% {
    transform: translate(210.97px, 276.14px);
    animation-timing-function: linear;
  }
  46.1760% {
    transform: translate(210.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  46.6813% {
    transform: translate(120.49px, 121px);
    animation-timing-function: linear;
  }
  46.8267% {
    transform: translate(120.49px, 121px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  47.3010% {
    transform: translate(160.9px, 326.14px);
    animation-timing-function: linear;
  }
  47.4319% {
    transform: translate(160.9px, 326.14px);
    animation-timing-function: ease-in-out;
  }
  47.6500% {
    transform: translate(198.47px, 326.14px);
    animation-timing-function: linear;
  }
  47.7082% {
    transform: translate(198.47px, 326.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  48.2134% {
    transform: translate(74.59px, 152.5px);
    animation-timing-function: linear;
  }
  48.3588% {
    transform: translate(74.59px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  48.8331% {
    transform: translate(248.4px, 276.14px);
    animation-timing-function: linear;
  }
  48.9640% {
    transform: translate(248.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  49.1821% {
    transform: translate(285.97px, 276.14px);
    animation-timing-function: linear;
  }
  49.2403% {
    transform: translate(285.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  49.7455% {
    transform: translate(83.77px, 152.5px);
    animation-timing-function: linear;
  }
  49.8909% {
    transform: translate(83.77px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  50.3653% {
    transform: translate(223.4px, 276.14px);
    animation-timing-function: linear;
  }
  50.4961% {
    transform: translate(223.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  50.7142% {
    transform: translate(260.97px, 276.14px);
    animation-timing-function: linear;
  }
  50.7724% {
    transform: translate(260.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  51.2776% {
    transform: translate(92.95px, 152.5px);
    animation-timing-function: linear;
  }
  51.4230% {
    transform: translate(92.95px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  51.8974% {
    transform: translate(135.9px, 326.14px);
    animation-timing-function: linear;
  }
  52.0282% {
    transform: translate(135.9px, 326.14px);
    animation-timing-function: ease-in-out;
  }
  52.2463% {
    transform: translate(173.47px, 326.14px);
    animation-timing-function: linear;
  }
  52.3045% {
    transform: translate(173.47px, 326.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  52.8097% {
    transform: translate(102.13px, 152.5px);
    animation-timing-function: linear;
  }
  52.9551% {
    transform: translate(102.13px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  53.4295% {
    transform: translate(98.4px, 276.14px);
    animation-timing-function: linear;
  }
  53.5603% {
    transform: translate(98.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  53.7784% {
    transform: translate(135.97px, 276.14px);
    animation-timing-function: linear;
  }
  53.8366% {
    transform: translate(135.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  54.3418% {
    transform: translate(111.31px, 152.5px);
    animation-timing-function: linear;
  }
  54.4872% {
    transform: translate(111.31px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  54.9616% {
    transform: translate(260.9px, 301.14px);
    animation-timing-function: linear;
  }
  55.0925% {
    transform: translate(260.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  55.3106% {
    transform: translate(298.47px, 301.14px);
    animation-timing-function: linear;
  }
  55.3687% {
    transform: translate(298.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  55.8739% {
    transform: translate(129.67px, 152.5px);
    animation-timing-function: linear;
  }
  56.0194% {
    transform: translate(129.67px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  56.4937% {
    transform: translate(248.4px, 276.14px);
    animation-timing-function: linear;
  }
  56.6246% {
    transform: translate(248.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  56.8427% {
    transform: translate(285.97px, 276.14px);
    animation-timing-function: linear;
  }
  56.9008% {
    transform: translate(285.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  57.4061% {
    transform: translate(138.85px, 152.5px);
    animation-timing-function: linear;
  }
  57.5515% {
    transform: translate(138.85px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  58.0258% {
    transform: translate(135.9px, 326.14px);
    animation-timing-function: linear;
  }
  58.1567% {
    transform: translate(135.9px, 326.14px);
    animation-timing-function: ease-in-out;
  }
  58.3748% {
    transform: translate(173.47px, 326.14px);
    animation-timing-function: linear;
  }
  58.4329% {
    transform: translate(173.47px, 326.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  58.9382% {
    transform: translate(148.03px, 152.5px);
    animation-timing-function: linear;
  }
  59.0836% {
    transform: translate(148.03px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  59.5579% {
    transform: translate(235.9px, 301.14px);
    animation-timing-function: linear;
  }
  59.6888% {
    transform: translate(235.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  59.9069% {
    transform: translate(273.47px, 301.14px);
    animation-timing-function: linear;
  }
  59.9651% {
    transform: translate(273.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  60.4703% {
    transform: translate(157.21px, 152.5px);
    animation-timing-function: linear;
  }
  60.6157% {
    transform: translate(157.21px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  61.0900% {
    transform: translate(85.9px, 301.14px);
    animation-timing-function: linear;
  }
  61.2209% {
    transform: translate(85.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  61.4390% {
    transform: translate(123.47px, 301.14px);
    animation-timing-function: linear;
  }
  61.4972% {
    transform: translate(123.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  62.0024% {
    transform: translate(175.57px, 152.5px);
    animation-timing-function: linear;
  }
  62.1478% {
    transform: translate(175.57px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  62.6222% {
    transform: translate(173.4px, 276.14px);
    animation-timing-function: linear;
  }
  62.7530% {
    transform: translate(173.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  62.9711% {
    transform: translate(210.97px, 276.14px);
    animation-timing-function: linear;
  }
  63.0293% {
    transform: translate(210.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  63.5345% {
    transform: translate(184.75px, 152.5px);
    animation-timing-function: linear;
  }
  63.6799% {
    transform: translate(184.75px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  64.1543% {
    transform: translate(85.9px, 301.14px);
    animation-timing-function: linear;
  }
  64.2851% {
    transform: translate(85.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  64.5032% {
    transform: translate(123.47px, 301.14px);
    animation-timing-function: linear;
  }
  64.5614% {
    transform: translate(123.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  65.0666% {
    transform: translate(193.93px, 152.5px);
    animation-timing-function: linear;
  }
  65.2120% {
    transform: translate(193.93px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  65.6864% {
    transform: translate(148.4px, 276.14px);
    animation-timing-function: linear;
  }
  65.8172% {
    transform: translate(148.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  66.0353% {
    transform: translate(185.97px, 276.14px);
    animation-timing-function: linear;
  }
  66.0935% {
    transform: translate(185.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  66.5987% {
    transform: translate(203.11px, 152.5px);
    animation-timing-function: linear;
  }
  66.7441% {
    transform: translate(203.11px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  67.2185% {
    transform: translate(98.4px, 276.14px);
    animation-timing-function: linear;
  }
  67.3494% {
    transform: translate(98.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  67.5675% {
    transform: translate(135.97px, 276.14px);
    animation-timing-function: linear;
  }
  67.6256% {
    transform: translate(135.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68.1308% {
    transform: translate(212.29px, 152.5px);
    animation-timing-function: linear;
  }
  68.2763% {
    transform: translate(212.29px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  68.7506% {
    transform: translate(235.9px, 326.14px);
    animation-timing-function: linear;
  }
  68.8815% {
    transform: translate(235.9px, 326.14px);
    animation-timing-function: ease-in-out;
  }
  69.0996% {
    transform: translate(273.47px, 326.14px);
    animation-timing-function: linear;
  }
  69.1577% {
    transform: translate(273.47px, 326.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  69.6629% {
    transform: translate(221.47px, 152.5px);
    animation-timing-function: linear;
  }
  69.8084% {
    transform: translate(221.47px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  70.2827% {
    transform: translate(148.4px, 276.14px);
    animation-timing-function: linear;
  }
  70.4136% {
    transform: translate(148.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  70.6317% {
    transform: translate(185.97px, 276.14px);
    animation-timing-function: linear;
  }
  70.6898% {
    transform: translate(185.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  71.1951% {
    transform: translate(74.59px, 184px);
    animation-timing-function: linear;
  }
  71.3405% {
    transform: translate(74.59px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  71.8148% {
    transform: translate(60.9px, 301.14px);
    animation-timing-function: linear;
  }
  71.9457% {
    transform: translate(60.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  72.1638% {
    transform: translate(98.47px, 301.14px);
    animation-timing-function: linear;
  }
  72.2219% {
    transform: translate(98.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  72.7272% {
    transform: translate(83.77px, 184px);
    animation-timing-function: linear;
  }
  72.8726% {
    transform: translate(83.77px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  73.3469% {
    transform: translate(235.9px, 326.14px);
    animation-timing-function: linear;
  }
  73.4778% {
    transform: translate(235.9px, 326.14px);
    animation-timing-function: ease-in-out;
  }
  73.6959% {
    transform: translate(273.47px, 326.14px);
    animation-timing-function: linear;
  }
  73.7541% {
    transform: translate(273.47px, 326.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  74.2593% {
    transform: translate(92.95px, 184px);
    animation-timing-function: linear;
  }
  74.4047% {
    transform: translate(92.95px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  74.8791% {
    transform: translate(98.4px, 276.14px);
    animation-timing-function: linear;
  }
  75.0099% {
    transform: translate(98.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  75.2280% {
    transform: translate(135.97px, 276.14px);
    animation-timing-function: linear;
  }
  75.2862% {
    transform: translate(135.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  75.7914% {
    transform: translate(102.13px, 184px);
    animation-timing-function: linear;
  }
  75.9368% {
    transform: translate(102.13px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  76.4112% {
    transform: translate(98.4px, 276.14px);
    animation-timing-function: linear;
  }
  76.5420% {
    transform: translate(98.4px, 276.14px);
    animation-timing-function: ease-in-out;
  }
  76.7601% {
    transform: translate(135.97px, 276.14px);
    animation-timing-function: linear;
  }
  76.8183% {
    transform: translate(135.97px, 276.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  77.3235% {
    transform: translate(111.31px, 184px);
    animation-timing-function: linear;
  }
  77.4689% {
    transform: translate(111.31px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  77.9433% {
    transform: translate(210.9px, 326.14px);
    animation-timing-function: linear;
  }
  78.0741% {
    transform: translate(210.9px, 326.14px);
    animation-timing-function: ease-in-out;
  }
  78.2922% {
    transform: translate(248.47px, 326.14px);
    animation-timing-function: linear;
  }
  78.3504% {
    transform: translate(248.47px, 326.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  78.8556% {
    transform: translate(120.49px, 184px);
    animation-timing-function: linear;
  }
  79.0010% {
    transform: translate(120.49px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  79.4754% {
    transform: translate(235.9px, 301.14px);
    animation-timing-function: linear;
  }
  79.6063% {
    transform: translate(235.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  79.8243% {
    transform: translate(273.47px, 301.14px);
    animation-timing-function: linear;
  }
  79.8825% {
    transform: translate(273.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  80.3877% {
    transform: translate(129.67px, 184px);
    animation-timing-function: linear;
  }
  80.5332% {
    transform: translate(129.67px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  81.0075% {
    transform: translate(60.9px, 301.14px);
    animation-timing-function: linear;
  }
  81.1384% {
    transform: translate(60.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  81.3565% {
    transform: translate(98.47px, 301.14px);
    animation-timing-function: linear;
  }
  81.4146% {
    transform: translate(98.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  81.9198% {
    transform: translate(74.59px, 215.5px);
    animation-timing-function: linear;
  }
  82.0653% {
    transform: translate(74.59px, 215.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  82.5396% {
    transform: translate(260.9px, 301.14px);
    animation-timing-function: linear;
  }
  82.6705% {
    transform: translate(260.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  82.8886% {
    transform: translate(298.47px, 301.14px);
    animation-timing-function: linear;
  }
  82.9467% {
    transform: translate(298.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  83.4520% {
    transform: translate(83.77px, 215.5px);
    animation-timing-function: linear;
  }
  83.5974% {
    transform: translate(83.77px, 215.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  84.0717% {
    transform: translate(235.9px, 326.14px);
    animation-timing-function: linear;
  }
  84.2026% {
    transform: translate(235.9px, 326.14px);
    animation-timing-function: ease-in-out;
  }
  84.4207% {
    transform: translate(273.47px, 326.14px);
    animation-timing-function: linear;
  }
  84.4788% {
    transform: translate(273.47px, 326.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  84.9841% {
    transform: translate(92.95px, 215.5px);
    animation-timing-function: linear;
  }
  85.1295% {
    transform: translate(92.95px, 215.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  85.6038% {
    transform: translate(60.9px, 301.14px);
    animation-timing-function: linear;
  }
  85.7347% {
    transform: translate(60.9px, 301.14px);
    animation-timing-function: ease-in-out;
  }
  85.9528% {
    transform: translate(98.47px, 301.14px);
    animation-timing-function: linear;
  }
  86.0110% {
    transform: translate(98.47px, 301.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  86.5162% {
    transform: translate(102.13px, 215.5px);
    animation-timing-function: linear;
  }
  86.6616% {
    transform: translate(102.13px, 215.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  87.1359% {
    transform: translate(235.9px, 326.14px);
    animation-timing-function: linear;
  }
  87.2668% {
    transform: translate(235.9px, 326.14px);
    animation-timing-function: ease-in-out;
  }
  87.4849% {
    transform: translate(273.47px, 326.14px);
    animation-timing-function: linear;
  }
  87.5431% {
    transform: translate(273.47px, 326.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  88.0483% {
    transform: translate(111.31px, 215.5px);
    animation-timing-function: linear;
  }
  88.1937% {
    transform: translate(111.31px, 215.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  91.8868% {
    transform: translate(111.31px, 215.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  92.7010% {
    transform: translate(317.2px, 329.5px);
    animation-timing-function: linear;
  }
  100.0000% {
    transform: translate(317.2px, 329.5px);
    animation-timing-function: linear;
  }
}
@keyframes cf {
  0%,
  100% {
    transform: scaleX(1);
  }
}
@keyframes gh0 {
  0%,
  1.4674% {
    opacity: 0;
  }
  1.4685%,
  2.2500% {
    opacity: 1;
  }
  2.2512%,
  100% {
    opacity: 0;
  }
}
@keyframes gh1 {
  0%,
  2.9995% {
    opacity: 0;
  }
  3.0006%,
  3.7821% {
    opacity: 1;
  }
  3.7833%,
  100% {
    opacity: 0;
  }
}
@keyframes gh2 {
  0%,
  4.5316% {
    opacity: 0;
  }
  4.5328%,
  5.3142% {
    opacity: 1;
  }
  5.3154%,
  100% {
    opacity: 0;
  }
}
@keyframes gh3 {
  0%,
  6.0637% {
    opacity: 0;
  }
  6.0649%,
  6.8463% {
    opacity: 1;
  }
  6.8475%,
  100% {
    opacity: 0;
  }
}
@keyframes gh4 {
  0%,
  7.5958% {
    opacity: 0;
  }
  7.5970%,
  8.3785% {
    opacity: 1;
  }
  8.3796%,
  100% {
    opacity: 0;
  }
}
@keyframes gh5 {
  0%,
  9.1279% {
    opacity: 0;
  }
  9.1291%,
  9.9106% {
    opacity: 1;
  }
  9.9117%,
  100% {
    opacity: 0;
  }
}
@keyframes gh6 {
  0%,
  10.6600% {
    opacity: 0;
  }
  10.6612%,
  11.4427% {
    opacity: 1;
  }
  11.4438%,
  100% {
    opacity: 0;
  }
}
@keyframes gh7 {
  0%,
  12.1922% {
    opacity: 0;
  }
  12.1933%,
  12.9748% {
    opacity: 1;
  }
  12.9760%,
  100% {
    opacity: 0;
  }
}
@keyframes gh8 {
  0%,
  13.7243% {
    opacity: 0;
  }
  13.7254%,
  14.5069% {
    opacity: 1;
  }
  14.5081%,
  100% {
    opacity: 0;
  }
}
@keyframes gh9 {
  0%,
  15.2564% {
    opacity: 0;
  }
  15.2575%,
  16.0390% {
    opacity: 1;
  }
  16.0402%,
  100% {
    opacity: 0;
  }
}
@keyframes gh10 {
  0%,
  16.7885% {
    opacity: 0;
  }
  16.7897%,
  17.5711% {
    opacity: 1;
  }
  17.5723%,
  100% {
    opacity: 0;
  }
}
@keyframes gh11 {
  0%,
  18.3206% {
    opacity: 0;
  }
  18.3218%,
  19.1032% {
    opacity: 1;
  }
  19.1044%,
  100% {
    opacity: 0;
  }
}
@keyframes gh12 {
  0%,
  19.8527% {
    opacity: 0;
  }
  19.8539%,
  20.6354% {
    opacity: 1;
  }
  20.6365%,
  100% {
    opacity: 0;
  }
}
@keyframes gh13 {
  0%,
  21.3848% {
    opacity: 0;
  }
  21.3860%,
  22.1675% {
    opacity: 1;
  }
  22.1686%,
  100% {
    opacity: 0;
  }
}
@keyframes gh14 {
  0%,
  22.9169% {
    opacity: 0;
  }
  22.9181%,
  23.6996% {
    opacity: 1;
  }
  23.7007%,
  100% {
    opacity: 0;
  }
}
@keyframes gh15 {
  0%,
  24.4491% {
    opacity: 0;
  }
  24.4502%,
  25.2317% {
    opacity: 1;
  }
  25.2329%,
  100% {
    opacity: 0;
  }
}
@keyframes gh16 {
  0%,
  25.9812% {
    opacity: 0;
  }
  25.9823%,
  26.7638% {
    opacity: 1;
  }
  26.7650%,
  100% {
    opacity: 0;
  }
}
@keyframes gh17 {
  0%,
  27.5133% {
    opacity: 0;
  }
  27.5144%,
  28.2959% {
    opacity: 1;
  }
  28.2971%,
  100% {
    opacity: 0;
  }
}
@keyframes gh18 {
  0%,
  29.0454% {
    opacity: 0;
  }
  29.0466%,
  29.8280% {
    opacity: 1;
  }
  29.8292%,
  100% {
    opacity: 0;
  }
}
@keyframes gh19 {
  0%,
  30.5775% {
    opacity: 0;
  }
  30.5787%,
  31.3601% {
    opacity: 1;
  }
  31.3613%,
  100% {
    opacity: 0;
  }
}
@keyframes gh20 {
  0%,
  32.1096% {
    opacity: 0;
  }
  32.1108%,
  32.8923% {
    opacity: 1;
  }
  32.8934%,
  100% {
    opacity: 0;
  }
}
@keyframes gh21 {
  0%,
  33.6417% {
    opacity: 0;
  }
  33.6429%,
  34.4244% {
    opacity: 1;
  }
  34.4255%,
  100% {
    opacity: 0;
  }
}
@keyframes gh22 {
  0%,
  35.1738% {
    opacity: 0;
  }
  35.1750%,
  35.9565% {
    opacity: 1;
  }
  35.9576%,
  100% {
    opacity: 0;
  }
}
@keyframes gh23 {
  0%,
  36.7060% {
    opacity: 0;
  }
  36.7071%,
  37.4886% {
    opacity: 1;
  }
  37.4898%,
  100% {
    opacity: 0;
  }
}
@keyframes gh24 {
  0%,
  38.2381% {
    opacity: 0;
  }
  38.2392%,
  39.0207% {
    opacity: 1;
  }
  39.0219%,
  100% {
    opacity: 0;
  }
}
@keyframes gh25 {
  0%,
  39.7702% {
    opacity: 0;
  }
  39.7713%,
  40.5528% {
    opacity: 1;
  }
  40.5540%,
  100% {
    opacity: 0;
  }
}
@keyframes gh26 {
  0%,
  41.3023% {
    opacity: 0;
  }
  41.3035%,
  42.0849% {
    opacity: 1;
  }
  42.0861%,
  100% {
    opacity: 0;
  }
}
@keyframes gh27 {
  0%,
  42.8344% {
    opacity: 0;
  }
  42.8356%,
  43.6170% {
    opacity: 1;
  }
  43.6182%,
  100% {
    opacity: 0;
  }
}
@keyframes gh28 {
  0%,
  44.3665% {
    opacity: 0;
  }
  44.3677%,
  45.1492% {
    opacity: 1;
  }
  45.1503%,
  100% {
    opacity: 0;
  }
}
@keyframes gh29 {
  0%,
  45.8986% {
    opacity: 0;
  }
  45.8998%,
  46.6813% {
    opacity: 1;
  }
  46.6824%,
  100% {
    opacity: 0;
  }
}
@keyframes gh30 {
  0%,
  47.4307% {
    opacity: 0;
  }
  47.4319%,
  48.2134% {
    opacity: 1;
  }
  48.2145%,
  100% {
    opacity: 0;
  }
}
@keyframes gh31 {
  0%,
  48.9628% {
    opacity: 0;
  }
  48.9640%,
  49.7455% {
    opacity: 1;
  }
  49.7467%,
  100% {
    opacity: 0;
  }
}
@keyframes gh32 {
  0%,
  50.4950% {
    opacity: 0;
  }
  50.4961%,
  51.2776% {
    opacity: 1;
  }
  51.2788%,
  100% {
    opacity: 0;
  }
}
@keyframes gh33 {
  0%,
  52.0271% {
    opacity: 0;
  }
  52.0282%,
  52.8097% {
    opacity: 1;
  }
  52.8109%,
  100% {
    opacity: 0;
  }
}
@keyframes gh34 {
  0%,
  53.5592% {
    opacity: 0;
  }
  53.5603%,
  54.3418% {
    opacity: 1;
  }
  54.3430%,
  100% {
    opacity: 0;
  }
}
@keyframes gh35 {
  0%,
  55.0913% {
    opacity: 0;
  }
  55.0925%,
  55.8739% {
    opacity: 1;
  }
  55.8751%,
  100% {
    opacity: 0;
  }
}
@keyframes gh36 {
  0%,
  56.6234% {
    opacity: 0;
  }
  56.6246%,
  57.4061% {
    opacity: 1;
  }
  57.4072%,
  100% {
    opacity: 0;
  }
}
@keyframes gh37 {
  0%,
  58.1555% {
    opacity: 0;
  }
  58.1567%,
  58.9382% {
    opacity: 1;
  }
  58.9393%,
  100% {
    opacity: 0;
  }
}
@keyframes gh38 {
  0%,
  59.6876% {
    opacity: 0;
  }
  59.6888%,
  60.4703% {
    opacity: 1;
  }
  60.4714%,
  100% {
    opacity: 0;
  }
}
@keyframes gh39 {
  0%,
  61.2197% {
    opacity: 0;
  }
  61.2209%,
  62.0024% {
    opacity: 1;
  }
  62.0036%,
  100% {
    opacity: 0;
  }
}
@keyframes gh40 {
  0%,
  62.7519% {
    opacity: 0;
  }
  62.7530%,
  63.5345% {
    opacity: 1;
  }
  63.5357%,
  100% {
    opacity: 0;
  }
}
@keyframes gh41 {
  0%,
  64.2840% {
    opacity: 0;
  }
  64.2851%,
  65.0666% {
    opacity: 1;
  }
  65.0678%,
  100% {
    opacity: 0;
  }
}
@keyframes gh42 {
  0%,
  65.8161% {
    opacity: 0;
  }
  65.8172%,
  66.5987% {
    opacity: 1;
  }
  66.5999%,
  100% {
    opacity: 0;
  }
}
@keyframes gh43 {
  0%,
  67.3482% {
    opacity: 0;
  }
  67.3494%,
  68.1308% {
    opacity: 1;
  }
  68.1320%,
  100% {
    opacity: 0;
  }
}
@keyframes gh44 {
  0%,
  68.8803% {
    opacity: 0;
  }
  68.8815%,
  69.6629% {
    opacity: 1;
  }
  69.6641%,
  100% {
    opacity: 0;
  }
}
@keyframes gh45 {
  0%,
  70.4124% {
    opacity: 0;
  }
  70.4136%,
  71.1951% {
    opacity: 1;
  }
  71.1962%,
  100% {
    opacity: 0;
  }
}
@keyframes gh46 {
  0%,
  71.9445% {
    opacity: 0;
  }
  71.9457%,
  72.7272% {
    opacity: 1;
  }
  72.7283%,
  100% {
    opacity: 0;
  }
}
@keyframes gh47 {
  0%,
  73.4766% {
    opacity: 0;
  }
  73.4778%,
  74.2593% {
    opacity: 1;
  }
  74.2604%,
  100% {
    opacity: 0;
  }
}
@keyframes gh48 {
  0%,
  75.0088% {
    opacity: 0;
  }
  75.0099%,
  75.7914% {
    opacity: 1;
  }
  75.7926%,
  100% {
    opacity: 0;
  }
}
@keyframes gh49 {
  0%,
  76.5409% {
    opacity: 0;
  }
  76.5420%,
  77.3235% {
    opacity: 1;
  }
  77.3247%,
  100% {
    opacity: 0;
  }
}
@keyframes gh50 {
  0%,
  78.0730% {
    opacity: 0;
  }
  78.0741%,
  78.8556% {
    opacity: 1;
  }
  78.8568%,
  100% {
    opacity: 0;
  }
}
@keyframes gh51 {
  0%,
  79.6051% {
    opacity: 0;
  }
  79.6063%,
  80.3877% {
    opacity: 1;
  }
  80.3889%,
  100% {
    opacity: 0;
  }
}
@keyframes gh52 {
  0%,
  81.1372% {
    opacity: 0;
  }
  81.1384%,
  81.9198% {
    opacity: 1;
  }
  81.9210%,
  100% {
    opacity: 0;
  }
}
@keyframes gh53 {
  0%,
  82.6693% {
    opacity: 0;
  }
  82.6705%,
  83.4520% {
    opacity: 1;
  }
  83.4531%,
  100% {
    opacity: 0;
  }
}
@keyframes gh54 {
  0%,
  84.2014% {
    opacity: 0;
  }
  84.2026%,
  84.9841% {
    opacity: 1;
  }
  84.9852%,
  100% {
    opacity: 0;
  }
}
@keyframes gh55 {
  0%,
  85.7335% {
    opacity: 0;
  }
  85.7347%,
  86.5162% {
    opacity: 1;
  }
  86.5173%,
  100% {
    opacity: 0;
  }
}
@keyframes gh56 {
  0%,
  87.2657% {
    opacity: 0;
  }
  87.2668%,
  88.0483% {
    opacity: 1;
  }
  88.0495%,
  100% {
    opacity: 0;
  }
}
@keyframes sh0 {
  0%,
  2.2488% {
    opacity: 0;
  }
  2.2500%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh1 {
  0%,
  3.7810% {
    opacity: 0;
  }
  3.7821%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh2 {
  0%,
  5.3131% {
    opacity: 0;
  }
  5.3142%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh3 {
  0%,
  6.8452% {
    opacity: 0;
  }
  6.8463%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh4 {
  0%,
  8.3773% {
    opacity: 0;
  }
  8.3785%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh5 {
  0%,
  9.9094% {
    opacity: 0;
  }
  9.9106%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh6 {
  0%,
  11.4415% {
    opacity: 0;
  }
  11.4427%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh7 {
  0%,
  12.9736% {
    opacity: 0;
  }
  12.9748%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh8 {
  0%,
  14.5057% {
    opacity: 0;
  }
  14.5069%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh9 {
  0%,
  16.0379% {
    opacity: 0;
  }
  16.0390%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh10 {
  0%,
  17.5700% {
    opacity: 0;
  }
  17.5711%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh11 {
  0%,
  19.1021% {
    opacity: 0;
  }
  19.1032%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh12 {
  0%,
  20.6342% {
    opacity: 0;
  }
  20.6354%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh13 {
  0%,
  22.1663% {
    opacity: 0;
  }
  22.1675%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh14 {
  0%,
  23.6984% {
    opacity: 0;
  }
  23.6996%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh15 {
  0%,
  25.2305% {
    opacity: 0;
  }
  25.2317%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh16 {
  0%,
  26.7626% {
    opacity: 0;
  }
  26.7638%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh17 {
  0%,
  28.2948% {
    opacity: 0;
  }
  28.2959%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh18 {
  0%,
  29.8269% {
    opacity: 0;
  }
  29.8280%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh19 {
  0%,
  31.3590% {
    opacity: 0;
  }
  31.3601%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh20 {
  0%,
  32.8911% {
    opacity: 0;
  }
  32.8923%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh21 {
  0%,
  34.4232% {
    opacity: 0;
  }
  34.4244%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh22 {
  0%,
  35.9553% {
    opacity: 0;
  }
  35.9565%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh23 {
  0%,
  37.4874% {
    opacity: 0;
  }
  37.4886%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh24 {
  0%,
  39.0195% {
    opacity: 0;
  }
  39.0207%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh25 {
  0%,
  40.5517% {
    opacity: 0;
  }
  40.5528%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh26 {
  0%,
  42.0838% {
    opacity: 0;
  }
  42.0849%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh27 {
  0%,
  43.6159% {
    opacity: 0;
  }
  43.6170%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh28 {
  0%,
  45.1480% {
    opacity: 0;
  }
  45.1492%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh29 {
  0%,
  46.6801% {
    opacity: 0;
  }
  46.6813%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh30 {
  0%,
  48.2122% {
    opacity: 0;
  }
  48.2134%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh31 {
  0%,
  49.7443% {
    opacity: 0;
  }
  49.7455%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh32 {
  0%,
  51.2764% {
    opacity: 0;
  }
  51.2776%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh33 {
  0%,
  52.8086% {
    opacity: 0;
  }
  52.8097%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh34 {
  0%,
  54.3407% {
    opacity: 0;
  }
  54.3418%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh35 {
  0%,
  55.8728% {
    opacity: 0;
  }
  55.8739%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh36 {
  0%,
  57.4049% {
    opacity: 0;
  }
  57.4061%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh37 {
  0%,
  58.9370% {
    opacity: 0;
  }
  58.9382%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh38 {
  0%,
  60.4691% {
    opacity: 0;
  }
  60.4703%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh39 {
  0%,
  62.0012% {
    opacity: 0;
  }
  62.0024%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh40 {
  0%,
  63.5333% {
    opacity: 0;
  }
  63.5345%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh41 {
  0%,
  65.0654% {
    opacity: 0;
  }
  65.0666%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh42 {
  0%,
  66.5976% {
    opacity: 0;
  }
  66.5987%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh43 {
  0%,
  68.1297% {
    opacity: 0;
  }
  68.1308%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh44 {
  0%,
  69.6618% {
    opacity: 0;
  }
  69.6629%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh45 {
  0%,
  71.1939% {
    opacity: 0;
  }
  71.1951%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh46 {
  0%,
  72.7260% {
    opacity: 0;
  }
  72.7272%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh47 {
  0%,
  74.2581% {
    opacity: 0;
  }
  74.2593%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh48 {
  0%,
  75.7902% {
    opacity: 0;
  }
  75.7914%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh49 {
  0%,
  77.3223% {
    opacity: 0;
  }
  77.3235%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh50 {
  0%,
  78.8545% {
    opacity: 0;
  }
  78.8556%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh51 {
  0%,
  80.3866% {
    opacity: 0;
  }
  80.3877%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh52 {
  0%,
  81.9187% {
    opacity: 0;
  }
  81.9198%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh53 {
  0%,
  83.4508% {
    opacity: 0;
  }
  83.4520%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh54 {
  0%,
  84.9829% {
    opacity: 0;
  }
  84.9841%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh55 {
  0%,
  86.5150% {
    opacity: 0;
  }
  86.5162%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes sh56 {
  0%,
  88.0471% {
    opacity: 0;
  }
  88.0483%,
  96.2196% {
    opacity: 1;
  }
  97.0920%,
  100% {
    opacity: 0;
  }
}
@keyframes tk_C {
  0.0000%% {
    opacity: 1;
  }
  1.4674% {
    opacity: 1;
  }
  1.4685% {
    opacity: 0.12;
  }
  2.5482% {
    opacity: 0.12;
  }
  2.7323% {
    opacity: 1;
  }
  24.4491% {
    opacity: 1;
  }
  24.4502% {
    opacity: 0.12;
  }
  25.5299% {
    opacity: 0.12;
  }
  25.7139% {
    opacity: 1;
  }
  52.0271% {
    opacity: 1;
  }
  52.0282% {
    opacity: 0.12;
  }
  53.1079% {
    opacity: 0.12;
  }
  53.2920% {
    opacity: 1;
  }
  58.1555% {
    opacity: 1;
  }
  58.1567% {
    opacity: 0.12;
  }
  59.2363% {
    opacity: 0.12;
  }
  59.4204% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_I {
  0.0000%% {
    opacity: 1;
  }
  2.9995% {
    opacity: 1;
  }
  3.0006% {
    opacity: 0.12;
  }
  4.0803% {
    opacity: 0.12;
  }
  4.2644% {
    opacity: 1;
  }
  18.3206% {
    opacity: 1;
  }
  18.3218% {
    opacity: 0.12;
  }
  19.4014% {
    opacity: 0.12;
  }
  19.5855% {
    opacity: 1;
  }
  22.9169% {
    opacity: 1;
  }
  22.9181% {
    opacity: 0.12;
  }
  23.9978% {
    opacity: 0.12;
  }
  24.1818% {
    opacity: 1;
  }
  50.4950% {
    opacity: 1;
  }
  50.4961% {
    opacity: 0.12;
  }
  51.5758% {
    opacity: 0.12;
  }
  51.7598% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_T {
  0.0000%% {
    opacity: 1;
  }
  4.5316% {
    opacity: 1;
  }
  4.5328% {
    opacity: 0.12;
  }
  5.6124% {
    opacity: 0.12;
  }
  5.7965% {
    opacity: 1;
  }
  30.5775% {
    opacity: 1;
  }
  30.5787% {
    opacity: 0.12;
  }
  31.6583% {
    opacity: 0.12;
  }
  31.8424% {
    opacity: 1;
  }
  65.8161% {
    opacity: 1;
  }
  65.8172% {
    opacity: 0.12;
  }
  66.8969% {
    opacity: 0.12;
  }
  67.0810% {
    opacity: 1;
  }
  70.4124% {
    opacity: 1;
  }
  70.4136% {
    opacity: 0.12;
  }
  71.4932% {
    opacity: 0.12;
  }
  71.6773% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_Y {
  0.0000%% {
    opacity: 1;
  }
  6.0637% {
    opacity: 1;
  }
  6.0649% {
    opacity: 0.12;
  }
  7.1445% {
    opacity: 0.12;
  }
  7.3286% {
    opacity: 1;
  }
  45.8986% {
    opacity: 1;
  }
  45.8998% {
    opacity: 0.12;
  }
  46.9794% {
    opacity: 0.12;
  }
  47.1635% {
    opacity: 1;
  }
  62.7519% {
    opacity: 1;
  }
  62.7530% {
    opacity: 0.12;
  }
  63.8327% {
    opacity: 0.12;
  }
  64.0167% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_P {
  0.0000%% {
    opacity: 1;
  }
  7.5958% {
    opacity: 1;
  }
  7.5970% {
    opacity: 0.12;
  }
  8.6766% {
    opacity: 0.12;
  }
  8.8607% {
    opacity: 1;
  }
  19.8527% {
    opacity: 1;
  }
  19.8539% {
    opacity: 0.12;
  }
  20.9335% {
    opacity: 0.12;
  }
  21.1176% {
    opacity: 1;
  }
  25.9812% {
    opacity: 1;
  }
  25.9823% {
    opacity: 0.12;
  }
  27.0620% {
    opacity: 0.12;
  }
  27.2461% {
    opacity: 1;
  }
  38.2381% {
    opacity: 1;
  }
  38.2392% {
    opacity: 0.12;
  }
  39.3189% {
    opacity: 0.12;
  }
  39.5030% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_U {
  0.0000%% {
    opacity: 1;
  }
  9.1279% {
    opacity: 1;
  }
  9.1291% {
    opacity: 0.12;
  }
  10.2088% {
    opacity: 0.12;
  }
  10.3928% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_L {
  0.0000%% {
    opacity: 1;
  }
  10.6600% {
    opacity: 1;
  }
  10.6612% {
    opacity: 0.12;
  }
  11.7409% {
    opacity: 0.12;
  }
  11.9249% {
    opacity: 1;
  }
  27.5133% {
    opacity: 1;
  }
  27.5144% {
    opacity: 0.12;
  }
  28.5941% {
    opacity: 0.12;
  }
  28.7782% {
    opacity: 1;
  }
  44.3665% {
    opacity: 1;
  }
  44.3677% {
    opacity: 0.12;
  }
  45.4473% {
    opacity: 0.12;
  }
  45.6314% {
    opacity: 1;
  }
  55.0913% {
    opacity: 1;
  }
  55.0925% {
    opacity: 0.12;
  }
  56.1721% {
    opacity: 0.12;
  }
  56.3562% {
    opacity: 1;
  }
  82.6693% {
    opacity: 1;
  }
  82.6705% {
    opacity: 0.12;
  }
  83.7501% {
    opacity: 0.12;
  }
  83.9342% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_S {
  0.0000%% {
    opacity: 1;
  }
  12.1922% {
    opacity: 1;
  }
  12.1933% {
    opacity: 0.12;
  }
  13.2730% {
    opacity: 0.12;
  }
  13.4570% {
    opacity: 1;
  }
  61.2197% {
    opacity: 1;
  }
  61.2209% {
    opacity: 0.12;
  }
  62.3006% {
    opacity: 0.12;
  }
  62.4846% {
    opacity: 1;
  }
  64.2840% {
    opacity: 1;
  }
  64.2851% {
    opacity: 0.12;
  }
  65.3648% {
    opacity: 0.12;
  }
  65.5489% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_E {
  0.0000%% {
    opacity: 1;
  }
  13.7243% {
    opacity: 1;
  }
  13.7254% {
    opacity: 0.12;
  }
  14.8051% {
    opacity: 0.12;
  }
  14.9892% {
    opacity: 1;
  }
  53.5592% {
    opacity: 1;
  }
  53.5603% {
    opacity: 0.12;
  }
  54.6400% {
    opacity: 0.12;
  }
  54.8241% {
    opacity: 1;
  }
  67.3482% {
    opacity: 1;
  }
  67.3494% {
    opacity: 0.12;
  }
  68.4290% {
    opacity: 0.12;
  }
  68.6131% {
    opacity: 1;
  }
  75.0088% {
    opacity: 1;
  }
  75.0099% {
    opacity: 0.12;
  }
  76.0896% {
    opacity: 0.12;
  }
  76.2736% {
    opacity: 1;
  }
  76.5409% {
    opacity: 1;
  }
  76.5420% {
    opacity: 0.12;
  }
  77.6217% {
    opacity: 0.12;
  }
  77.8058% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_Z {
  0.0000%% {
    opacity: 1;
  }
  15.2564% {
    opacity: 1;
  }
  15.2575% {
    opacity: 0.12;
  }
  16.3372% {
    opacity: 0.12;
  }
  16.5213% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_H {
  0.0000%% {
    opacity: 1;
  }
  16.7885% {
    opacity: 1;
  }
  16.7897% {
    opacity: 0.12;
  }
  17.8693% {
    opacity: 0.12;
  }
  18.0534% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_A {
  0.0000%% {
    opacity: 1;
  }
  21.3848% {
    opacity: 1;
  }
  21.3860% {
    opacity: 0.12;
  }
  22.4657% {
    opacity: 0.12;
  }
  22.6497% {
    opacity: 1;
  }
  29.0454% {
    opacity: 1;
  }
  29.0466% {
    opacity: 0.12;
  }
  30.1262% {
    opacity: 0.12;
  }
  30.3103% {
    opacity: 1;
  }
  39.7702% {
    opacity: 1;
  }
  39.7713% {
    opacity: 0.12;
  }
  40.8510% {
    opacity: 0.12;
  }
  41.0351% {
    opacity: 1;
  }
  71.9445% {
    opacity: 1;
  }
  71.9457% {
    opacity: 0.12;
  }
  73.0254% {
    opacity: 0.12;
  }
  73.2094% {
    opacity: 1;
  }
  81.1372% {
    opacity: 1;
  }
  81.1384% {
    opacity: 0.12;
  }
  82.2180% {
    opacity: 0.12;
  }
  82.4021% {
    opacity: 1;
  }
  85.7335% {
    opacity: 1;
  }
  85.7347% {
    opacity: 0.12;
  }
  86.8144% {
    opacity: 0.12;
  }
  86.9984% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_F {
  0.0000%% {
    opacity: 1;
  }
  32.1096% {
    opacity: 1;
  }
  32.1108% {
    opacity: 0.12;
  }
  33.1904% {
    opacity: 0.12;
  }
  33.3745% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_O {
  0.0000%% {
    opacity: 1;
  }
  33.6417% {
    opacity: 1;
  }
  33.6429% {
    opacity: 0.12;
  }
  34.7226% {
    opacity: 0.12;
  }
  34.9066% {
    opacity: 1;
  }
  48.9628% {
    opacity: 1;
  }
  48.9640% {
    opacity: 0.12;
  }
  50.0437% {
    opacity: 0.12;
  }
  50.2277% {
    opacity: 1;
  }
  56.6234% {
    opacity: 1;
  }
  56.6246% {
    opacity: 0.12;
  }
  57.7042% {
    opacity: 0.12;
  }
  57.8883% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_R {
  0.0000%% {
    opacity: 1;
  }
  35.1738% {
    opacity: 1;
  }
  35.1750% {
    opacity: 0.12;
  }
  36.2547% {
    opacity: 0.12;
  }
  36.4387% {
    opacity: 1;
  }
  41.3023% {
    opacity: 1;
  }
  41.3035% {
    opacity: 0.12;
  }
  42.3831% {
    opacity: 0.12;
  }
  42.5672% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_M {
  0.0000%% {
    opacity: 1;
  }
  36.7060% {
    opacity: 1;
  }
  36.7071% {
    opacity: 0.12;
  }
  37.7868% {
    opacity: 0.12;
  }
  37.9708% {
    opacity: 1;
  }
  68.8803% {
    opacity: 1;
  }
  68.8815% {
    opacity: 0.12;
  }
  69.9611% {
    opacity: 0.12;
  }
  70.1452% {
    opacity: 1;
  }
  73.4766% {
    opacity: 1;
  }
  73.4778% {
    opacity: 0.12;
  }
  74.5575% {
    opacity: 0.12;
  }
  74.7415% {
    opacity: 1;
  }
  84.2014% {
    opacity: 1;
  }
  84.2026% {
    opacity: 0.12;
  }
  85.2823% {
    opacity: 0.12;
  }
  85.4663% {
    opacity: 1;
  }
  87.2657% {
    opacity: 1;
  }
  87.2668% {
    opacity: 0.12;
  }
  88.3465% {
    opacity: 0.12;
  }
  88.5305% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_K {
  0.0000%% {
    opacity: 1;
  }
  42.8344% {
    opacity: 1;
  }
  42.8356% {
    opacity: 0.12;
  }
  43.9152% {
    opacity: 0.12;
  }
  44.0993% {
    opacity: 1;
  }
  59.6876% {
    opacity: 1;
  }
  59.6888% {
    opacity: 0.12;
  }
  60.7685% {
    opacity: 0.12;
  }
  60.9525% {
    opacity: 1;
  }
  79.6051% {
    opacity: 1;
  }
  79.6063% {
    opacity: 0.12;
  }
  80.6859% {
    opacity: 0.12;
  }
  80.8700% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_V {
  0.0000%% {
    opacity: 1;
  }
  47.4307% {
    opacity: 1;
  }
  47.4319% {
    opacity: 0.12;
  }
  48.5116% {
    opacity: 0.12;
  }
  48.6956% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_N {
  0.0000%% {
    opacity: 1;
  }
  78.0730% {
    opacity: 1;
  }
  78.0741% {
    opacity: 0.12;
  }
  79.1538% {
    opacity: 0.12;
  }
  79.3379% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.cbox .cat svg {
  filter: drop-shadow(1px 0 0 #151515) drop-shadow(-1px 0 0 #151515) drop-shadow(0 1px 0 #151515)
    drop-shadow(0 -1px 0 #151515);
}
.cbox .kb {
  z-index: 1;
}
.cbox .cat {
  z-index: 3;
}
.cbox .G {
  z-index: 4;
}
.cbox .tile[data-k="A"] {
  animation: tk_A 34.39s linear infinite;
}
.cbox .tile[data-k="L"] {
  animation: tk_L 34.39s linear infinite;
}
.cbox .tile[data-k="M"] {
  animation: tk_M 34.39s linear infinite;
}
.cbox .tile[data-k="C"] {
  animation: tk_C 34.39s linear infinite;
}
.cbox .tile[data-k="I"] {
  animation: tk_I 34.39s linear infinite;
}
.cbox .tile[data-k="T"] {
  animation: tk_T 34.39s linear infinite;
}
.cbox .tile[data-k="Y"] {
  animation: tk_Y 34.39s linear infinite;
}
.cbox .tile[data-k="P"] {
  animation: tk_P 34.39s linear infinite;
}
.cbox .tile[data-k="U"] {
  animation: tk_U 34.39s linear infinite;
}
.cbox .tile[data-k="S"] {
  animation: tk_S 34.39s linear infinite;
}
.cbox .tile[data-k="E"] {
  animation: tk_E 34.39s linear infinite;
}
.cbox .tile[data-k="F"] {
  animation: tk_F 34.39s linear infinite;
}
.cbox .tile[data-k="O"] {
  animation: tk_O 34.39s linear infinite;
}
.cbox .tile[data-k="R"] {
  animation: tk_R 34.39s linear infinite;
}
.cbox .tile[data-k="Z"] {
  animation: tk_Z 34.39s linear infinite;
}
.cbox .tile[data-k="H"] {
  animation: tk_H 34.39s linear infinite;
}
.cbox .tile[data-k="K"] {
  animation: tk_K 34.39s linear infinite;
}
.cbox .tile[data-k="N"] {
  animation: tk_N 34.39s linear infinite;
}
.cbox .tile {
  transition: none;
}
.cbox .cat svg {
  animation-duration: 0.34s;
}
.cbox .cat svg {
  animation-duration: 0.5s;
}
.cbox .G {
  filter: drop-shadow(0 1px 0 #151515);
}
.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

@keyframes gf {
  0.0000% {
    transform: translateX(0);
  }
  2.5686% {
    transform: translateX(0);
  }
  3.6742% {
    transform: translateX(0);
  }
  5.1046% {
    transform: translateX(0);
  }
  6.2120% {
    transform: translateX(0);
  }
  7.5507% {
    transform: translateX(0);
  }
  8.5536% {
    transform: translateX(0);
  }
  9.9051% {
    transform: translateX(0);
  }
  10.9241% {
    transform: translateX(0);
  }
  12.3870% {
    transform: translateX(0);
  }
  13.5144% {
    transform: translateX(0);
  }
  14.8636% {
    transform: translateX(0);
  }
  15.8799% {
    transform: translateX(0);
  }
  17.3333% {
    transform: translateX(0);
  }
  18.4572% {
    transform: translateX(0);
  }
  19.8419% {
    transform: translateX(0);
  }
  20.8545% {
    transform: translateX(0);
  }
  22.1835% {
    transform: translateX(0);
  }
  23.1421% {
    transform: translateX(0);
  }
  24.5913% {
    transform: translateX(0);
  }
  25.5993% {
    transform: translateX(0);
  }
  26.9697% {
    transform: translateX(0);
  }
  28.0142% {
    transform: translateX(0);
  }
  29.3779% {
    transform: translateX(0);
  }
  30.4239% {
    transform: translateX(0);
  }
  31.8527% {
    transform: translateX(0);
  }
  32.9802% {
    transform: translateX(0);
  }
  34.2115% {
    transform: translateX(0);
  }
  35.0878% {
    transform: translateX(0);
  }
  36.4020% {
    transform: translateX(0);
  }
  37.4051% {
    transform: translateX(0);
  }
  38.7023% {
    transform: translateX(0);
  }
  39.6606% {
    transform: translateX(0);
  }
  41.0299% {
    transform: translateX(0);
  }
  42.0725% {
    transform: translateX(0);
  }
  43.4267% {
    transform: translateX(0);
  }
  44.4647% {
    transform: translateX(0);
  }
  45.7283% {
    transform: translateX(0);
  }
  46.6145% {
    transform: translateX(0);
  }
  47.7896% {
    transform: translateX(0);
  }
  48.6230% {
    transform: translateX(0);
  }
  49.8540% {
    transform: translateX(0);
  }
  50.7306% {
    transform: translateX(0);
  }
  51.9716% {
    transform: translateX(0);
  }
  52.8963% {
    transform: translateX(0);
  }
  54.0867% {
    transform: translateX(0);
  }
  54.9098% {
    transform: translateX(0);
  }
  56.2180% {
    transform: translateX(0);
  }
  57.1919% {
    transform: translateX(0);
  }
  58.3778% {
    transform: translateX(0);
  }
  59.2438% {
    transform: translateX(0);
  }
  60.4053% {
    transform: translateX(0);
  }
  61.2146% {
    transform: translateX(0);
  }
  62.5771% {
    transform: translateX(0);
  }
  63.6254% {
    transform: translateX(0);
  }
  64.7299% {
    transform: translateX(0);
  }
  65.4966% {
    transform: translateX(0);
  }
  66.6009% {
    transform: translateX(0);
  }
  67.3616% {
    transform: translateX(0);
  }
  68.6470% {
    transform: translateX(0);
  }
  69.6129% {
    transform: translateX(0);
  }
  70.8780% {
    transform: translateX(0);
  }
  71.8315% {
    transform: translateX(0);
  }
  73.0329% {
    transform: translateX(0);
  }
  73.7798% {
    transform: translateX(0);
  }
  75.1353% {
    transform: translateX(0);
  }
  76.1866% {
    transform: translateX(0);
  }
  77.5044% {
    transform: translateX(0);
  }
  78.5141% {
    transform: translateX(0);
  }
  79.6167% {
    transform: translateX(0);
  }
  80.3567% {
    transform: translateX(0);
  }
  81.6422% {
    transform: translateX(0);
  }
  89.2545% {
    transform: translateX(0);
  }
}
.cbox .gw {
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  animation: gf 34.39s step-end infinite;
}

.cbox .cat svg {
  animation-duration: 0.3s;
}

.cbox .cat svg {
  animation-duration: 0.22s;
}

.gh .pill {
  font-size: 10px !important;
  padding: 1px 9px !important;
  box-shadow: 1.5px 1.5px 0 #111 !important;
}
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:860px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(16.7% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(50.0% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(83.3% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>
  <div
    style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:40px"
  >
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl" href="#">About</a><a class="nl on" href="#">Projects</a><a class="nl" href="#">Skills</a
      ><a class="nl" href="#">Certificates</a><a class="nl" href="#">Experience</a><a class="nl" href="#">Photography</a
      ><a class="nl" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" style="display:inline-flex;align-items:center;gap:8px"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        >Arabic</a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>

  <div style="text-align:center;position:relative">
    <span class="pill" style="font-size:11.5px;padding:5px 12px">Content</span>
    <svg
      aria-hidden="true"
      width="36"
      height="36"
      viewBox="0 0 24 24"
      style="position:absolute;left:760px;top:14px"
    >
      <path
        d="M4 2l15 9-6.5 1.5L9 19z"
        fill="#111"
        stroke="#111"
        stroke-width="1.6"
        stroke-linejoin="round"
      ></path>
    </svg>
  </div>
  <div
    class="w"
    style="position:relative;zoom:.75;max-width:700px;margin:60px auto 0;background:#151515;box-shadow:none;border-color:#151515"
  >
    <div class="wb" style="color:#fff;border-color:#fff"><span>– ×</span><span>•••</span></div>
    <div
      class="cbox"
      style="position:relative;margin:34px auto 130px;width:300px;border:1.5px solid #fff;padding:20px 32px;color:#fff;font:400 15px/2.1 Space Mono,monospace"
    >
      <i class="q" style="background:#fff;left:-6px;top:-6px"></i
      ><i class="q" style="background:#fff;right:-6px;top:-6px"></i
      ><i class="q" style="background:#fff;left:-6px;bottom:-6px"></i
      ><i class="q" style="background:#fff;right:-6px;bottom:-6px"></i>
      <div class="cr">
01&nbsp;&nbsp;<span class="L" style="animation-name:sh0">C</span><span class="L" style="animation-name:sh1">i</span><span class="L" style="animation-name:sh2">t</span><span class="L" style="animation-name:sh3">y</span> <span class="L" style="animation-name:sh4">P</span><span class="L" style="animation-name:sh5">u</span><span class="L" style="animation-name:sh6">l</span><span class="L" style="animation-name:sh7">s</span><span class="L" style="animation-name:sh8">e</span></div>
<div class="cr">
02&nbsp;&nbsp;<span class="L" style="animation-name:sh9">Z</span><span class="L" style="animation-name:sh10">h</span><span class="L" style="animation-name:sh11">i</span></div>
<div class="cr">
03&nbsp;&nbsp;<span class="L" style="animation-name:sh12">P</span><span class="L" style="animation-name:sh13">A</span><span class="L" style="animation-name:sh14">I</span><span class="L" style="animation-name:sh15">C</span> <span class="L" style="animation-name:sh16">P</span><span class="L" style="animation-name:sh17">l</span><span class="L" style="animation-name:sh18">a</span><span class="L" style="animation-name:sh19">t</span><span class="L" style="animation-name:sh20">f</span><span class="L" style="animation-name:sh21">o</span><span class="L" style="animation-name:sh22">r</span><span class="L" style="animation-name:sh23">m</span></div>
<div class="cr">
04&nbsp;&nbsp;<span class="L" style="animation-name:sh24">P</span><span class="L" style="animation-name:sh25">a</span><span class="L" style="animation-name:sh26">r</span><span class="L" style="animation-name:sh27">k</span><span class="L" style="animation-name:sh28">l</span><span class="L" style="animation-name:sh29">y</span></div>
<div class="cr">
05&nbsp;&nbsp;<span class="L" style="animation-name:sh30">V</span><span class="L" style="animation-name:sh31">o</span><span class="L" style="animation-name:sh32">i</span><span class="L" style="animation-name:sh33">c</span><span class="L" style="animation-name:sh34">e</span> <span class="L" style="animation-name:sh35">L</span><span class="L" style="animation-name:sh36">o</span><span class="L" style="animation-name:sh37">c</span><span class="L" style="animation-name:sh38">k</span> <span class="L" style="animation-name:sh39">S</span><span class="L" style="animation-name:sh40">y</span><span class="L" style="animation-name:sh41">s</span><span class="L" style="animation-name:sh42">t</span><span class="L" style="animation-name:sh43">e</span><span class="L" style="animation-name:sh44">m</span></div>
<div class="cr">
06&nbsp;&nbsp;<span class="L" style="animation-name:sh45">T</span><span class="L" style="animation-name:sh46">a</span><span class="L" style="animation-name:sh47">m</span><span class="L" style="animation-name:sh48">e</span><span class="L" style="animation-name:sh49">e</span><span class="L" style="animation-name:sh50">n</span><span class="L" style="animation-name:sh51">k</span></div>
<div class="cr">
07&nbsp;&nbsp;<span class="L" style="animation-name:sh52">A</span><span class="L" style="animation-name:sh53">l</span><span class="L" style="animation-name:sh54">m</span><span class="L" style="animation-name:sh55">a</span><span class="L" style="animation-name:sh56">m</span></div>
<div class="kb" style="left:50.8px;top:274.8px;width:262.4px;height:87.4px">
        <span class="tile" style="left:7.7px;top:7.7px" data-k="Q">Q</span
        ><span class="tile" style="left:32.7px;top:7.7px" data-k="W">W</span
        ><span class="tile" style="left:57.7px;top:7.7px" data-k="E">E</span
        ><span class="tile" style="left:82.7px;top:7.7px" data-k="R">R</span
        ><span class="tile" style="left:107.7px;top:7.7px" data-k="T">T</span
        ><span class="tile" style="left:132.7px;top:7.7px" data-k="Y">Y</span
        ><span class="tile" style="left:157.7px;top:7.7px" data-k="U">U</span
        ><span class="tile" style="left:182.7px;top:7.7px" data-k="I">I</span
        ><span class="tile" style="left:207.7px;top:7.7px" data-k="O">O</span
        ><span class="tile" style="left:232.7px;top:7.7px" data-k="P">P</span
        ><span class="tile" style="left:20.2px;top:32.7px" data-k="A">A</span
        ><span class="tile" style="left:45.2px;top:32.7px" data-k="S">S</span
        ><span class="tile" style="left:70.2px;top:32.7px" data-k="D">D</span
        ><span class="tile" style="left:95.2px;top:32.7px" data-k="F">F</span
        ><span class="tile" style="left:120.2px;top:32.7px" data-k="G">G</span
        ><span class="tile" style="left:145.2px;top:32.7px" data-k="H">H</span
        ><span class="tile" style="left:170.2px;top:32.7px" data-k="J">J</span
        ><span class="tile" style="left:195.2px;top:32.7px" data-k="K">K</span
        ><span class="tile" style="left:220.2px;top:32.7px" data-k="L">L</span
        ><span class="tile" style="left:45.2px;top:57.7px" data-k="Z">Z</span
        ><span class="tile" style="left:70.2px;top:57.7px" data-k="X">X</span
        ><span class="tile" style="left:95.2px;top:57.7px" data-k="C">C</span
        ><span class="tile" style="left:120.2px;top:57.7px" data-k="V">V</span
        ><span class="tile" style="left:145.2px;top:57.7px" data-k="B">B</span
        ><span class="tile" style="left:170.2px;top:57.7px" data-k="N">N</span
        ><span class="tile" style="left:195.2px;top:57.7px" data-k="M">M</span>
      </div>
      <div class="cat">
        <div class="cf">
          <svg viewBox="0 0 40 24" aria-hidden="true">
            <path
              d="M33 13C38 12 39 6 36 2"
              fill="none"
              stroke="#fff"
              stroke-width="2.4"
              stroke-linecap="round"
            />
            <rect x="10" y="8" width="24" height="11" rx="5.5" fill="#fff" />
            <rect x="12" y="17" width="3" height="6" rx="1.2" fill="#fff" />
            <rect x="19" y="17" width="3" height="6" rx="1.2" fill="#fff" />
            <rect x="26" y="17" width="3" height="6" rx="1.2" fill="#fff" />
            <rect x="31" y="17" width="3" height="6" rx="1.2" fill="#fff" />
            <circle cx="9" cy="11" r="6.6" fill="#fff" />
            <path d="M3.6 7L5 .8 9.5 5zM9 5L13.6 .8 14.8 7z" fill="#fff" />
            <circle cx="6.6" cy="10" r="1.1" fill="#151515" />
            <path d="M2.4 12.6h-2M2.8 14.2l-2 .8" stroke="#fff" stroke-width=".8" stroke-linecap="round" />
          </svg>
        </div>
        <div class="gw">
<span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh0">C</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh1">i</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh2">t</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh3">y</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh4">P</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh5">u</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh6">l</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh7">s</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh8">e</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh9">Z</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh10">h</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh11">i</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh12">P</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh13">A</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh14">I</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh15">C</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh16">P</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh17">l</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh18">a</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh19">t</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh20">f</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh21">o</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh22">r</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh23">m</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh24">P</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh25">a</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh26">r</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh27">k</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh28">l</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh29">y</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh30">V</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh31">o</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh32">i</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh33">c</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh34">e</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh35">L</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh36">o</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh37">c</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh38">k</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh39">S</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh40">y</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh41">s</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh42">t</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh43">e</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh44">m</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh45">T</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh46">a</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh47">m</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh48">e</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh49">e</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh50">n</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh51">k</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh52">A</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh53">l</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh54">m</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh55">a</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh56">m</span>
        </div>
      </div>
    </div>
  </div>
  <div class="w gh" style="max-width:400px;margin:24px auto 0;box-shadow:5px 5px 0 #111">
    <div class="wb"><span>– ×</span><span>•••</span></div>
    <div style="padding:8px 12px 10px">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <span
          style="width:24px;height:24px;border:1.5px solid #111;border-radius:6px;box-shadow:1.5px 1.5px 0 #111;display:grid;place-items:center;flex:none"
          ><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="#111">
            <path
              d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
            /></svg
        ></span>
        <div style="flex:1;min-width:150px">
          <div style="font:800 11px/1.2 Unbounded,sans-serif;letter-spacing:-.03em">GitHub</div>
          <p class="sm" style="font-size:8.5px;line-height:1.45;margin:2px 0 0">
            After finishing the code for these projects, my designs will be uploaded to GitHub and the link
            will be added to this portfolio.
          </p>
        </div>
        <span class="pill s">Coming soon</span>
      </div>
      <div style="display:flex;align-items:flex-start;margin-top:10px;padding:0 4px">
        <div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:56px;flex:none">
          <span class="nd done" style="width:11px;height:11px"
            ><svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="12"
              height="12"
              fill="none"
              stroke="#fff"
              stroke-width="3.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M5 12l5 5 9-10"></path></svg></span
          ><span class="sm" style="font-size:8px;line-height:1.25;text-align:center"
            ><b>Design</b><br />done</span
          >
        </div>
        <span class="sl" style="margin-top:7px"></span>
        <div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:56px;flex:none">
          <span class="nd pr" style="width:11px;height:11px"></span
          ><span class="sm" style="font-size:8px;line-height:1.25;text-align:center"
            ><b>Code</b><br />in progress</span
          >
        </div>
        <span class="fl" style="margin-top:7px"></span>
        <div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:56px;flex:none">
          <span class="nd so" style="width:11px;height:11px"></span
          ><span class="sm" style="font-size:8px;line-height:1.25;text-align:center"
            ><b>GitHub</b><br />soon</span
          >
        </div>
      </div>
    </div>
  </div>
</div>
`
  ),

  'B-Project': board(
    1440,
    2020,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
.ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 110px;
  z-index: 1;
  animation: fl 7s ease-in-out infinite;
}
.ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 30px;
  z-index: 3;
  animation: fc 7s ease-in-out -2s infinite;
}
.ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 110px;
  z-index: 1;
  animation: fr 7s ease-in-out -4s infinite;
}
@keyframes fl {
  0%,
  100% {
    transform: rotate(-9deg) translateY(0);
  }
  50% {
    transform: rotate(-9deg) translateY(-12px);
  }
}
@keyframes fc {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-14px);
  }
}
@keyframes fr {
  0%,
  100% {
    transform: rotate(9deg) translateY(0);
  }
  50% {
    transform: rotate(9deg) translateY(-12px);
  }
}
.ph3:hover {
  z-index: 5;
}
.ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 130px;
  z-index: 1;
  transform: rotate(-9deg);
  animation:
    upl 0.9s cubic-bezier(0.16, 1, 0.3, 1) backwards,
    fl 7s ease-in-out 0.9s infinite;
}
.ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 50px;
  z-index: 3;
  animation:
    upc 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.15s backwards,
    fc 7s ease-in-out 1.05s infinite;
}
.ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 130px;
  z-index: 1;
  transform: rotate(9deg);
  animation:
    upr 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.3s backwards,
    fr 7s ease-in-out 1.2s infinite;
}
@keyframes upl {
  from {
    opacity: 0;
    transform: rotate(-9deg) translateY(70px);
  }
}
@keyframes upc {
  from {
    opacity: 0;
    transform: translateY(70px);
  }
}
@keyframes upr {
  from {
    opacity: 0;
    transform: rotate(9deg) translateY(70px);
  }
}
.ph3:hover {
  z-index: 5;
}
.cap {
  position: absolute;
  bottom: 0;
  width: 190px;
  margin-left: -95px;
  text-align: center;
}
.ph3 {
  cursor: zoom-in;
  transition:
    scale 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    rotate 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.4s;
}
.ph3:hover {
  z-index: 9;
}
.ph3.c:hover {
  scale: 1.25;
}
.ph3.l:hover {
  scale: 1.5;
  rotate: 9deg;
}
.ph3.r:hover {
  scale: 1.5;
  rotate: -9deg;
}
.stg:has(.ph3:hover) .ph3:not(:hover) {
  opacity: 0.4;
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
svg[aria-hidden="true"][style*="absolute"][width="26"],
svg[aria-hidden="true"][style*="absolute"][width="22"],
svg[aria-hidden="true"][style*="absolute"][width="20"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="32"] {
  animation: nudge 3s ease-in-out infinite;
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-inline-end: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}
.stg,
.dev {
  zoom: 0.76;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.dev .pill.s, .stg .pill.s, .turn .pill.s, .turn button { font-size: 14.5px !important; }
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:1900px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(10.0% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(30.0% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(50.0% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      style="right:56px;top:calc(70.0% - 11px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(90.0% - 13px);animation-delay:-0.2s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>
  <div
    style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:40px"
  >
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl" href="#">About</a><a class="nl on" href="#">Projects</a><a class="nl" href="#">Skills</a
      ><a class="nl" href="#">Certificates</a><a class="nl" href="#">Experience</a><a class="nl" href="#">Photography</a
      ><a class="nl" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" style="display:inline-flex;align-items:center;gap:8px"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        >Arabic</a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>
  <div style="text-align:center"><span class="pill s">07 / 07 · Mobile Application</span></div>
  <div style="position:relative;max-width:1040px;width:100%;margin:56px auto 0">
    <div class="w dot" style="margin:0 40px;height:96px;box-shadow:none"></div>
    <h1 class="t" style="position:absolute;left:0;right:0;top:29px;text-align:center;font-size:38px;width:fit-content;margin:0 auto;background:#fff;padding:0 16px">
      Almam
    </h1>
  </div>
  <div class="w" style="max-width:520px;margin:56px auto 0;padding:12px 20px;box-shadow:4px 4px 0 #111">
    <p class="sm" style="text-align:center;font-size:11px;line-height:1.7">
      A mobile application concept designed to enhance the coffee shop experience through convenient ordering,
      branch discovery, and customer loyalty rewards.
    </p>
  </div>
  <div style="display:flex;justify-content:center;gap:18px;margin-top:40px">
    <span class="pill s">Status: In Progress</span
    ><span class="pill s">Role: Mobile development &amp; UI/UX</span>
  </div>
  <div class="stg" style="max-width:1100px;margin:90px auto 0;position:relative;height:790px">
    <div class="w dot" style="position:absolute;inset:80px 3% 70px;box-shadow:none"></div>
    <div
      style="position:absolute;left:50%;top:60px;width:560px;height:560px;margin-left:-280px;border:2px dashed #111;border-radius:50%"
    ></div>
    <img decoding="async" class="ph3 l" src="assets/almam-splash.png" alt="Almam screen 1" /><img decoding="async"
      class="ph3 c"
      src="assets/almam-home.png"
      alt="Almam screen 2"
    /><img decoding="async" class="ph3 r" src="assets/almam-menu.png" alt="Almam screen 3" /><span
      class="pill s cap"
      style="left:calc(50% + -285px)"
      >01 · Splash</span
    ><span class="pill s cap" style="left:calc(50% + 0px)">02 · Home</span
    ><span class="pill s cap" style="left:calc(50% + 285px)">03 · Menu &amp; community</span>
  </div>
  <div style="max-width:460px;margin:40px auto 0;display:grid;grid-template-columns:1fr;gap:16px">
    <div class="w" style="box-shadow:4px 4px 0 #111;padding:10px 14px">
      <div class="sm" style="font-weight:700;font-size:11.5px;line-height:1.6;margin-bottom:2px">
        Concept &amp; intended scope
      </div>
      <p class="sm" style="font-size:11.5px;line-height:1.6">
        Accounts · Branches · Menu · Orders · Loyalty (6 cups, 7th free)
      </p>
    </div>
  </div>
</div>
`
  ),

  'B-CityPulse': board(
    1440,
    1920,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes fl {
  0%,
  100% {
    transform: rotate(-9deg) translateY(0);
  }
  50% {
    transform: rotate(-9deg) translateY(-12px);
  }
}
@keyframes fc {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-14px);
  }
}
@keyframes fr {
  0%,
  100% {
    transform: rotate(9deg) translateY(0);
  }
  50% {
    transform: rotate(9deg) translateY(-12px);
  }
}
@keyframes upl {
  from {
    opacity: 0;
    transform: rotate(-9deg) translateY(70px);
  }
}
@keyframes upc {
  from {
    opacity: 0;
    transform: translateY(70px);
  }
}
@keyframes upr {
  from {
    opacity: 0;
    transform: rotate(9deg) translateY(70px);
  }
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
svg[aria-hidden="true"][style*="absolute"][width="26"],
svg[aria-hidden="true"][style*="absolute"][width="22"],
svg[aria-hidden="true"][style*="absolute"][width="20"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="32"] {
  animation: nudge 3s ease-in-out infinite;
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-inline-end: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}
.stg,
.dev {
  zoom: 0.76;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.scene {
  perspective: 1900px;
  perspective-origin: 50% 45%;
}
.ring {
  position: absolute;
  left: 50%;
  transform-style: preserve-3d;
  will-change: transform;
  animation: turn 30s linear infinite;
}
.it {
  position: absolute;
  transform-style: preserve-3d;
  transform: rotateY(var(--a)) translateZ(450px);
  animation: none;
}
.it figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  transform-style: flat;
  will-change: transform;
  animation: face 30s linear infinite;
  animation-delay: calc(var(--k) * -30s);
}
.ph3 {
  display: block;
  cursor: zoom-in;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.cap {
  position: static;
  transform: none;
  margin: 0;
  white-space: nowrap;
  animation: capfade 30s linear infinite !important;
  animation-delay: calc(var(--k) * -30s) !important;
}
@keyframes turn {
  from {
    transform: rotateY(0);
  }
  to {
    transform: rotateY(360deg);
  }
}
@keyframes face {
  from {
    transform: rotateY(0);
  }
  to {
    transform: rotateY(-360deg);
  }
}
@keyframes capfade {
  0%,
  100% {
    opacity: 1;
  }
  3%,
  97% {
    opacity: 1;
  }
  5%,
  95% {
    opacity: 0;
  }
}
@keyframes depth {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
  100% {
    opacity: 1;
  }
}

.scene {
  position: absolute;
  inset: 0;
}
.ring {
  top: 150px;
  width: 0;
  height: 0;
}
.it {
  left: -115px;
  top: 0;
  width: 230px;
}
.ph3 {
  width: 230px;
}
.cap {
  font-size: 11px;
}
.orbit {
  position: absolute;
  left: 50%;
  top: 540px;
  width: 640px;
  height: 200px;
  margin-left: -320px;
  border: 2px dashed #111;
  border-radius: 50%;
}

.scene {
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  outline: none;
}
.scene.dragging {
  cursor: grabbing;
}
.scene.live .ring,
.scene.live .it figure,
.scene.live .cap {
  animation: none !important;
}
.turn {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 70px;
  display: flex;
  justify-content: center;
  gap: 28px;
  z-index: 5;
}
.turn button {
  font: inherit;
  font-size: 20px;
  line-height: 1;
  padding: 6px 16px;
  cursor: pointer;
  background: #fff;
  color: #111;
}

.dev .pill.s, .stg .pill.s, .turn .pill.s, .turn button { font-size: 14.5px !important; }
.it .cap { visibility: hidden; }
.fcap {
  position: absolute !important;
  left: 50%;
  transform: translateX(-50%) !important;
  bottom: 118px;
  z-index: 4;
  animation: none !important;
  opacity: 1 !important;
  font-size: 14.5px !important;
}
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:1800px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(12.5% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(37.5% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(62.5% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      style="right:56px;top:calc(87.5% - 11px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>
  <div
    style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:40px"
  >
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl" href="#">About</a><a class="nl on" href="#">Projects</a><a class="nl" href="#">Skills</a
      ><a class="nl" href="#">Certificates</a><a class="nl" href="#">Experience</a><a class="nl" href="#">Photography</a
      ><a class="nl" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" style="display:inline-flex;align-items:center;gap:8px"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        >Arabic</a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>
  <div style="text-align:center"><span class="pill s">01 / 07 · Web / Data Visualization</span></div>
  <div style="position:relative;max-width:1040px;width:100%;margin:56px auto 0">
    <div class="w dot" style="margin:0 40px;height:96px;box-shadow:none"></div>
    <h1 class="t" style="position:absolute;left:0;right:0;top:29px;text-align:center;font-size:38px;width:fit-content;margin:0 auto;background:#fff;padding:0 16px">
      City Pulse
    </h1>
  </div>
  <div class="w" style="max-width:520px;margin:56px auto 0;padding:12px 20px;box-shadow:4px 4px 0 #111">
    <p class="sm" style="text-align:center;font-size:11px;line-height:1.7">
      An exploration of how satellite-derived indicators can help people understand urban change in Riyadh
      over time.
    </p>
  </div>
  <div style="display:flex;justify-content:center;gap:18px;margin-top:40px;flex-wrap:wrap">
    <span class="pill s">Status: Developed</span><span class="pill s">Event: NASA Space Apps Challenge</span
    ><span class="pill s">Result: 1st place locally · Qualified for the global nomination</span>
  </div>
  <div style="text-align:center;margin-top:30px">
    <a class="btn" href="https://citypulse-rosy.vercel.app/" target="_blank" rel="noopener noreferrer" style="font-size:15px;padding:14px 30px;box-shadow:5px 5px 0 #111">View project ↗</a>
  </div>
  <div class="stg" style="max-width:1100px;margin:90px auto 0;position:relative;height:900px">
    <div class="orbit"></div>
    <div class="scene">
      <div class="ring">
        <div class="it" style="--a:0deg;--k:0.0">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-explore.png" alt="City Pulse Explore screen" />
            <figcaption class="pill s cap">01 · Explore</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:33deg;--k:0.0909">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-compare.png" alt="City Pulse Compare screen" />
            <figcaption class="pill s cap">02 · Compare</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:65deg;--k:0.1818">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-epoch.png" alt="City Pulse Epoch picker screen" />
            <figcaption class="pill s cap">03 · Epochs</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:98deg;--k:0.2727">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-readout.png" alt="City Pulse Differential readout screen" />
            <figcaption class="pill s cap">04 · Readout</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:131deg;--k:0.3636">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-ndvi.png" alt="City Pulse NDVI readout screen" />
            <figcaption class="pill s cap">05 · NDVI</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:164deg;--k:0.4545">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-ai.png" alt="City Pulse Pulse AI screen" />
            <figcaption class="pill s cap">06 · Pulse AI</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:196deg;--k:0.5455">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-chat.png" alt="City Pulse Pulse AI chat screen" />
            <figcaption class="pill s cap">07 · AI chat</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:229deg;--k:0.6364">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-insights.png" alt="City Pulse Insights screen" />
            <figcaption class="pill s cap">08 · Insights</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:262deg;--k:0.7273">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-findings.png" alt="City Pulse Executive findings screen" />
            <figcaption class="pill s cap">09 · Findings</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:295deg;--k:0.8182">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-data.png" alt="City Pulse Data screen" />
            <figcaption class="pill s cap">10 · Data</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:327deg;--k:0.9091">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-settings.png" alt="City Pulse Settings screen" />
            <figcaption class="pill s cap">11 · Settings</figcaption>
          </figure>
        </div>
      </div>
      <div class="turn">
        <button class="pill s prev" type="button" aria-label="Previous screen">‹</button
        ><button class="pill s next" type="button" aria-label="Next screen">›</button>
      </div>
    </div>
  </div>
  <div style="max-width:620px;margin:40px auto 0;display:grid;grid-template-columns:1fr 1fr;gap:16px">
    <div class="w" style="box-shadow:4px 4px 0 #111;padding:10px 14px">
      <div class="sm" style="font-weight:700;font-size:11.5px;line-height:1.6;margin-bottom:2px">
        Screens shown
      </div>
      <p class="sm" style="font-size:11.5px;line-height:1.6">
        Explore · Compare split map (2013 vs 2025) · Epoch pickers · Differential readout · Multi-decadal
        trajectory · Executive findings · Data layers · Pulse AI chat · Settings
      </p>
    </div>
    <div class="w" style="box-shadow:4px 4px 0 #111;padding:10px 14px">
      <div class="sm" style="font-weight:700;font-size:11.5px;line-height:1.6;margin-bottom:2px">
        My contribution
      </div>
      <p class="sm" style="font-size:11.5px;line-height:1.6">
        UI design for all City Pulse screens and buttons, except Data, Explore and PULSE AI. NASA Space Apps team
        project.
      </p>
    </div>
  </div>
</div>
`
  ),

  'B-PAIC': board(
    1440,
    2200,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
.st {
  stroke-dasharray: 10 8;
  animation: steam 2.2s linear infinite;
}
.s2 {
  animation-delay: -0.7s;
}
.s3 {
  animation-delay: -1.4s;
}
@keyframes steam {
  to {
    stroke-dashoffset: -36;
  }
}
.mug svg {
  animation: sway 3s ease-in-out infinite;
  transform-origin: 50% 100%;
}
@keyframes sway {
  0%,
  100% {
    transform: skewX(-5deg);
  }
  50% {
    transform: skewX(5deg);
  }
}
.dv {
  transition:
    scale 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.4s;
  cursor: zoom-in;
}
.dv:hover {
  scale: 1.18;
  z-index: 9;
}
.dev:has(.dv:hover) .dv:not(:hover) {
  opacity: 0.45;
}
.lap {
  transform: rotate(3deg);
  animation: lapf 7s ease-in-out infinite;
}
@keyframes lapf {
  0%,
  100% {
    transform: rotate(3deg) translateY(0);
  }
  50% {
    transform: rotate(3deg) translateY(-12px);
  }
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
svg[aria-hidden="true"][style*="absolute"][width="26"],
svg[aria-hidden="true"][style*="absolute"][width="22"],
svg[aria-hidden="true"][style*="absolute"][width="20"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="32"] {
  animation: nudge 3s ease-in-out infinite;
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-inline-end: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}
.stg,
.dev {
  zoom: 0.76;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.dev .pill.s, .stg .pill.s, .turn .pill.s, .turn button { font-size: 14.5px !important; }
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:1800px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(12.5% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(37.5% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(62.5% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      style="right:56px;top:calc(87.5% - 11px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>
  <div
    style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:40px"
  >
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl" href="#">About</a><a class="nl on" href="#">Projects</a><a class="nl" href="#">Skills</a
      ><a class="nl" href="#">Certificates</a><a class="nl" href="#">Experience</a><a class="nl" href="#">Photography</a
      ><a class="nl" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" style="display:inline-flex;align-items:center;gap:8px"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        >Arabic</a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>
  <div style="text-align:center"><span class="pill s">03 / 07 · UI/UX Design</span></div>
  <div style="position:relative;max-width:1040px;width:100%;margin:56px auto 0">
    <div class="w dot" style="margin:0 40px;height:96px;box-shadow:none"></div>
    <h1 class="t" style="position:absolute;left:0;right:0;top:29px;text-align:center;font-size:38px;width:fit-content;margin:0 auto;background:#fff;padding:0 16px">PAIC</h1>
  </div>
  <div class="w" style="max-width:520px;margin:56px auto 0;padding:12px 20px;box-shadow:4px 4px 0 #111">
    <p class="sm" style="text-align:center;font-size:11px;line-height:1.7">
      A platform design project focused on organizing information and shaping a clear, intuitive digital
      experience.
    </p>
  </div>
  <div style="display:flex;justify-content:center;gap:18px;margin-top:40px">
    <span class="pill s">Status: Design Project</span><span class="pill s">Role: UI/UX design</span>
  </div>
  <div
    class="dev"
    style="max-width:1100px;margin:90px auto 0;position:relative;height:880px;animation:rise .9s cubic-bezier(.16,1,.3,1) backwards"
  >
    <div class="dv" style="position:absolute;left:0;top:0;width:700px;transform-origin:0 30%">
      <div
        style="border:2px solid #111;border-radius:24px;background:#fff;box-shadow:12px 12px 0 #111;padding:20px 20px 0"
      >
        <div style="border:2px solid #111;border-radius:10px;overflow:hidden;background:#0a0e1c">
          <img decoding="async"
            src="assets/paic-dark.jpg"
            alt="PAIC club website — dark mode"
            style="width:100%;height:auto;display:block"
          />
        </div>
        <div style="height:56px;display:flex;align-items:center;justify-content:center">
          <span style="width:14px;height:14px;border:2px solid #111;border-radius:50%"></span>
        </div>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 400 118"
        width="340"
        height="100"
        style="display:block;margin:-2px auto 0"
      >
        <path d="M165 0H235L252 80H148Z" transform="translate(8 8)" fill="#111"></path>
        <path d="M165 0H235L252 80H148Z" fill="#fff" stroke="#111" stroke-width="2"></path>
        <rect x="100" y="80" width="200" height="22" rx="11" transform="translate(8 8)" fill="#111"></rect>
        <rect
          x="100"
          y="80"
          width="200"
          height="22"
          rx="11"
          fill="#fff"
          stroke="#111"
          stroke-width="2"
        ></rect>
      </svg>
    </div>
    <div
      class="dv lap"
      style="position:absolute;right:0;top:300px;width:480px;z-index:2;transform-origin:100% 50%"
    >
      <div
        style="border:2px solid #111;border-radius:16px 16px 0 0;background:#fff;box-shadow:10px 10px 0 #111;padding:14px 14px 10px"
      >
        <div style="border:2px solid #111;border-radius:8px;overflow:hidden">
          <img decoding="async"
            src="assets/paic-light.jpg"
            alt="PAIC club website — light mode"
            style="width:100%;height:auto;display:block"
          />
        </div>
      </div>
      <div
        style="height:20px;width:112%;margin-left:-6%;border:2px solid #111;border-radius:0 0 22px 22px;background:#fff;box-shadow:10px 10px 0 #111;position:relative"
      >
        <span
          style="position:absolute;left:50%;top:-2px;margin-left:-50px;width:100px;height:8px;border:2px solid #111;border-top:0;border-radius:0 0 10px 10px;background:#fff"
        ></span>
      </div>
    </div>
    <div
      style="position:absolute;left:0;top:680px;width:700px;direction:ltr;display:flex;justify-content:center;align-items:flex-end;gap:40px"
    >
      <div
        class="mug"
        style="position:relative;width:54px;height:60px;border:2px solid #111;border-radius:6px 6px 16px 16px;background:#fff;box-shadow:5px 5px 0 #111"
      >
        <span
          style="position:absolute;right:-18px;top:12px;width:16px;height:26px;border:2px solid #111;border-left:0;border-radius:0 14px 14px 0"
        ></span
        ><svg
          aria-hidden="true"
          viewBox="0 0 40 30"
          width="40"
          height="30"
          style="position:absolute;left:6px;top:-34px"
        >
          <path
            class="st s1"
            d="M10 28c-6-8 6-10 0-18"
            fill="none"
            stroke="#111"
            stroke-width="2"
            stroke-linecap="round"
          ></path>
          <path
            class="st s2"
            d="M22 28c-6-8 6-10 0-18"
            fill="none"
            stroke="#111"
            stroke-width="2"
            stroke-linecap="round"
          ></path>
          <path
            class="st s3"
            d="M34 28c-6-8 6-10 0-18"
            fill="none"
            stroke="#111"
            stroke-width="2"
            stroke-linecap="round"
          ></path>
        </svg>
      </div>
      <div
        style="width:380px;height:66px;border:2px solid #111;border-radius:12px;background:#fff;box-shadow:8px 8px 0 #111;position:relative;overflow:hidden"
      >
        <div
          style="position:absolute;inset:8px 10px 24px;border:2px solid #111;border-radius:6px;background:repeating-linear-gradient(90deg,transparent 0 26px,#111 26px 28px),repeating-linear-gradient(0deg,transparent 0 14px,#111 14px 16px)"
        ></div>
        <div
          style="position:absolute;left:25%;right:25%;bottom:6px;height:12px;border:2px solid #111;border-radius:6px"
        ></div>
      </div>
      <div
        style="width:44px;height:66px;border:2px solid #111;border-radius:22px;background:#fff;box-shadow:5px 5px 0 #111;position:relative"
      >
        <span style="position:absolute;left:50%;top:0;height:26px;border-left:2px solid #111"></span>
      </div>
    </div>
    <span class="pill s" style="position:absolute;left:280px;top:820px">Dark mode</span
    ><span class="pill s" style="position: absolute; right: 219px; top: 819px">Light mode</span>
  </div>
  <div style="max-width:620px;margin:40px auto 0;display:grid;grid-template-columns:1fr 1fr;gap:16px">
    <div class="w" style="box-shadow:4px 4px 0 #111;padding:10px 14px">
      <div class="sm" style="font-weight:700;font-size:11.5px;line-height:1.6;margin-bottom:2px">
        Screens shown
      </div>
      <p class="sm" style="font-size:11.5px;line-height:1.6">
        Home hero · Navigation · Footer · Dark &amp; light themes
      </p>
    </div>
    <div class="w" style="box-shadow:4px 4px 0 #111;padding:10px 14px">
      <div class="sm" style="font-weight:700;font-size:11.5px;line-height:1.6;margin-bottom:2px">
        My contribution
      </div>
      <p class="sm" style="font-size:11.5px;line-height:1.6">
        UI/UX design, visual organization, and leading a design session.
      </p>
    </div>
  </div>
</div>
`
  ),

  'B-Zhi': board(
    1440,
    1920,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
.ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 110px;
  z-index: 1;
  animation: fl 7s ease-in-out infinite;
}
.ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 30px;
  z-index: 3;
  animation: fc 7s ease-in-out -2s infinite;
}
.ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 110px;
  z-index: 1;
  animation: fr 7s ease-in-out -4s infinite;
}
@keyframes fl {
  0%,
  100% {
    transform: rotate(-9deg) translateY(0);
  }
  50% {
    transform: rotate(-9deg) translateY(-12px);
  }
}
@keyframes fc {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-14px);
  }
}
@keyframes fr {
  0%,
  100% {
    transform: rotate(9deg) translateY(0);
  }
  50% {
    transform: rotate(9deg) translateY(-12px);
  }
}
.ph3:hover {
  z-index: 5;
}
.ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 130px;
  z-index: 1;
  transform: rotate(-9deg);
  animation:
    upl 0.9s cubic-bezier(0.16, 1, 0.3, 1) backwards,
    fl 7s ease-in-out 0.9s infinite;
}
.ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 50px;
  z-index: 3;
  animation:
    upc 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.15s backwards,
    fc 7s ease-in-out 1.05s infinite;
}
.ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 130px;
  z-index: 1;
  transform: rotate(9deg);
  animation:
    upr 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.3s backwards,
    fr 7s ease-in-out 1.2s infinite;
}
@keyframes upl {
  from {
    opacity: 0;
    transform: rotate(-9deg) translateY(70px);
  }
}
@keyframes upc {
  from {
    opacity: 0;
    transform: translateY(70px);
  }
}
@keyframes upr {
  from {
    opacity: 0;
    transform: rotate(9deg) translateY(70px);
  }
}
.ph3:hover {
  z-index: 5;
}
.cap {
  position: absolute;
  bottom: 0;
  width: 190px;
  margin-left: -95px;
  text-align: center;
}
.ph3 {
  cursor: zoom-in;
  transition:
    scale 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    rotate 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.4s;
}
.ph3:hover {
  z-index: 9;
}
.ph3.c:hover {
  scale: 1.25;
}
.ph3.l:hover {
  scale: 1.5;
  rotate: 9deg;
}
.ph3.r:hover {
  scale: 1.5;
  rotate: -9deg;
}
.stg:has(.ph3:hover) .ph3:not(:hover) {
  opacity: 0.4;
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
svg[aria-hidden="true"][style*="absolute"][width="26"],
svg[aria-hidden="true"][style*="absolute"][width="22"],
svg[aria-hidden="true"][style*="absolute"][width="20"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="32"] {
  animation: nudge 3s ease-in-out infinite;
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}
.stg,
.dev {
  zoom: 0.76;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.dev .pill.s, .stg .pill.s, .turn .pill.s, .turn button { font-size: 14.5px !important; }
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:1800px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(12.5% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(37.5% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(62.5% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      style="right:56px;top:calc(87.5% - 11px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>
  <div
    style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:40px"
  >
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl" href="#">About</a><a class="nl on" href="#">Projects</a><a class="nl" href="#">Skills</a
      ><a class="nl" href="#">Certificates</a><a class="nl" href="#">Experience</a><a class="nl" href="#">Photography</a
      ><a class="nl" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" style="display:inline-flex;align-items:center;gap:8px"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        >Arabic</a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>
  <div style="text-align:center"><span class="pill s">02 / 07 · UI/UX Design</span></div>
  <div style="position:relative;max-width:1040px;width:100%;margin:56px auto 0">
    <div class="w dot" style="margin:0 40px;height:96px;box-shadow:none"></div>
    <h1 class="t" style="position:absolute;left:0;right:0;top:29px;text-align:center;font-size:38px;width:fit-content;margin:0 auto;background:#fff;padding:0 16px">Zhi</h1>
  </div>
  <div class="w" style="max-width:520px;margin:56px auto 0;padding:12px 20px;box-shadow:4px 4px 0 #111">
    <p class="sm" style="text-align:center;font-size:11px;line-height:1.7">
      A coffee application design project focused on a warm visual identity and an intuitive mobile
      experience.
    </p>
  </div>
  <div style="display:flex;justify-content:center;gap:18px;margin-top:40px">
    <span class="pill s">Status: Design Project</span
    ><span class="pill s">Role: UI/UX design &amp; interface exploration</span>
  </div>
  <div class="stg" style="max-width:1100px;margin:90px auto 0;position:relative;height:790px">
    <div class="w dot" style="position:absolute;inset:80px 3% 70px;box-shadow:none"></div>
    <div
      style="position:absolute;left:50%;top:60px;width:560px;height:560px;margin-left:-280px;border:2px dashed #111;border-radius:50%"
    ></div>
    <img decoding="async" class="ph3 l" src="assets/zhi-splash.png" alt="Zhi screen 1" /><img decoding="async"
      class="ph3 c"
      src="assets/zhi-home.png"
      alt="Zhi screen 2"
    /><img decoding="async" class="ph3 r" src="assets/zhi-arrivals.png" alt="Zhi screen 3" /><span
      class="pill s cap"
      style="left:calc(50% + -285px)"
      >01 · Splash</span
    ><span class="pill s cap" style="left:calc(50% + 0px)">02 · Home</span
    ><span class="pill s cap" style="left:calc(50% + 285px)">03 · New Arrivals</span>
  </div>
  <div style="max-width:620px;margin:40px auto 0;display:grid;grid-template-columns:1fr 1fr;gap:16px">
    <div class="w" style="box-shadow:4px 4px 0 #111;padding:10px 14px">
      <div class="sm" style="font-weight:700;font-size:11.5px;line-height:1.6;margin-bottom:2px">
        Screens shown
      </div>
      <p class="sm" style="font-size:11.5px;line-height:1.6">Splash · Home banner · New Arrivals</p>
    </div>
    <div class="w" style="box-shadow:4px 4px 0 #111;padding:10px 14px">
      <div class="sm" style="font-weight:700;font-size:11.5px;line-height:1.6;margin-bottom:2px">
        Project type
      </div>
      <p class="sm" style="font-size:11.5px;line-height:1.6">UI/UX design only — not a coded app</p>
    </div>
  </div>
</div>
`
  ),

  'B-Parkly': board(
    1440,
    1920,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
.ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 110px;
  z-index: 1;
  animation: fl 7s ease-in-out infinite;
}
.ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 30px;
  z-index: 3;
  animation: fc 7s ease-in-out -2s infinite;
}
.ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 110px;
  z-index: 1;
  animation: fr 7s ease-in-out -4s infinite;
}
@keyframes fl {
  0%,
  100% {
    transform: rotate(-9deg) translateY(0);
  }
  50% {
    transform: rotate(-9deg) translateY(-12px);
  }
}
@keyframes fc {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-14px);
  }
}
@keyframes fr {
  0%,
  100% {
    transform: rotate(9deg) translateY(0);
  }
  50% {
    transform: rotate(9deg) translateY(-12px);
  }
}
.ph3:hover {
  z-index: 5;
}
.ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 130px;
  z-index: 1;
  transform: rotate(-9deg);
  animation:
    upl 0.9s cubic-bezier(0.16, 1, 0.3, 1) backwards,
    fl 7s ease-in-out 0.9s infinite;
}
.ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 50px;
  z-index: 3;
  animation:
    upc 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.15s backwards,
    fc 7s ease-in-out 1.05s infinite;
}
.ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 130px;
  z-index: 1;
  transform: rotate(9deg);
  animation:
    upr 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.3s backwards,
    fr 7s ease-in-out 1.2s infinite;
}
@keyframes upl {
  from {
    opacity: 0;
    transform: rotate(-9deg) translateY(70px);
  }
}
@keyframes upc {
  from {
    opacity: 0;
    transform: translateY(70px);
  }
}
@keyframes upr {
  from {
    opacity: 0;
    transform: rotate(9deg) translateY(70px);
  }
}
.ph3:hover {
  z-index: 5;
}
.cap {
  position: absolute;
  bottom: 0;
  width: 190px;
  margin-left: -95px;
  text-align: center;
}
.ph3 {
  cursor: zoom-in;
  transition:
    scale 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    rotate 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.4s;
}
.ph3:hover {
  z-index: 9;
}
.ph3.c:hover {
  scale: 1.25;
}
.ph3.l:hover {
  scale: 1.5;
  rotate: 9deg;
}
.ph3.r:hover {
  scale: 1.5;
  rotate: -9deg;
}
.stg:has(.ph3:hover) .ph3:not(:hover) {
  opacity: 0.4;
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
svg[aria-hidden="true"][style*="absolute"][width="26"],
svg[aria-hidden="true"][style*="absolute"][width="22"],
svg[aria-hidden="true"][style*="absolute"][width="20"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="32"] {
  animation: nudge 3s ease-in-out infinite;
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}
.stg,
.dev {
  zoom: 0.76;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.dev .pill.s, .stg .pill.s, .turn .pill.s, .turn button { font-size: 14.5px !important; }
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:1800px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(12.5% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(37.5% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(62.5% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      style="right:56px;top:calc(87.5% - 11px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>
  <div
    style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:40px"
  >
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl" href="#">About</a><a class="nl on" href="#">Projects</a><a class="nl" href="#">Skills</a
      ><a class="nl" href="#">Certificates</a><a class="nl" href="#">Experience</a><a class="nl" href="#">Photography</a
      ><a class="nl" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" style="display:inline-flex;align-items:center;gap:8px"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        >Arabic</a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>
  <div style="text-align:center"><span class="pill s">04 / 07 · Web Application</span></div>
  <div style="position:relative;max-width:1040px;width:100%;margin:56px auto 0">
    <div class="w dot" style="margin:0 40px;height:96px;box-shadow:none"></div>
    <h1 class="t" style="position:absolute;left:0;right:0;top:29px;text-align:center;font-size:38px;width:fit-content;margin:0 auto;background:#fff;padding:0 16px">Parkly</h1>
  </div>
  <div class="w" style="max-width:520px;margin:56px auto 0;padding:12px 20px;box-shadow:4px 4px 0 #111">
    <p class="sm" style="text-align:center;font-size:11px;line-height:1.7">
      A smart parking locator web app: save your exact parking pin, floor and notes, then walk straight back to your car. Built solo for the Namakkin AI hackathon using an AI agent.
    </p>
  </div>
  <div style="display:flex;justify-content:center;gap:18px;margin-top:40px">
    <span class="pill s">Status: Under development</span
    ><span class="pill s">Event: Namakkin AI Hackathon</span
    ><span class="pill s">Role: Solo — built with an AI agent</span>
  </div>
  <div class="stg" style="max-width:1100px;margin:90px auto 0;position:relative;height:790px">
    <div class="w dot" style="position:absolute;inset:80px 3% 70px;box-shadow:none"></div>
    <div
      style="position:absolute;left:50%;top:60px;width:560px;height:560px;margin-left:-280px;border:2px dashed #111;border-radius:50%"
    ></div>
    <img decoding="async" class="ph3 l" src="assets/parkly-welcome.png" alt="Parkly screen 1 — Welcome" /><img decoding="async"
      class="ph3 c"
      src="assets/parkly-save.png"
      alt="Parkly screen 2 — Save parking"
    /><img decoding="async" class="ph3 r" src="assets/parkly-saved.png" alt="Parkly screen 3 — Saved on map" /><span
      class="pill s cap"
      style="left:calc(50% + -285px)"
      >01 · Welcome</span
    ><span class="pill s cap" style="left:calc(50% + 0px)">02 · Save parking</span
    ><span class="pill s cap" style="left:calc(50% + 285px)">03 · Saved on map</span>
  </div>
  <div style="max-width:620px;margin:40px auto 0;display:grid;grid-template-columns:1fr 1fr;gap:16px">
    <div class="w" style="box-shadow:4px 4px 0 #111;padding:10px 14px">
      <div class="sm" style="font-weight:700;font-size:11.5px;line-height:1.6;margin-bottom:2px">
        Screens shown
      </div>
      <p class="sm" style="font-size:11.5px;line-height:1.6">Welcome · Save parking · Saved on map</p>
    </div>
    <div class="w" style="box-shadow:4px 4px 0 #111;padding:10px 14px">
      <div class="sm" style="font-weight:700;font-size:11.5px;line-height:1.6;margin-bottom:2px">
        Stack
      </div>
      <p class="sm" style="font-size:11.5px;line-height:1.6">AI agent · Claude · Lovable · React · Leaflet</p>
    </div>
  </div>
  <div style="text-align:center;margin-top:36px">
    <a class="btn" href="https://parkly-one-pi.vercel.app/car" target="_blank" rel="noopener noreferrer" style="font-size:15px;padding:14px 30px;box-shadow:5px 5px 0 #111">View project ↗</a>
  </div>
</div>
`
  ),


  'B-VoiceLock': board(
    1440,
    2500,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
.ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 110px;
  z-index: 1;
  animation: fl 7s ease-in-out infinite;
}
.ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 30px;
  z-index: 3;
  animation: fc 7s ease-in-out -2s infinite;
}
.ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 110px;
  z-index: 1;
  animation: fr 7s ease-in-out -4s infinite;
}
@keyframes fl {
  0%,
  100% {
    transform: rotate(-9deg) translateY(0);
  }
  50% {
    transform: rotate(-9deg) translateY(-12px);
  }
}
@keyframes fc {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-14px);
  }
}
@keyframes fr {
  0%,
  100% {
    transform: rotate(9deg) translateY(0);
  }
  50% {
    transform: rotate(9deg) translateY(-12px);
  }
}
.ph3:hover {
  z-index: 5;
}
.ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 130px;
  z-index: 1;
  transform: rotate(-9deg);
  animation:
    upl 0.9s cubic-bezier(0.16, 1, 0.3, 1) backwards,
    fl 7s ease-in-out 0.9s infinite;
}
.ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 50px;
  z-index: 3;
  animation:
    upc 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.15s backwards,
    fc 7s ease-in-out 1.05s infinite;
}
.ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 130px;
  z-index: 1;
  transform: rotate(9deg);
  animation:
    upr 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.3s backwards,
    fr 7s ease-in-out 1.2s infinite;
}
@keyframes upl {
  from {
    opacity: 0;
    transform: rotate(-9deg) translateY(70px);
  }
}
@keyframes upc {
  from {
    opacity: 0;
    transform: translateY(70px);
  }
}
@keyframes upr {
  from {
    opacity: 0;
    transform: rotate(9deg) translateY(70px);
  }
}
.ph3:hover {
  z-index: 5;
}
.cap {
  position: absolute;
  bottom: 0;
  width: 190px;
  margin-left: -95px;
  text-align: center;
}
.ph3 {
  cursor: zoom-in;
  transition:
    scale 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    rotate 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.4s;
}
.ph3:hover {
  z-index: 9;
}
.ph3.c:hover {
  scale: 1.25;
}
.ph3.l:hover {
  scale: 1.5;
  rotate: 9deg;
}
.ph3.r:hover {
  scale: 1.5;
  rotate: -9deg;
}
.stg:has(.ph3:hover) .ph3:not(:hover) {
  opacity: 0.4;
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
svg[aria-hidden="true"][style*="absolute"][width="26"],
svg[aria-hidden="true"][style*="absolute"][width="22"],
svg[aria-hidden="true"][style*="absolute"][width="20"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="32"] {
  animation: nudge 3s ease-in-out infinite;
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}
.stg,
.dev {
  zoom: 0.76;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.dev .pill.s, .stg .pill.s, .turn .pill.s, .turn button { font-size: 14.5px !important; }
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:1800px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(12.5% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(37.5% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(62.5% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      style="right:56px;top:calc(87.5% - 11px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>
  <div
    style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:40px"
  >
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl" href="#">About</a><a class="nl on" href="#">Projects</a><a class="nl" href="#">Skills</a
      ><a class="nl" href="#">Certificates</a><a class="nl" href="#">Experience</a><a class="nl" href="#">Photography</a
      ><a class="nl" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" style="display:inline-flex;align-items:center;gap:8px"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        >Arabic</a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>
  <div style="text-align:center"><span class="pill s">05 / 07 · Embedded / IoT</span></div>
  <div style="position:relative;max-width:1040px;width:100%;margin:56px auto 0">
    <div class="w dot" style="margin:0 40px;height:96px;box-shadow:none"></div>
    <h1 class="t" style="position:absolute;left:0;right:0;top:29px;text-align:center;font-size:34px;width:fit-content;margin:0 auto;background:#fff;padding:0 16px">Voice Lock System</h1>
  </div>
  <div class="w" style="max-width:520px;margin:56px auto 0;padding:12px 20px;box-shadow:4px 4px 0 #111">
    <p class="sm" style="text-align:center;font-size:11px;line-height:1.7">
      A voice-controlled smart door lock: a voice recognition sensor and an Arduino send commands over UART to an ESP32, which drives a 12V electric lock through an L298N driver.
    </p>
  </div>
  <div class="stg" style="max-width:1100px;margin:80px auto 0;position:relative;padding:20px 28px 30px;box-sizing:border-box">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:44px 40px;align-items:start">
      <div>
        <div class="w" style="padding:10px;box-shadow:5px 5px 0 #111;background:#fff;height:300px;display:flex;align-items:center;justify-content:center"><img decoding="async" src="assets/voicelock-voice-sensor.jpg" alt="Voice Lock System image 1 — Voice sensor with Arduino" style="display:block;max-width:100%;max-height:100%;width:auto;height:auto" /></div>
        <span class="pill s" style="display:inline-block;margin-top:18px;animation:none!important;opacity:1!important">01 · Voice sensor</span>
        <p class="sm exp" style="font-size:15px;line-height:1.65;margin-top:12px">Elechouse Voice Recognition V3 wired to the Arduino over UART (TX–RX); serial link and baud rate checked before voice training.</p>
      </div>
      <div>
        <div class="w" style="padding:10px;box-shadow:5px 5px 0 #111;background:#fff;height:300px;display:flex;align-items:center;justify-content:center"><img decoding="async" src="assets/voicelock-uart-link.jpg" alt="Voice Lock System image 2 — UART between Arduino and ESP32" style="display:block;max-width:100%;max-height:100%;width:auto;height:auto" /></div>
        <span class="pill s" style="display:inline-block;margin-top:18px;animation:none!important;opacity:1!important">02 · UART link</span>
        <p class="sm exp" style="font-size:15px;line-height:1.65;margin-top:12px">A second UART channel (SoftwareSerial, pins 10 and 11) lets the Arduino send o / f commands to the ESP32 for open/close and notifications.</p>
      </div>
      <div>
        <div class="w" style="padding:10px;box-shadow:5px 5px 0 #111;background:#fff;height:300px;display:flex;align-items:center;justify-content:center"><img decoding="async" src="assets/voicelock-lock-driver.jpg" alt="Voice Lock System image 3 — Electric lock, L298N and ESP32" style="display:block;max-width:100%;max-height:100%;width:auto;height:auto" /></div>
        <span class="pill s" style="display:inline-block;margin-top:18px;animation:none!important;opacity:1!important">03 · Lock driver</span>
        <p class="sm exp" style="font-size:15px;line-height:1.65;margin-top:12px">An L298N driver lets the ESP32 control the 12V electric door lock with low-power signals instead of powering it directly.</p>
      </div>
      <div>
        <div class="w" style="padding:10px;box-shadow:5px 5px 0 #111;background:#fff;height:300px;display:flex;align-items:center;justify-content:center"><img decoding="async" src="assets/voicelock-full-system.jpg" alt="Voice Lock System image 4 — All hardware combined" style="display:block;max-width:100%;max-height:100%;width:auto;height:auto" /></div>
        <span class="pill s" style="display:inline-block;margin-top:18px;animation:none!important;opacity:1!important">04 · Full system</span>
        <p class="sm exp" style="font-size:15px;line-height:1.65;margin-top:12px">All modules (voice sensor, Arduino, ESP32, L298N driver, lock, push button and power supplies) combined into one working smart lock.</p>
      </div>
    </div>
  </div>
  <div style="max-width:620px;margin:40px auto 0;display:grid;grid-template-columns:1fr 1fr;gap:16px">
    <div class="w" style="box-shadow:4px 4px 0 #111;padding:10px 14px">
      <div class="sm" style="font-weight:700;font-size:11.5px;line-height:1.6;margin-bottom:2px">
        Hardware
      </div>
      <p class="sm" style="font-size:11.5px;line-height:1.6">Arduino Nano · ESP32 · Voice Recognition V3 · L298N · 12V electric lock</p>
    </div>
    <div class="w" style="box-shadow:4px 4px 0 #111;padding:10px 14px">
      <div class="sm" style="font-weight:700;font-size:11.5px;line-height:1.6;margin-bottom:2px">
        Protocol
      </div>
      <p class="sm" style="font-size:11.5px;line-height:1.6">UART (SoftwareSerial, pins 10 and 11)</p>
    </div>
  </div>
  
</div>
`
  ),


  'B-Tameenk': board(
    1440,
    2200,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
.st {
  stroke-dasharray: 10 8;
  animation: steam 2.2s linear infinite;
}
.s2 {
  animation-delay: -0.7s;
}
.s3 {
  animation-delay: -1.4s;
}
@keyframes steam {
  to {
    stroke-dashoffset: -36;
  }
}
.mug svg {
  animation: sway 3s ease-in-out infinite;
  transform-origin: 50% 100%;
}
@keyframes sway {
  0%,
  100% {
    transform: skewX(-5deg);
  }
  50% {
    transform: skewX(5deg);
  }
}
.dv {
  transition:
    scale 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.4s;
  cursor: zoom-in;
}
.dv:hover {
  scale: 1.18;
  z-index: 9;
}
.dev:has(.dv:hover) .dv:not(:hover) {
  opacity: 0.45;
}
.lap {
  transform: rotate(3deg);
  animation: lapf 7s ease-in-out infinite;
}
@keyframes lapf {
  0%,
  100% {
    transform: rotate(3deg) translateY(0);
  }
  50% {
    transform: rotate(3deg) translateY(-12px);
  }
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
svg[aria-hidden="true"][style*="absolute"][width="26"],
svg[aria-hidden="true"][style*="absolute"][width="22"],
svg[aria-hidden="true"][style*="absolute"][width="20"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="32"] {
  animation: nudge 3s ease-in-out infinite;
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-inline-end: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}
.stg,
.dev {
  zoom: 0.76;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}
.ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 110px;
  z-index: 1;
  animation: fl 7s ease-in-out infinite;
}
.ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 30px;
  z-index: 3;
  animation: fc 7s ease-in-out -2s infinite;
}
.ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 110px;
  z-index: 1;
  animation: fr 7s ease-in-out -4s infinite;
}
@keyframes fl {
  0%,
  100% {
    transform: rotate(-9deg) translateY(0);
  }
  50% {
    transform: rotate(-9deg) translateY(-12px);
  }
}
@keyframes fc {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-14px);
  }
}
@keyframes fr {
  0%,
  100% {
    transform: rotate(9deg) translateY(0);
  }
  50% {
    transform: rotate(9deg) translateY(-12px);
  }
}
.ph3:hover {
  z-index: 5;
}
.ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 130px;
  z-index: 1;
  transform: rotate(-9deg);
  animation:
    upl 0.9s cubic-bezier(0.16, 1, 0.3, 1) backwards,
    fl 7s ease-in-out 0.9s infinite;
}
.ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 50px;
  z-index: 3;
  animation:
    upc 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.15s backwards,
    fc 7s ease-in-out 1.05s infinite;
}
.ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 130px;
  z-index: 1;
  transform: rotate(9deg);
  animation:
    upr 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.3s backwards,
    fr 7s ease-in-out 1.2s infinite;
}
@keyframes upl {
  from {
    opacity: 0;
    transform: rotate(-9deg) translateY(70px);
  }
}
@keyframes upc {
  from {
    opacity: 0;
    transform: translateY(70px);
  }
}
@keyframes upr {
  from {
    opacity: 0;
    transform: rotate(9deg) translateY(70px);
  }
}
.ph3:hover {
  z-index: 5;
}
.cap {
  position: absolute;
  bottom: 0;
  width: 190px;
  margin-left: -95px;
  text-align: center;
}
.ph3 {
  cursor: zoom-in;
  transition:
    scale 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    rotate 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.4s;
}
.ph3:hover {
  z-index: 9;
}
.ph3.c:hover {
  scale: 1.25;
}
.ph3.l:hover {
  scale: 1.5;
  rotate: 9deg;
}
.ph3.r:hover {
  scale: 1.5;
  rotate: -9deg;
}
.stg:has(.ph3:hover) .ph3:not(:hover) {
  opacity: 0.4;
}

.dev .pill.s, .stg .pill.s, .turn .pill.s, .turn button { font-size: 14.5px !important; }
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:2640px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(12.5% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(37.5% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(62.5% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      style="right:56px;top:calc(87.5% - 11px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>
  <div
    style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:40px"
  >
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl" href="#">About</a><a class="nl on" href="#">Projects</a><a class="nl" href="#">Skills</a
      ><a class="nl" href="#">Certificates</a><a class="nl" href="#">Experience</a><a class="nl" href="#">Photography</a
      ><a class="nl" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" style="display:inline-flex;align-items:center;gap:8px"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        >Arabic</a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>
  <div style="text-align:center"><span class="pill s">06 / 07 · UI/UX Design</span></div>
  <div style="position:relative;max-width:1040px;width:100%;margin:56px auto 0">
    <div class="w dot" style="margin:0 40px;height:96px;box-shadow:none"></div>
    <h1 class="t" style="position:absolute;left:0;right:0;top:29px;text-align:center;font-size:38px;width:fit-content;margin:0 auto;background:#fff;padding:0 16px">Tameenk</h1>
  </div>
  <div class="w" style="max-width:520px;margin:56px auto 0;padding:12px 20px;box-shadow:4px 4px 0 #111">
    <p class="sm" style="text-align:center;font-size:11px;line-height:1.7">
      An insurance hackathon project: a web platform that gathers insurance offers in one place and helps
      people compare them clearly, supported by a chatbot named Sanad.
    </p>
  </div>
  <div style="display:flex;justify-content:center;gap:18px;margin-top:40px">
    <span class="pill s">Status: In Progress</span><span class="pill s">Event: Insurance Hackathon</span
    >
  </div>
  <div
    class="dev"
    style="max-width:1100px;margin:90px auto 0;position:relative;height:880px;animation:rise .9s cubic-bezier(.16,1,.3,1) backwards"
  >
    <div class="dv" style="position:absolute;left:0;top:0;width:700px;transform-origin:0 30%">
      <div
        style="border:2px solid #111;border-radius:24px;background:#fff;box-shadow:12px 12px 0 #111;padding:20px 20px 0"
      >
        <div style="border:2px solid #111;border-radius:10px;overflow:hidden;background:#fff">
          <img decoding="async"
            src="assets/tameenk-web-home.jpg"
            alt="Tameenk desktop screen 1 — Home"
            style="width:100%;height:auto;display:block"
          />
        </div>
        <div style="height:56px;display:flex;align-items:center;justify-content:center">
          <span style="width:14px;height:14px;border:2px solid #111;border-radius:50%"></span>
        </div>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 400 118"
        width="340"
        height="100"
        style="display:block;margin:-2px auto 0"
      >
        <path d="M165 0H235L252 80H148Z" transform="translate(8 8)" fill="#111"></path>
        <path d="M165 0H235L252 80H148Z" fill="#fff" stroke="#111" stroke-width="2"></path>
        <rect x="100" y="80" width="200" height="22" rx="11" transform="translate(8 8)" fill="#111"></rect>
        <rect
          x="100"
          y="80"
          width="200"
          height="22"
          rx="11"
          fill="#fff"
          stroke="#111"
          stroke-width="2"
        ></rect>
      </svg>
    </div>
    <div
      class="dv lap"
      style="position:absolute;right:0;top:300px;width:480px;z-index:2;transform-origin:100% 50%"
    >
      <div
        style="border:2px solid #111;border-radius:16px 16px 0 0;background:#fff;box-shadow:10px 10px 0 #111;padding:14px 14px 10px"
      >
        <div style="border:2px solid #111;border-radius:8px;overflow:hidden">
          <img decoding="async"
            src="assets/tameenk-web-compare.jpg"
            alt="Tameenk desktop screen 2 — Compare offers"
            style="width:100%;height:auto;display:block"
          />
        </div>
      </div>
      <div
        style="height:20px;width:112%;margin-left:-6%;border:2px solid #111;border-radius:0 0 22px 22px;background:#fff;box-shadow:10px 10px 0 #111;position:relative"
      >
        <span
          style="position:absolute;left:50%;top:-2px;margin-left:-50px;width:100px;height:8px;border:2px solid #111;border-top:0;border-radius:0 0 10px 10px;background:#fff"
        ></span>
      </div>
    </div>
    <div
      style="position:absolute;left:0;top:680px;width:700px;direction:ltr;display:flex;justify-content:center;align-items:flex-end;gap:40px"
    >
      <div
        class="mug"
        style="position:relative;width:54px;height:60px;border:2px solid #111;border-radius:6px 6px 16px 16px;background:#fff;box-shadow:5px 5px 0 #111"
      >
        <span
          style="position:absolute;right:-18px;top:12px;width:16px;height:26px;border:2px solid #111;border-left:0;border-radius:0 14px 14px 0"
        ></span
        ><svg
          aria-hidden="true"
          viewBox="0 0 40 30"
          width="40"
          height="30"
          style="position:absolute;left:6px;top:-34px"
        >
          <path
            class="st s1"
            d="M10 28c-6-8 6-10 0-18"
            fill="none"
            stroke="#111"
            stroke-width="2"
            stroke-linecap="round"
          ></path>
          <path
            class="st s2"
            d="M22 28c-6-8 6-10 0-18"
            fill="none"
            stroke="#111"
            stroke-width="2"
            stroke-linecap="round"
          ></path>
          <path
            class="st s3"
            d="M34 28c-6-8 6-10 0-18"
            fill="none"
            stroke="#111"
            stroke-width="2"
            stroke-linecap="round"
          ></path>
        </svg>
      </div>
      <div
        style="width:380px;height:66px;border:2px solid #111;border-radius:12px;background:#fff;box-shadow:8px 8px 0 #111;position:relative;overflow:hidden"
      >
        <div
          style="position:absolute;inset:8px 10px 24px;border:2px solid #111;border-radius:6px;background:repeating-linear-gradient(90deg,transparent 0 26px,#111 26px 28px),repeating-linear-gradient(0deg,transparent 0 14px,#111 14px 16px)"
        ></div>
        <div
          style="position:absolute;left:25%;right:25%;bottom:6px;height:12px;border:2px solid #111;border-radius:6px"
        ></div>
      </div>
      <div
        style="width:44px;height:66px;border:2px solid #111;border-radius:22px;background:#fff;box-shadow:5px 5px 0 #111;position:relative"
      >
        <span style="position:absolute;left:50%;top:0;height:26px;border-left:2px solid #111"></span>
      </div>
    </div>
    <span class="pill s" style="position:absolute;left:280px;top:820px">Home</span
    ><span class="pill s" style="position: absolute; right: 219px; top: 819px">Compare offers</span>
  </div>
  <div class="stg" style="max-width:1100px;margin:90px auto 0;position:relative;height:790px">
    <div class="w dot" style="position:absolute;inset:80px 3% 70px;box-shadow:none"></div>
    <div
      style="position:absolute;left:50%;top:60px;width:560px;height:560px;margin-left:-280px;border:2px dashed #111;border-radius:50%"
    ></div>
    <img decoding="async" class="ph3 l" src="assets/tameenk-app-home.png" alt="Tameenk mobile screen 1 — Home" /><img decoding="async"
      class="ph3 c"
      src="assets/tameenk-app-details.png"
      alt="Tameenk mobile screen 2 — Your details"
    /><img decoding="async" class="ph3 r" src="assets/tameenk-app-offers.png" alt="Tameenk mobile screen 3 — Offers" /><span
      class="pill s cap"
      style="left:calc(50% + -285px)"
      >01 · Home</span
    ><span class="pill s cap" style="left:calc(50% + 0px)">02 · Your details</span
    ><span class="pill s cap" style="left:calc(50% + 285px)">03 · Offers</span>
  </div>
  <div style="max-width:620px;margin:40px auto 0;display:grid;grid-template-columns:1fr 1fr;gap:16px">
    <div class="w" style="box-shadow:4px 4px 0 #111;padding:10px 14px">
      <div class="sm" style="font-weight:700;font-size:11.5px;line-height:1.6;margin-bottom:2px">
        Screens shown
      </div>
      <p class="sm" style="font-size:11.5px;line-height:1.6">
        Home · Compare · Your details · Offers. Prices shown are illustrative.
      </p>
    </div>
    <div class="w" style="box-shadow:4px 4px 0 #111;padding:10px 14px">
      <div class="sm" style="font-weight:700;font-size:11.5px;line-height:1.6;margin-bottom:2px">
        My contribution
      </div>
      <p class="sm" style="font-size:11.5px;line-height:1.6">
        UI/UX design and the motor insurance part. The rest was done by my team.
      </p>
    </div>
  </div>
</div>
`
  ),

  'B-Languages': board(
    1440,
    1484,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
@keyframes ray {
  0%,
  100% {
    opacity: 0;
    transform: scale(0.6);
  }
  35%,
  65% {
    opacity: 1;
    transform: scale(1.25);
  }
}
.ry {
  transform-box: fill-box;
  transform-origin: center;
  stroke-width: 2.6;
  animation: ray 2.4s ease-in-out infinite;
}
.r2 {
  animation-delay: 0.15s;
}
.r3 {
  animation-delay: 0.3s;
}
.r4 {
  animation-delay: 0.45s;
}
.r5 {
  animation-delay: 0.6s;
}
@keyframes bulbf {
  0%,
  100% {
    fill: rgba(255, 226, 122, 0);
  }
  50% {
    fill: #ffe27a;
  }
}
.bulb {
  animation: bulbf 2.4s ease-in-out infinite;
}
@keyframes halo {
  0%,
  100% {
    box-shadow:
      4px 4px 0 #111,
      0 0 0 0 rgba(255, 226, 122, 0);
  }
  50% {
    box-shadow:
      4px 4px 0 #111,
      0 0 30px 12px rgba(255, 214, 64, 0.95);
  }
}
.glowbox {
  animation: halo 2.4s ease-in-out infinite;
}
@keyframes dot {
  0%,
  60%,
  100% {
    opacity: 0.25;
  }
  30% {
    opacity: 1;
  }
}
.dt {
  transform-box: fill-box;
  transform-origin: center;
  animation: dot 1.2s ease-in-out infinite;
}
.d2 {
  animation-delay: 0.2s;
}
.d3 {
  animation-delay: 0.4s;
}
@keyframes pop {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.08);
  }
}
.bub {
  transform-origin: 12px 20px;
  animation: pop 2.4s ease-in-out infinite;
}
@keyframes bobA {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}
@keyframes bobB {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 1;
  }
}
.pa {
  animation: bobA 2.2s ease-in-out infinite;
}
.pb {
  animation: bobB 2.2s ease-in-out infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.rot {
  transform-origin: 12px 12px;
  animation: spin 3.4s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}
@keyframes wave {
  0%,
  100% {
    transform: skewY(-10deg) scaleX(1);
  }
  50% {
    transform: skewY(10deg) scaleX(0.85);
  }
}
@keyframes wig {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}
svg.ai {
  animation: wig 2.4s ease-in-out infinite;
}
.flag {
  transform-origin: 6px 9px;
  animation: wave 1.8s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="26"],
svg[aria-hidden="true"][style*="absolute"][width="22"],
svg[aria-hidden="true"][style*="absolute"][width="20"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="32"] {
  animation: nudge 3s ease-in-out infinite;
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-inline-end: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:1200px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(16.7% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(50.0% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(83.3% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>
  <div
    style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:40px"
  >
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl" href="#">About</a><a class="nl" href="#">Projects</a><a class="nl on" href="#">Skills</a
      ><a class="nl" href="#">Certificates</a><a class="nl" href="#">Experience</a><a class="nl" href="#">Photography</a
      ><a class="nl" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" style="display:inline-flex;align-items:center;gap:8px"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        >Arabic</a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>
  <div style="text-align:center"><span class="pill s" style="font-size:11.5px;padding:5px 12px">Skills · Technical skills &amp; Soft skills</span></div>
  <div style="position:relative;max-width:1040px;width:100%;margin:56px auto 0">
    <div class="w dot" style="margin:0 40px;height:96px;box-shadow:none"></div>
    <h1 class="t" style="position:absolute;left:0;right:0;top:29px;text-align:center;font-size:38px;width:fit-content;margin:0 auto;background:#fff;padding:0 16px">
      Skills
    </h1>
  </div>
  <div class="w" style="max-width:520px;width:fit-content;margin:56px auto 0;padding:12px 20px;box-shadow:4px 4px 0 #111">
    <p class="sm" style="text-align:center;font-size:11px;line-height:1.7">
      The languages, frameworks, and tools I use — plus my soft skills.
    </p>
  </div>
  <div
    style="max-width: 800px; margin: 64px auto 0; display: grid; grid-template-columns: repeat(2,1fr); gap: 22px; align-items: stretch"
  >
    <div class="w" style="box-shadow:6px 6px 0 #111">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div class="sm" style="padding:10px 12px 0;font-weight:700;font-size:11.5px">Programming languages</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px 12px 14px">
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:26px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <path d="M24 3 42 13.5v21L24 45 6 34.5v-21z" fill="#00599C"></path>
              <text
                x="24"
                y="30"
                text-anchor="middle"
                font-size="15"
                font-weight="700"
                fill="#fff"
                font-family="Arial,Helvetica,sans-serif"
              >
                C++
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:11.5px">C++</div></div>
        </div>
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:26px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <path d="M24 3 42 13.5v21L24 45 6 34.5v-21z" fill="#68217A"></path>
              <text
                x="24"
                y="31"
                text-anchor="middle"
                font-size="18"
                font-weight="700"
                fill="#fff"
                font-family="Arial,Helvetica,sans-serif"
              >
                C#
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:11.5px">C#</div></div>
        </div>
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:26px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <path
                d="M23 4c-8 0-8 4-8 4v4h9v1.5H11S5 12 5 22.5 10 33 10 33h4v-5s0-5.5 5.5-5.5H28s5 .1 5-5V9s.5-5-10-5z"
                fill="#3776AB"
              ></path>
              <path
                d="M25 44c8 0 8-4 8-4v-4h-9v-1.5h13S43 36 43 25.5 38 15 38 15h-4v5s0 5.5-5.5 5.5H20s-5-.1-5 5V39s-.5 5 10 5z"
                fill="#FFD43B"
              ></path>
              <circle cx="19" cy="9" r="1.6" fill="#fff"></circle>
              <circle cx="29" cy="39" r="1.6" fill="#fff"></circle></svg
          ></span>
          <div><div style="font-weight:700;font-size:11.5px">Python</div></div>
        </div>
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:26px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <rect x="3" y="3" width="42" height="42" rx="3" fill="#F7DF1E"></rect>
              <text
                x="41"
                y="41"
                text-anchor="end"
                font-size="22"
                font-weight="800"
                fill="#111"
                font-family="Arial,Helvetica,sans-serif"
              >
                JS
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:11.5px">JavaScript</div></div>
        </div>
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:26px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <path d="M6 24 24 6h10l8 8-18 18z" fill="#0175C2"></path>
              <path d="M12 38 24 26h8l8 8-6 6H18z" fill="#02569B"></path></svg
          ></span>
          <div><div style="font-weight:700;font-size:11.5px">Dart</div></div>
        </div>
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:26px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <ellipse cx="24" cy="24" rx="21" ry="12" fill="#777BB4"></ellipse>
              <text
                x="24"
                y="29"
                text-anchor="middle"
                font-size="14"
                font-weight="700"
                fill="#111"
                font-family="Arial,Helvetica,sans-serif"
              >
                php
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:11.5px">PHP</div></div>
        </div>
      </div>
    </div>
    <div class="w" style="box-shadow:6px 6px 0 #111">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div class="sm" style="padding:10px 12px 0;font-weight:700;font-size:11.5px">
        Frameworks &amp; libraries
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px 12px 14px">
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:36px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <path d="M27 4 8 23l6 6L39 4z" fill="#47C5FB"></path>
              <path d="M27 24 18 33l9 9h12L30 33l9-9z" fill="#47C5FB"></path>
              <path d="M18 33l6-6 6 6-6 6z" fill="#00569E"></path></svg
          ></span>
          <div>
            <div style="font-weight:700;font-size:11.5px">Flutter</div>
            <div class="sm" style="font-size:10.5px;line-height:1.2">Dart · Mobile</div>
          </div>
        </div>
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:36px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <g fill="none" stroke="#61DAFB" stroke-width="2.4">
                <ellipse cx="24" cy="24" rx="20" ry="8"></ellipse>
                <ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(60 24 24)"></ellipse>
                <ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(120 24 24)"></ellipse>
              </g>
              <circle cx="24" cy="24" r="3.6" fill="#61DAFB"></circle></svg
          ></span>
          <div>
            <div style="font-weight:700;font-size:11.5px">React</div>
            <div class="sm" style="font-size:10.5px;line-height:1.2">JavaScript · Frontend</div>
          </div>
        </div>
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:36px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <path d="M24 3 42 13.5v21L24 45 6 34.5v-21z" fill="#FF2D20"></path>
              <text
                x="24"
                y="31"
                text-anchor="middle"
                font-size="19"
                font-weight="700"
                fill="#fff"
                font-family="Arial,Helvetica,sans-serif"
              >
                L
              </text>
            </svg></span
          >
          <div>
            <div style="font-weight:700;font-size:11.5px">Laravel</div>
            <div class="sm" style="font-size:10.5px;line-height:1.2">PHP · Backend</div>
          </div>
        </div>
      </div>
    </div>
    <div class="w" style="box-shadow:6px 6px 0 #111">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div class="sm" style="padding:10px 12px 0;font-weight:700;font-size:11.5px">
        Markup, design &amp; tools
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px 12px 14px">
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:26px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <path d="M7 4h34l-3 34-14 6-14-6z" fill="#E44D26"></path>
              <path d="M24 7v34l11-4.5L38 7z" fill="#F16529"></path>
              <text
                x="24"
                y="31"
                text-anchor="middle"
                font-size="16"
                font-weight="700"
                fill="#fff"
                font-family="Arial,Helvetica,sans-serif"
              >
                5
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:11.5px">HTML</div></div>
        </div>
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:26px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <path d="M7 4h34l-3 34-14 6-14-6z" fill="#1572B6"></path>
              <path d="M24 7v34l11-4.5L38 7z" fill="#33A9DC"></path>
              <text
                x="24"
                y="31"
                text-anchor="middle"
                font-size="16"
                font-weight="700"
                fill="#fff"
                font-family="Arial,Helvetica,sans-serif"
              >
                3
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:11.5px">CSS</div></div>
        </div>
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:26px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <path d="M24 4H18.67a6.67 6.67 0 0 0 0 13.33H24z" fill="#F24E1E"></path>
              <path d="M24 4h5.33a6.67 6.67 0 0 1 0 13.33H24z" fill="#FF7262"></path>
              <path d="M24 17.33H18.67a6.67 6.67 0 0 0 0 13.34H24z" fill="#A259FF"></path>
              <circle cx="29.33" cy="24" r="6.67" fill="#1ABCFE"></circle>
              <circle cx="18.67" cy="37.33" r="6.67" fill="#0ACF83"></circle>
              <rect x="18.67" y="30.67" width="5.33" height="6.67" fill="#0ACF83"></rect></svg
          ></span>
          <div><div style="font-weight:700;font-size:11.5px">Figma</div></div>
        </div>
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:26px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <defs>
                <linearGradient id="cvg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#00C4CC" />
                  <stop offset="1" stop-color="#7D2AE8" />
                </linearGradient>
              </defs>
              <circle cx="24" cy="24" r="22" fill="url(#cvg)" />
              <path
                d="M31 18.5A9 9 0 1 0 31 29.5"
                fill="none"
                stroke="#fff"
                stroke-width="4.2"
                stroke-linecap="round"
              /></svg
          ></span>
          <div><div style="font-weight:700;font-size:11.5px">Canva</div></div>
        </div>
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:26px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <rect x="3" y="3" width="42" height="42" rx="9" fill="#0078D4" />
              <path
                d="M18 15L8.5 24 18 33M30 15l9.5 9L30 33"
                fill="none"
                stroke="#fff"
                stroke-width="4.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              /></svg
          ></span>
          <div><div style="font-weight:700;font-size:11.5px">VS Code</div></div>
        </div>
      </div>
    </div>
    <div class="w" style="box-shadow:6px 6px 0 #111">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div class="sm" style="padding:10px 12px 0;font-weight:700;font-size:11.5px">Databases</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px 12px 14px">
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:26px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <ellipse cx="24" cy="11" rx="15" ry="6" fill="#111"></ellipse>
              <g fill="none" stroke="#111" stroke-width="3">
                <path d="M9 11v26c0 3.3 6.7 6 15 6s15-2.7 15-6V11"></path>
                <path d="M9 20c0 3.3 6.7 6 15 6s15-2.7 15-6M9 29c0 3.3 6.7 6 15 6s15-2.7 15-6"></path>
              </g></svg
          ></span>
          <div><div style="font-weight:700;font-size:11.5px">SQL</div></div>
        </div>
        <div
          class="w"
          style="box-shadow:2px 2px 0 #111;height:26px;box-sizing:border-box;padding:0 8px;display:flex;gap:6px;align-items:center;min-width:0"
        >
          <span style="width:12px;height:12px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <rect x="3" y="12" width="42" height="24" rx="5" fill="#00758F"></rect>
              <text
                x="24"
                y="28"
                text-anchor="middle"
                font-size="11.5"
                font-weight="700"
                fill="#F29111"
                font-family="Arial,Helvetica,sans-serif"
              >
                MySQL
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:11.5px">MySQL</div></div>
        </div>
      </div>
    </div>
  </div>
  <div class="w" style="max-width:800px;margin:44px auto 0;box-shadow:6px 6px 0 #111">
    <div class="wb"><span>– ×</span><span>•••</span></div>
    <div class="sm" style="padding:10px 20px 0;font-weight:700;font-size:11.5px">Soft skills</div>
    <div style="display:flex;align-items:center;gap:10px;padding:5px 18px;">
      <span class="sm" style="font-weight:700;width:16px;font-size:10.5px">01</span
      ><span
        class="glowbox"
        style="width:22px;height:22px;flex:none;border:2px solid #111;border-radius:7px;box-shadow:2px 2px 0 #111;display:flex;align-items:center;justify-content:center"
        ><svg
          aria-hidden="true"
          class="ai"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          style="overflow:visible"
        >
          <path class="ry r1" d="M12 -1V-4"></path>
          <path class="ry r2" d="M4.6 2.6 2.6 .6"></path>
          <path class="ry r3" d="M19.4 2.6l2-2"></path>
          <path class="ry r4" d="M2 9H-1"></path>
          <path class="ry r5" d="M22 9h3"></path>
          <path
            class="bulb"
            d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"
          ></path>
          <path d="M9 18h6M10 21h4"></path></svg></span
      ><span class="t" style="font-size:11px">Problem Solving</span>
    </div>
    <div style="display:flex;align-items:center;gap:10px;padding:5px 18px;border-top:2px dashed #111;">
      <span class="sm" style="font-weight:700;width:16px;font-size:10.5px">02</span
      ><span
        style="width:22px;height:22px;flex:none;border:2px solid #111;border-radius:7px;box-shadow:2px 2px 0 #111;display:flex;align-items:center;justify-content:center"
        ><svg
          aria-hidden="true"
          class="ai"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          style="overflow:visible"
        >
          <g class="bub"><path d="M4 5h16v11H9l-5 4z"></path></g>
          <circle class="dt d1" cx="8.5" cy="10.5" r="1.1" fill="#111" stroke="none"></circle>
          <circle class="dt d2" cx="12" cy="10.5" r="1.1" fill="#111" stroke="none"></circle>
          <circle class="dt d3" cx="15.5" cy="10.5" r="1.1" fill="#111" stroke="none"></circle></svg></span
      ><span class="t" style="font-size:11px">Communication</span>
    </div>
    <div style="display:flex;align-items:center;gap:10px;padding:5px 18px;border-top:2px dashed #111;">
      <span class="sm" style="font-weight:700;width:16px;font-size:10.5px">03</span
      ><span
        style="width:22px;height:22px;flex:none;border:2px solid #111;border-radius:7px;box-shadow:2px 2px 0 #111;display:flex;align-items:center;justify-content:center"
        ><svg
          aria-hidden="true"
          class="ai"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          style="overflow:visible"
        >
          <g class="pa">
            <circle cx="8" cy="8" r="3"></circle>
            <path d="M2 20c0-4 3-6 6-6s6 2 6 6"></path>
          </g>
          <g class="pb">
            <circle cx="17" cy="9" r="2.5"></circle>
            <path d="M14 15c1-.7 2-1 3-1 3 0 5 2 5 6"></path>
          </g></svg></span
      ><span class="t" style="font-size:11px">Teamwork</span>
    </div>
    <div style="display:flex;align-items:center;gap:10px;padding:5px 18px;border-top:2px dashed #111;">
      <span class="sm" style="font-weight:700;width:16px;font-size:10.5px">04</span
      ><span
        style="width:22px;height:22px;flex:none;border:2px solid #111;border-radius:7px;box-shadow:2px 2px 0 #111;display:flex;align-items:center;justify-content:center"
        ><svg
          aria-hidden="true"
          class="ai"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          style="overflow:visible"
        >
          <g class="rot"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"></path></g></svg></span
      ><span class="t" style="font-size:11px">Adaptability</span>
    </div>
    <div style="display:flex;align-items:center;gap:10px;padding:5px 18px;border-top:2px dashed #111;">
      <span class="sm" style="font-weight:700;width:16px;font-size:10.5px">05</span
      ><span
        style="width:22px;height:22px;flex:none;border:2px solid #111;border-radius:7px;box-shadow:2px 2px 0 #111;display:flex;align-items:center;justify-content:center"
        ><svg
          aria-hidden="true"
          class="ai"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          style="overflow:visible"
        >
          <path d="M6 21V4"></path>
          <path class="flag" d="M6 5h12l-3 4 3 4H6"></path></svg></span
      ><span class="t" style="font-size:11px">Leadership</span>
    </div>
  </div>
  <svg
    aria-hidden="true"
    width="34"
    height="34"
    viewBox="0 0 24 24"
    style="position: absolute; left: 439px; top: 416px; animation: fly 6s ease-in-out infinite; transform: rotate(-10deg)"
  >
    <path d="M2 12L22 3 15 21 11 13z" fill="#111"></path>
  </svg>
</div>
`
  ),

  'B-Certificates': board(
    1440,
    2760,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
.cc {
  transition: translate 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.cc:hover {
  translate: 0 -6px;
}
@keyframes ccIn {
  from {
    opacity: 0;
    transform: translateY(38px) scale(0.96);
  }
}
@keyframes imgIn {
  from {
    opacity: 0;
    transform: scale(1.14);
  }
}
.cc {
  will-change: transform;
  animation: ccIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: translate 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
.cc:hover {
  transform: none;
  translate: -3px -10px;
}
.cc img {
  transition: transform 1s cubic-bezier(0.16, 1, 0.3, 1);
  animation: imgIn 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.25s backwards;
}
.cc:nth-child(1) {
  animation-delay: 0.05s;
}
.cc:nth-child(2) {
  animation-delay: 0.15s;
}
.cc:nth-child(3) {
  animation-delay: 0.25s;
}
.cc:nth-child(4) {
  animation-delay: 0.35s;
}
.cc:nth-child(5) {
  animation-delay: 0.45s;
}
.cc:nth-child(6) {
  animation-delay: 0.55s;
}
.cc:nth-child(7) {
  animation-delay: 0.65s;
}
.cc:nth-child(8) {
  animation-delay: 0.75s;
}
.cc:nth-child(9) {
  animation-delay: 0.85s;
}
.cc:nth-child(10) {
  animation-delay: 0.95s;
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
svg[aria-hidden="true"][style*="absolute"][width="26"],
svg[aria-hidden="true"][style*="absolute"][width="22"],
svg[aria-hidden="true"][style*="absolute"][width="20"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="32"] {
  animation: nudge 3s ease-in-out infinite;
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-inline-end: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}
.more > summary::-webkit-details-marker {
  display: none;
}
.more .o2 {
  display: none;
}
.more[open] .o1 {
  display: none;
}
.more[open] .o2 {
  display: inline;
}
.more > summary {
  user-select: none;
}
.more > summary.btn {
  display: flex;
  align-items: center;
  justify-content: center;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.more[open] {
  position: relative;
  padding-bottom: 84px;
}
.more[open] > summary.btn {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  margin: 0 auto !important;
}
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:1800px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(12.5% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(37.5% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(62.5% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      style="right:56px;top:calc(87.5% - 11px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>
  <div
    style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:40px"
  >
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl" href="#">About</a><a class="nl" href="#">Projects</a><a class="nl" href="#">Skills</a
      ><a class="nl on" href="#">Certificates</a><a class="nl" href="#">Experience</a><a class="nl" href="#">Photography</a
      ><a class="nl" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" style="display:inline-flex;align-items:center;gap:8px"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        >Arabic</a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>
  <div style="text-align:center"><span class="pill s" style="font-size:11.5px;padding:5px 12px">Learning · Certificates</span></div>
  <div style="position:relative;max-width:1040px;width:100%;margin:56px auto 0">
    <div class="w dot" style="margin:0 40px;height:96px;box-shadow:none"></div>
    <h1 class="t" style="position:absolute;left:0;right:0;top:29px;text-align:center;font-size:38px;width:fit-content;margin:0 auto;background:#fff;padding:0 16px">
      Certificates
    </h1>
  </div>
  <div class="w" style="max-width:520px;width:fit-content;margin:56px auto 0;padding:12px 20px;box-shadow:4px 4px 0 #111">
    <p class="sm" style="text-align:center;font-size:11px;line-height:1.7">
      Courses, programs, and my engineering accreditation.
    </p>
  </div>
  <div style="max-width:1020px;margin:64px auto 0">
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:28px;align-items:stretch">
      <div class="w cc" style="box-shadow:6px 6px 0 #111;min-width:0">
        <div class="wb" style="font-size:11px;padding:3px 12px"><span>01</span><span>•••</span></div>
        <div style="padding:14px">
          <img decoding="async"
            src="assets/cert-sce.jpg"
            alt="Certificate — Professional Accreditation Certificate"
            style="width:100%;aspect-ratio:1000/720;height:auto;object-fit:contain;background:#fff;border:2px solid #111;border-radius:6px;display:block;margin-bottom:12px;box-sizing:border-box"
          /><span
            class="tag"
            style="display:inline-block;border:1.5px solid #111;border-radius:5px;padding:1px 8px;font:700 10px 'Space Mono',monospace"
            >Professional accreditation</span
          >
          <div class="sm" style="font-weight:700;margin-top:8px;line-height:1.4;font-size:13px">
            Professional Accreditation Certificate
          </div>
          <div class="sm" style="font-size:11.5px;line-height:1.55;margin-top:4px">
            Saudi Council of Engineers (SCE) · Engineer · Computer Engineering · Valid until 31 Aug 2027
          </div>
        </div>
      </div>
      <div class="w cc" style="box-shadow:6px 6px 0 #111;min-width:0">
        <div class="wb" style="font-size:11px;padding:3px 12px"><span>02</span><span>•••</span></div>
        <div style="padding:14px">
          <img decoding="async"
            src="assets/cert-laravel.jpg"
            alt="Certificate — Web Development Program using PHP Laravel"
            style="width:100%;aspect-ratio:1000/720;height:auto;object-fit:contain;background:#fff;border:2px solid #111;border-radius:6px;display:block;margin-bottom:12px;box-sizing:border-box"
          /><span
            class="tag"
            style="display:inline-block;border:1.5px solid #111;border-radius:5px;padding:1px 8px;font:700 10px 'Space Mono',monospace"
            >Attendance</span
          >
          <div class="sm" style="font-weight:700;margin-top:8px;line-height:1.4;font-size:13px">
            Web Development Program using PHP Laravel
          </div>
          <div class="sm" style="font-size:11.5px;line-height:1.55;margin-top:4px">
            Tuwaiq Academy · 60 hrs · 29 Mar – 23 Apr 2026
          </div>
        </div>
      </div>
      <div class="w cc" style="box-shadow:6px 6px 0 #111;min-width:0">
        <div class="wb" style="font-size:11px;padding:3px 12px"><span>03</span><span>•••</span></div>
        <div style="padding:14px">
          <img decoding="async"
            src="assets/cert-sdaia-ai.jpg"
            alt="Certificate — Fundamentals of Artificial Intelligence"
            style="width:100%;aspect-ratio:1000/720;height:auto;object-fit:contain;background:#fff;border:2px solid #111;border-radius:6px;display:block;margin-bottom:12px;box-sizing:border-box"
          /><span
            class="tag"
            style="display:inline-block;border:1.5px solid #111;border-radius:5px;padding:1px 8px;font:700 10px 'Space Mono',monospace"
            >Training course</span
          >
          <div class="sm" style="font-weight:700;margin-top:8px;line-height:1.4;font-size:13px">
            Fundamentals of Artificial Intelligence
          </div>
          <div class="sm" style="font-size:11.5px;line-height:1.55;margin-top:4px">
            Saudi Data and AI Authority (SDAIA) · Million Saudi into AI initiative · 16 Sep 2025
          </div>
        </div>
      </div>
      <div class="w cc" style="box-shadow:6px 6px 0 #111;min-width:0">
        <div class="wb" style="font-size:11px;padding:3px 12px"><span>04</span><span>•••</span></div>
        <div style="padding:14px">
          <img decoding="async"
            src="assets/cert-nasa.jpg"
            alt="Certificate — Galactic Problem Solver (NASA Space Apps Challenge)"
            style="width:100%;aspect-ratio:1000/720;height:auto;object-fit:contain;background:#fff;border:2px solid #111;border-radius:6px;display:block;margin-bottom:12px;box-sizing:border-box"
          /><span
            class="tag"
            style="display:inline-block;border:1.5px solid #111;border-radius:5px;padding:1px 8px;font:700 10px 'Space Mono',monospace"
            >Participation</span
          >
          <div class="sm" style="font-weight:700;margin-top:8px;line-height:1.4;font-size:13px">
            Galactic Problem Solver
          </div>
          <div class="sm" style="font-size:11.5px;line-height:1.55;margin-top:4px">
            NASA Space Apps Challenge 2026 · 14–15 Nov 2026
          </div>
        </div>
      </div>
    </div>
    <details class="more" style="width:100%;max-width:1020px;margin:34px auto 0">
      <summary
        class="btn"
        style="justify-content:center;cursor:pointer;list-style:none;width:fit-content;margin:0 auto"
      >
        <span class="o1">Show all certificates (+7)</span><span class="o2">Show less</span>
      </summary>
      <div
        style="display:grid;grid-template-columns:repeat(4,1fr);gap:28px;align-items:stretch;margin-top:34px"
      >
        <div class="w cc" style="box-shadow:6px 6px 0 #111;min-width:0">
          <div class="wb" style="font-size:11px;padding:3px 12px"><span>05</span><span>•••</span></div>
          <div style="padding:14px">
            <img decoding="async"
              src="assets/cert-uiux.jpg"
              alt="Certificate — User Experience and Interface Design Skills (UI/UX)"
              style="width:100%;aspect-ratio:1000/720;height:auto;object-fit:contain;background:#fff;border:2px solid #111;border-radius:6px;display:block;margin-bottom:12px;box-sizing:border-box"
            /><span
              class="tag"
              style="display:inline-block;border:1.5px solid #111;border-radius:5px;padding:1px 8px;font:700 10px 'Space Mono',monospace"
              >Training course</span
            >
            <div class="sm" style="font-weight:700;margin-top:8px;line-height:1.4;font-size:13px">
              User Experience and Interface Design Skills (UI/UX)
            </div>
            <div class="sm" style="font-size:11.5px;line-height:1.55;margin-top:4px">
              Ruwad Institute (TVTC-accredited) · Remote · 30 hrs · 1448 AH
            </div>
          </div>
        </div>
        <div class="w cc" style="box-shadow:6px 6px 0 #111;min-width:0">
          <div class="wb" style="font-size:11px;padding:3px 12px"><span>06</span><span>•••</span></div>
          <div style="padding:14px">
            <img decoding="async"
              src="assets/cert-web-apps.jpg"
              alt="Certificate — Web Application Programming and Interface Development"
              style="width:100%;aspect-ratio:1000/720;height:auto;object-fit:contain;background:#fff;border:2px solid #111;border-radius:6px;display:block;margin-bottom:12px;box-sizing:border-box"
            /><span
              class="tag"
              style="display:inline-block;border:1.5px solid #111;border-radius:5px;padding:1px 8px;font:700 10px 'Space Mono',monospace"
              >Training course</span
            >
            <div class="sm" style="font-weight:700;margin-top:8px;line-height:1.4;font-size:13px">
              Web Application Programming and Interface Development
            </div>
            <div class="sm" style="font-size:11.5px;line-height:1.55;margin-top:4px">
              Ruwad Institute (TVTC-accredited) · Remote · 36 hrs · 1448 AH
            </div>
          </div>
        </div>
        <div class="w cc" style="box-shadow:6px 6px 0 #111;min-width:0">
          <div class="wb" style="font-size:11px;padding:3px 12px"><span>07</span><span>•••</span></div>
          <div style="padding:14px">
            <img decoding="async"
              src="assets/cert-systems.jpg"
              alt="Certificate — Systems Analysis and Database Design Skills"
              style="width:100%;aspect-ratio:1000/720;height:auto;object-fit:contain;background:#fff;border:2px solid #111;border-radius:6px;display:block;margin-bottom:12px;box-sizing:border-box"
            /><span
              class="tag"
              style="display:inline-block;border:1.5px solid #111;border-radius:5px;padding:1px 8px;font:700 10px 'Space Mono',monospace"
              >Training course</span
            >
            <div class="sm" style="font-weight:700;margin-top:8px;line-height:1.4;font-size:13px">
              Systems Analysis and Database Design Skills
            </div>
            <div class="sm" style="font-size:11.5px;line-height:1.55;margin-top:4px">
              Ruwad Institute (TVTC-accredited) · In person · 60 hrs · 1448 AH
            </div>
          </div>
        </div>
        <div class="w cc" style="box-shadow:6px 6px 0 #111;min-width:0">
          <div class="wb" style="font-size:11px;padding:3px 12px"><span>08</span><span>•••</span></div>
          <div style="padding:14px">
            <img decoding="async"
              src="assets/cert-cyber.jpg"
              alt="Certificate — Integrated Cybersecurity Strategy"
              style="width:100%;aspect-ratio:1000/720;height:auto;object-fit:contain;background:#fff;border:2px solid #111;border-radius:6px;display:block;margin-bottom:12px;box-sizing:border-box"
            /><span
              class="tag"
              style="display:inline-block;border:1.5px solid #111;border-radius:5px;padding:1px 8px;font:700 10px 'Space Mono',monospace"
              >Training course</span
            >
            <div class="sm" style="font-weight:700;margin-top:8px;line-height:1.4;font-size:13px">
              Integrated Cybersecurity Strategy
            </div>
            <div class="sm" style="font-size:11.5px;line-height:1.55;margin-top:4px">
              Ruwad Institute (TVTC-accredited) · In person · 20 hrs · 1448 AH
            </div>
          </div>
        </div>
        <div class="w cc" style="box-shadow:6px 6px 0 #111;min-width:0">
          <div class="wb" style="font-size:11px;padding:3px 12px"><span>09</span><span>•••</span></div>
          <div style="padding:14px">
            <img decoding="async"
              src="assets/cert-data-prep.jpg"
              alt="Certificate — Data Preparation &amp; Cleaning Essentials"
              style="width:100%;aspect-ratio:1000/720;height:auto;object-fit:contain;background:#fff;border:2px solid #111;border-radius:6px;display:block;margin-bottom:12px;box-sizing:border-box"
            /><span
              class="tag"
              style="display:inline-block;border:1.5px solid #111;border-radius:5px;padding:1px 8px;font:700 10px 'Space Mono',monospace"
              >Training course</span
            >
            <div class="sm" style="font-weight:700;margin-top:8px;line-height:1.4;font-size:13px">
              Data Preparation &amp; Cleaning Essentials
            </div>
            <div class="sm" style="font-size:11.5px;line-height:1.55;margin-top:4px">
              Ministry of Communications and IT, Future Skills · Learning Space · 12 hrs · 13–15 Sep 2026
            </div>
          </div>
        </div>
        <div class="w cc" style="box-shadow:6px 6px 0 #111;min-width:0">
          <div class="wb" style="font-size:11px;padding:3px 12px"><span>10</span><span>•••</span></div>
          <div style="padding:14px">
            <img decoding="async"
              src="assets/cert-afaq.jpg"
              alt="Certificate — Afaq for Artificial Intelligence Initiative"
              style="width:100%;aspect-ratio:1000/720;height:auto;object-fit:contain;background:#fff;border:2px solid #111;border-radius:6px;display:block;margin-bottom:12px;box-sizing:border-box"
            /><span
              class="tag"
              style="display:inline-block;border:1.5px solid #111;border-radius:5px;padding:1px 8px;font:700 10px 'Space Mono',monospace"
              >Attendance</span
            >
            <div class="sm" style="font-weight:700;margin-top:8px;line-height:1.4;font-size:13px">
              Afaq for Artificial Intelligence Initiative
            </div>
            <div class="sm" style="font-size:11.5px;line-height:1.55;margin-top:4px">
              Rowad AI Team · with eYouth and IBM SkillsBuild · 3rd cohort · 17–20 Jan 2026
            </div>
          </div>
        </div>
        <div class="w cc" style="box-shadow:6px 6px 0 #111;min-width:0">
          <div class="wb" style="font-size:11px;padding:3px 12px"><span>11</span><span>•••</span></div>
          <div style="padding:14px">
            <img decoding="async"
              src="assets/cert-ican.jpg"
              alt="Certificate — International Conference for Capacity Building in Data and AI (ICAN)"
              style="width:100%;aspect-ratio:1000/720;height:auto;object-fit:contain;background:#fff;border:2px solid #111;border-radius:6px;display:block;margin-bottom:12px;box-sizing:border-box"
            /><span
              class="tag"
              style="display:inline-block;border:1.5px solid #111;border-radius:5px;padding:1px 8px;font:700 10px 'Space Mono',monospace"
              >Attendance</span
            >
            <div class="sm" style="font-weight:700;margin-top:8px;line-height:1.4;font-size:13px">
              International Conference for Capacity Building in Data and AI (ICAN)
            </div>
            <div class="sm" style="font-size:11.5px;line-height:1.55;margin-top:4px">
              Held at King Saud University · 16 hrs
            </div>
          </div>
        </div>
      </div>
    </details>
  </div>
  <svg
    aria-hidden="true"
    width="54"
    height="54"
    viewBox="0 0 24 24"
    style="position:absolute;left:1240px;top:1500px;transform:rotate(-10deg)"
  >
    <path d="M2 12L22 3 15 21 11 13z" fill="#111"></path>
  </svg>
</div>
`
  ),

  'B-Experience': board(
    1440,
    2540,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
.ab img {
  transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}
.lan {
  transform-origin: 50% -20px;
  animation: sway 5s ease-in-out infinite;
}
.lan:hover {
  animation-play-state: paused;
}
@keyframes sway {
  0%,
  100% {
    transform: rotate(-3.5deg);
  }
  50% {
    transform: rotate(3.5deg);
  }
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
.rz {
  animation: rzturn 8s linear infinite;
}
:host(.dark) .rz {
  filter: none;
}
@keyframes rzturn {
  to {
    transform: rotate(360deg);
  }
}
.stamp {
  mix-blend-mode: multiply;
  transform: rotate(-8deg);
  opacity: 0;
  animation: stampin 7s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
  filter: drop-shadow(0 0 1px rgba(75, 45, 160, 0.45));
}
@keyframes stampin {
  0%,
  2% {
    opacity: 0;
    transform: scale(2.3) rotate(-26deg);
    filter: blur(4px);
  }
  9% {
    opacity: 1;
    transform: scale(0.9) rotate(-8deg);
    filter: blur(0);
  }
  12% {
    transform: scale(1.045) rotate(-8deg);
  }
  15%,
  86% {
    opacity: 1;
    transform: scale(1) rotate(-8deg);
  }
  95%,
  100% {
    opacity: 0;
    transform: scale(1) rotate(-8deg);
  }
}
.stp .ring {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 64px;
  height: 64px;
  margin: -32px 0 0 -32px;
  border: 2px solid #111;
  border-radius: 50%;
  opacity: 0;
  animation: ripple 7s ease-out infinite;
}
@keyframes ripple {
  0%,
  8% {
    opacity: 0;
    transform: scale(0.7);
  }
  9% {
    opacity: 0.5;
    transform: scale(0.8);
  }
  20%,
  100% {
    opacity: 0;
    transform: scale(1.7);
  }
}
.stp {
  animation: thud 7s ease-out infinite;
}
@keyframes thud {
  0%,
  8%,
  14%,
  100% {
    transform: translate(0, 0);
  }
  10% {
    transform: translate(0, 3px);
  }
  12% {
    transform: translate(0, -1px);
  }
}
svg[aria-hidden="true"][style*="absolute"][width="26"],
svg[aria-hidden="true"][style*="absolute"][width="22"],
svg[aria-hidden="true"][style*="absolute"][width="20"] {
  animation: twinkle 5s ease-in-out infinite;
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-inline-end: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

:host(.dark) .lan {
  filter: hue-rotate(180deg) invert(1) contrast(1.1905);
}
:host(.dark) .stp img {
  filter: hue-rotate(180deg) invert(1) contrast(1.1905) grayscale(1) brightness(0.3);
}

.ab .pcw {
  order: 2;
  margin-left: auto;
}

.ic {
  font-size: 10.5px !important;
  padding: 2px 7px !important;
  line-height: 1.5 !important;
  border-radius: 4px !important;
  border-width: 1.5px !important;
}

.pill.dtp {
  font-size: 10.5px !important;
  padding: 1px 8px !important;
  line-height: 1.6 !important;
  border-width: 1.5px !important;
  border-radius: 8px !important;
  box-shadow: 1.5px 1.5px 0 #111 !important;
}
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:1800px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(12.5% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(37.5% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(62.5% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      style="right:56px;top:calc(87.5% - 11px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>
  <div
    style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:40px"
  >
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl" href="#">About</a><a class="nl" href="#">Projects</a><a class="nl" href="#">Skills</a
      ><a class="nl" href="#">Certificates</a><a class="nl on" href="#">Experience</a
      ><a class="nl" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" style="display:inline-flex;align-items:center;gap:8px"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        >Arabic</a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>
  <div style="text-align:center"><span class="pill s" style="font-size:11.5px;padding:5px 12px">Experience</span></div>
  <div style="position:relative;max-width:1040px;width:100%;margin:56px auto 0">
    <div class="w dot" style="margin:0 40px;height:96px;box-shadow:none"></div>
    <h1 class="t" style="position:absolute;left:0;right:0;top:29px;text-align:center;font-size:38px;width:fit-content;margin:0 auto;background:#fff;padding:0 16px">
      Experience
    </h1>
  </div>
  <div class="w" style="max-width:520px;width:fit-content;margin:56px auto 0;padding:12px 20px;box-shadow:4px 4px 0 #111">
    <p class="sm" style="text-align:center;font-size:11px;line-height:1.7">
      Learning through real-world practice.
    </p>
  </div>
  <div style="max-width:1100px;margin:56px auto 0">
    <div class="w" style="max-width:640px;box-shadow:6px 6px 0 #111;margin-right:auto">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div style="padding:18px 24px 20px">
        <span class="pill s dtp">June 2025 – August 2025</span>
        <h2 style="margin:12px 0 4px;font:800 18px/1.2 Unbounded,sans-serif;letter-spacing:-.03em">
          IT / Systems Trainee
        </h2>
        <div style="font-weight:700;font-size:12px;margin-bottom:8px">
          Prince Mansour Military Hospital, Taif
        </div>
        <p class="sm" style="max-width:560px;font-size:11px;line-height:1.7;margin-bottom:8px">
          My journey into the IT world started at Prince Mansour Military Hospital, where I gained hands-on
          experience supporting users, working with hospital systems, and solving technical challenges. It was
          a great opportunity to learn, explore, and grow my skills in a real work environment!
        </p>
      </div>
    </div>
    <div class="w" style="max-width:640px;box-shadow:6px 6px 0 #111;margin:36px 0 0 auto">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div style="padding:18px 24px 20px">
        <span class="pill s dtp">July 2026 – October 2026</span>
        <h2 style="margin:12px 0 4px;font:800 18px/1.2 Unbounded,sans-serif;letter-spacing:-.03em">
          Mobile App Development Trainee
        </h2>
        <div style="font-weight:700;font-size:12px;margin-bottom:8px">Matrix Group</div>
        <p class="sm" style="max-width:560px;font-size:11px;line-height:1.7;margin-bottom:8px">
          Participated in mobile application development training with exposure to Flutter, Dart, UI/UX, and
          application development workflows.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">
          <span class="ic" style="font-size:11.5px;padding:4px 9px">Flutter</span
          ><span class="ic" style="font-size:11.5px;padding:4px 9px">Dart</span
          ><span class="ic" style="font-size:11.5px;padding:4px 9px">UI/UX</span
          ><span class="ic" style="font-size:11.5px;padding:4px 9px">Application development workflows</span>
        </div>
      </div>
    </div>
    <div class="w act" style="max-width:640px;margin:44px auto 0;box-shadow:6px 6px 0 #111">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div class="sm" style="padding:14px 24px 10px;font-weight:700;font-size:12px">Activities</div>
      <div
        class="ab"
        style="display:flex;align-items:center;gap:20px;padding:12px 24px;border-top:2px dashed #111"
      >
        <div class="pcw" style="width:80px;height:136px;flex:none;position:relative">
          <div style="position:absolute;left:0;top:0;width:210px;height:350px;scale:.38;transform-origin:0 0">
            <div class="lan" style="position:relative;width:210px;height:350px;flex:none;margin-top:14px">
              <div
                style="position:absolute;left:50%;top:-22px;margin-left:-14px;width:28px;height:72px;border:2px solid #111;border-radius:4px;background:repeating-linear-gradient(135deg,#fff 0 6px,#e6e6e6 6px 7px)"
              ></div>
              <div
                style="position:absolute;left:50%;top:46px;margin-left:-24px;width:48px;height:22px;border:2px solid #111;border-radius:8px;background:#fff;box-shadow:3px 3px 0 #111"
              >
                <span
                  style="position:absolute;left:8px;right:8px;top:6px;height:6px;border:2px solid #111;border-radius:3px"
                ></span>
              </div>
              <div
                style="position:absolute;left:50%;top:66px;margin-left:-7px;width:14px;height:22px;border:2px solid #111;border-radius:8px;background:#fff"
              ></div>
              <div
                style="position:absolute;left:0;right:0;top:84px;height:262px;border:2px solid #111;border-radius:16px;background:#fff repeating-linear-gradient(135deg,transparent 0 10px,rgba(17,17,17,.06) 10px 11px);box-shadow:7px 7px 0 #111;padding:12px 14px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;font-family:Cairo,sans-serif"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="#111"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14"></path>
                </svg>
                <div
                  style="width:62px;height:62px;border:2px solid #111;border-radius:50%;display:grid;place-items:center;background:#fff;margin-top:4px"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    width="28"
                    height="28"
                    fill="none"
                    stroke="#111"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14"></path>
                  </svg>
                </div>
                <span
                  style="border:2px solid #111;border-radius:999px;padding:1px 14px;font-size:11px;font-weight:700;background:#fff"
                  >بطاقة عضو</span
                >
                <div style="font-size:11.5px;margin-top:2px">المسار</div>
                <div style="font-size:13px;font-weight:700;line-height:1.3">تطوير البرمجيات</div>
                <div style="width:78%;border-top:2px solid #111;margin:4px 0 2px"></div>
                <div style="font-size:14px;font-weight:700">رناد</div>
                <div style="font:400 10px/1 'Space Mono',monospace;letter-spacing:.12em;margin-top:auto">
                  TECHNICAL COMMUNITY · 2026
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div style="font-weight:700;font-size:12px;line-height:1.5">
            Member of PAIC, the Programming and Artificial Intelligence Club
          </div>
          <div class="sm" style="font-size:11.5px;margin-top:2px">
            Software Development track · member card
          </div>
        </div>
      </div>
      <div
        class="ab"
        style="display:flex;align-items:center;justify-content:space-between;gap:20px;padding:14px 30px 14px 24px;border-top:2px dashed #111"
      >
        <div>
          <div style="font-weight:700;font-size:12px;line-height:1.5">Member of Tuwaiq Club</div>
          <div class="sm" style="font-size:11.5px;margin-top:2px">Supported by Tuwaiq Academy</div>
        </div>
        <div class="stp" style="position:relative;width:64px;height:72px;flex:none">
          <span class="ring"></span
          ><img decoding="async"
            class="stamp"
            src="assets/tuwaiq-badge.png"
            alt="Tuwaiq Club member badge"
            style="position:absolute;left:0;top:0;width:64px;height:auto;display:block"
          />
        </div>
      </div>
      <div
        class="ab"
        style="display:flex;align-items:center;justify-content:space-between;gap:20px;padding:14px 30px 14px 24px;border-top:2px dashed #111"
      >
        <div>
          <div style="font-weight:700;font-size:12px;line-height:1.5">Member of Ramz</div>
          <div class="sm" style="font-size:11.5px;margin-top:2px">Business automation</div>
        </div>
        <img decoding="async" class="rz" src="assets/ramz-logo.png" alt="Ramz logo" style="width:56px;height:auto;flex:none;display:block" />
      </div>
    </div>
  </div>
  <svg
    aria-hidden="true"
    width="54"
    height="54"
    viewBox="0 0 24 24"
    style="position:absolute;left:1240px;top:1300px;transform:rotate(-10deg)"
  >
    <path d="M2 12L22 3 15 21 11 13z" fill="#111"></path>
  </svg>
</div>
`
  ),

  'B-Contact': board(
    1440,
    1460,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 12px 12px 0 #111;
  overflow: hidden;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 14px;
  border-bottom: 2px solid #111;
  font:
    700 14px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1.1px, transparent 1.4px);
  background-size: 11px 11px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  text-shadow:
    3px 3px 0 #fff,
    6px 6px 0 #111;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 14px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  padding: 10px 26px;
  font:
    700 15px "Space Mono",
    monospace;
}
.pill.s {
  padding: 8px 18px;
  font-size: 13px;
}
.btn {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  padding: 13px 24px;
  font:
    700 13px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
}
.btn.o {
  background: #fff;
  color: #111;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 3px 6px;
  font-weight: 700;
  font-size: 11px;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
@keyframes reveal {
  from {
    opacity: 0;
    clip-path: inset(0 0 100% 0);
    transform: translateY(22px);
  }
  to {
    clip-path: inset(-20% -5% -20% -5%);
  }
}
:host {
  --e: cubic-bezier(0.22, 0.61, 0.36, 1);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}
@keyframes dots {
  to {
    background-position: 44px 44px;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes nudge {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(9px, 7px);
  }
}
@keyframes fly {
  0%,
  100% {
    transform: translate(0, 0) rotate(-10deg);
  }
  50% {
    transform: translate(14px, -16px) rotate(-4deg);
  }
}
@keyframes dash {
  to {
    stroke-dashoffset: -140;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}
@keyframes wob {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(-3deg);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition: transform 0.3s var(--e);
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-2px);
  }
}
.w:nth-child(2) {
  animation-delay: 0.1s;
}
.w:nth-child(3) {
  animation-delay: 0.2s;
}
.w:nth-child(4) {
  animation-delay: 0.3s;
}
.w:nth-child(n + 5) {
  animation-delay: 0.4s;
}
.pill:nth-child(2) {
  animation-delay: 0.05s;
}
.pill:nth-child(3) {
  animation-delay: 0.1s;
}
.pill:nth-child(4) {
  animation-delay: 0.15s;
}
.pill:nth-child(5) {
  animation-delay: 0.2s;
}
.pill:nth-child(6) {
  animation-delay: 0.25s;
}
.pill:nth-child(7) {
  animation-delay: 0.3s;
}
h1.t {
  animation: reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.t[style*="rotate(-8deg)"] {
  animation: wob 4s ease-in-out infinite;
}
.w.dot {
  animation:
    rise 0.8s var(--e) backwards,
    dots 10s linear infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="54"] {
  animation: fly 6s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="36"] {
  animation: nudge 3s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="38"],
svg[aria-hidden="true"][style*="absolute"][width="34"],
svg[aria-hidden="true"][style*="absolute"][width="30"],
svg[aria-hidden="true"][style*="absolute"][width="28"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"] path[stroke-dasharray] {
  animation: dash 12s linear infinite;
}
img[alt*="app"] {
  animation: bob 5s ease-in-out infinite;
}
div:nth-of-type(2) > img[alt*="app"] {
  animation-delay: 0.9s;
}
div:nth-of-type(3) > img[alt*="app"] {
  animation-delay: 1.8s;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
.nl {
  display: inline-block;
  font:
    700 13px "Space Mono",
    monospace;
  letter-spacing: 0.06em;
  color: #111;
  padding: 6px 1px;
  border-bottom: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  transition:
    border-color 0.3s,
    transform 0.3s;
}
.nl:hover {
  border-color: #111;
  transform: translateY(-2px);
}
.nl.on {
  border-bottom-color: #111;
}
.nl:nth-child(2) {
  animation-delay: 0.05s;
}
.nl:nth-child(3) {
  animation-delay: 0.1s;
}
.nl:nth-child(4) {
  animation-delay: 0.15s;
}
.nl:nth-child(5) {
  animation-delay: 0.2s;
}
.nl:nth-child(6) {
  animation-delay: 0.25s;
}
.nl:nth-child(7) {
  animation-delay: 0.3s;
}
.nl:nth-child(8) {
  animation-delay: 0.35s;
}
.nl:nth-child(9) {
  animation-delay: 0.4s;
}
svg[aria-hidden="true"][style*="absolute"][width="26"],
svg[aria-hidden="true"][style*="absolute"][width="22"],
svg[aria-hidden="true"][style*="absolute"][width="20"] {
  animation: twinkle 5s ease-in-out infinite;
}
svg[aria-hidden="true"][style*="absolute"][width="32"] {
  animation: nudge 3s ease-in-out infinite;
}
.w {
  box-shadow: 8px 8px 0 #111;
}
.t {
  text-shadow: none !important;
}
.sm {
  font-size: 12.5px;
}
.pill {
  font-size: 13px;
  padding: 7px 18px;
  box-shadow: 4px 4px 0 #111;
}
.pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.btn {
  font-size: 12px;
  padding: 9px 18px;
}
.nl {
  font-size: 11px;
}
.wb {
  font-size: 12px;
  padding: 4px 10px;
}
::selection {
  background: #111;
  color: #fff;
}
div[style*="font-family:'Space Mono'"] {
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px) !important;
  background-size: 24px 24px !important;
}
.w:not(.dot) {
  transition:
    transform 0.3s var(--e),
    box-shadow 0.3s var(--e);
}
.btn {
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -70%;
  width: 45%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.38), transparent);
  transform: skewX(-20deg);
  transition: left 0.7s var(--e);
  pointer-events: none;
}
.btn.o::after {
  background: linear-gradient(100deg, transparent, rgba(17, 17, 17, 0.14), transparent);
}
.btn:hover::after {
  left: 130%;
}
.btn:active,
a.pill:active {
  transform: translate(2px, 2px) !important;
  box-shadow: 1px 1px 0 #111 !important;
}
a.pill:hover {
  transform: translateY(-2px);
}
.nl.on::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  background: #111;
  border-radius: 50%;
  margin-inline-end: 6px;
  vertical-align: middle;
  animation: twinkle 3s ease-in-out infinite;
}
a:focus-visible,
.btn:focus-visible {
  outline: 2px dashed #111;
  outline-offset: 4px;
}
.wb span:last-child {
  letter-spacing: 0.2em;
}
@keyframes mq {
  to {
    transform: translateX(-50%);
  }
}
.mq {
  overflow: hidden;
  border-top: 2px solid #111;
  border-bottom: 2px solid #111;
  background: #111;
  color: #fff;
  margin: 40px -72px 0;
  white-space: nowrap;
}
.mq > div {
  display: inline-block;
  padding: 8px 0;
  font:
    700 11px "Space Mono",
    monospace;
  letter-spacing: 0.18em;
  animation: mq 28s linear infinite;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.bgr {
  display: flex !important;
  flex-direction: column;
}
.ft {
  margin-top: auto !important;
  animation: none !important;
  transform: none !important;
  transition: none !important;
}
.bgr > div[style*="grid-template-columns"] {
  margin-bottom: 56px;
}

.bgr > div[style*="grid-template-columns"] {
  width: 100%;
  box-sizing: border-box;
}
.ft {
  width: 100%;
  box-sizing: border-box;
}

a.btn[target="_blank"],
a.btn[href^="mailto"] {
  direction: ltr !important;
}
a.btn[target="_blank"] .bt,
a.btn[href^="mailto"] .bt {
  unicode-bidi: plaintext;
}
a.btn[target="_blank"]::before,
a.btn[href^="mailto"]::before {
  content: "\2197";
  order: 3;
  margin-left: 6px;
  flex: none;
}
a.btn[target="_blank"] .bt,
a.btn[href^="mailto"] .bt {
  order: 1;
}
.ft {
  padding-top: 40px !important;
  padding-bottom: 36px !important;
}

a.btn[target="_blank"],
a.btn[href^="mailto"] {
  display: inline-flex !important;
  align-items: center;
  flex-direction: row;
}

.ft {
  padding-top: 56px !important;
}
.bgl svg.bc:last-of-type {
  top: calc(36% - 260px) !important;
}

.bgr > div[style*="grid-template-columns"] {
  margin-bottom: 130px !important;
}
`,
    String.raw`
<div
  class="bgr"
  style="position:relative;overflow:hidden;min-height:1800px;box-sizing:border-box;background:#fff;color:#111;font-family:'Space Mono',monospace;padding:28px 72px"
>
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      style="left:34px;top:calc(12.5% - 13px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style="right:48px;top:calc(37.5% - 10px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style="left:28px;top:calc(62.5% - 15px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      style="right:56px;top:calc(87.5% - 11px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="500"
      height="500"
      viewBox="0 0 500 500"
      style="left:-70px;top:calc(25.0% - 250px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path></svg
    ><svg
      class="bc"
      width="460"
      height="520"
      viewBox="0 0 460 520"
      style="right:-60px;top:calc(75.0% - 260px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.6"
        stroke-dasharray="7 7"
      ></path>
    </svg>
  </div>
  <div
    style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:40px"
  >
    <span class="pill s">RENAD</span>
    <div style="display:flex;gap:26px;align-items:center">
      <a class="nl" href="#">About</a><a class="nl" href="#">Projects</a><a class="nl" href="#">Skills</a
      ><a class="nl" href="#">Certificates</a><a class="nl" href="#">Experience</a
      ><a class="nl on" href="#">Contact</a
      ><span style="width:2px;height:18px;background:#111;opacity:.25"></span
      ><a class="nl" href="#" data-lang="toggle" style="display:inline-flex;align-items:center;gap:8px"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg
        >Arabic</a
      ><a
        class="nl"
        href="#"
        data-theme=""
        aria-label="Dark mode"
        style="display:inline-flex;align-items:center"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="12"
          height="12"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg
      ></a>
    </div>
  </div>
  <div style="text-align:center"><span class="pill s" style="font-size:11.5px;padding:5px 12px">Let’s connect</span></div>
  <div style="position:relative;max-width:1040px;width:100%;margin:56px auto 0">
    <div class="w dot" style="margin:0 40px;height:96px;box-shadow:none"></div>
    <h1 class="t" style="position:absolute;left:0;right:0;top:29px;text-align:center;font-size:38px;width:fit-content;margin:0 auto;background:#fff;padding:0 16px">
      Contact
    </h1>
  </div>
  <div class="w" style="max-width:520px;width:fit-content;margin:56px auto 0;padding:12px 20px;box-shadow:4px 4px 0 #111">
    <p class="sm" style="text-align:center;font-size:11px;line-height:1.7">
      Have a project or opportunity in mind? I’m always open to connecting with people who value thoughtful
      design, technology, and continuous learning.
    </p>
  </div>
  <div style="max-width:499px;margin:48px auto 0;display:grid;grid-template-columns:repeat(2,1fr);gap:22px">
    <div class="w" style="box-shadow:5px 5px 0 #111">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div style="padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px">
        <span
          style="width:28px;height:28px;border:2px solid #111;border-radius:7px;box-shadow:2px 2px 0 #111;display:flex;align-items:center;justify-content:center"
          ><svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15">
            <path
              d="M4 4l16 16M20 4L4 20"
              stroke="#111"
              stroke-width="2.6"
              stroke-linecap="round"
            ></path></svg
        ></span>
        <div style="font:800 15px/1.1 Unbounded,sans-serif;letter-spacing:-.03em;margin-top:4px">X</div>
        <a
          class="btn"
          href="https://x.com/RuYq___"
          target="_blank"
          rel="noreferrer"
          style="align-self:flex-start;margin-top:4px;font-size:11px;padding:7px 12px"
          ><span class="bt">Open X</span></a
        >
      </div>
    </div>
    <div class="w" style="box-shadow:5px 5px 0 #111">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div style="padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px">
        <span
          style="width:28px;height:28px;border:2px solid #111;border-radius:7px;box-shadow:2px 2px 0 #111;display:flex;align-items:center;justify-content:center"
          ><svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15">
            <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="#111" stroke-width="2"></rect>
            <path
              d="M3 7l9 7 9-7"
              fill="none"
              stroke="#111"
              stroke-width="2"
              stroke-linejoin="round"
            ></path></svg
        ></span>
        <div style="font:800 15px/1.1 Unbounded,sans-serif;letter-spacing:-.03em;margin-top:4px">Email</div>
        <a
          class="btn"
          href="mailto:renadsa11em@gmail.com"
          style="align-self:flex-start;margin-top:4px;font-size:11px;padding:7px 12px"
          ><span class="bt">Send an email</span></a
        >
      </div>
    </div>
  </div>
  <div
    class="ft"
    style="max-width:1000px;margin:70px auto 0;border-top:2px solid #111;padding-top:28px;display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap"
  >
    <div>
      <div style="font:800 16px Unbounded,sans-serif;letter-spacing:.2em">RENAD</div>
      <div class="sm" style="font-size:12px">Computer Engineer · Software Developer · UI/UX Designer</div>
    </div>
    <div class="sm" style="display:flex;gap:24px;font-size:13px">
      <a href="#">Work</a><a href="#">About</a><a href="#">Experience</a><a href="#">Contact</a>
    </div>
    <div class="sm" style="font-size:12px;font-style:italic">
      Thoughtfully designed. Continuously evolving.
    </div>
  </div>
  <svg
    aria-hidden="true"
    width="54"
    height="54"
    viewBox="0 0 24 24"
    style="position:absolute;left:1240px;top:900px;transform:rotate(-10deg)"
  >
    <path d="M2 12L22 3 15 21 11 13z" fill="#111"></path>
  </svg>
</div>
`
  ),

  'Mob-Home': board(
    390,
    450,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}

.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}

.stack .dot {
  animation: dots 10s linear infinite;
}
@keyframes yr {
  0%,
  100% {
    transform: rotate(-8deg) translateY(0) scale(1);
  }
  25% {
    transform: rotate(-3deg) translateY(-3px) scale(1.06);
  }
  50% {
    transform: rotate(-8deg) translateY(-1px) scale(1);
  }
  75% {
    transform: rotate(-12deg) translateY(-3px) scale(1.06);
  }
}
.dot > .t[style*="rotate"] {
  animation: yr 3.2s ease-in-out infinite;
  transform-origin: 50% 50%;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.hbtn {
  width: auto !important;
  padding: 9px 18px !important;
  font-size: 12px !important;
  border-radius: 9px !important;
  border-width: 2px !important;
  box-shadow: 3px 3px 0 #111 !important;
  gap: 6px !important;
  white-space: nowrap;
}
.hbtn.o {
  padding: 9px 16px !important;
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(16.7% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(50.0% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(83.3% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div class="stack">
    <div style="position:relative;margin-top:24px">
      <div
        class="dot"
        style="height: 34px; border: 2px solid #111; border-radius: 12px; background-color: #fff; display: flex; align-items: center; justify-content: center; position: relative"
      >
        <h1 class="t" style="font-size:14px;background:#fff;padding:0 8px">Renad</h1>
      </div>
      <div class="t" style="position:absolute;right:-2px;top:19px;font-size:19px;-webkit-text-stroke:.8px #111;transform:rotate(-8deg);font-weight:700;font-style:italic;line-height:1">2026</div>
    </div>
    <div style="text-align: center; margin-top: 6px; font-size: 10px">
      <span class="pill" style="font-weight:700">Renad</span>
    </div>
    <div style="width:332px;margin:0 auto">
      <div class="w">
        <div class="wb"><span>– ×</span><span>•••</span></div>
        <div style="padding:16px 14px 18px">
          <div class="sm one" style="letter-spacing: .08em; font-size: 7.5px; margin-bottom: 6px; font-weight: 700; white-space: nowrap">
            COMPUTER ENGINEER ·SOFTWARE DEVELOPER ·UI/UX DESIGNER
          </div>
          <h2 class="t" style="font-size:11px;line-height:1.25;margin-bottom:14px">
            Where Engineering Meets Creativity.
          </h2>
          <div style="display: flex; gap: 6px; justify-content: flex-start; font-size: 6px">
            <a
              class="btn hbtn"
              href="#"
              style="width:62px;padding:1px 0;font-size:6px;border-radius:5px;border-width:1.5px;box-shadow:1.5px 1.5px 0 #111;gap:4px"
              >Explore My Work</a
            >
          </div>
        </div>
      </div>
      <div
        class="sm"
        style="display: flex; justify-content: space-between; font-size: 5px; letter-spacing: .14em; margin-top: 10px"
      >
        <span>SAUDI ARABIA</span><span>SCROLL ↓</span>
      </div>
    </div>
  </div>
</div>
`
  ),

  'Mob-About': board(
    390,
    547,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}

.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}

svg.abl {
  animation: none !important;
  transform: none !important;
}
@keyframes abBrush {
  0.0000% {
    transform: translate(282.1px, 10px);
  }
  21.3909% {
    transform: translate(282.1px, 10px);
  }
  25.7738% {
    transform: translate(209.7px, 62px);
  }
  26.2717% {
    transform: translate(217.7px, 62px);
  }
  26.7697% {
    transform: translate(225.6px, 62px);
  }
  27.2676% {
    transform: translate(233.6px, 62px);
  }
  27.7655% {
    transform: translate(241.6px, 62px);
  }
  28.2635% {
    transform: translate(249.5px, 62px);
  }
  28.7614% {
    transform: translate(257.5px, 62px);
  }
  29.2593% {
    transform: translate(265.4px, 62px);
  }
  29.7573% {
    transform: translate(273.4px, 62px);
  }
  30.2552% {
    transform: translate(281.4px, 62px);
  }
  30.7531% {
    transform: translate(289.3px, 62px);
  }
  31.2510% {
    transform: translate(297.3px, 62px);
  }
  31.7490% {
    transform: translate(305.2px, 62px);
  }
  32.2469% {
    transform: translate(313.2px, 62px);
  }
  32.7448% {
    transform: translate(321.2px, 62px);
  }
  33.2428% {
    transform: translate(322.5px, 68.6px);
  }
  33.7407% {
    transform: translate(315.9px, 69.9px);
  }
  34.2386% {
    transform: translate(307.9px, 69.9px);
  }
  34.7365% {
    transform: translate(299.9px, 69.9px);
  }
  35.2345% {
    transform: translate(292px, 69.9px);
  }
  35.7324% {
    transform: translate(284px, 69.9px);
  }
  36.2303% {
    transform: translate(276.1px, 69.9px);
  }
  36.7283% {
    transform: translate(268.1px, 69.9px);
  }
  37.2262% {
    transform: translate(260.1px, 69.9px);
  }
  37.7241% {
    transform: translate(252.2px, 69.9px);
  }
  38.2221% {
    transform: translate(244.2px, 69.9px);
  }
  38.7200% {
    transform: translate(236.3px, 69.9px);
  }
  39.2179% {
    transform: translate(228.3px, 69.9px);
  }
  39.7158% {
    transform: translate(220.3px, 69.9px);
  }
  40.2138% {
    transform: translate(212.4px, 69.9px);
  }
  40.7117% {
    transform: translate(209.7px, 75.2px);
  }
  41.2096% {
    transform: translate(215px, 77.9px);
  }
  41.7076% {
    transform: translate(223px, 77.9px);
  }
  42.2055% {
    transform: translate(230.9px, 77.9px);
  }
  42.7034% {
    transform: translate(238.9px, 77.9px);
  }
  43.2013% {
    transform: translate(246.9px, 77.9px);
  }
  43.6993% {
    transform: translate(254.8px, 77.9px);
  }
  44.1972% {
    transform: translate(262.8px, 77.9px);
  }
  44.6951% {
    transform: translate(270.8px, 77.9px);
  }
  45.1931% {
    transform: translate(278.7px, 77.9px);
  }
  45.6910% {
    transform: translate(286.7px, 77.9px);
  }
  46.1889% {
    transform: translate(294.6px, 77.9px);
  }
  46.6869% {
    transform: translate(302.6px, 77.9px);
  }
  47.1848% {
    transform: translate(310.6px, 77.9px);
  }
  47.6827% {
    transform: translate(318.5px, 77.9px);
  }
  48.1806% {
    transform: translate(322.5px, 81.9px);
  }
  48.6786% {
    transform: translate(318.5px, 85.9px);
  }
  49.1765% {
    transform: translate(310.6px, 85.9px);
  }
  49.6744% {
    transform: translate(302.6px, 85.9px);
  }
  50.1724% {
    transform: translate(294.6px, 85.9px);
  }
  50.6703% {
    transform: translate(286.7px, 85.9px);
  }
  51.1682% {
    transform: translate(278.7px, 85.9px);
  }
  51.6661% {
    transform: translate(270.8px, 85.9px);
  }
  52.1641% {
    transform: translate(262.8px, 85.9px);
  }
  52.6620% {
    transform: translate(254.8px, 85.9px);
  }
  53.1599% {
    transform: translate(246.9px, 85.9px);
  }
  53.6579% {
    transform: translate(238.9px, 85.9px);
  }
  54.1558% {
    transform: translate(230.9px, 85.9px);
  }
  54.6537% {
    transform: translate(223px, 85.9px);
  }
  55.1517% {
    transform: translate(215px, 85.9px);
  }
  55.6496% {
    transform: translate(209.7px, 88.5px);
  }
  56.1475% {
    transform: translate(212.4px, 93.8px);
  }
  56.6454% {
    transform: translate(220.3px, 93.8px);
  }
  57.1434% {
    transform: translate(228.3px, 93.8px);
  }
  57.6413% {
    transform: translate(236.3px, 93.8px);
  }
  58.1392% {
    transform: translate(244.2px, 93.8px);
  }
  58.6372% {
    transform: translate(252.2px, 93.8px);
  }
  59.1351% {
    transform: translate(260.1px, 93.8px);
  }
  59.6330% {
    transform: translate(268.1px, 93.8px);
  }
  60.1309% {
    transform: translate(276.1px, 93.8px);
  }
  60.6289% {
    transform: translate(284px, 93.8px);
  }
  61.1268% {
    transform: translate(292px, 93.8px);
  }
  61.6247% {
    transform: translate(299.9px, 93.8px);
  }
  62.1227% {
    transform: translate(307.9px, 93.8px);
  }
  62.6206% {
    transform: translate(315.9px, 93.8px);
  }
  63.1185% {
    transform: translate(322.5px, 95.1px);
  }
  63.6165% {
    transform: translate(321.2px, 101.8px);
  }
  64.1144% {
    transform: translate(313.2px, 101.8px);
  }
  64.6123% {
    transform: translate(305.2px, 101.8px);
  }
  65.1102% {
    transform: translate(297.3px, 101.8px);
  }
  65.6082% {
    transform: translate(289.3px, 101.8px);
  }
  66.1061% {
    transform: translate(281.4px, 101.8px);
  }
  66.6040% {
    transform: translate(273.4px, 101.8px);
  }
  67.1020% {
    transform: translate(265.4px, 101.8px);
  }
  67.5999% {
    transform: translate(257.5px, 101.8px);
  }
  68.0978% {
    transform: translate(249.5px, 101.8px);
  }
  68.5957% {
    transform: translate(241.6px, 101.8px);
  }
  69.0937% {
    transform: translate(233.6px, 101.8px);
  }
  69.5916% {
    transform: translate(225.6px, 101.8px);
  }
  70.0895% {
    transform: translate(217.7px, 101.8px);
  }
  70.5875% {
    transform: translate(209.7px, 101.8px);
  }
  73.2613% {
    transform: translate(282.1px, 10px);
  }
  100.0000% {
    transform: translate(282.1px, 10px);
  }
}
@keyframes abArm {
  0.0000% {
    d: path("M274.1 -0.5Q281.7 -4.3 288.9 -5.3");
  }
  21.3909% {
    d: path("M274.1 -0.5Q281.7 -4.3 288.9 -5.3");
  }
  25.7738% {
    d: path("M274.1 -0.5Q251.7 30.4 216.5 46.7");
  }
  26.2717% {
    d: path("M274.1 -0.5Q255.7 29.4 224.5 46.7");
  }
  26.7697% {
    d: path("M274.1 -0.5Q259.7 28.5 232.4 46.7");
  }
  27.2676% {
    d: path("M274.1 -0.5Q263.7 27.5 240.4 46.7");
  }
  27.7655% {
    d: path("M274.1 -0.5Q267.7 26.6 248.4 46.7");
  }
  28.2635% {
    d: path("M274.1 -0.5Q271.6 25.6 256.3 46.7");
  }
  28.7614% {
    d: path("M274.1 -0.5Q275.6 24.7 264.3 46.7");
  }
  29.2593% {
    d: path("M274.1 -0.5Q279.6 23.7 272.2 46.7");
  }
  29.7573% {
    d: path("M274.1 -0.5Q283.6 22.7 280.2 46.7");
  }
  30.2552% {
    d: path("M274.1 -0.5Q287.6 21.8 288.2 46.7");
  }
  30.7531% {
    d: path("M274.1 -0.5Q291.5 20.8 296.1 46.7");
  }
  31.2510% {
    d: path("M274.1 -0.5Q295.5 19.9 304.1 46.7");
  }
  31.7490% {
    d: path("M274.1 -0.5Q299.5 18.9 312.0 46.7");
  }
  32.2469% {
    d: path("M274.1 -0.5Q303.5 18.0 320.0 46.7");
  }
  32.7448% {
    d: path("M274.1 -0.5Q307.5 17.0 328.0 46.7");
  }
  33.2428% {
    d: path("M274.1 -0.5Q308.9 20.2 329.3 53.3");
  }
  33.7407% {
    d: path("M274.1 -0.5Q305.8 21.6 322.7 54.6");
  }
  34.2386% {
    d: path("M274.1 -0.5Q301.8 22.6 314.7 54.6");
  }
  34.7365% {
    d: path("M274.1 -0.5Q297.8 23.5 306.7 54.6");
  }
  35.2345% {
    d: path("M274.1 -0.5Q293.8 24.5 298.8 54.6");
  }
  35.7324% {
    d: path("M274.1 -0.5Q289.8 25.5 290.8 54.6");
  }
  36.2303% {
    d: path("M274.1 -0.5Q285.9 26.4 282.9 54.6");
  }
  36.7283% {
    d: path("M274.1 -0.5Q281.9 27.4 274.9 54.6");
  }
  37.2262% {
    d: path("M274.1 -0.5Q277.9 28.2 266.9 54.6");
  }
  37.7241% {
    d: path("M274.1 -0.5Q273.9 29.2 259.0 54.6");
  }
  38.2221% {
    d: path("M274.1 -0.5Q269.9 30.1 251.0 54.6");
  }
  38.7200% {
    d: path("M274.1 -0.5Q266.0 31.1 243.1 54.6");
  }
  39.2179% {
    d: path("M274.1 -0.5Q262.0 32.1 235.1 54.6");
  }
  39.7158% {
    d: path("M274.1 -0.5Q258.0 33.1 227.1 54.6");
  }
  40.2138% {
    d: path("M274.1 -0.5Q254.0 34.0 219.2 54.6");
  }
  40.7117% {
    d: path("M274.1 -0.5Q253.3 37.0 216.5 59.9");
  }
  41.2096% {
    d: path("M274.1 -0.5Q256.3 37.6 221.8 62.6");
  }
  41.7076% {
    d: path("M274.1 -0.5Q260.3 36.8 229.8 62.6");
  }
  42.2055% {
    d: path("M274.1 -0.5Q264.3 35.8 237.7 62.6");
  }
  42.7034% {
    d: path("M274.1 -0.5Q268.2 34.8 245.7 62.6");
  }
  43.2013% {
    d: path("M274.1 -0.5Q272.2 33.9 253.7 62.6");
  }
  43.6993% {
    d: path("M274.1 -0.5Q276.2 32.9 261.6 62.6");
  }
  44.1972% {
    d: path("M274.1 -0.5Q280.2 32.0 269.6 62.6");
  }
  44.6951% {
    d: path("M274.1 -0.5Q284.2 31.0 277.6 62.6");
  }
  45.1931% {
    d: path("M274.1 -0.5Q288.1 30.1 285.5 62.6");
  }
  45.6910% {
    d: path("M274.1 -0.5Q292.1 29.1 293.5 62.6");
  }
  46.1889% {
    d: path("M274.1 -0.5Q296.1 28.2 301.4 62.6");
  }
  46.6869% {
    d: path("M274.1 -0.5Q300.1 27.2 309.4 62.6");
  }
  47.1848% {
    d: path("M274.1 -0.5Q304.1 26.2 317.4 62.6");
  }
  47.6827% {
    d: path("M274.1 -0.5Q308.0 25.2 325.3 62.6");
  }
  48.1806% {
    d: path("M274.1 -0.5Q310.5 26.8 329.3 66.6");
  }
  48.6786% {
    d: path("M274.1 -0.5Q309.0 29.2 325.3 70.6");
  }
  49.1765% {
    d: path("M274.1 -0.5Q305.0 30.1 317.4 70.6");
  }
  49.6744% {
    d: path("M274.1 -0.5Q301.0 31.1 309.4 70.6");
  }
  50.1724% {
    d: path("M274.1 -0.5Q297.1 32.1 301.4 70.6");
  }
  50.6703% {
    d: path("M274.1 -0.5Q293.1 33.1 293.5 70.6");
  }
  51.1682% {
    d: path("M274.1 -0.5Q289.1 34.0 285.5 70.6");
  }
  51.6661% {
    d: path("M274.1 -0.5Q285.1 35.0 277.6 70.6");
  }
  52.1641% {
    d: path("M274.1 -0.5Q281.1 36.0 269.6 70.6");
  }
  52.6620% {
    d: path("M274.1 -0.5Q277.2 36.9 261.6 70.6");
  }
  53.1599% {
    d: path("M274.1 -0.5Q273.2 37.9 253.7 70.6");
  }
  53.6579% {
    d: path("M274.1 -0.5Q269.2 38.8 245.7 70.6");
  }
  54.1558% {
    d: path("M274.1 -0.5Q265.2 39.8 237.7 70.6");
  }
  54.6537% {
    d: path("M274.1 -0.5Q261.2 40.6 229.8 70.6");
  }
  55.1517% {
    d: path("M274.1 -0.5Q257.3 41.6 221.8 70.6");
  }
  55.6496% {
    d: path("M274.1 -0.5Q254.9 43.6 216.5 73.2");
  }
  56.1475% {
    d: path("M274.1 -0.5Q256.9 46.0 219.2 78.5");
  }
  56.6454% {
    d: path("M274.1 -0.5Q260.9 45.0 227.1 78.5");
  }
  57.1434% {
    d: path("M274.1 -0.5Q264.8 44.1 235.1 78.5");
  }
  57.6413% {
    d: path("M274.1 -0.5Q268.8 43.1 243.1 78.5");
  }
  58.1392% {
    d: path("M274.1 -0.5Q272.8 42.1 251.0 78.5");
  }
  58.6372% {
    d: path("M274.1 -0.5Q276.8 41.1 259.0 78.5");
  }
  59.1351% {
    d: path("M274.1 -0.5Q280.8 40.2 266.9 78.5");
  }
  59.6330% {
    d: path("M274.1 -0.5Q284.7 39.2 274.9 78.5");
  }
  60.1309% {
    d: path("M274.1 -0.5Q288.7 38.2 282.9 78.5");
  }
  60.6289% {
    d: path("M274.1 -0.5Q292.7 37.4 290.8 78.5");
  }
  61.1268% {
    d: path("M274.1 -0.5Q296.7 36.4 298.8 78.5");
  }
  61.6247% {
    d: path("M274.1 -0.5Q300.7 35.5 306.7 78.5");
  }
  62.1227% {
    d: path("M274.1 -0.5Q304.6 34.5 314.7 78.5");
  }
  62.6206% {
    d: path("M274.1 -0.5Q308.6 33.6 322.7 78.5");
  }
  63.1185% {
    d: path("M274.1 -0.5Q312.1 33.4 329.3 79.8");
  }
  63.6165% {
    d: path("M274.1 -0.5Q312.2 36.9 328.0 86.5");
  }
  64.1144% {
    d: path("M274.1 -0.5Q308.3 37.9 320.0 86.5");
  }
  64.6123% {
    d: path("M274.1 -0.5Q304.3 38.8 312.0 86.5");
  }
  65.1102% {
    d: path("M274.1 -0.5Q300.3 39.8 304.1 86.5");
  }
  65.6082% {
    d: path("M274.1 -0.5Q296.3 40.6 296.1 86.5");
  }
  66.1061% {
    d: path("M274.1 -0.5Q292.3 41.6 288.2 86.5");
  }
  66.6040% {
    d: path("M274.1 -0.5Q288.4 42.6 280.2 86.5");
  }
  67.1020% {
    d: path("M274.1 -0.5Q284.4 43.6 272.2 86.5");
  }
  67.5999% {
    d: path("M274.1 -0.5Q280.4 44.6 264.3 86.5");
  }
  68.0978% {
    d: path("M274.1 -0.5Q276.4 45.5 256.3 86.5");
  }
  68.5957% {
    d: path("M274.1 -0.5Q272.4 46.5 248.4 86.5");
  }
  69.0937% {
    d: path("M274.1 -0.5Q268.4 47.4 240.4 86.5");
  }
  69.5916% {
    d: path("M274.1 -0.5Q264.5 48.4 232.4 86.5");
  }
  70.0895% {
    d: path("M274.1 -0.5Q260.5 49.2 224.5 86.5");
  }
  70.5875% {
    d: path("M274.1 -0.5Q256.5 50.2 216.5 86.5");
  }
  73.2613% {
    d: path("M274.1 -0.5Q281.7 -4.3 288.9 -5.3");
  }
  100.0000% {
    d: path("M274.1 -0.5Q281.7 -4.3 288.9 -5.3");
  }
}
@keyframes abP0 {
  0%,
  25.7738% {
    stroke-dashoffset: 1;
    opacity: 1;
  }
  70.5875%,
  91.6813% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  98.8116% {
    stroke-dashoffset: 0;
    opacity: 0;
  }
  98.8710%,
  100% {
    stroke-dashoffset: 1;
    opacity: 0;
  }
}
@keyframes abRise {
  0% {
    transform: translateY(24px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.2, 1);
  }
  21.3909%,
  77.4207% {
    transform: translateY(0);
    animation-timing-function: cubic-bezier(0.5, 0, 0.7, 1);
  }
  90.4929%,
  100% {
    transform: translateY(24px);
  }
}
@keyframes abTool {
  0%,
  18.4200% {
    opacity: 0;
  }
  19.6084%,
  73.5584% {
    opacity: 1;
  }
  76.8265%,
  100% {
    opacity: 0;
  }
}
@keyframes abPeek {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-1.2px);
  }
}
@keyframes abBlink {
  0%,
  92%,
  100% {
    transform: scaleY(1);
  }
  95% {
    transform: scaleY(0.1);
  }
}
.abpaint {
  fill: none;
  stroke: #ffd21f;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation-duration: 16.82956085113232s;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
.abarm {
  fill: none;
  stroke: #111;
  stroke-width: 4;
  stroke-linecap: round;
  animation: abArm 16.82956085113232s linear infinite;
}
.abbrush {
  animation: abBrush 16.82956085113232s linear infinite;
}
.abtool {
  animation: abTool 16.82956085113232s linear infinite;
}
.abhead {
  animation: abRise 16.82956085113232s linear infinite;
}
.abbob {
  animation: abPeek 3.2s ease-in-out infinite;
}
.abeye {
  transform-box: view-box;
  transform-origin: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .abpaint {
    stroke-dashoffset: 0 !important;
    opacity: 1;
  }
  .abtool {
    display: none;
  }
  .abhead {
    transform: none !important;
  }
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(16.7% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(50.0% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(83.3% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div class="hd">
    <div class="dot"><h1 class="t">About</h1></div>
  </div>
  <div style="text-align:center;margin-bottom:26px"><span class="pill" style="font-weight:700">Welcome!</span></div>
  <div style="position:relative;height:0"></div>
  <div class="w aboutwin" style="padding-bottom: 14px; min-height: 170px">
    <div class="wb"><span>– ×</span><span>•••</span></div>
    <div style="position:relative;padding:8px 10px 0">
      <div style="display:flex;gap:10px;align-items:flex-start;margin:10px 4px 0">
        <div
          style="position:relative;flex:1.25;border:1px solid #111;padding:12px 8px 10px;text-align:center;box-sizing:border-box"
        >
          <i style="position:absolute;left:-3px;top:-3px;width:6px;height:6px;background:#111"></i
          ><i style="position:absolute;right:-3px;top:-3px;width:6px;height:6px;background:#111"></i
          ><i style="position:absolute;left:-3px;bottom:-3px;width:6px;height:6px;background:#111"></i
          ><i style="position:absolute;right:-3px;bottom:-3px;width:6px;height:6px;background:#111"></i>
          <h2 class="t" style="font-size:11px;margin-bottom:6px">Hi!</h2>
          <p class="sm" style="margin-bottom: 8px; font-size: 6px">
            I’m Renad, a Computer Engineering graduate from Taif University.
          </p>
          <p class="sm" style="margin-bottom: 8px; font-size: 6px">
            I mix engineering basics with hands-on learning in apps, interface design, and team projects.
          </p>
          <p class="sm" style="font-size: 6px">
            I love learning, building, and seeing how tech and good design come together.
          </p>
        </div>
        <div class="w info" style="flex:1;margin:8px 3px 0 0;box-shadow:3px 3px 0 #111">
          <div class="wb" style="justify-content:flex-end"><span>•••</span></div>
          <div style="padding:7px 9px">
            <div class="sm" style="font-weight:700;font-size:7px">Major</div>
            <div class="sm" style="margin-bottom: 6px; font-size: 6px">
              Computer Engineering · Taif University
            </div>
            <div class="sm" style="font-weight:700;font-size:7px">Grade</div>
            <div class="sm" style="margin-bottom: 6px; font-size: 6px">Excellent, with Honors</div>
            <div class="sm" style="font-weight:700;font-size:7px">Languages</div>
            <div class="sm" style="font-size: 6px">Arabic</div>
            <div class="sm" style="font-size: 6px">English</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
`
  ),

  'Mob-Projects': board(
    390,
    680,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}

.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}
@media (prefers-reduced-motion: reduce) {
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}
.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.gh {
  max-width: 290px;
  margin-left: auto !important;
  margin-right: auto !important;
}
.gh .t {
  font-size: 9px !important;
}
.gh p {
  font-size: 8px !important;
  line-height: 1.4 !important;
}
.gh .sm {
  font-size: 7.5px !important;
}
.gh .pill {
  font-size: 7px !important;
  padding: 1px 6px !important;
}
.gh > div:nth-child(2) span:first-child {
  transform: scale(0.8);
  transform-origin: left center;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.cbox .cr {
  display: block;
  white-space: nowrap;
  color: #fff;
  letter-spacing: 0;
  font:
    400 15px/2.1 "Space Mono",
    monospace;
}
.cbox .L {
  opacity: 0;
  animation-duration: 36.04s;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
.cbox .G {
  position: absolute;
  opacity: 0;
  color: #fff;
  font:
    400 15px/2.1 "Space Mono",
    monospace;
  white-space: nowrap;
  pointer-events: none;
  z-index: 4;
  animation-duration: 36.04s;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  width: 9.18px;
  text-align: left;
}
.cbox .cat {
  position: absolute;
  left: 0;
  top: 0;
  width: 44.2px;
  height: 26px;
  z-index: 3;
  pointer-events: none;
  animation: ct 36.04s linear infinite;
}
.cbox .cat .cf {
  width: 100%;
  height: 100%;
  animation: cf 36.04s step-end infinite;
}
.cbox .cat svg {
  display: block;
  width: 100%;
  height: 100%;
  animation: cwalk 0.28s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
.cbox .kb {
  position: absolute;
  z-index: 1;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 9.9px;
  box-sizing: border-box;
}
.cbox .tile {
  position: absolute;
  border: 1px solid #fff;
  border-radius: 4px;
  box-sizing: border-box;
  width: 22px;
  height: 22px;
  color: #fff;
  font:
    700 12.1px/20px "Space Mono",
    monospace;
  text-align: center;
  background: #151515;
}
@media (prefers-reduced-motion: reduce) {
  .cbox .L {
    opacity: 1 !important;
  }
  .cbox .cat,
  .cbox .G,
  .cbox .tile {
    display: none;
  }
}
.cbox .cat svg {
  filter: drop-shadow(1px 0 0 #151515) drop-shadow(-1px 0 0 #151515) drop-shadow(0 1px 0 #151515)
    drop-shadow(0 -1px 0 #151515);
}
.cbox .kb {
  z-index: 1;
}
.cbox .cat {
  z-index: 3;
}
.cbox .G {
  z-index: 4;
}
.cbox .tile[data-k="A"] {
  animation: tk_A 36.04s linear infinite;
}
.cbox .tile[data-k="L"] {
  animation: tk_L 36.04s linear infinite;
}
.cbox .tile[data-k="M"] {
  animation: tk_M 36.04s linear infinite;
}
.cbox .tile[data-k="C"] {
  animation: tk_C 36.04s linear infinite;
}
.cbox .tile[data-k="I"] {
  animation: tk_I 36.04s linear infinite;
}
.cbox .tile[data-k="T"] {
  animation: tk_T 36.04s linear infinite;
}
.cbox .tile[data-k="Y"] {
  animation: tk_Y 36.04s linear infinite;
}
.cbox .tile[data-k="P"] {
  animation: tk_P 36.04s linear infinite;
}
.cbox .tile[data-k="U"] {
  animation: tk_U 36.04s linear infinite;
}
.cbox .tile[data-k="S"] {
  animation: tk_S 36.04s linear infinite;
}
.cbox .tile[data-k="E"] {
  animation: tk_E 36.04s linear infinite;
}
.cbox .tile[data-k="F"] {
  animation: tk_F 36.04s linear infinite;
}
.cbox .tile[data-k="O"] {
  animation: tk_O 36.04s linear infinite;
}
.cbox .tile[data-k="R"] {
  animation: tk_R 36.04s linear infinite;
}
.cbox .tile[data-k="Z"] {
  animation: tk_Z 36.04s linear infinite;
}
.cbox .tile[data-k="H"] {
  animation: tk_H 36.04s linear infinite;
}
.cbox .tile[data-k="K"] {
  animation: tk_K 36.04s linear infinite;
}
.cbox .tile[data-k="N"] {
  animation: tk_N 36.04s linear infinite;
}
.cbox .tile {
  transition: none;
}
.cbox .cat svg {
  animation-duration: 0.34s;
}
.cbox .cat svg {
  animation-duration: 0.5s;
}
.cbox .G {
  filter: drop-shadow(0 1px 0 #151515);
}

.cbox .gw {
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  animation: gf 36.04s step-end infinite;
}

.cbox .cat svg {
  animation-duration: 0.3s;
}

.cbox .cat svg {
  animation-duration: 0.22s;
}

.dk {
  zoom: 0.68;
  display: block;
  margin: 0 auto;
}
.dk .w {
  border: 2px solid #111;
  border-radius: 14px;
  background: #fff;
  box-shadow: 8px 8px 0 #111;
  overflow: hidden;
  width: auto;
  height: auto;
}
.dk .wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 10px;
  border-bottom: 2px solid #111;
  font:
    700 12px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dk .wb span:last-child {
  letter-spacing: 0.2em;
}
.dk .sm {
  font:
    400 12.5px/1.9 "Space Mono",
    monospace;
  margin: 0;
}
.dk .pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 4px 4px 0 #111;
  padding: 7px 18px;
  font:
    700 13px "Space Mono",
    monospace;
}
.dk .pill.s {
  font-size: 11.5px;
  padding: 5px 12px;
}
.dk .gh .pill {
  font-size: 8.5px !important;
  padding: 1px 9px !important;
  box-shadow: 1.5px 1.5px 0 #111 !important;
}
.q {
  position: absolute;
  width: 10px;
  height: 10px;
}
.dk .nd {
  width: 22px;
  height: 22px;
  border: 2px solid #111;
  border-radius: 50%;
  flex: none;
  display: grid;
  place-items: center;
  background: #fff;
}
.dk .nd.done {
  background: #111;
}
.dk .nd.so {
  border-style: dashed;
}
.dk .nd.pr::after {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #111;
  animation: dghp 1.4s ease-in-out infinite;
}
.dk .sl {
  flex: 1;
  height: 0;
  border-top: 2px solid #111;
}
.dk .fl {
  flex: 1;
  height: 2px;
  background: repeating-linear-gradient(90deg, #111 0 8px, transparent 8px 16px);
  background-size: 16px 2px;
  animation: dghf 1s linear infinite;
}
@keyframes dghp {
  0%,
  100% {
    transform: scale(0.6);
    opacity: 0.5;
  }
  50% {
    transform: scale(1.25);
    opacity: 1;
  }
}
@keyframes dghf {
  to {
    background-position: 16px 0;
  }
}
@keyframes shd {
  0%,
  100% {
    text-shadow:
      3px 3px 0 #fff,
      6px 6px 0 #111;
  }
  50% {
    text-shadow:
      3px 3px 0 #fff,
      10px 10px 0 #111;
  }
}
@keyframes ghf {
  to {
    background-position: 16px 0;
  }
}
@keyframes ghp {
  0%,
  100% {
    transform: scale(0.6);
    opacity: 0.5;
  }
  50% {
    transform: scale(1.25);
    opacity: 1;
  }
}
@keyframes cwalk {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-1.8px);
  }
}
@keyframes ct {
  0.0000% {
    transform: translate(317.2px, 363.5px);
    animation-timing-function: linear;
  }
  0.7028% {
    transform: translate(317.2px, 363.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  1.2764% {
    transform: translate(135.9px, 360.14px);
    animation-timing-function: linear;
  }
  1.4013% {
    transform: translate(135.9px, 360.14px);
    animation-timing-function: ease-in-out;
  }
  1.6094% {
    transform: translate(173.47px, 360.14px);
    animation-timing-function: linear;
  }
  1.6649% {
    transform: translate(173.47px, 360.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  2.1858% {
    transform: translate(74.59px, 26.5px);
    animation-timing-function: linear;
  }
  2.3245% {
    transform: translate(74.59px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  2.8195% {
    transform: translate(223.4px, 310.14px);
    animation-timing-function: linear;
  }
  2.9443% {
    transform: translate(223.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  3.1524% {
    transform: translate(260.97px, 310.14px);
    animation-timing-function: linear;
  }
  3.2079% {
    transform: translate(260.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  3.7288% {
    transform: translate(83.77px, 26.5px);
    animation-timing-function: linear;
  }
  3.8676% {
    transform: translate(83.77px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  4.3625% {
    transform: translate(148.4px, 310.14px);
    animation-timing-function: linear;
  }
  4.4874% {
    transform: translate(148.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  4.6955% {
    transform: translate(185.97px, 310.14px);
    animation-timing-function: linear;
  }
  4.7510% {
    transform: translate(185.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  5.2719% {
    transform: translate(92.95px, 26.5px);
    animation-timing-function: linear;
  }
  5.4106% {
    transform: translate(92.95px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  5.9055% {
    transform: translate(173.4px, 310.14px);
    animation-timing-function: linear;
  }
  6.0304% {
    transform: translate(173.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  6.2385% {
    transform: translate(210.97px, 310.14px);
    animation-timing-function: linear;
  }
  6.2940% {
    transform: translate(210.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  6.8149% {
    transform: translate(102.13px, 26.5px);
    animation-timing-function: linear;
  }
  6.9536% {
    transform: translate(102.13px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  7.4486% {
    transform: translate(273.4px, 310.14px);
    animation-timing-function: linear;
  }
  7.5734% {
    transform: translate(273.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  7.7815% {
    transform: translate(310.97px, 310.14px);
    animation-timing-function: linear;
  }
  7.8370% {
    transform: translate(310.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  8.3579% {
    transform: translate(120.49px, 26.5px);
    animation-timing-function: linear;
  }
  8.4967% {
    transform: translate(120.49px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  8.9916% {
    transform: translate(198.4px, 310.14px);
    animation-timing-function: linear;
  }
  9.1165% {
    transform: translate(198.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  9.3246% {
    transform: translate(235.97px, 310.14px);
    animation-timing-function: linear;
  }
  9.3801% {
    transform: translate(235.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  9.9010% {
    transform: translate(129.67px, 26.5px);
    animation-timing-function: linear;
  }
  10.0397% {
    transform: translate(129.67px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  10.5346% {
    transform: translate(260.9px, 335.14px);
    animation-timing-function: linear;
  }
  10.6595% {
    transform: translate(260.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  10.8676% {
    transform: translate(298.47px, 335.14px);
    animation-timing-function: linear;
  }
  10.9231% {
    transform: translate(298.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  11.4440% {
    transform: translate(138.85px, 26.5px);
    animation-timing-function: linear;
  }
  11.5827% {
    transform: translate(138.85px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  12.0777% {
    transform: translate(85.9px, 335.14px);
    animation-timing-function: linear;
  }
  12.2025% {
    transform: translate(85.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  12.4106% {
    transform: translate(123.47px, 335.14px);
    animation-timing-function: linear;
  }
  12.4661% {
    transform: translate(123.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  12.9870% {
    transform: translate(148.03px, 26.5px);
    animation-timing-function: linear;
  }
  13.1258% {
    transform: translate(148.03px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  13.6207% {
    transform: translate(98.4px, 310.14px);
    animation-timing-function: linear;
  }
  13.7456% {
    transform: translate(98.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  13.9537% {
    transform: translate(135.97px, 310.14px);
    animation-timing-function: linear;
  }
  14.0092% {
    transform: translate(135.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  14.5301% {
    transform: translate(157.21px, 26.5px);
    animation-timing-function: linear;
  }
  14.6688% {
    transform: translate(157.21px, 26.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  15.1637% {
    transform: translate(85.9px, 360.14px);
    animation-timing-function: linear;
  }
  15.2886% {
    transform: translate(85.9px, 360.14px);
    animation-timing-function: ease-in-out;
  }
  15.4967% {
    transform: translate(123.47px, 360.14px);
    animation-timing-function: linear;
  }
  15.5522% {
    transform: translate(123.47px, 360.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  16.0731% {
    transform: translate(74.59px, 58px);
    animation-timing-function: linear;
  }
  16.2118% {
    transform: translate(74.59px, 58px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  16.7068% {
    transform: translate(185.9px, 335.14px);
    animation-timing-function: linear;
  }
  16.8316% {
    transform: translate(185.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  17.0397% {
    transform: translate(223.47px, 335.14px);
    animation-timing-function: linear;
  }
  17.0952% {
    transform: translate(223.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  17.6161% {
    transform: translate(83.77px, 58px);
    animation-timing-function: linear;
  }
  17.7549% {
    transform: translate(83.77px, 58px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  18.2498% {
    transform: translate(223.4px, 310.14px);
    animation-timing-function: linear;
  }
  18.3747% {
    transform: translate(223.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  18.5828% {
    transform: translate(260.97px, 310.14px);
    animation-timing-function: linear;
  }
  18.6383% {
    transform: translate(260.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  19.1592% {
    transform: translate(92.95px, 58px);
    animation-timing-function: linear;
  }
  19.2979% {
    transform: translate(92.95px, 58px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  19.7928% {
    transform: translate(273.4px, 310.14px);
    animation-timing-function: linear;
  }
  19.9177% {
    transform: translate(273.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  20.1258% {
    transform: translate(310.97px, 310.14px);
    animation-timing-function: linear;
  }
  20.1813% {
    transform: translate(310.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  20.7022% {
    transform: translate(74.59px, 89.5px);
    animation-timing-function: linear;
  }
  20.8409% {
    transform: translate(74.59px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  21.3359% {
    transform: translate(60.9px, 335.14px);
    animation-timing-function: linear;
  }
  21.4607% {
    transform: translate(60.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  21.6688% {
    transform: translate(98.47px, 335.14px);
    animation-timing-function: linear;
  }
  21.7243% {
    transform: translate(98.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  22.2452% {
    transform: translate(83.77px, 89.5px);
    animation-timing-function: linear;
  }
  22.3840% {
    transform: translate(83.77px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  22.8789% {
    transform: translate(223.4px, 310.14px);
    animation-timing-function: linear;
  }
  23.0038% {
    transform: translate(223.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  23.2119% {
    transform: translate(260.97px, 310.14px);
    animation-timing-function: linear;
  }
  23.2674% {
    transform: translate(260.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  23.7883% {
    transform: translate(92.95px, 89.5px);
    animation-timing-function: linear;
  }
  23.9270% {
    transform: translate(92.95px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  24.4219% {
    transform: translate(135.9px, 360.14px);
    animation-timing-function: linear;
  }
  24.5468% {
    transform: translate(135.9px, 360.14px);
    animation-timing-function: ease-in-out;
  }
  24.7549% {
    transform: translate(173.47px, 360.14px);
    animation-timing-function: linear;
  }
  24.8104% {
    transform: translate(173.47px, 360.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  25.3313% {
    transform: translate(102.13px, 89.5px);
    animation-timing-function: linear;
  }
  25.4700% {
    transform: translate(102.13px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  25.9650% {
    transform: translate(273.4px, 310.14px);
    animation-timing-function: linear;
  }
  26.0898% {
    transform: translate(273.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  26.2979% {
    transform: translate(310.97px, 310.14px);
    animation-timing-function: linear;
  }
  26.3534% {
    transform: translate(310.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  26.8743% {
    transform: translate(120.49px, 89.5px);
    animation-timing-function: linear;
  }
  27.0131% {
    transform: translate(120.49px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  27.5080% {
    transform: translate(260.9px, 335.14px);
    animation-timing-function: linear;
  }
  27.6329% {
    transform: translate(260.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  27.8410% {
    transform: translate(298.47px, 335.14px);
    animation-timing-function: linear;
  }
  27.8965% {
    transform: translate(298.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  28.4174% {
    transform: translate(129.67px, 89.5px);
    animation-timing-function: linear;
  }
  28.5561% {
    transform: translate(129.67px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  29.0510% {
    transform: translate(60.9px, 335.14px);
    animation-timing-function: linear;
  }
  29.1759% {
    transform: translate(60.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  29.3840% {
    transform: translate(98.47px, 335.14px);
    animation-timing-function: linear;
  }
  29.4395% {
    transform: translate(98.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  29.9604% {
    transform: translate(138.85px, 89.5px);
    animation-timing-function: linear;
  }
  30.0991% {
    transform: translate(138.85px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  30.5941% {
    transform: translate(148.4px, 310.14px);
    animation-timing-function: linear;
  }
  30.7189% {
    transform: translate(148.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  30.9270% {
    transform: translate(185.97px, 310.14px);
    animation-timing-function: linear;
  }
  30.9825% {
    transform: translate(185.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  31.5034% {
    transform: translate(148.03px, 89.5px);
    animation-timing-function: linear;
  }
  31.6422% {
    transform: translate(148.03px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  32.1371% {
    transform: translate(135.9px, 335.14px);
    animation-timing-function: linear;
  }
  32.2620% {
    transform: translate(135.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  32.4701% {
    transform: translate(173.47px, 335.14px);
    animation-timing-function: linear;
  }
  32.5256% {
    transform: translate(173.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  33.0465% {
    transform: translate(157.21px, 89.5px);
    animation-timing-function: linear;
  }
  33.1852% {
    transform: translate(157.21px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  33.6801% {
    transform: translate(248.4px, 310.14px);
    animation-timing-function: linear;
  }
  33.8050% {
    transform: translate(248.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  34.0131% {
    transform: translate(285.97px, 310.14px);
    animation-timing-function: linear;
  }
  34.0686% {
    transform: translate(285.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  34.5895% {
    transform: translate(166.39px, 89.5px);
    animation-timing-function: linear;
  }
  34.7282% {
    transform: translate(166.39px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  35.2232% {
    transform: translate(123.4px, 310.14px);
    animation-timing-function: linear;
  }
  35.3480% {
    transform: translate(123.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  35.5561% {
    transform: translate(160.97px, 310.14px);
    animation-timing-function: linear;
  }
  35.6116% {
    transform: translate(160.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  36.1325% {
    transform: translate(175.57px, 89.5px);
    animation-timing-function: linear;
  }
  36.2713% {
    transform: translate(175.57px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  36.7662% {
    transform: translate(235.9px, 360.14px);
    animation-timing-function: linear;
  }
  36.8911% {
    transform: translate(235.9px, 360.14px);
    animation-timing-function: ease-in-out;
  }
  37.0992% {
    transform: translate(273.47px, 360.14px);
    animation-timing-function: linear;
  }
  37.1547% {
    transform: translate(273.47px, 360.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  37.6756% {
    transform: translate(184.75px, 89.5px);
    animation-timing-function: linear;
  }
  37.8143% {
    transform: translate(184.75px, 89.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  38.3092% {
    transform: translate(273.4px, 310.14px);
    animation-timing-function: linear;
  }
  38.4341% {
    transform: translate(273.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  38.6422% {
    transform: translate(310.97px, 310.14px);
    animation-timing-function: linear;
  }
  38.6977% {
    transform: translate(310.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  39.2186% {
    transform: translate(74.59px, 121px);
    animation-timing-function: linear;
  }
  39.3573% {
    transform: translate(74.59px, 121px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  39.8523% {
    transform: translate(60.9px, 335.14px);
    animation-timing-function: linear;
  }
  39.9771% {
    transform: translate(60.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  40.1852% {
    transform: translate(98.47px, 335.14px);
    animation-timing-function: linear;
  }
  40.2407% {
    transform: translate(98.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  40.7616% {
    transform: translate(83.77px, 121px);
    animation-timing-function: linear;
  }
  40.9004% {
    transform: translate(83.77px, 121px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  41.3953% {
    transform: translate(123.4px, 310.14px);
    animation-timing-function: linear;
  }
  41.5202% {
    transform: translate(123.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  41.7283% {
    transform: translate(160.97px, 310.14px);
    animation-timing-function: linear;
  }
  41.7838% {
    transform: translate(160.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  42.3047% {
    transform: translate(92.95px, 121px);
    animation-timing-function: linear;
  }
  42.4434% {
    transform: translate(92.95px, 121px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  42.9383% {
    transform: translate(235.9px, 335.14px);
    animation-timing-function: linear;
  }
  43.0632% {
    transform: translate(235.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  43.2713% {
    transform: translate(273.47px, 335.14px);
    animation-timing-function: linear;
  }
  43.3268% {
    transform: translate(273.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  43.8477% {
    transform: translate(102.13px, 121px);
    animation-timing-function: linear;
  }
  43.9864% {
    transform: translate(102.13px, 121px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  44.4814% {
    transform: translate(260.9px, 335.14px);
    animation-timing-function: linear;
  }
  44.6062% {
    transform: translate(260.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  44.8143% {
    transform: translate(298.47px, 335.14px);
    animation-timing-function: linear;
  }
  44.8698% {
    transform: translate(298.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  45.3907% {
    transform: translate(111.31px, 121px);
    animation-timing-function: linear;
  }
  45.5295% {
    transform: translate(111.31px, 121px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  46.0244% {
    transform: translate(173.4px, 310.14px);
    animation-timing-function: linear;
  }
  46.1493% {
    transform: translate(173.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  46.3574% {
    transform: translate(210.97px, 310.14px);
    animation-timing-function: linear;
  }
  46.4129% {
    transform: translate(210.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  46.9338% {
    transform: translate(120.49px, 121px);
    animation-timing-function: linear;
  }
  47.0725% {
    transform: translate(120.49px, 121px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  47.5674% {
    transform: translate(160.9px, 360.14px);
    animation-timing-function: linear;
  }
  47.6923% {
    transform: translate(160.9px, 360.14px);
    animation-timing-function: ease-in-out;
  }
  47.9004% {
    transform: translate(198.47px, 360.14px);
    animation-timing-function: linear;
  }
  47.9559% {
    transform: translate(198.47px, 360.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  48.4768% {
    transform: translate(74.59px, 152.5px);
    animation-timing-function: linear;
  }
  48.6155% {
    transform: translate(74.59px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  49.1105% {
    transform: translate(248.4px, 310.14px);
    animation-timing-function: linear;
  }
  49.2353% {
    transform: translate(248.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  49.4434% {
    transform: translate(285.97px, 310.14px);
    animation-timing-function: linear;
  }
  49.4989% {
    transform: translate(285.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  50.0198% {
    transform: translate(83.77px, 152.5px);
    animation-timing-function: linear;
  }
  50.1586% {
    transform: translate(83.77px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  50.6535% {
    transform: translate(223.4px, 310.14px);
    animation-timing-function: linear;
  }
  50.7784% {
    transform: translate(223.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  50.9865% {
    transform: translate(260.97px, 310.14px);
    animation-timing-function: linear;
  }
  51.0420% {
    transform: translate(260.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  51.5629% {
    transform: translate(92.95px, 152.5px);
    animation-timing-function: linear;
  }
  51.7016% {
    transform: translate(92.95px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  52.1965% {
    transform: translate(135.9px, 360.14px);
    animation-timing-function: linear;
  }
  52.3214% {
    transform: translate(135.9px, 360.14px);
    animation-timing-function: ease-in-out;
  }
  52.5295% {
    transform: translate(173.47px, 360.14px);
    animation-timing-function: linear;
  }
  52.5850% {
    transform: translate(173.47px, 360.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  53.1059% {
    transform: translate(102.13px, 152.5px);
    animation-timing-function: linear;
  }
  53.2446% {
    transform: translate(102.13px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  53.7396% {
    transform: translate(98.4px, 310.14px);
    animation-timing-function: linear;
  }
  53.8644% {
    transform: translate(98.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  54.0725% {
    transform: translate(135.97px, 310.14px);
    animation-timing-function: linear;
  }
  54.1280% {
    transform: translate(135.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  54.6489% {
    transform: translate(111.31px, 152.5px);
    animation-timing-function: linear;
  }
  54.7877% {
    transform: translate(111.31px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  55.2826% {
    transform: translate(260.9px, 335.14px);
    animation-timing-function: linear;
  }
  55.4075% {
    transform: translate(260.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  55.6156% {
    transform: translate(298.47px, 335.14px);
    animation-timing-function: linear;
  }
  55.6711% {
    transform: translate(298.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  56.1920% {
    transform: translate(129.67px, 152.5px);
    animation-timing-function: linear;
  }
  56.3307% {
    transform: translate(129.67px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  56.8256% {
    transform: translate(248.4px, 310.14px);
    animation-timing-function: linear;
  }
  56.9505% {
    transform: translate(248.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  57.1586% {
    transform: translate(285.97px, 310.14px);
    animation-timing-function: linear;
  }
  57.2141% {
    transform: translate(285.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  57.7350% {
    transform: translate(138.85px, 152.5px);
    animation-timing-function: linear;
  }
  57.8737% {
    transform: translate(138.85px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  58.3687% {
    transform: translate(135.9px, 360.14px);
    animation-timing-function: linear;
  }
  58.4935% {
    transform: translate(135.9px, 360.14px);
    animation-timing-function: ease-in-out;
  }
  58.7017% {
    transform: translate(173.47px, 360.14px);
    animation-timing-function: linear;
  }
  58.7571% {
    transform: translate(173.47px, 360.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  59.2780% {
    transform: translate(148.03px, 152.5px);
    animation-timing-function: linear;
  }
  59.4168% {
    transform: translate(148.03px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  59.9117% {
    transform: translate(235.9px, 335.14px);
    animation-timing-function: linear;
  }
  60.0366% {
    transform: translate(235.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  60.2447% {
    transform: translate(273.47px, 335.14px);
    animation-timing-function: linear;
  }
  60.3002% {
    transform: translate(273.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  60.8211% {
    transform: translate(157.21px, 152.5px);
    animation-timing-function: linear;
  }
  60.9598% {
    transform: translate(157.21px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  61.4547% {
    transform: translate(85.9px, 335.14px);
    animation-timing-function: linear;
  }
  61.5796% {
    transform: translate(85.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  61.7877% {
    transform: translate(123.47px, 335.14px);
    animation-timing-function: linear;
  }
  61.8432% {
    transform: translate(123.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  62.3641% {
    transform: translate(175.57px, 152.5px);
    animation-timing-function: linear;
  }
  62.5028% {
    transform: translate(175.57px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  62.9978% {
    transform: translate(173.4px, 310.14px);
    animation-timing-function: linear;
  }
  63.1226% {
    transform: translate(173.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  63.3308% {
    transform: translate(210.97px, 310.14px);
    animation-timing-function: linear;
  }
  63.3862% {
    transform: translate(210.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  63.9071% {
    transform: translate(184.75px, 152.5px);
    animation-timing-function: linear;
  }
  64.0459% {
    transform: translate(184.75px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  64.5408% {
    transform: translate(85.9px, 335.14px);
    animation-timing-function: linear;
  }
  64.6657% {
    transform: translate(85.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  64.8738% {
    transform: translate(123.47px, 335.14px);
    animation-timing-function: linear;
  }
  64.9293% {
    transform: translate(123.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  65.4502% {
    transform: translate(193.93px, 152.5px);
    animation-timing-function: linear;
  }
  65.5889% {
    transform: translate(193.93px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  66.0838% {
    transform: translate(148.4px, 310.14px);
    animation-timing-function: linear;
  }
  66.2087% {
    transform: translate(148.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  66.4168% {
    transform: translate(185.97px, 310.14px);
    animation-timing-function: linear;
  }
  66.4723% {
    transform: translate(185.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  66.9932% {
    transform: translate(203.11px, 152.5px);
    animation-timing-function: linear;
  }
  67.1319% {
    transform: translate(203.11px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  67.6269% {
    transform: translate(98.4px, 310.14px);
    animation-timing-function: linear;
  }
  67.7517% {
    transform: translate(98.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  67.9599% {
    transform: translate(135.97px, 310.14px);
    animation-timing-function: linear;
  }
  68.0153% {
    transform: translate(135.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68.5362% {
    transform: translate(212.29px, 152.5px);
    animation-timing-function: linear;
  }
  68.6750% {
    transform: translate(212.29px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  69.1699% {
    transform: translate(235.9px, 360.14px);
    animation-timing-function: linear;
  }
  69.2948% {
    transform: translate(235.9px, 360.14px);
    animation-timing-function: ease-in-out;
  }
  69.5029% {
    transform: translate(273.47px, 360.14px);
    animation-timing-function: linear;
  }
  69.5584% {
    transform: translate(273.47px, 360.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  70.0793% {
    transform: translate(221.47px, 152.5px);
    animation-timing-function: linear;
  }
  70.2180% {
    transform: translate(221.47px, 152.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  70.7129% {
    transform: translate(148.4px, 310.14px);
    animation-timing-function: linear;
  }
  70.8378% {
    transform: translate(148.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  71.0459% {
    transform: translate(185.97px, 310.14px);
    animation-timing-function: linear;
  }
  71.1014% {
    transform: translate(185.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  71.6223% {
    transform: translate(74.59px, 184px);
    animation-timing-function: linear;
  }
  71.7610% {
    transform: translate(74.59px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  72.2560% {
    transform: translate(60.9px, 335.14px);
    animation-timing-function: linear;
  }
  72.3808% {
    transform: translate(60.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  72.5890% {
    transform: translate(98.47px, 335.14px);
    animation-timing-function: linear;
  }
  72.6444% {
    transform: translate(98.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  73.1653% {
    transform: translate(83.77px, 184px);
    animation-timing-function: linear;
  }
  73.3041% {
    transform: translate(83.77px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  73.7990% {
    transform: translate(235.9px, 360.14px);
    animation-timing-function: linear;
  }
  73.9239% {
    transform: translate(235.9px, 360.14px);
    animation-timing-function: ease-in-out;
  }
  74.1320% {
    transform: translate(273.47px, 360.14px);
    animation-timing-function: linear;
  }
  74.1875% {
    transform: translate(273.47px, 360.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  74.7084% {
    transform: translate(92.95px, 184px);
    animation-timing-function: linear;
  }
  74.8471% {
    transform: translate(92.95px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  75.3420% {
    transform: translate(98.4px, 310.14px);
    animation-timing-function: linear;
  }
  75.4669% {
    transform: translate(98.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  75.6750% {
    transform: translate(135.97px, 310.14px);
    animation-timing-function: linear;
  }
  75.7305% {
    transform: translate(135.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  76.2514% {
    transform: translate(102.13px, 184px);
    animation-timing-function: linear;
  }
  76.3901% {
    transform: translate(102.13px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  76.8851% {
    transform: translate(98.4px, 310.14px);
    animation-timing-function: linear;
  }
  77.0099% {
    transform: translate(98.4px, 310.14px);
    animation-timing-function: ease-in-out;
  }
  77.2181% {
    transform: translate(135.97px, 310.14px);
    animation-timing-function: linear;
  }
  77.2736% {
    transform: translate(135.97px, 310.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  77.7944% {
    transform: translate(111.31px, 184px);
    animation-timing-function: linear;
  }
  77.9332% {
    transform: translate(111.31px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  78.4281% {
    transform: translate(210.9px, 360.14px);
    animation-timing-function: linear;
  }
  78.5530% {
    transform: translate(210.9px, 360.14px);
    animation-timing-function: ease-in-out;
  }
  78.7611% {
    transform: translate(248.47px, 360.14px);
    animation-timing-function: linear;
  }
  78.8166% {
    transform: translate(248.47px, 360.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  79.3375% {
    transform: translate(120.49px, 184px);
    animation-timing-function: linear;
  }
  79.4762% {
    transform: translate(120.49px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  79.9712% {
    transform: translate(235.9px, 335.14px);
    animation-timing-function: linear;
  }
  80.0960% {
    transform: translate(235.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  80.3041% {
    transform: translate(273.47px, 335.14px);
    animation-timing-function: linear;
  }
  80.3596% {
    transform: translate(273.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  80.8805% {
    transform: translate(129.67px, 184px);
    animation-timing-function: linear;
  }
  81.0192% {
    transform: translate(129.67px, 184px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  81.5142% {
    transform: translate(60.9px, 335.14px);
    animation-timing-function: linear;
  }
  81.6390% {
    transform: translate(60.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  81.8472% {
    transform: translate(98.47px, 335.14px);
    animation-timing-function: linear;
  }
  81.9027% {
    transform: translate(98.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  82.4235% {
    transform: translate(74.59px, 215.5px);
    animation-timing-function: linear;
  }
  82.5623% {
    transform: translate(74.59px, 215.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  83.0572% {
    transform: translate(260.9px, 335.14px);
    animation-timing-function: linear;
  }
  83.1821% {
    transform: translate(260.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  83.3902% {
    transform: translate(298.47px, 335.14px);
    animation-timing-function: linear;
  }
  83.4457% {
    transform: translate(298.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  83.9666% {
    transform: translate(83.77px, 215.5px);
    animation-timing-function: linear;
  }
  84.1053% {
    transform: translate(83.77px, 215.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  84.6003% {
    transform: translate(235.9px, 360.14px);
    animation-timing-function: linear;
  }
  84.7251% {
    transform: translate(235.9px, 360.14px);
    animation-timing-function: ease-in-out;
  }
  84.9332% {
    transform: translate(273.47px, 360.14px);
    animation-timing-function: linear;
  }
  84.9887% {
    transform: translate(273.47px, 360.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  85.5096% {
    transform: translate(92.95px, 215.5px);
    animation-timing-function: linear;
  }
  85.6483% {
    transform: translate(92.95px, 215.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  86.1433% {
    transform: translate(60.9px, 335.14px);
    animation-timing-function: linear;
  }
  86.2681% {
    transform: translate(60.9px, 335.14px);
    animation-timing-function: ease-in-out;
  }
  86.4763% {
    transform: translate(98.47px, 335.14px);
    animation-timing-function: linear;
  }
  86.5318% {
    transform: translate(98.47px, 335.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  87.0526% {
    transform: translate(102.13px, 215.5px);
    animation-timing-function: linear;
  }
  87.1914% {
    transform: translate(102.13px, 215.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  87.6863% {
    transform: translate(235.9px, 360.14px);
    animation-timing-function: linear;
  }
  87.8112% {
    transform: translate(235.9px, 360.14px);
    animation-timing-function: ease-in-out;
  }
  88.0193% {
    transform: translate(273.47px, 360.14px);
    animation-timing-function: linear;
  }
  88.0748% {
    transform: translate(273.47px, 360.14px);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  88.5957% {
    transform: translate(111.31px, 215.5px);
    animation-timing-function: linear;
  }
  88.7344% {
    transform: translate(111.31px, 215.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  92.2584% {
    transform: translate(111.31px, 215.5px);
    animation-timing-function: cubic-bezier(0.45, 0, 0.25, 1);
  }
  93.0353% {
    transform: translate(317.2px, 363.5px);
    animation-timing-function: linear;
  }
  100.0000% {
    transform: translate(317.2px, 363.5px);
    animation-timing-function: linear;
  }
}
@keyframes cf {
  0%,
  100% {
    transform: scaleX(1);
  }
}
@keyframes gh0 {
  0%,
  1.4002% {
    opacity: 0;
  }
  1.4013%,
  2.1858% {
    opacity: 1;
  }
  2.1869%,
  100% {
    opacity: 0;
  }
}
@keyframes gh1 {
  0%,
  2.9432% {
    opacity: 0;
  }
  2.9443%,
  3.7288% {
    opacity: 1;
  }
  3.7299%,
  100% {
    opacity: 0;
  }
}
@keyframes gh2 {
  0%,
  4.4862% {
    opacity: 0;
  }
  4.4874%,
  5.2719% {
    opacity: 1;
  }
  5.2730%,
  100% {
    opacity: 0;
  }
}
@keyframes gh3 {
  0%,
  6.0293% {
    opacity: 0;
  }
  6.0304%,
  6.8149% {
    opacity: 1;
  }
  6.8160%,
  100% {
    opacity: 0;
  }
}
@keyframes gh4 {
  0%,
  7.5723% {
    opacity: 0;
  }
  7.5734%,
  8.3579% {
    opacity: 1;
  }
  8.3590%,
  100% {
    opacity: 0;
  }
}
@keyframes gh5 {
  0%,
  9.1153% {
    opacity: 0;
  }
  9.1165%,
  9.9010% {
    opacity: 1;
  }
  9.9021%,
  100% {
    opacity: 0;
  }
}
@keyframes gh6 {
  0%,
  10.6584% {
    opacity: 0;
  }
  10.6595%,
  11.4440% {
    opacity: 1;
  }
  11.4451%,
  100% {
    opacity: 0;
  }
}
@keyframes gh7 {
  0%,
  12.2014% {
    opacity: 0;
  }
  12.2025%,
  12.9870% {
    opacity: 1;
  }
  12.9881%,
  100% {
    opacity: 0;
  }
}
@keyframes gh8 {
  0%,
  13.7444% {
    opacity: 0;
  }
  13.7456%,
  14.5301% {
    opacity: 1;
  }
  14.5312%,
  100% {
    opacity: 0;
  }
}
@keyframes gh9 {
  0%,
  15.2875% {
    opacity: 0;
  }
  15.2886%,
  16.0731% {
    opacity: 1;
  }
  16.0742%,
  100% {
    opacity: 0;
  }
}
@keyframes gh10 {
  0%,
  16.8305% {
    opacity: 0;
  }
  16.8316%,
  17.6161% {
    opacity: 1;
  }
  17.6172%,
  100% {
    opacity: 0;
  }
}
@keyframes gh11 {
  0%,
  18.3735% {
    opacity: 0;
  }
  18.3747%,
  19.1592% {
    opacity: 1;
  }
  19.1603%,
  100% {
    opacity: 0;
  }
}
@keyframes gh12 {
  0%,
  19.9166% {
    opacity: 0;
  }
  19.9177%,
  20.7022% {
    opacity: 1;
  }
  20.7033%,
  100% {
    opacity: 0;
  }
}
@keyframes gh13 {
  0%,
  21.4596% {
    opacity: 0;
  }
  21.4607%,
  22.2452% {
    opacity: 1;
  }
  22.2463%,
  100% {
    opacity: 0;
  }
}
@keyframes gh14 {
  0%,
  23.0027% {
    opacity: 0;
  }
  23.0038%,
  23.7883% {
    opacity: 1;
  }
  23.7894%,
  100% {
    opacity: 0;
  }
}
@keyframes gh15 {
  0%,
  24.5457% {
    opacity: 0;
  }
  24.5468%,
  25.3313% {
    opacity: 1;
  }
  25.3324%,
  100% {
    opacity: 0;
  }
}
@keyframes gh16 {
  0%,
  26.0887% {
    opacity: 0;
  }
  26.0898%,
  26.8743% {
    opacity: 1;
  }
  26.8754%,
  100% {
    opacity: 0;
  }
}
@keyframes gh17 {
  0%,
  27.6318% {
    opacity: 0;
  }
  27.6329%,
  28.4174% {
    opacity: 1;
  }
  28.4185%,
  100% {
    opacity: 0;
  }
}
@keyframes gh18 {
  0%,
  29.1748% {
    opacity: 0;
  }
  29.1759%,
  29.9604% {
    opacity: 1;
  }
  29.9615%,
  100% {
    opacity: 0;
  }
}
@keyframes gh19 {
  0%,
  30.7178% {
    opacity: 0;
  }
  30.7189%,
  31.5034% {
    opacity: 1;
  }
  31.5045%,
  100% {
    opacity: 0;
  }
}
@keyframes gh20 {
  0%,
  32.2609% {
    opacity: 0;
  }
  32.2620%,
  33.0465% {
    opacity: 1;
  }
  33.0476%,
  100% {
    opacity: 0;
  }
}
@keyframes gh21 {
  0%,
  33.8039% {
    opacity: 0;
  }
  33.8050%,
  34.5895% {
    opacity: 1;
  }
  34.5906%,
  100% {
    opacity: 0;
  }
}
@keyframes gh22 {
  0%,
  35.3469% {
    opacity: 0;
  }
  35.3480%,
  36.1325% {
    opacity: 1;
  }
  36.1336%,
  100% {
    opacity: 0;
  }
}
@keyframes gh23 {
  0%,
  36.8900% {
    opacity: 0;
  }
  36.8911%,
  37.6756% {
    opacity: 1;
  }
  37.6767%,
  100% {
    opacity: 0;
  }
}
@keyframes gh24 {
  0%,
  38.4330% {
    opacity: 0;
  }
  38.4341%,
  39.2186% {
    opacity: 1;
  }
  39.2197%,
  100% {
    opacity: 0;
  }
}
@keyframes gh25 {
  0%,
  39.9760% {
    opacity: 0;
  }
  39.9771%,
  40.7616% {
    opacity: 1;
  }
  40.7627%,
  100% {
    opacity: 0;
  }
}
@keyframes gh26 {
  0%,
  41.5191% {
    opacity: 0;
  }
  41.5202%,
  42.3047% {
    opacity: 1;
  }
  42.3058%,
  100% {
    opacity: 0;
  }
}
@keyframes gh27 {
  0%,
  43.0621% {
    opacity: 0;
  }
  43.0632%,
  43.8477% {
    opacity: 1;
  }
  43.8488%,
  100% {
    opacity: 0;
  }
}
@keyframes gh28 {
  0%,
  44.6051% {
    opacity: 0;
  }
  44.6062%,
  45.3907% {
    opacity: 1;
  }
  45.3918%,
  100% {
    opacity: 0;
  }
}
@keyframes gh29 {
  0%,
  46.1482% {
    opacity: 0;
  }
  46.1493%,
  46.9338% {
    opacity: 1;
  }
  46.9349%,
  100% {
    opacity: 0;
  }
}
@keyframes gh30 {
  0%,
  47.6912% {
    opacity: 0;
  }
  47.6923%,
  48.4768% {
    opacity: 1;
  }
  48.4779%,
  100% {
    opacity: 0;
  }
}
@keyframes gh31 {
  0%,
  49.2342% {
    opacity: 0;
  }
  49.2353%,
  50.0198% {
    opacity: 1;
  }
  50.0209%,
  100% {
    opacity: 0;
  }
}
@keyframes gh32 {
  0%,
  50.7773% {
    opacity: 0;
  }
  50.7784%,
  51.5629% {
    opacity: 1;
  }
  51.5640%,
  100% {
    opacity: 0;
  }
}
@keyframes gh33 {
  0%,
  52.3203% {
    opacity: 0;
  }
  52.3214%,
  53.1059% {
    opacity: 1;
  }
  53.1070%,
  100% {
    opacity: 0;
  }
}
@keyframes gh34 {
  0%,
  53.8633% {
    opacity: 0;
  }
  53.8644%,
  54.6489% {
    opacity: 1;
  }
  54.6500%,
  100% {
    opacity: 0;
  }
}
@keyframes gh35 {
  0%,
  55.4064% {
    opacity: 0;
  }
  55.4075%,
  56.1920% {
    opacity: 1;
  }
  56.1931%,
  100% {
    opacity: 0;
  }
}
@keyframes gh36 {
  0%,
  56.9494% {
    opacity: 0;
  }
  56.9505%,
  57.7350% {
    opacity: 1;
  }
  57.7361%,
  100% {
    opacity: 0;
  }
}
@keyframes gh37 {
  0%,
  58.4924% {
    opacity: 0;
  }
  58.4935%,
  59.2780% {
    opacity: 1;
  }
  59.2791%,
  100% {
    opacity: 0;
  }
}
@keyframes gh38 {
  0%,
  60.0355% {
    opacity: 0;
  }
  60.0366%,
  60.8211% {
    opacity: 1;
  }
  60.8222%,
  100% {
    opacity: 0;
  }
}
@keyframes gh39 {
  0%,
  61.5785% {
    opacity: 0;
  }
  61.5796%,
  62.3641% {
    opacity: 1;
  }
  62.3652%,
  100% {
    opacity: 0;
  }
}
@keyframes gh40 {
  0%,
  63.1215% {
    opacity: 0;
  }
  63.1226%,
  63.9071% {
    opacity: 1;
  }
  63.9082%,
  100% {
    opacity: 0;
  }
}
@keyframes gh41 {
  0%,
  64.6646% {
    opacity: 0;
  }
  64.6657%,
  65.4502% {
    opacity: 1;
  }
  65.4513%,
  100% {
    opacity: 0;
  }
}
@keyframes gh42 {
  0%,
  66.2076% {
    opacity: 0;
  }
  66.2087%,
  66.9932% {
    opacity: 1;
  }
  66.9943%,
  100% {
    opacity: 0;
  }
}
@keyframes gh43 {
  0%,
  67.7506% {
    opacity: 0;
  }
  67.7517%,
  68.5362% {
    opacity: 1;
  }
  68.5373%,
  100% {
    opacity: 0;
  }
}
@keyframes gh44 {
  0%,
  69.2937% {
    opacity: 0;
  }
  69.2948%,
  70.0793% {
    opacity: 1;
  }
  70.0804%,
  100% {
    opacity: 0;
  }
}
@keyframes gh45 {
  0%,
  70.8367% {
    opacity: 0;
  }
  70.8378%,
  71.6223% {
    opacity: 1;
  }
  71.6234%,
  100% {
    opacity: 0;
  }
}
@keyframes gh46 {
  0%,
  72.3797% {
    opacity: 0;
  }
  72.3808%,
  73.1653% {
    opacity: 1;
  }
  73.1664%,
  100% {
    opacity: 0;
  }
}
@keyframes gh47 {
  0%,
  73.9228% {
    opacity: 0;
  }
  73.9239%,
  74.7084% {
    opacity: 1;
  }
  74.7095%,
  100% {
    opacity: 0;
  }
}
@keyframes gh48 {
  0%,
  75.4658% {
    opacity: 0;
  }
  75.4669%,
  76.2514% {
    opacity: 1;
  }
  76.2525%,
  100% {
    opacity: 0;
  }
}
@keyframes gh49 {
  0%,
  77.0088% {
    opacity: 0;
  }
  77.0099%,
  77.7944% {
    opacity: 1;
  }
  77.7956%,
  100% {
    opacity: 0;
  }
}
@keyframes gh50 {
  0%,
  78.5519% {
    opacity: 0;
  }
  78.5530%,
  79.3375% {
    opacity: 1;
  }
  79.3386%,
  100% {
    opacity: 0;
  }
}
@keyframes gh51 {
  0%,
  80.0949% {
    opacity: 0;
  }
  80.0960%,
  80.8805% {
    opacity: 1;
  }
  80.8816%,
  100% {
    opacity: 0;
  }
}
@keyframes gh52 {
  0%,
  81.6379% {
    opacity: 0;
  }
  81.6390%,
  82.4235% {
    opacity: 1;
  }
  82.4247%,
  100% {
    opacity: 0;
  }
}
@keyframes gh53 {
  0%,
  83.1810% {
    opacity: 0;
  }
  83.1821%,
  83.9666% {
    opacity: 1;
  }
  83.9677%,
  100% {
    opacity: 0;
  }
}
@keyframes gh54 {
  0%,
  84.7240% {
    opacity: 0;
  }
  84.7251%,
  85.5096% {
    opacity: 1;
  }
  85.5107%,
  100% {
    opacity: 0;
  }
}
@keyframes gh55 {
  0%,
  86.2670% {
    opacity: 0;
  }
  86.2681%,
  87.0526% {
    opacity: 1;
  }
  87.0538%,
  100% {
    opacity: 0;
  }
}
@keyframes gh56 {
  0%,
  87.8101% {
    opacity: 0;
  }
  87.8112%,
  88.5957% {
    opacity: 1;
  }
  88.5968%,
  100% {
    opacity: 0;
  }
}
@keyframes sh0 {
  0%,
  2.1847% {
    opacity: 0;
  }
  2.1858%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh1 {
  0%,
  3.7277% {
    opacity: 0;
  }
  3.7288%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh2 {
  0%,
  5.2707% {
    opacity: 0;
  }
  5.2719%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh3 {
  0%,
  6.8138% {
    opacity: 0;
  }
  6.8149%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh4 {
  0%,
  8.3568% {
    opacity: 0;
  }
  8.3579%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh5 {
  0%,
  9.8998% {
    opacity: 0;
  }
  9.9010%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh6 {
  0%,
  11.4429% {
    opacity: 0;
  }
  11.4440%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh7 {
  0%,
  12.9859% {
    opacity: 0;
  }
  12.9870%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh8 {
  0%,
  14.5289% {
    opacity: 0;
  }
  14.5301%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh9 {
  0%,
  16.0720% {
    opacity: 0;
  }
  16.0731%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh10 {
  0%,
  17.6150% {
    opacity: 0;
  }
  17.6161%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh11 {
  0%,
  19.1580% {
    opacity: 0;
  }
  19.1592%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh12 {
  0%,
  20.7011% {
    opacity: 0;
  }
  20.7022%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh13 {
  0%,
  22.2441% {
    opacity: 0;
  }
  22.2452%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh14 {
  0%,
  23.7871% {
    opacity: 0;
  }
  23.7883%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh15 {
  0%,
  25.3302% {
    opacity: 0;
  }
  25.3313%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh16 {
  0%,
  26.8732% {
    opacity: 0;
  }
  26.8743%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh17 {
  0%,
  28.4163% {
    opacity: 0;
  }
  28.4174%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh18 {
  0%,
  29.9593% {
    opacity: 0;
  }
  29.9604%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh19 {
  0%,
  31.5023% {
    opacity: 0;
  }
  31.5034%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh20 {
  0%,
  33.0454% {
    opacity: 0;
  }
  33.0465%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh21 {
  0%,
  34.5884% {
    opacity: 0;
  }
  34.5895%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh22 {
  0%,
  36.1314% {
    opacity: 0;
  }
  36.1325%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh23 {
  0%,
  37.6745% {
    opacity: 0;
  }
  37.6756%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh24 {
  0%,
  39.2175% {
    opacity: 0;
  }
  39.2186%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh25 {
  0%,
  40.7605% {
    opacity: 0;
  }
  40.7616%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh26 {
  0%,
  42.3036% {
    opacity: 0;
  }
  42.3047%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh27 {
  0%,
  43.8466% {
    opacity: 0;
  }
  43.8477%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh28 {
  0%,
  45.3896% {
    opacity: 0;
  }
  45.3907%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh29 {
  0%,
  46.9327% {
    opacity: 0;
  }
  46.9338%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh30 {
  0%,
  48.4757% {
    opacity: 0;
  }
  48.4768%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh31 {
  0%,
  50.0187% {
    opacity: 0;
  }
  50.0198%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh32 {
  0%,
  51.5618% {
    opacity: 0;
  }
  51.5629%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh33 {
  0%,
  53.1048% {
    opacity: 0;
  }
  53.1059%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh34 {
  0%,
  54.6478% {
    opacity: 0;
  }
  54.6489%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh35 {
  0%,
  56.1909% {
    opacity: 0;
  }
  56.1920%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh36 {
  0%,
  57.7339% {
    opacity: 0;
  }
  57.7350%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh37 {
  0%,
  59.2769% {
    opacity: 0;
  }
  59.2780%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh38 {
  0%,
  60.8200% {
    opacity: 0;
  }
  60.8211%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh39 {
  0%,
  62.3630% {
    opacity: 0;
  }
  62.3641%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh40 {
  0%,
  63.9060% {
    opacity: 0;
  }
  63.9071%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh41 {
  0%,
  65.4491% {
    opacity: 0;
  }
  65.4502%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh42 {
  0%,
  66.9921% {
    opacity: 0;
  }
  66.9932%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh43 {
  0%,
  68.5351% {
    opacity: 0;
  }
  68.5362%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh44 {
  0%,
  70.0782% {
    opacity: 0;
  }
  70.0793%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh45 {
  0%,
  71.6212% {
    opacity: 0;
  }
  71.6223%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh46 {
  0%,
  73.1642% {
    opacity: 0;
  }
  73.1653%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh47 {
  0%,
  74.7073% {
    opacity: 0;
  }
  74.7084%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh48 {
  0%,
  76.2503% {
    opacity: 0;
  }
  76.2514%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh49 {
  0%,
  77.7933% {
    opacity: 0;
  }
  77.7944%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh50 {
  0%,
  79.3364% {
    opacity: 0;
  }
  79.3375%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh51 {
  0%,
  80.8794% {
    opacity: 0;
  }
  80.8805%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh52 {
  0%,
  82.4224% {
    opacity: 0;
  }
  82.4235%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh53 {
  0%,
  83.9655% {
    opacity: 0;
  }
  83.9666%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh54 {
  0%,
  85.5085% {
    opacity: 0;
  }
  85.5096%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh55 {
  0%,
  87.0515% {
    opacity: 0;
  }
  87.0526%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes sh56 {
  0%,
  88.5946% {
    opacity: 0;
  }
  88.5957%,
  96.3928% {
    opacity: 1;
  }
  97.2252%,
  100% {
    opacity: 0;
  }
}
@keyframes tk_C {
  0.0000%% {
    opacity: 1;
  }
  1.4002% {
    opacity: 1;
  }
  1.4013% {
    opacity: 0.12;
  }
  2.4314% {
    opacity: 0.12;
  }
  2.6071% {
    opacity: 1;
  }
  24.5457% {
    opacity: 1;
  }
  24.5468% {
    opacity: 0.12;
  }
  25.5770% {
    opacity: 0.12;
  }
  25.7526% {
    opacity: 1;
  }
  52.3203% {
    opacity: 1;
  }
  52.3214% {
    opacity: 0.12;
  }
  53.3516% {
    opacity: 0.12;
  }
  53.5272% {
    opacity: 1;
  }
  58.4924% {
    opacity: 1;
  }
  58.4935% {
    opacity: 0.12;
  }
  59.5237% {
    opacity: 0.12;
  }
  59.6993% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_I {
  0.0000%% {
    opacity: 1;
  }
  2.9432% {
    opacity: 1;
  }
  2.9443% {
    opacity: 0.12;
  }
  3.9745% {
    opacity: 0.12;
  }
  4.1501% {
    opacity: 1;
  }
  18.3735% {
    opacity: 1;
  }
  18.3747% {
    opacity: 0.12;
  }
  19.4048% {
    opacity: 0.12;
  }
  19.5804% {
    opacity: 1;
  }
  23.0027% {
    opacity: 1;
  }
  23.0038% {
    opacity: 0.12;
  }
  24.0339% {
    opacity: 0.12;
  }
  24.2095% {
    opacity: 1;
  }
  50.7773% {
    opacity: 1;
  }
  50.7784% {
    opacity: 0.12;
  }
  51.8085% {
    opacity: 0.12;
  }
  51.9842% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_T {
  0.0000%% {
    opacity: 1;
  }
  4.4862% {
    opacity: 1;
  }
  4.4874% {
    opacity: 0.12;
  }
  5.5175% {
    opacity: 0.12;
  }
  5.6931% {
    opacity: 1;
  }
  30.7178% {
    opacity: 1;
  }
  30.7189% {
    opacity: 0.12;
  }
  31.7491% {
    opacity: 0.12;
  }
  31.9247% {
    opacity: 1;
  }
  66.2076% {
    opacity: 1;
  }
  66.2087% {
    opacity: 0.12;
  }
  67.2389% {
    opacity: 0.12;
  }
  67.4145% {
    opacity: 1;
  }
  70.8367% {
    opacity: 1;
  }
  70.8378% {
    opacity: 0.12;
  }
  71.8680% {
    opacity: 0.12;
  }
  72.0436% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_Y {
  0.0000%% {
    opacity: 1;
  }
  6.0293% {
    opacity: 1;
  }
  6.0304% {
    opacity: 0.12;
  }
  7.0606% {
    opacity: 0.12;
  }
  7.2362% {
    opacity: 1;
  }
  46.1482% {
    opacity: 1;
  }
  46.1493% {
    opacity: 0.12;
  }
  47.1794% {
    opacity: 0.12;
  }
  47.3551% {
    opacity: 1;
  }
  63.1215% {
    opacity: 1;
  }
  63.1226% {
    opacity: 0.12;
  }
  64.1528% {
    opacity: 0.12;
  }
  64.3284% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_P {
  0.0000%% {
    opacity: 1;
  }
  7.5723% {
    opacity: 1;
  }
  7.5734% {
    opacity: 0.12;
  }
  8.6036% {
    opacity: 0.12;
  }
  8.7792% {
    opacity: 1;
  }
  19.9166% {
    opacity: 1;
  }
  19.9177% {
    opacity: 0.12;
  }
  20.9479% {
    opacity: 0.12;
  }
  21.1235% {
    opacity: 1;
  }
  26.0887% {
    opacity: 1;
  }
  26.0898% {
    opacity: 0.12;
  }
  27.1200% {
    opacity: 0.12;
  }
  27.2956% {
    opacity: 1;
  }
  38.4330% {
    opacity: 1;
  }
  38.4341% {
    opacity: 0.12;
  }
  39.4643% {
    opacity: 0.12;
  }
  39.6399% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_U {
  0.0000%% {
    opacity: 1;
  }
  9.1153% {
    opacity: 1;
  }
  9.1165% {
    opacity: 0.12;
  }
  10.1466% {
    opacity: 0.12;
  }
  10.3222% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_L {
  0.0000%% {
    opacity: 1;
  }
  10.6584% {
    opacity: 1;
  }
  10.6595% {
    opacity: 0.12;
  }
  11.6897% {
    opacity: 0.12;
  }
  11.8653% {
    opacity: 1;
  }
  27.6318% {
    opacity: 1;
  }
  27.6329% {
    opacity: 0.12;
  }
  28.6630% {
    opacity: 0.12;
  }
  28.8386% {
    opacity: 1;
  }
  44.6051% {
    opacity: 1;
  }
  44.6062% {
    opacity: 0.12;
  }
  45.6364% {
    opacity: 0.12;
  }
  45.8120% {
    opacity: 1;
  }
  55.4064% {
    opacity: 1;
  }
  55.4075% {
    opacity: 0.12;
  }
  56.4376% {
    opacity: 0.12;
  }
  56.6133% {
    opacity: 1;
  }
  83.1810% {
    opacity: 1;
  }
  83.1821% {
    opacity: 0.12;
  }
  84.2122% {
    opacity: 0.12;
  }
  84.3879% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_S {
  0.0000%% {
    opacity: 1;
  }
  12.2014% {
    opacity: 1;
  }
  12.2025% {
    opacity: 0.12;
  }
  13.2327% {
    opacity: 0.12;
  }
  13.4083% {
    opacity: 1;
  }
  61.5785% {
    opacity: 1;
  }
  61.5796% {
    opacity: 0.12;
  }
  62.6098% {
    opacity: 0.12;
  }
  62.7854% {
    opacity: 1;
  }
  64.6646% {
    opacity: 1;
  }
  64.6657% {
    opacity: 0.12;
  }
  65.6958% {
    opacity: 0.12;
  }
  65.8715% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_E {
  0.0000%% {
    opacity: 1;
  }
  13.7444% {
    opacity: 1;
  }
  13.7456% {
    opacity: 0.12;
  }
  14.7757% {
    opacity: 0.12;
  }
  14.9513% {
    opacity: 1;
  }
  53.8633% {
    opacity: 1;
  }
  53.8644% {
    opacity: 0.12;
  }
  54.8946% {
    opacity: 0.12;
  }
  55.0702% {
    opacity: 1;
  }
  67.7506% {
    opacity: 1;
  }
  67.7517% {
    opacity: 0.12;
  }
  68.7819% {
    opacity: 0.12;
  }
  68.9575% {
    opacity: 1;
  }
  75.4658% {
    opacity: 1;
  }
  75.4669% {
    opacity: 0.12;
  }
  76.4971% {
    opacity: 0.12;
  }
  76.6727% {
    opacity: 1;
  }
  77.0088% {
    opacity: 1;
  }
  77.0099% {
    opacity: 0.12;
  }
  78.0401% {
    opacity: 0.12;
  }
  78.2157% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_Z {
  0.0000%% {
    opacity: 1;
  }
  15.2875% {
    opacity: 1;
  }
  15.2886% {
    opacity: 0.12;
  }
  16.3188% {
    opacity: 0.12;
  }
  16.4944% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_H {
  0.0000%% {
    opacity: 1;
  }
  16.8305% {
    opacity: 1;
  }
  16.8316% {
    opacity: 0.12;
  }
  17.8618% {
    opacity: 0.12;
  }
  18.0374% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_A {
  0.0000%% {
    opacity: 1;
  }
  21.4596% {
    opacity: 1;
  }
  21.4607% {
    opacity: 0.12;
  }
  22.4909% {
    opacity: 0.12;
  }
  22.6665% {
    opacity: 1;
  }
  29.1748% {
    opacity: 1;
  }
  29.1759% {
    opacity: 0.12;
  }
  30.2061% {
    opacity: 0.12;
  }
  30.3817% {
    opacity: 1;
  }
  39.9760% {
    opacity: 1;
  }
  39.9771% {
    opacity: 0.12;
  }
  41.0073% {
    opacity: 0.12;
  }
  41.1829% {
    opacity: 1;
  }
  72.3797% {
    opacity: 1;
  }
  72.3808% {
    opacity: 0.12;
  }
  73.4110% {
    opacity: 0.12;
  }
  73.5866% {
    opacity: 1;
  }
  81.6379% {
    opacity: 1;
  }
  81.6390% {
    opacity: 0.12;
  }
  82.6692% {
    opacity: 0.12;
  }
  82.8448% {
    opacity: 1;
  }
  86.2670% {
    opacity: 1;
  }
  86.2681% {
    opacity: 0.12;
  }
  87.2983% {
    opacity: 0.12;
  }
  87.4739% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_F {
  0.0000%% {
    opacity: 1;
  }
  32.2609% {
    opacity: 1;
  }
  32.2620% {
    opacity: 0.12;
  }
  33.2921% {
    opacity: 0.12;
  }
  33.4677% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_O {
  0.0000%% {
    opacity: 1;
  }
  33.8039% {
    opacity: 1;
  }
  33.8050% {
    opacity: 0.12;
  }
  34.8352% {
    opacity: 0.12;
  }
  35.0108% {
    opacity: 1;
  }
  49.2342% {
    opacity: 1;
  }
  49.2353% {
    opacity: 0.12;
  }
  50.2655% {
    opacity: 0.12;
  }
  50.4411% {
    opacity: 1;
  }
  56.9494% {
    opacity: 1;
  }
  56.9505% {
    opacity: 0.12;
  }
  57.9807% {
    opacity: 0.12;
  }
  58.1563% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_R {
  0.0000%% {
    opacity: 1;
  }
  35.3469% {
    opacity: 1;
  }
  35.3480% {
    opacity: 0.12;
  }
  36.3782% {
    opacity: 0.12;
  }
  36.5538% {
    opacity: 1;
  }
  41.5191% {
    opacity: 1;
  }
  41.5202% {
    opacity: 0.12;
  }
  42.5503% {
    opacity: 0.12;
  }
  42.7260% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_M {
  0.0000%% {
    opacity: 1;
  }
  36.8900% {
    opacity: 1;
  }
  36.8911% {
    opacity: 0.12;
  }
  37.9212% {
    opacity: 0.12;
  }
  38.0968% {
    opacity: 1;
  }
  69.2937% {
    opacity: 1;
  }
  69.2948% {
    opacity: 0.12;
  }
  70.3249% {
    opacity: 0.12;
  }
  70.5006% {
    opacity: 1;
  }
  73.9228% {
    opacity: 1;
  }
  73.9239% {
    opacity: 0.12;
  }
  74.9540% {
    opacity: 0.12;
  }
  75.1297% {
    opacity: 1;
  }
  84.7240% {
    opacity: 1;
  }
  84.7251% {
    opacity: 0.12;
  }
  85.7553% {
    opacity: 0.12;
  }
  85.9309% {
    opacity: 1;
  }
  87.8101% {
    opacity: 1;
  }
  87.8112% {
    opacity: 0.12;
  }
  88.8413% {
    opacity: 0.12;
  }
  89.0170% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_K {
  0.0000%% {
    opacity: 1;
  }
  43.0621% {
    opacity: 1;
  }
  43.0632% {
    opacity: 0.12;
  }
  44.0934% {
    opacity: 0.12;
  }
  44.2690% {
    opacity: 1;
  }
  60.0355% {
    opacity: 1;
  }
  60.0366% {
    opacity: 0.12;
  }
  61.0667% {
    opacity: 0.12;
  }
  61.2424% {
    opacity: 1;
  }
  80.0949% {
    opacity: 1;
  }
  80.0960% {
    opacity: 0.12;
  }
  81.1262% {
    opacity: 0.12;
  }
  81.3018% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_V {
  0.0000%% {
    opacity: 1;
  }
  47.6912% {
    opacity: 1;
  }
  47.6923% {
    opacity: 0.12;
  }
  48.7225% {
    opacity: 0.12;
  }
  48.8981% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
@keyframes tk_N {
  0.0000%% {
    opacity: 1;
  }
  78.5519% {
    opacity: 1;
  }
  78.5530% {
    opacity: 0.12;
  }
  79.5831% {
    opacity: 0.12;
  }
  79.7588% {
    opacity: 1;
  }
  100%% {
    opacity: 1;
  }
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(16.7% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(50.0% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(83.3% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div style="text-align:center;margin-bottom:18px"><span class="pill ttl" style="font-size:7.5px;padding:2px 8px!important;letter-spacing:0!important">Content</span></div>
  <div class="stack">
    <div class="dk" style="width:506px">
      <div class="w" style="position:relative;zoom:.78;width:500px;margin:0 auto;background:#151515;box-shadow:none;border-color:#151515">
        <div class="wb" style="color:#fff;border-color:#fff"><span>– ×</span><span>•••</span></div>
        <div
          class="cbox"
          style="position:relative;margin:34px auto 160px;width:300px;height:220.5px;box-sizing:content-box;border:1.5px solid #fff;padding:20px 32px;color:#fff;font:400 15px/2.1 Space Mono,monospace"
        >
          <i class="q" style="background:#fff;left:-6px;top:-6px"></i
          ><i class="q" style="background:#fff;right:-6px;top:-6px"></i
          ><i class="q" style="background:#fff;left:-6px;bottom:-6px"></i
          ><i class="q" style="background:#fff;right:-6px;bottom:-6px"></i>
          <div class="cr">
01&nbsp;&nbsp;<span class="L" style="animation-name:sh0">C</span><span class="L" style="animation-name:sh1">i</span><span class="L" style="animation-name:sh2">t</span><span class="L" style="animation-name:sh3">y</span> <span class="L" style="animation-name:sh4">P</span><span class="L" style="animation-name:sh5">u</span><span class="L" style="animation-name:sh6">l</span><span class="L" style="animation-name:sh7">s</span><span class="L" style="animation-name:sh8">e</span></div>
<div class="cr">
02&nbsp;&nbsp;<span class="L" style="animation-name:sh9">Z</span><span class="L" style="animation-name:sh10">h</span><span class="L" style="animation-name:sh11">i</span></div>
<div class="cr">
03&nbsp;&nbsp;<span class="L" style="animation-name:sh12">P</span><span class="L" style="animation-name:sh13">A</span><span class="L" style="animation-name:sh14">I</span><span class="L" style="animation-name:sh15">C</span> <span class="L" style="animation-name:sh16">P</span><span class="L" style="animation-name:sh17">l</span><span class="L" style="animation-name:sh18">a</span><span class="L" style="animation-name:sh19">t</span><span class="L" style="animation-name:sh20">f</span><span class="L" style="animation-name:sh21">o</span><span class="L" style="animation-name:sh22">r</span><span class="L" style="animation-name:sh23">m</span></div>
<div class="cr">
04&nbsp;&nbsp;<span class="L" style="animation-name:sh24">P</span><span class="L" style="animation-name:sh25">a</span><span class="L" style="animation-name:sh26">r</span><span class="L" style="animation-name:sh27">k</span><span class="L" style="animation-name:sh28">l</span><span class="L" style="animation-name:sh29">y</span></div>
<div class="cr">
05&nbsp;&nbsp;<span class="L" style="animation-name:sh30">V</span><span class="L" style="animation-name:sh31">o</span><span class="L" style="animation-name:sh32">i</span><span class="L" style="animation-name:sh33">c</span><span class="L" style="animation-name:sh34">e</span> <span class="L" style="animation-name:sh35">L</span><span class="L" style="animation-name:sh36">o</span><span class="L" style="animation-name:sh37">c</span><span class="L" style="animation-name:sh38">k</span> <span class="L" style="animation-name:sh39">S</span><span class="L" style="animation-name:sh40">y</span><span class="L" style="animation-name:sh41">s</span><span class="L" style="animation-name:sh42">t</span><span class="L" style="animation-name:sh43">e</span><span class="L" style="animation-name:sh44">m</span></div>
<div class="cr">
06&nbsp;&nbsp;<span class="L" style="animation-name:sh45">T</span><span class="L" style="animation-name:sh46">a</span><span class="L" style="animation-name:sh47">m</span><span class="L" style="animation-name:sh48">e</span><span class="L" style="animation-name:sh49">e</span><span class="L" style="animation-name:sh50">n</span><span class="L" style="animation-name:sh51">k</span></div>
<div class="cr">
07&nbsp;&nbsp;<span class="L" style="animation-name:sh52">A</span><span class="L" style="animation-name:sh53">l</span><span class="L" style="animation-name:sh54">m</span><span class="L" style="animation-name:sh55">a</span><span class="L" style="animation-name:sh56">m</span></div>
<div class="kb" style="left:50.8px;top:308.8px;width:262.4px;height:87.4px">
            <span class="tile" style="left:7.7px;top:7.7px" data-k="Q">Q</span
            ><span class="tile" style="left:32.7px;top:7.7px" data-k="W">W</span
            ><span class="tile" style="left:57.7px;top:7.7px" data-k="E">E</span
            ><span class="tile" style="left:82.7px;top:7.7px" data-k="R">R</span
            ><span class="tile" style="left:107.7px;top:7.7px" data-k="T">T</span
            ><span class="tile" style="left:132.7px;top:7.7px" data-k="Y">Y</span
            ><span class="tile" style="left:157.7px;top:7.7px" data-k="U">U</span
            ><span class="tile" style="left:182.7px;top:7.7px" data-k="I">I</span
            ><span class="tile" style="left:207.7px;top:7.7px" data-k="O">O</span
            ><span class="tile" style="left:232.7px;top:7.7px" data-k="P">P</span
            ><span class="tile" style="left:20.2px;top:32.7px" data-k="A">A</span
            ><span class="tile" style="left:45.2px;top:32.7px" data-k="S">S</span
            ><span class="tile" style="left:70.2px;top:32.7px" data-k="D">D</span
            ><span class="tile" style="left:95.2px;top:32.7px" data-k="F">F</span
            ><span class="tile" style="left:120.2px;top:32.7px" data-k="G">G</span
            ><span class="tile" style="left:145.2px;top:32.7px" data-k="H">H</span
            ><span class="tile" style="left:170.2px;top:32.7px" data-k="J">J</span
            ><span class="tile" style="left:195.2px;top:32.7px" data-k="K">K</span
            ><span class="tile" style="left:220.2px;top:32.7px" data-k="L">L</span
            ><span class="tile" style="left:45.2px;top:57.7px" data-k="Z">Z</span
            ><span class="tile" style="left:70.2px;top:57.7px" data-k="X">X</span
            ><span class="tile" style="left:95.2px;top:57.7px" data-k="C">C</span
            ><span class="tile" style="left:120.2px;top:57.7px" data-k="V">V</span
            ><span class="tile" style="left:145.2px;top:57.7px" data-k="B">B</span
            ><span class="tile" style="left:170.2px;top:57.7px" data-k="N">N</span
            ><span class="tile" style="left:195.2px;top:57.7px" data-k="M">M</span>
          </div>
          <div class="cat">
            <div class="cf">
              <svg viewBox="0 0 40 24" aria-hidden="true">
                <path
                  d="M33 13C38 12 39 6 36 2"
                  fill="none"
                  stroke="#fff"
                  stroke-width="2.4"
                  stroke-linecap="round"
                />
                <rect x="10" y="8" width="24" height="11" rx="5.5" fill="#fff" />
                <rect x="12" y="17" width="3" height="6" rx="1.2" fill="#fff" />
                <rect x="19" y="17" width="3" height="6" rx="1.2" fill="#fff" />
                <rect x="26" y="17" width="3" height="6" rx="1.2" fill="#fff" />
                <rect x="31" y="17" width="3" height="6" rx="1.2" fill="#fff" />
                <circle cx="9" cy="11" r="6.6" fill="#fff" />
                <path d="M3.6 7L5 .8 9.5 5zM9 5L13.6 .8 14.8 7z" fill="#fff" />
                <circle cx="6.6" cy="10" r="1.1" fill="#151515" />
                <path
                  d="M2.4 12.6h-2M2.8 14.2l-2 .8"
                  stroke="#fff"
                  stroke-width=".8"
                  stroke-linecap="round"
                />
              </svg>
            </div>
            <div class="gw">
<span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh0">C</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh1">i</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh2">t</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh3">y</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh4">P</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh5">u</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh6">l</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh7">s</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh8">e</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh9">Z</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh10">h</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh11">i</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh12">P</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh13">A</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh14">I</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh15">C</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh16">P</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh17">l</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh18">a</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh19">t</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh20">f</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh21">o</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh22">r</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh23">m</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh24">P</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh25">a</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh26">r</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh27">k</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh28">l</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh29">y</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh30">V</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh31">o</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh32">i</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh33">c</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh34">e</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh35">L</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh36">o</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh37">c</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh38">k</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh39">S</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh40">y</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh41">s</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh42">t</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh43">e</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh44">m</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh45">T</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh46">a</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh47">m</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh48">e</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh49">e</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh50">n</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh51">k</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh52">A</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh53">l</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh54">m</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh55">a</span><span class="G" style="left:-5.86px;top:-6.50px;animation-name:gh56">m</span>
        </div>
          </div>
        </div>
      </div>
    </div>
    <div class="dk" style="width:400px;margin-top:30px">
      <div class="w gh" style="max-width:400px;margin:0 auto;box-shadow:5px 5px 0 #111">
        <div class="wb"><span>– ×</span><span>•••</span></div>
        <div style="padding:8px 12px 10px">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span
              style="width:24px;height:24px;border:1.5px solid #111;border-radius:6px;box-shadow:1.5px 1.5px 0 #111;display:grid;place-items:center;flex:none"
              ><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="#111">
                <path
                  d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
                /></svg
            ></span>
            <div style="flex:1;min-width:150px">
              <div style="font:800 11px/1.2 Unbounded,sans-serif;letter-spacing:-.03em">GitHub</div>
              <p class="sm" style="font-size:8.5px;line-height:1.45;margin:2px 0 0">
                After finishing the code for these projects, my designs will be uploaded to GitHub and the
                link will be added to this portfolio.
              </p>
            </div>
            <span class="pill s">Coming soon</span>
          </div>
          <div style="display:flex;align-items:flex-start;margin-top:10px;padding:0 4px">
            <div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:56px;flex:none">
              <span class="nd done" style="width:11px;height:11px"
                ><svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="12"
                  height="12"
                  fill="none"
                  stroke="#fff"
                  stroke-width="3.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M5 12l5 5 9-10"></path></svg></span
              ><span class="sm" style="font-size:8px;line-height:1.25;text-align:center"
                ><b>Design</b><br />done</span
              >
            </div>
            <span class="sl" style="margin-top:7px"></span>
            <div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:56px;flex:none">
              <span class="nd pr" style="width:11px;height:11px"></span
              ><span class="sm" style="font-size:8px;line-height:1.25;text-align:center"
                ><b>Code</b><br />in progress</span
              >
            </div>
            <span class="fl" style="margin-top:7px"></span>
            <div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:56px;flex:none">
              <span class="nd so" style="width:11px;height:11px"></span
              ><span class="sm" style="font-size:8px;line-height:1.25;text-align:center"
                ><b>GitHub</b><br />soon</span
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
`
  ),

  'Mob-Project': board(
    390,
    640,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph3.c {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}

.stg3 {
  position: relative;
  width: 280px;
  margin: 0 auto;
}
.sc {
  position: absolute;
  left: 0;
  top: 0;
  width: 1100px;
  height: 790px;
  transform: scale(0.2545);
  transform-origin: 0 0;
}
.sc .ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.sc .ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 130px;
  z-index: 1;
  transform: rotate(-9deg);
}
.sc .ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 50px;
  z-index: 3;
}
.sc .ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 130px;
  z-index: 1;
  transform: rotate(9deg);
}
.cp {
  position: absolute;
  transform: translateX(-50%);
  font-size: 7px;
  padding: 1px 5px;
  box-shadow: 1px 1.5px 0 #111;
  border-width: 1.5px;
  animation: none;
}
.info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 22px;
}
.info .w {
  box-shadow: 3px 3px 0 #111;
  padding: 7px 9px;
}
.info b {
  display: block;
  font:
    700 7px/1.5 "Space Mono",
    monospace;
  margin-bottom: 2px;
}
.info p {
  font:
    400 6.5px/1.55 "Space Mono",
    monospace;
  margin: 0;
}
.mug svg {
  animation: none;
}
.info {
  margin-top: 12px !important;
}
.info .w {
  padding: 5px 7px !important;
  box-shadow: 2px 2px 0 #111 !important;
}
.info b {
  font-size: 6px !important;
}
.info p {
  font-size: 5px !important;
}
.info {
  display: flex !important;
  justify-content: center;
  align-items: stretch;
  gap: 8px !important;
  margin-top: 14px !important;
}
.info .w {
  width: 136px;
  box-sizing: border-box;
  text-align: center;
}
.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}

.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}
.stg3 .sc {
  height: 790px;
}
.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.info .w {
  width: 250px !important;
}

.info .w {
  text-align: left !important;
}
.info .w b,
.info .w p {
  text-align: left;
}

.bl {
  list-style: none;
  margin: 2px 0 0;
  padding: 0;
}
.bl li {
  position: relative;
  padding-left: 11px;
  font:
    400 9px/1.55 "Space Mono",
    monospace;
  text-align: left;
  margin: 0 0 1px;
}
.bl li::before {
  content: "";
  position: absolute;
  left: 1px;
  top: 0.62em;
  width: 4px;
  height: 4px;
  background: #111;
}
.info .w b {
  font-size: 9px !important;
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(12.5% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(37.5% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(62.5% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(87.5% - 3px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div class="hd">
    <span class="pill">07 / 07 · Mobile Application</span>
    <div class="dot"><h1 class="t">Almam</h1></div>
  </div>
  <div class="w" style="padding:7px 12px;box-shadow:3px 3px 0 #111;width:300px;margin:0 auto">
    <p class="sm" style="text-align: center; font-size: 6px; line-height: 1.7">
      A mobile application concept designed to enhance the coffee shop experience through convenient ordering,
      branch discovery, and customer loyalty rewards.
    </p>
  </div>
  <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:16px">
    <span class="pill" style="font-size:6.5px;padding:2px 7px">Status: In Progress</span
    ><span class="pill" style="font-size:6.5px;padding:2px 7px">Role: Mobile development &amp; UI/UX</span>
  </div>
  <div style="margin-top:26px">
    <div class="stg3" style="height:207px">
      <style>
        .stg3 .sc{height:790px}
      </style>
      <div class="sc" style="height:790px">
        <div class="w dot" style="position:absolute;inset:80px 3% 70px;box-shadow:none"></div>
        <div
          style="position:absolute;left:50%;top:60px;width:560px;height:560px;margin-left:-280px;border:2px dashed #111;border-radius:50%"
        ></div>
        <img decoding="async" class="ph3 l" src="assets/almam-splash.png" alt="Almam screen 1" /><img decoding="async"
          class="ph3 c"
          src="assets/almam-home.png"
          alt="Almam screen 2"
        /><img decoding="async" class="ph3 r" src="assets/almam-menu.png" alt="Almam screen 3" />
      </div>
      <span class="pill cp" style="left:56px;top:177px">01 · Splash</span
      ><span class="pill cp" style="left:140px;top:177px">02 · Home</span
      ><span class="pill cp" style="left:224px;top:177px">03 · Menu &amp; community</span>
    </div>
  </div>
  <div class="info">
    <div class="w">
      <b>Concept &amp; intended scope</b>
      <ul class="bl">
        <li>Accounts</li>
        <li>Branches</li>
        <li>Menu</li>
        <li>Orders</li>
        <li>Loyalty (6 cups, 7th free)</li>
      </ul>
    </div>
  </div>
</div>
`
  ),

  'Mob-CityPulse': board(
    390,
    660,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
.info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 22px;
}
.info .w {
  box-shadow: 3px 3px 0 #111;
  padding: 7px 9px;
}
.info b {
  display: block;
  font:
    700 7px/1.5 "Space Mono",
    monospace;
  margin-bottom: 2px;
}
.info p {
  font:
    400 6.5px/1.55 "Space Mono",
    monospace;
  margin: 0;
}
.mug svg {
  animation: none;
}
.info {
  margin-top: 12px !important;
}
.info .w {
  padding: 5px 7px !important;
  box-shadow: 2px 2px 0 #111 !important;
}
.info b {
  font-size: 6px !important;
}
.info p {
  font-size: 5px !important;
}
.info {
  display: flex !important;
  justify-content: center;
  align-items: stretch;
  gap: 8px !important;
  margin-top: 14px !important;
}
.info .w {
  width: 136px;
  box-sizing: border-box;
  text-align: center;
}
.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}

.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}
.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.info .w {
  text-align: left !important;
}
.info .w b,
.info .w p {
  text-align: left;
}

.bl {
  list-style: none;
  margin: 2px 0 0;
  padding: 0;
}
.bl li {
  position: relative;
  padding-left: 11px;
  font:
    400 9px/1.55 "Space Mono",
    monospace;
  text-align: left;
  margin: 0 0 1px;
}
.bl li::before {
  content: "";
  position: absolute;
  left: 1px;
  top: 0.62em;
  width: 4px;
  height: 4px;
  background: #111;
}
.info .w b {
  font-size: 9px !important;
}

div[style*="flex-wrap"] .pill {
  white-space: normal;
  text-align: center;
  max-width: 100%;
  line-height: 1.5;
}
.scene {
  perspective: 650px;
  perspective-origin: 50% 45%;
}
.ring {
  position: absolute;
  left: 50%;
  transform-style: preserve-3d;
  will-change: transform;
  animation: turn 30s linear infinite;
}
.it {
  position: absolute;
  transform-style: preserve-3d;
  transform: rotateY(var(--a)) translateZ(150px);
  animation: none;
}
.it figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  transform-style: flat;
  will-change: transform;
  animation: face 30s linear infinite;
  animation-delay: calc(var(--k) * -30s);
}
.ph3 {
  display: block;
  cursor: zoom-in;
  filter: drop-shadow(4px 4px 0 #111);
  --sh: drop-shadow(4px 4px 0 #fff);
}
.cap {
  position: static;
  transform: none;
  margin: 0;
  white-space: nowrap;
  animation: capfade 30s linear infinite !important;
  animation-delay: calc(var(--k) * -30s) !important;
}
@keyframes turn {
  from {
    transform: rotateY(0);
  }
  to {
    transform: rotateY(360deg);
  }
}
@keyframes face {
  from {
    transform: rotateY(0);
  }
  to {
    transform: rotateY(-360deg);
  }
}
@keyframes capfade {
  0%,
  100% {
    opacity: 1;
  }
  3%,
  97% {
    opacity: 1;
  }
  5%,
  95% {
    opacity: 0;
  }
}
@keyframes depth {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
  100% {
    opacity: 1;
  }
}

.scene {
  position: relative;
  width: 350px;
  height: 275px;
  margin: 16px auto 30px;
}
.ring {
  top: 52px;
  width: 0;
  height: 0;
}
.it {
  left: -38px;
  top: 0;
  width: 76px;
}
.ph3 {
  width: 76px;
}
.cap {
  font-size: 5.5px;
  padding: 1px 5px;
  box-shadow: 1px 1.5px 0 #111;
  border-width: 1.5px;
}
.orbit {
  position: absolute;
  left: 50%;
  top: 190px;
  width: 280px;
  height: 66px;
  margin-left: -140px;
  border: 1.5px dashed #111;
  border-radius: 50%;
}

.scene {
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  outline: none;
}
.scene.live .ring,
.scene.live .it figure,
.scene.live .cap {
  animation: none !important;
}
.turn {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -24px;
  display: flex;
  justify-content: center;
  gap: 22px;
  z-index: 5;
}
.turn button {
  font: inherit;
  font-size: 13px;
  line-height: 1;
  width: 24px;
  height: 24px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: #fff;
  color: #111;
  box-shadow: 2px 2px 0 #111;
  border-width: 2px;
  border-radius: 8px;
}
.it .cap { visibility: hidden; }
.fcap {
  position: absolute !important;
  left: 50%;
  transform: translateX(-50%) !important;
  bottom: 16px;
  z-index: 4;
  animation: none !important;
  opacity: 1 !important;
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(12.5% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(37.5% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(62.5% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(87.5% - 3px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div class="hd">
    <span class="pill">01 / 07 · Web / Data Visualization</span>
    <div class="dot"><h1 class="t">City Pulse</h1></div>
  </div>
  <div class="w" style="padding:7px 12px;box-shadow:3px 3px 0 #111;width:300px;margin:0 auto">
    <p class="sm" style="text-align: center; font-size: 5px; line-height: 1.7">
      An exploration of how satellite-derived indicators can help people understand urban change in Riyadh
      over time.
    </p>
  </div>
  <div style="display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; margin-top: 16px">
    <span class="pill" style="font-size:6.5px;padding:2px 7px">Status: Developed</span
    ><span class="pill" style="font-size:6.5px;padding:2px 7px">Event: NASA Space Apps Challenge</span
    ><span class="pill" style="font-size:6.5px;padding:2px 7px">Result: 1st place locally · Qualified for the global nomination</span>
  </div>
  <div style="text-align:center;margin-top:14px">
    <a class="btn" href="https://citypulse-rosy.vercel.app/" target="_blank" rel="noopener noreferrer" style="display:inline-block;width:auto;font-size:7.5px;padding:6px 14px;box-shadow:2px 2px 0 #111;border-width:1.5px;border-radius:7px">View project ↗</a>
  </div>
  <div class="scene">
    <div class="orbit"></div>
    <div class="ring">
        <div class="it" style="--a:0deg;--k:0.0">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-explore.png" alt="City Pulse Explore screen" />
            <figcaption class="pill s cap">01 · Explore</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:33deg;--k:0.0909">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-compare.png" alt="City Pulse Compare screen" />
            <figcaption class="pill s cap">02 · Compare</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:65deg;--k:0.1818">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-epoch.png" alt="City Pulse Epoch picker screen" />
            <figcaption class="pill s cap">03 · Epochs</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:98deg;--k:0.2727">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-readout.png" alt="City Pulse Differential readout screen" />
            <figcaption class="pill s cap">04 · Readout</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:131deg;--k:0.3636">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-ndvi.png" alt="City Pulse NDVI readout screen" />
            <figcaption class="pill s cap">05 · NDVI</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:164deg;--k:0.4545">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-ai.png" alt="City Pulse Pulse AI screen" />
            <figcaption class="pill s cap">06 · Pulse AI</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:196deg;--k:0.5455">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-chat.png" alt="City Pulse Pulse AI chat screen" />
            <figcaption class="pill s cap">07 · AI chat</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:229deg;--k:0.6364">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-insights.png" alt="City Pulse Insights screen" />
            <figcaption class="pill s cap">08 · Insights</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:262deg;--k:0.7273">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-findings.png" alt="City Pulse Executive findings screen" />
            <figcaption class="pill s cap">09 · Findings</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:295deg;--k:0.8182">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-data.png" alt="City Pulse Data screen" />
            <figcaption class="pill s cap">10 · Data</figcaption>
          </figure>
        </div>
        <div class="it" style="--a:327deg;--k:0.9091">
          <figure>
            <img decoding="async" class="ph3" src="assets/cp-settings.png" alt="City Pulse Settings screen" />
            <figcaption class="pill s cap">11 · Settings</figcaption>
          </figure>
        </div>
      </div>
    <div class="turn">
      <button class="pill prev" type="button" aria-label="Previous screen">‹</button
      ><button class="pill next" type="button" aria-label="Next screen">›</button>
    </div>
  </div>
  <div class="info">
    <div class="w">
      <b>Screens shown</b>
      <ul class="bl">
        <li>Explore</li>
        <li>Compare split map (2013 vs 2025)</li>
        <li>Epoch pickers</li>
        <li>Differential readout</li>
        <li>Multi-decadal trajectory</li>
        <li>Executive findings</li>
        <li>Data layers</li>
        <li>Pulse AI chat</li>
        <li>Settings</li>
      </ul>
    </div>
    <div class="w">
      <b>My contribution</b>
      <ul class="bl">
        <li>UI design for all City Pulse screens and buttons, except Data, Explore and PULSE AI.</li>
        <li>NASA Space Apps team project.</li>
      </ul>
    </div>
  </div>
</div>
`
  ),

  'Mob-PAIC': board(
    390,
    655,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph3.c {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}

.stg3 {
  position: relative;
  width: 280px;
  margin: 0 auto;
}
.sc {
  position: absolute;
  left: 0;
  top: 0;
  width: 1100px;
  height: 790px;
  transform: scale(0.2545);
  transform-origin: 0 0;
}
.sc .ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.sc .ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 130px;
  z-index: 1;
  transform: rotate(-9deg);
}
.sc .ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 50px;
  z-index: 3;
}
.sc .ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 130px;
  z-index: 1;
  transform: rotate(9deg);
}
.cp {
  position: absolute;
  transform: translateX(-50%);
  font-size: 8px;
  padding: 1px 5px;
  box-shadow: 1px 1.5px 0 #111;
  border-width: 1.5px;
  animation: none;
}
.info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 22px;
}
.info .w {
  box-shadow: 3px 3px 0 #111;
  padding: 7px 9px;
}
.info b {
  display: block;
  font:
    700 7px/1.5 "Space Mono",
    monospace;
  margin-bottom: 2px;
}
.info p {
  font:
    400 6.5px/1.55 "Space Mono",
    monospace;
  margin: 0;
}
.mug svg {
  animation: none;
}
.info {
  margin-top: 12px !important;
}
.info .w {
  padding: 5px 7px !important;
  box-shadow: 2px 2px 0 #111 !important;
}
.info b {
  font-size: 6px !important;
}
.info p {
  font-size: 5px !important;
}
.info {
  display: flex !important;
  justify-content: center;
  align-items: stretch;
  gap: 8px !important;
  margin-top: 14px !important;
}
.info .w {
  width: 136px;
  box-sizing: border-box;
  text-align: center;
}
.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}

.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.info .w {
  text-align: left !important;
}
.info .w b,
.info .w p {
  text-align: left;
}

.bl {
  list-style: none;
  margin: 2px 0 0;
  padding: 0;
}
.bl li {
  position: relative;
  padding-left: 11px;
  font:
    400 9px/1.55 "Space Mono",
    monospace;
  text-align: left;
  margin: 0 0 1px;
}
.bl li::before {
  content: "";
  position: absolute;
  left: 1px;
  top: 0.62em;
  width: 4px;
  height: 4px;
  background: #111;
}
.info .w b {
  font-size: 9px !important;
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(12.5% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(37.5% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(62.5% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(87.5% - 3px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div class="hd">
    <span class="pill">03 / 07 · UI/UX Design</span>
    <div class="dot"><h1 class="t">PAIC</h1></div>
  </div>
  <div class="w" style="padding: 7px 12px; box-shadow: 3px 3px 0 #111; margin: 0 auto">
    <p class="sm" style="text-align: center; font-size: 6px; line-height: 1.7">
      A platform design project focused on organizing information and shaping a clear, intuitive digital
      experience.
    </p>
  </div>
  <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:16px">
    <span class="pill" style="font-size:6.5px;padding:2px 7px">Status: Design Project</span
    ><span class="pill" style="font-size:6.5px;padding:2px 7px">Role: UI/UX design</span>
  </div>
  <div style="margin-top:26px">
    <div class="stg3" style="height:230px">
      <div class="sc dev" style="height:880px;">
        <div class="dv" style="position:absolute;left:0;top:0;width:700px;transform-origin:0 30%">
          <div
            style="border:2px solid #111;border-radius:24px;background:#fff;box-shadow:12px 12px 0 #111;padding:20px 20px 0"
          >
            <div style="border:2px solid #111;border-radius:10px;overflow:hidden;background:#0a0e1c">
              <img decoding="async"
                src="assets/paic-dark.jpg"
                alt="PAIC club website — dark mode"
                style="width:100%;height:auto;display:block"
              />
            </div>
            <div style="height:56px;display:flex;align-items:center;justify-content:center">
              <span style="width:14px;height:14px;border:2px solid #111;border-radius:50%"></span>
            </div>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 400 118"
            width="340"
            height="100"
            style="display:block;margin:-2px auto 0"
          >
            <path d="M165 0H235L252 80H148Z" transform="translate(8 8)" fill="#111"></path>
            <path d="M165 0H235L252 80H148Z" fill="#fff" stroke="#111" stroke-width="2"></path>
            <rect
              x="100"
              y="80"
              width="200"
              height="22"
              rx="11"
              transform="translate(8 8)"
              fill="#111"
            ></rect>
            <rect
              x="100"
              y="80"
              width="200"
              height="22"
              rx="11"
              fill="#fff"
              stroke="#111"
              stroke-width="2"
            ></rect>
          </svg>
        </div>
        <div
          class="dv"
          style="transform:rotate(3deg);position:absolute;right:0;top:300px;width:480px;z-index:2;transform-origin:100% 50%"
        >
          <div
            style="border:2px solid #111;border-radius:16px 16px 0 0;background:#fff;box-shadow:10px 10px 0 #111;padding:14px 14px 10px"
          >
            <div style="border:2px solid #111;border-radius:8px;overflow:hidden">
              <img decoding="async"
                src="assets/paic-light.jpg"
                alt="PAIC club website — light mode"
                style="width:100%;height:auto;display:block"
              />
            </div>
          </div>
          <div
            style="height:20px;width:112%;margin-left:-6%;border:2px solid #111;border-radius:0 0 22px 22px;background:#fff;box-shadow:10px 10px 0 #111;position:relative"
          >
            <span
              style="position:absolute;left:50%;top:-2px;margin-left:-50px;width:100px;height:8px;border:2px solid #111;border-top:0;border-radius:0 0 10px 10px;background:#fff"
            ></span>
          </div>
        </div>
        <div
          style="position:absolute;left:0;top:680px;width:700px;direction:ltr;display:flex;justify-content:center;align-items:flex-end;gap:40px"
        >
          <div
            class="mug"
            style="position:relative;width:54px;height:60px;border:2px solid #111;border-radius:6px 6px 16px 16px;background:#fff;box-shadow:5px 5px 0 #111"
          >
            <span
              style="position:absolute;right:-18px;top:12px;width:16px;height:26px;border:2px solid #111;border-left:0;border-radius:0 14px 14px 0"
            ></span
            ><svg
              aria-hidden="true"
              viewBox="0 0 40 30"
              width="40"
              height="30"
              style="position:absolute;left:6px;top:-34px"
            >
              <path
                class="st s1"
                d="M10 28c-6-8 6-10 0-18"
                fill="none"
                stroke="#111"
                stroke-width="2"
                stroke-linecap="round"
              ></path>
              <path
                class="st s2"
                d="M22 28c-6-8 6-10 0-18"
                fill="none"
                stroke="#111"
                stroke-width="2"
                stroke-linecap="round"
              ></path>
              <path
                class="st s3"
                d="M34 28c-6-8 6-10 0-18"
                fill="none"
                stroke="#111"
                stroke-width="2"
                stroke-linecap="round"
              ></path>
            </svg>
          </div>
          <div
            style="width:380px;height:66px;border:2px solid #111;border-radius:12px;background:#fff;box-shadow:8px 8px 0 #111;position:relative;overflow:hidden"
          >
            <div
              style="position:absolute;inset:8px 10px 24px;border:2px solid #111;border-radius:6px;background:repeating-linear-gradient(90deg,transparent 0 26px,#111 26px 28px),repeating-linear-gradient(0deg,transparent 0 14px,#111 14px 16px)"
            ></div>
            <div
              style="position:absolute;left:25%;right:25%;bottom:6px;height:12px;border:2px solid #111;border-radius:6px"
            ></div>
          </div>
          <div
            style="width:44px;height:66px;border:2px solid #111;border-radius:22px;background:#fff;box-shadow:5px 5px 0 #111;position:relative"
          >
            <span style="position:absolute;left:50%;top:0;height:26px;border-left:2px solid #111"></span>
          </div>
        </div>
      </div>
      <span class="pill cp" style="left:98px;top:210px">Dark mode</span
      ><span class="pill cp" style="left:197px;top:210px">Light mode</span>
    </div>
  </div>
  <div class="info">
    <div class="w">
      <b>Screens shown</b>
      <ul class="bl">
        <li>Home hero</li>
        <li>Navigation</li>
        <li>Footer</li>
        <li>Dark &amp; light themes</li>
      </ul>
    </div>
    <div class="w">
      <b>My contribution</b>
      <p>UI/UX design, visual organization, and leading a design session.</p>
    </div>
  </div>
</div>
`
  ),

  'Mob-Zhi': board(
    390,
    620,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph3.c {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}

.stg3 {
  position: relative;
  width: 280px;
  margin: 0 auto;
}
.sc {
  position: absolute;
  left: 0;
  top: 0;
  width: 1100px;
  height: 790px;
  transform: scale(0.2545);
  transform-origin: 0 0;
}
.sc .ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.sc .ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 130px;
  z-index: 1;
  transform: rotate(-9deg);
}
.sc .ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 50px;
  z-index: 3;
}
.sc .ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 130px;
  z-index: 1;
  transform: rotate(9deg);
}
.cp {
  position: absolute;
  transform: translateX(-50%);
  font-size: 7px;
  padding: 1px 5px;
  box-shadow: 1px 1.5px 0 #111;
  border-width: 1.5px;
  animation: none;
}
.info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 22px;
}
.info .w {
  box-shadow: 3px 3px 0 #111;
  padding: 7px 9px;
}
.info b {
  display: block;
  font:
    700 7px/1.5 "Space Mono",
    monospace;
  margin-bottom: 2px;
}
.info p {
  font:
    400 6.5px/1.55 "Space Mono",
    monospace;
  margin: 0;
}
.mug svg {
  animation: none;
}
.info {
  margin-top: 12px !important;
}
.info .w {
  padding: 5px 7px !important;
  box-shadow: 2px 2px 0 #111 !important;
}
.info b {
  font-size: 6px !important;
}
.info p {
  font-size: 5px !important;
}
.info {
  display: flex !important;
  justify-content: center;
  align-items: stretch;
  gap: 8px !important;
  margin-top: 14px !important;
}
.info .w {
  width: 136px;
  box-sizing: border-box;
  text-align: center;
}
.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}

.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}
.stg3 .sc {
  height: 790px;
}
.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.info .w {
  text-align: left !important;
}
.info .w b,
.info .w p {
  text-align: left;
}

.bl {
  list-style: none;
  margin: 2px 0 0;
  padding: 0;
}
.bl li {
  position: relative;
  padding-left: 11px;
  font:
    400 9px/1.55 "Space Mono",
    monospace;
  text-align: left;
  margin: 0 0 1px;
}
.bl li::before {
  content: "";
  position: absolute;
  left: 1px;
  top: 0.62em;
  width: 4px;
  height: 4px;
  background: #111;
}
.info .w b {
  font-size: 9px !important;
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(12.5% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(37.5% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(62.5% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(87.5% - 3px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div class="hd">
    <span class="pill">02 / 07 · UI/UX Design</span>
    <div class="dot"><h1 class="t">Zhi&nbsp;</h1></div>
  </div>
  <div class="w" style="padding:7px 12px;box-shadow:3px 3px 0 #111;width:300px;margin:0 auto">
    <p class="sm" style="text-align: center; font-size: 5px; line-height: 1.7">
      A coffee application design project focused on a warm visual identity and an intuitive mobile
      experience.
    </p>
  </div>
  <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:16px">
    <span class="pill" style="font-size:6.5px;padding:2px 7px">Status: Design Project</span
    ><span class="pill" style="font-size:6.5px;padding:2px 7px"
      >Role: UI/UX design &amp; interface exploration</span
    >
  </div>
  <div style="margin-top:26px">
    <div class="stg3" style="height:207px">
      <style>
        .stg3 .sc{height:790px}
      </style>
      <div class="sc" style="height:790px">
        <div class="w dot" style="position:absolute;inset:80px 3% 70px;box-shadow:none"></div>
        <div
          style="position:absolute;left:50%;top:60px;width:560px;height:560px;margin-left:-280px;border:2px dashed #111;border-radius:50%"
        ></div>
        <img decoding="async" class="ph3 l" src="assets/zhi-splash.png" alt="Zhi screen 1" /><img decoding="async"
          class="ph3 c"
          src="assets/zhi-home.png"
          alt="Zhi screen 2"
        /><img decoding="async" class="ph3 r" src="assets/zhi-arrivals.png" alt="Zhi screen 3" />
      </div>
      <span class="pill cp" style="left:56px;top:177px">01 · Splash</span
      ><span class="pill cp" style="left:140px;top:177px">02 · Home</span
      ><span class="pill cp" style="left:224px;top:177px">03 · New Arrivals</span>
    </div>
  </div>
  <div class="info">
    <div class="w">
      <b>Screens shown</b>
      <ul class="bl">
        <li>Splash</li>
        <li>Home banner</li>
        <li>New Arrivals</li>
      </ul>
    </div>
    <div class="w">
      <b>Project type</b>
      <p>UI/UX design only — not a coded app</p>
    </div>
  </div>
</div>
`
  ),

  'Mob-Parkly': board(
    390,
    620,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph3.c {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}

.stg3 {
  position: relative;
  width: 280px;
  margin: 0 auto;
}
.sc {
  position: absolute;
  left: 0;
  top: 0;
  width: 1100px;
  height: 790px;
  transform: scale(0.2545);
  transform-origin: 0 0;
}
.sc .ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.sc .ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 130px;
  z-index: 1;
  transform: rotate(-9deg);
}
.sc .ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 50px;
  z-index: 3;
}
.sc .ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 130px;
  z-index: 1;
  transform: rotate(9deg);
}
.cp {
  position: absolute;
  transform: translateX(-50%);
  font-size: 7px;
  padding: 1px 5px;
  box-shadow: 1px 1.5px 0 #111;
  border-width: 1.5px;
  animation: none;
}
.info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 22px;
}
.info .w {
  box-shadow: 3px 3px 0 #111;
  padding: 7px 9px;
}
.info b {
  display: block;
  font:
    700 7px/1.5 "Space Mono",
    monospace;
  margin-bottom: 2px;
}
.info p {
  font:
    400 6.5px/1.55 "Space Mono",
    monospace;
  margin: 0;
}
.mug svg {
  animation: none;
}
.info {
  margin-top: 12px !important;
}
.info .w {
  padding: 5px 7px !important;
  box-shadow: 2px 2px 0 #111 !important;
}
.info b {
  font-size: 6px !important;
}
.info p {
  font-size: 5px !important;
}
.info {
  display: flex !important;
  justify-content: center;
  align-items: stretch;
  gap: 8px !important;
  margin-top: 14px !important;
}
.info .w {
  width: 136px;
  box-sizing: border-box;
  text-align: center;
}
.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}

.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}
.stg3 .sc {
  height: 790px;
}
.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.info .w {
  text-align: left !important;
}
.info .w b,
.info .w p {
  text-align: left;
}

.bl {
  list-style: none;
  margin: 2px 0 0;
  padding: 0;
}
.bl li {
  position: relative;
  padding-left: 11px;
  font:
    400 9px/1.55 "Space Mono",
    monospace;
  text-align: left;
  margin: 0 0 1px;
}
.bl li::before {
  content: "";
  position: absolute;
  left: 1px;
  top: 0.62em;
  width: 4px;
  height: 4px;
  background: #111;
}
.info .w b {
  font-size: 9px !important;
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(12.5% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(37.5% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(62.5% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(87.5% - 3px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div class="hd">
    <span class="pill">04 / 07 · Web Application</span>
    <div class="dot"><h1 class="t">Parkly&nbsp;</h1></div>
  </div>
  <div class="w" style="padding:7px 12px;box-shadow:3px 3px 0 #111;width:300px;margin:0 auto">
    <p class="sm" style="text-align: center; font-size: 5px; line-height: 1.7">
      A smart parking locator web app: save your exact parking pin, floor and notes, then walk straight back to your car. Built solo for the Namakkin AI hackathon using an AI agent.
    </p>
  </div>
  <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:16px">
    <span class="pill" style="font-size:6.5px;padding:2px 7px">Status: Under development</span
    ><span class="pill" style="font-size:6.5px;padding:2px 7px">Event: Namakkin AI Hackathon</span
    ><span class="pill" style="font-size:6.5px;padding:2px 7px"
      >Role: Solo — built with an AI agent</span
    >
  </div>
  <div style="margin-top:26px">
    <div class="stg3" style="height:207px">
      <style>
        .stg3 .sc{height:790px}
      </style>
      <div class="sc" style="height:790px">
        <div class="w dot" style="position:absolute;inset:80px 3% 70px;box-shadow:none"></div>
        <div
          style="position:absolute;left:50%;top:60px;width:560px;height:560px;margin-left:-280px;border:2px dashed #111;border-radius:50%"
        ></div>
        <img decoding="async" class="ph3 l" src="assets/parkly-welcome.png" alt="Parkly screen 1 — Welcome" /><img decoding="async"
          class="ph3 c"
          src="assets/parkly-save.png"
          alt="Parkly screen 2 — Save parking"
        /><img decoding="async" class="ph3 r" src="assets/parkly-saved.png" alt="Parkly screen 3 — Saved on map" />
      </div>
      <span class="pill cp" style="left:56px;top:177px">01 · Welcome</span
      ><span class="pill cp" style="left:140px;top:177px">02 · Save parking</span
      ><span class="pill cp" style="left:224px;top:177px">03 · Saved on map</span>
    </div>
  </div>
  <div class="info">
    <div class="w">
      <b>Screens shown</b>
      <ul class="bl">
        <li>Welcome</li>
        <li>Save parking</li>
        <li>Saved on map</li>
      </ul>
    </div>
    <div class="w">
      <b>Built with</b>
      <p>AI agent · Claude · Lovable · React · Leaflet</p>
    </div>
  </div>
  <div style="text-align:center;margin-top:16px">
    <a class="btn" href="https://parkly-one-pi.vercel.app/car" target="_blank" rel="noopener noreferrer" style="display:inline-block;width:auto;font-size:7.5px;padding:6px 14px;box-shadow:2px 2px 0 #111">View project ↗</a>
  </div>
</div>
`
  ),


  'Mob-VoiceLock': board(
    390,
    1000,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph3.c {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}

.stg3 {
  position: relative;
  width: 280px;
  margin: 0 auto;
}
.sc {
  position: absolute;
  left: 0;
  top: 0;
  width: 1100px;
  height: 790px;
  transform: scale(0.2545);
  transform-origin: 0 0;
}
.sc .ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.sc .ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 130px;
  z-index: 1;
  transform: rotate(-9deg);
}
.sc .ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 50px;
  z-index: 3;
}
.sc .ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 130px;
  z-index: 1;
  transform: rotate(9deg);
}
.cp {
  position: absolute;
  transform: translateX(-50%);
  font-size: 7px;
  padding: 1px 5px;
  box-shadow: 1px 1.5px 0 #111;
  border-width: 1.5px;
  animation: none;
}
.info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 22px;
}
.info .w {
  box-shadow: 3px 3px 0 #111;
  padding: 7px 9px;
}
.info b {
  display: block;
  font:
    700 7px/1.5 "Space Mono",
    monospace;
  margin-bottom: 2px;
}
.info p {
  font:
    400 6.5px/1.55 "Space Mono",
    monospace;
  margin: 0;
}
.mug svg {
  animation: none;
}
.info {
  margin-top: 12px !important;
}
.info .w {
  padding: 5px 7px !important;
  box-shadow: 2px 2px 0 #111 !important;
}
.info b {
  font-size: 6px !important;
}
.info p {
  font-size: 5px !important;
}
.info {
  display: flex !important;
  justify-content: center;
  align-items: stretch;
  gap: 8px !important;
  margin-top: 14px !important;
}
.info .w {
  width: 136px;
  box-sizing: border-box;
  text-align: center;
}
.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}

.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}
.stg3 .sc {
  height: 790px;
}
.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.info .w {
  text-align: left !important;
}
.info .w b,
.info .w p {
  text-align: left;
}

.bl {
  list-style: none;
  margin: 2px 0 0;
  padding: 0;
}
.bl li {
  position: relative;
  padding-left: 11px;
  font:
    400 9px/1.55 "Space Mono",
    monospace;
  text-align: left;
  margin: 0 0 1px;
}
.bl li::before {
  content: "";
  position: absolute;
  left: 1px;
  top: 0.62em;
  width: 4px;
  height: 4px;
  background: #111;
}
.info .w b {
  font-size: 9px !important;
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(12.5% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(37.5% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(62.5% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(87.5% - 3px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div class="hd">
    <span class="pill">05 / 07 · Embedded / IoT</span>
    <div class="dot"><h1 class="t">Voice Lock System&nbsp;</h1></div>
  </div>
  <div class="w" style="padding:7px 12px;box-shadow:3px 3px 0 #111;width:300px;margin:0 auto">
    <p class="sm" style="text-align: center; font-size: 5px; line-height: 1.7">
      A voice-controlled smart door lock: a voice recognition sensor and an Arduino send commands over UART to an ESP32, which drives a 12V electric lock through an L298N driver.
    </p>
  </div>
  <div style="margin-top:26px;width:280px;margin-left:auto;margin-right:auto">
    <div style="margin-bottom:16px">
      <div class="w" style="padding:3px;box-shadow:2px 2px 0 #111;background:#fff"><img decoding="async" src="assets/voicelock-voice-sensor.jpg" alt="Voice Lock System image 1 — Voice sensor with Arduino" style="display:block;width:100%;height:auto" /></div>
      <span class="pill" style="font-size:6.5px;padding:2px 7px;display:inline-block;margin-top:8px">01 · Voice sensor</span>
      <p class="sm" style="font-size:5.5px;line-height:1.6;margin:5px 0 0">Elechouse Voice Recognition V3 wired to the Arduino over UART (TX–RX); serial link and baud rate checked before voice training.</p>
    </div>
    <div style="margin-bottom:16px">
      <div class="w" style="padding:3px;box-shadow:2px 2px 0 #111;background:#fff"><img decoding="async" src="assets/voicelock-uart-link.jpg" alt="Voice Lock System image 2 — UART between Arduino and ESP32" style="display:block;width:100%;height:auto" /></div>
      <span class="pill" style="font-size:6.5px;padding:2px 7px;display:inline-block;margin-top:8px">02 · UART link</span>
      <p class="sm" style="font-size:5.5px;line-height:1.6;margin:5px 0 0">A second UART channel (SoftwareSerial, pins 10 and 11) lets the Arduino send o / f commands to the ESP32 for open/close and notifications.</p>
    </div>
    <div style="margin-bottom:16px">
      <div class="w" style="padding:3px;box-shadow:2px 2px 0 #111;background:#fff"><img decoding="async" src="assets/voicelock-lock-driver.jpg" alt="Voice Lock System image 3 — Electric lock, L298N and ESP32" style="display:block;width:100%;height:auto" /></div>
      <span class="pill" style="font-size:6.5px;padding:2px 7px;display:inline-block;margin-top:8px">03 · Lock driver</span>
      <p class="sm" style="font-size:5.5px;line-height:1.6;margin:5px 0 0">An L298N driver lets the ESP32 control the 12V electric door lock with low-power signals instead of powering it directly.</p>
    </div>
    <div style="margin-bottom:16px">
      <div class="w" style="padding:3px;box-shadow:2px 2px 0 #111;background:#fff"><img decoding="async" src="assets/voicelock-full-system.jpg" alt="Voice Lock System image 4 — All hardware combined" style="display:block;width:100%;height:auto" /></div>
      <span class="pill" style="font-size:6.5px;padding:2px 7px;display:inline-block;margin-top:8px">04 · Full system</span>
      <p class="sm" style="font-size:5.5px;line-height:1.6;margin:5px 0 0">All modules (voice sensor, Arduino, ESP32, L298N driver, lock, push button and power supplies) combined into one working smart lock.</p>
    </div>
  </div>
  <div class="info">
    <div class="w">
      <b>Hardware</b>
      <p>Arduino Nano · ESP32 · Voice Recognition V3 · L298N · 12V electric lock</p>
    </div>
    <div class="w">
      <b>Protocol</b>
      <p>UART (SoftwareSerial, pins 10 and 11)</p>
    </div>
  </div>
  
</div>
`
  ),


  'Mob-Tameenk': board(
    390,
    655,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph3.c {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}

.stg3 {
  position: relative;
  width: 280px;
  margin: 0 auto;
}
.sc {
  position: absolute;
  left: 0;
  top: 0;
  width: 1100px;
  height: 790px;
  transform: scale(0.2545);
  transform-origin: 0 0;
}
.sc .ph3 {
  position: absolute;
  display: block;
  filter: drop-shadow(10px 10px 0 #111);
  --sh: drop-shadow(10px 10px 0 #fff);
}
.sc .ph3.l {
  width: 250px;
  left: calc(50% - 410px);
  top: 130px;
  z-index: 1;
  transform: rotate(-9deg);
}
.sc .ph3.c {
  width: 300px;
  left: calc(50% - 150px);
  top: 50px;
  z-index: 3;
}
.sc .ph3.r {
  width: 250px;
  left: calc(50% + 160px);
  top: 130px;
  z-index: 1;
  transform: rotate(9deg);
}
.cp {
  position: absolute;
  transform: translateX(-50%);
  font-size: 7px;
  padding: 1px 5px;
  box-shadow: 1px 1.5px 0 #111;
  border-width: 1.5px;
  animation: none;
}
.info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 22px;
}
.info .w {
  box-shadow: 3px 3px 0 #111;
  padding: 7px 9px;
}
.info b {
  display: block;
  font:
    700 7px/1.5 "Space Mono",
    monospace;
  margin-bottom: 2px;
}
.info p {
  font:
    400 6.5px/1.55 "Space Mono",
    monospace;
  margin: 0;
}
.mug svg {
  animation: none;
}
.info {
  margin-top: 12px !important;
}
.info .w {
  padding: 5px 7px !important;
  box-shadow: 2px 2px 0 #111 !important;
}
.info b {
  font-size: 6px !important;
}
.info p {
  font-size: 5px !important;
}
.info {
  display: flex !important;
  justify-content: center;
  align-items: stretch;
  gap: 8px !important;
  margin-top: 14px !important;
}
.info .w {
  width: 136px;
  box-sizing: border-box;
  text-align: center;
}
.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}

.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.info .w {
  text-align: left !important;
}
.info .w b,
.info .w p {
  text-align: left;
}

.bl {
  list-style: none;
  margin: 2px 0 0;
  padding: 0;
}
.bl li {
  position: relative;
  padding-left: 11px;
  font:
    400 9px/1.55 "Space Mono",
    monospace;
  text-align: left;
  margin: 0 0 1px;
}
.bl li::before {
  content: "";
  position: absolute;
  left: 1px;
  top: 0.62em;
  width: 4px;
  height: 4px;
  background: #111;
}
.info .w b {
  font-size: 9px !important;
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(12.5% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(37.5% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(62.5% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(87.5% - 3px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div class="hd">
    <span class="pill">06 / 07 · UI/UX Design</span>
    <div class="dot"><h1 class="t">Tameenk&nbsp;</h1></div>
  </div>
  <div class="w" style="padding: 7px 12px; box-shadow: 3px 3px 0 #111; width: 300px; margin: 0 auto">
    <p class="sm" style="text-align: center; font-size: 6px; line-height: 1.7">
      An insurance hackathon project: a web platform that gathers insurance offers in one place and helps
      people compare them clearly, supported by a chatbot named Sanad.
    </p>
  </div>
  <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:16px">
    <span class="pill" style="font-size:6.5px;padding:2px 7px">Status: In Progress</span
    ><span class="pill" style="font-size:6.5px;padding:2px 7px">Event: Insurance Hackathon</span
    >
  </div>
  <div style="margin-top:56px">
    <div class="stg3" style="height:230px">
      <div class="sc dev" style="height:880px;">
        <div class="dv" style="position:absolute;left:0;top:0;width:700px;transform-origin:0 30%">
          <div
            style="border:2px solid #111;border-radius:24px;background:#fff;box-shadow:12px 12px 0 #111;padding:20px 20px 0"
          >
            <div style="border:2px solid #111;border-radius:10px;overflow:hidden;background:#fff">
              <img decoding="async"
                src="assets/tameenk-web-home.jpg"
                alt="Tameenk desktop screen 1 — Home"
                style="width:100%;height:auto;display:block"
              />
            </div>
            <div style="height:56px;display:flex;align-items:center;justify-content:center">
              <span style="width:14px;height:14px;border:2px solid #111;border-radius:50%"></span>
            </div>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 400 118"
            width="340"
            height="100"
            style="display:block;margin:-2px auto 0"
          >
            <path d="M165 0H235L252 80H148Z" transform="translate(8 8)" fill="#111"></path>
            <path d="M165 0H235L252 80H148Z" fill="#fff" stroke="#111" stroke-width="2"></path>
            <rect
              x="100"
              y="80"
              width="200"
              height="22"
              rx="11"
              transform="translate(8 8)"
              fill="#111"
            ></rect>
            <rect
              x="100"
              y="80"
              width="200"
              height="22"
              rx="11"
              fill="#fff"
              stroke="#111"
              stroke-width="2"
            ></rect>
          </svg>
        </div>
        <div
          class="dv"
          style="transform:rotate(3deg);position:absolute;right:0;top:300px;width:480px;z-index:2;transform-origin:100% 50%"
        >
          <div
            style="border:2px solid #111;border-radius:16px 16px 0 0;background:#fff;box-shadow:10px 10px 0 #111;padding:14px 14px 10px"
          >
            <div style="border:2px solid #111;border-radius:8px;overflow:hidden">
              <img decoding="async"
                src="assets/tameenk-web-compare.jpg"
                alt="Tameenk desktop screen 2 — Compare offers"
                style="width:100%;height:auto;display:block"
              />
            </div>
          </div>
          <div
            style="height:20px;width:112%;margin-left:-6%;border:2px solid #111;border-radius:0 0 22px 22px;background:#fff;box-shadow:10px 10px 0 #111;position:relative"
          >
            <span
              style="position:absolute;left:50%;top:-2px;margin-left:-50px;width:100px;height:8px;border:2px solid #111;border-top:0;border-radius:0 0 10px 10px;background:#fff"
            ></span>
          </div>
        </div>
        <div
          style="position:absolute;left:0;top:680px;width:700px;direction:ltr;display:flex;justify-content:center;align-items:flex-end;gap:40px"
        >
          <div
            class="mug"
            style="position:relative;width:54px;height:60px;border:2px solid #111;border-radius:6px 6px 16px 16px;background:#fff;box-shadow:5px 5px 0 #111"
          >
            <span
              style="position:absolute;right:-18px;top:12px;width:16px;height:26px;border:2px solid #111;border-left:0;border-radius:0 14px 14px 0"
            ></span
            ><svg
              aria-hidden="true"
              viewBox="0 0 40 30"
              width="40"
              height="30"
              style="position:absolute;left:6px;top:-34px"
            >
              <path
                class="st s1"
                d="M10 28c-6-8 6-10 0-18"
                fill="none"
                stroke="#111"
                stroke-width="2"
                stroke-linecap="round"
              ></path>
              <path
                class="st s2"
                d="M22 28c-6-8 6-10 0-18"
                fill="none"
                stroke="#111"
                stroke-width="2"
                stroke-linecap="round"
              ></path>
              <path
                class="st s3"
                d="M34 28c-6-8 6-10 0-18"
                fill="none"
                stroke="#111"
                stroke-width="2"
                stroke-linecap="round"
              ></path>
            </svg>
          </div>
          <div
            style="width:380px;height:66px;border:2px solid #111;border-radius:12px;background:#fff;box-shadow:8px 8px 0 #111;position:relative;overflow:hidden"
          >
            <div
              style="position:absolute;inset:8px 10px 24px;border:2px solid #111;border-radius:6px;background:repeating-linear-gradient(90deg,transparent 0 26px,#111 26px 28px),repeating-linear-gradient(0deg,transparent 0 14px,#111 14px 16px)"
            ></div>
            <div
              style="position:absolute;left:25%;right:25%;bottom:6px;height:12px;border:2px solid #111;border-radius:6px"
            ></div>
          </div>
          <div
            style="width:44px;height:66px;border:2px solid #111;border-radius:22px;background:#fff;box-shadow:5px 5px 0 #111;position:relative"
          >
            <span style="position:absolute;left:50%;top:0;height:26px;border-left:2px solid #111"></span>
          </div>
        </div>
      </div>
      <span class="pill cp" style="left:98px;top:210px">Home</span
      ><span class="pill cp" style="left:197px;top:210px">Compare offers</span>
    </div>
  </div>
  <div style="margin-top:26px">
    <div class="stg3" style="height:207px">
      <style>
        .stg3 .sc{height:790px}
      </style>
      <div class="sc" style="height:790px">
        <div class="w dot" style="position:absolute;inset:80px 3% 70px;box-shadow:none"></div>
        <div
          style="position:absolute;left:50%;top:60px;width:560px;height:560px;margin-left:-280px;border:2px dashed #111;border-radius:50%"
        ></div>
        <img decoding="async" class="ph3 l" src="assets/tameenk-app-home.png" alt="Tameenk mobile screen 1 — Home" /><img decoding="async"
          class="ph3 c"
          src="assets/tameenk-app-details.png"
          alt="Tameenk mobile screen 2 — Your details"
        /><img decoding="async" class="ph3 r" src="assets/tameenk-app-offers.png" alt="Tameenk mobile screen 3 — Offers" />
      </div>
      <span class="pill cp" style="left:56px;top:177px">01 · Home</span
      ><span class="pill cp" style="left:140px;top:177px">02 · Your details</span
      ><span class="pill cp" style="left:224px;top:177px">03 · Offers</span>
    </div>
  </div>
  <div class="info">
    <div class="w">
      <b>Screens shown</b>
      <ul class="bl">
        <li>Home</li>
        <li>Compare</li>
        <li>Your details</li>
        <li>Offers</li>
        <li>Prices shown are illustrative</li>
      </ul>
    </div>
    <div class="w">
      <b>My contribution</b>
      <p>UI/UX design and the motor insurance part. The rest was done by my team</p>
    </div>
  </div>
</div>
`
  ),

  'Mob-Skills': board(
    390,
    877,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph3.c {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes ray {
  0%,
  100% {
    opacity: 0;
    transform: scale(0.6);
  }
  35%,
  65% {
    opacity: 1;
    transform: scale(1.25);
  }
}
.ry {
  transform-box: fill-box;
  transform-origin: center;
  stroke-width: 2.6;
  animation: ray 2.4s ease-in-out infinite;
}
.r2 {
  animation-delay: 0.15s;
}
.r3 {
  animation-delay: 0.3s;
}
.r4 {
  animation-delay: 0.45s;
}
.r5 {
  animation-delay: 0.6s;
}
@keyframes bulbf {
  0%,
  100% {
    fill: rgba(255, 226, 122, 0);
  }
  50% {
    fill: #ffe27a;
  }
}
.bulb {
  animation: bulbf 2.4s ease-in-out infinite;
}
@keyframes halo {
  0%,
  100% {
    box-shadow:
      4px 4px 0 #111,
      0 0 0 0 rgba(255, 226, 122, 0);
  }
  50% {
    box-shadow:
      4px 4px 0 #111,
      0 0 30px 12px rgba(255, 214, 64, 0.95);
  }
}
.glowbox {
  animation: halo 2.4s ease-in-out infinite;
}
@keyframes dot {
  0%,
  60%,
  100% {
    opacity: 0.25;
  }
  30% {
    opacity: 1;
  }
}
.dt {
  transform-box: fill-box;
  transform-origin: center;
  animation: dot 1.2s ease-in-out infinite;
}
.d2 {
  animation-delay: 0.2s;
}
.d3 {
  animation-delay: 0.4s;
}
@keyframes pop {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.08);
  }
}
.bub {
  transform-origin: 12px 20px;
  animation: pop 2.4s ease-in-out infinite;
}
@keyframes bobA {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}
@keyframes bobB {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 1;
  }
}
.pa {
  animation: bobA 2.2s ease-in-out infinite;
}
.pb {
  animation: bobB 2.2s ease-in-out infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.rot {
  transform-origin: 12px 12px;
  animation: spin 3.4s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}
@keyframes wave {
  0%,
  100% {
    transform: skewY(-10deg) scaleX(1);
  }
  50% {
    transform: skewY(10deg) scaleX(0.85);
  }
}
@keyframes wig {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}
svg.ai {
  animation: wig 2.4s ease-in-out infinite;
}
.flag {
  transform-origin: 6px 9px;
  animation: wave 1.8s ease-in-out infinite;
}
.w .w {
  animation: none;
}
.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}

.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(10.0% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(30.0% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(50.0% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(70.0% - 3px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(90.0% - 4px);animation-delay:-0.2s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div class="hd">
    <span class="pill" style="font-size:7.5px;padding:2px 8px!important;letter-spacing:0!important">Skills · Technical skills &amp; Soft skills</span>
    <div class="dot"><h1 class="t">Skills</h1></div>
  </div>
  <div class="w" style="padding:7px 12px;box-shadow:3px 3px 0 #111;width:fit-content;max-width:300px;margin:0 auto">
    <p class="sm" style="text-align: center; font-size: 6px; line-height: 1.7">
      The languages, frameworks, and tools I use — plus my soft skills.
    </p>
  </div>
  <div
    style="width: 330px; margin: 26px auto 0; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: stretch"
  >
    <div class="w" style="box-shadow: 4px 4px 0 #111; min-width: 0">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div class="sm" style="padding: 6px 10px 0; font-weight: 700; font-size: 7px">
        Programming languages
      </div>
      <div style="display: grid; grid-template-columns: 0.86fr 1.14fr; gap: 5px; padding: 7px 10px 10px">
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <path d="M24 3 42 13.5v21L24 45 6 34.5v-21z" fill="#00599C"></path>
              <text
                x="24"
                y="30"
                text-anchor="middle"
                font-size="15"
                font-weight="700"
                fill="#fff"
                font-family="Arial,Helvetica,sans-serif"
              >
                C++
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:6.5px">C++</div></div>
        </div>
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <path d="M24 3 42 13.5v21L24 45 6 34.5v-21z" fill="#68217A"></path>
              <text
                x="24"
                y="31"
                text-anchor="middle"
                font-size="18"
                font-weight="700"
                fill="#fff"
                font-family="Arial,Helvetica,sans-serif"
              >
                C#
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:6.5px">C#</div></div>
        </div>
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <path
                d="M23 4c-8 0-8 4-8 4v4h9v1.5H11S5 12 5 22.5 10 33 10 33h4v-5s0-5.5 5.5-5.5H28s5 .1 5-5V9s.5-5-10-5z"
                fill="#3776AB"
              ></path>
              <path
                d="M25 44c8 0 8-4 8-4v-4h-9v-1.5h13S43 36 43 25.5 38 15 38 15h-4v5s0 5.5-5.5 5.5H20s-5-.1-5 5V39s-.5 5 10 5z"
                fill="#FFD43B"
              ></path>
              <circle cx="19" cy="9" r="1.6" fill="#fff"></circle>
              <circle cx="29" cy="39" r="1.6" fill="#fff"></circle></svg
          ></span>
          <div><div style="font-weight:700;font-size:6.5px">Python</div></div>
        </div>
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <rect x="3" y="3" width="42" height="42" rx="3" fill="#F7DF1E"></rect>
              <text
                x="41"
                y="41"
                text-anchor="end"
                font-size="22"
                font-weight="800"
                fill="#111"
                font-family="Arial,Helvetica,sans-serif"
              >
                JS
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:8px">JavaScript</div></div>
        </div>
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <path d="M6 24 24 6h10l8 8-18 18z" fill="#0175C2"></path>
              <path d="M12 38 24 26h8l8 8-6 6H18z" fill="#02569B"></path></svg
          ></span>
          <div><div style="font-weight:700;font-size:6.5px">Dart</div></div>
        </div>
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <ellipse cx="24" cy="24" rx="21" ry="12" fill="#777BB4"></ellipse>
              <text
                x="24"
                y="29"
                text-anchor="middle"
                font-size="14"
                font-weight="700"
                fill="#111"
                font-family="Arial,Helvetica,sans-serif"
              >
                php
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:6.5px">PHP</div></div>
        </div>
      </div>
    </div>
    <div class="w" style="box-shadow: 4px 4px 0 #111; min-width: 0">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div class="sm" style="padding:6px 10px 0;font-weight:700;font-size:6.5px">
        Frameworks &amp; libraries
      </div>
      <div
        style="display: grid; grid-template-columns: repeat(1, minmax(0, 1fr)); gap: 6px; padding: 7px 10px 10px"
      >
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <path d="M27 4 8 23l6 6L39 4z" fill="#47C5FB"></path>
              <path d="M27 24 18 33l9 9h12L30 33l9-9z" fill="#47C5FB"></path>
              <path d="M18 33l6-6 6 6-6 6z" fill="#00569E"></path></svg
          ></span>
          <div>
            <div style="font-weight:700;font-size:6.5px">Flutter</div>
            <div class="sm" style="font-size:6.5px;line-height:1.2">Dart · Mobile</div>
          </div>
        </div>
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <g fill="none" stroke="#61DAFB" stroke-width="2.4">
                <ellipse cx="24" cy="24" rx="20" ry="8"></ellipse>
                <ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(60 24 24)"></ellipse>
                <ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(120 24 24)"></ellipse>
              </g>
              <circle cx="24" cy="24" r="3.6" fill="#61DAFB"></circle></svg
          ></span>
          <div>
            <div style="font-weight:700;font-size:6.5px">React</div>
            <div class="sm" style="font-size:6.5px;line-height:1.2">JavaScript · Frontend</div>
          </div>
        </div>
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <path d="M24 3 42 13.5v21L24 45 6 34.5v-21z" fill="#FF2D20"></path>
              <text
                x="24"
                y="31"
                text-anchor="middle"
                font-size="19"
                font-weight="700"
                fill="#fff"
                font-family="Arial,Helvetica,sans-serif"
              >
                L
              </text>
            </svg></span
          >
          <div>
            <div style="font-weight:700;font-size:6.5px">Laravel</div>
            <div class="sm" style="font-size:6.5px;line-height:1.2">PHP · Backend</div>
          </div>
        </div>
      </div>
    </div>
    <div class="w" style="box-shadow: 4px 4px 0 #111; min-width: 0">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div class="sm" style="padding:6px 10px 0;font-weight:700;font-size:6.5px">
        Markup, design &amp; tools
      </div>
      <div
        style="display: grid; grid-template-columns: repeat(1, minmax(0, 1fr)); gap: 6px; padding: 7px 10px 10px"
      >
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <path d="M7 4h34l-3 34-14 6-14-6z" fill="#E44D26"></path>
              <path d="M24 7v34l11-4.5L38 7z" fill="#F16529"></path>
              <text
                x="24"
                y="31"
                text-anchor="middle"
                font-size="16"
                font-weight="700"
                fill="#fff"
                font-family="Arial,Helvetica,sans-serif"
              >
                5
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:6.5px">HTML</div></div>
        </div>
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <path d="M7 4h34l-3 34-14 6-14-6z" fill="#1572B6"></path>
              <path d="M24 7v34l11-4.5L38 7z" fill="#33A9DC"></path>
              <text
                x="24"
                y="31"
                text-anchor="middle"
                font-size="16"
                font-weight="700"
                fill="#fff"
                font-family="Arial,Helvetica,sans-serif"
              >
                3
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:6.5px">CSS</div></div>
        </div>
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <path d="M24 4H18.67a6.67 6.67 0 0 0 0 13.33H24z" fill="#F24E1E"></path>
              <path d="M24 4h5.33a6.67 6.67 0 0 1 0 13.33H24z" fill="#FF7262"></path>
              <path d="M24 17.33H18.67a6.67 6.67 0 0 0 0 13.34H24z" fill="#A259FF"></path>
              <circle cx="29.33" cy="24" r="6.67" fill="#1ABCFE"></circle>
              <circle cx="18.67" cy="37.33" r="6.67" fill="#0ACF83"></circle>
              <rect x="18.67" y="30.67" width="5.33" height="6.67" fill="#0ACF83"></rect></svg
          ></span>
          <div><div style="font-weight:700;font-size:6.5px">Figma</div></div>
        </div>
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <defs>
                <linearGradient id="cvg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#00C4CC" />
                  <stop offset="1" stop-color="#7D2AE8" />
                </linearGradient>
              </defs>
              <circle cx="24" cy="24" r="22" fill="url(#cvg)" />
              <path
                d="M31 18.5A9 9 0 1 0 31 29.5"
                fill="none"
                stroke="#fff"
                stroke-width="4.2"
                stroke-linecap="round"
              /></svg
          ></span>
          <div><div style="font-weight:700;font-size:6.5px">Canva</div></div>
        </div>
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="12" height="12">
              <rect x="3" y="3" width="42" height="42" rx="9" fill="#0078D4" />
              <path
                d="M18 15L8.5 24 18 33M30 15l9.5 9L30 33"
                fill="none"
                stroke="#fff"
                stroke-width="4.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              /></svg
          ></span>
          <div><div style="font-weight:700;font-size:6.5px">VS Code</div></div>
        </div>
      </div>
    </div>
    <div class="w" style="box-shadow: 4px 4px 0 #111; min-width: 0">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div class="sm" style="padding:6px 10px 0;font-weight:700;font-size:6.5px">Databases</div>
      <div
        style="display: grid; grid-template-columns: repeat(1, minmax(0, 1fr)); gap: 6px; padding: 7px 10px 10px"
      >
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <ellipse cx="24" cy="11" rx="15" ry="6" fill="#111"></ellipse>
              <g fill="none" stroke="#111" stroke-width="3">
                <path d="M9 11v26c0 3.3 6.7 6 15 6s15-2.7 15-6V11"></path>
                <path d="M9 20c0 3.3 6.7 6 15 6s15-2.7 15-6M9 29c0 3.3 6.7 6 15 6s15-2.7 15-6"></path>
              </g></svg
          ></span>
          <div><div style="font-weight:700;font-size:6.5px">SQL</div></div>
        </div>
        <div
          class="w"
          style="box-shadow: 1.5px 1.5px 0 #111; border-width: 1.5px; border-radius: 7px; height: 20px; box-sizing: border-box; padding: 0 5px; display: flex; gap: 4px; align-items: center; min-width: 0"
        >
          <span style=";height:10px;flex:none;display:grid;place-items:center"
            ><svg aria-hidden="true" viewBox="0 0 48 48" width="10" height="10">
              <rect x="3" y="12" width="42" height="24" rx="5" fill="#00758F"></rect>
              <text
                x="24"
                y="28"
                text-anchor="middle"
                font-size="11.5"
                font-weight="700"
                fill="#F29111"
                font-family="Arial,Helvetica,sans-serif"
              >
                MySQL
              </text>
            </svg></span
          >
          <div><div style="font-weight:700;font-size:6.5px">MySQL</div></div>
        </div>
      </div>
    </div>
  </div>
  <div class="w" style="width:330px;margin:18px auto 0;box-shadow:4px 4px 0 #111">
    <div class="wb"><span>– ×</span><span>•••</span></div>
    <div class="sm" style="padding:6px 12px 0;font-weight:700;font-size:8px">Soft skills</div>
    <div style="display:flex;align-items:center;gap:7px;padding:4px 12px;">
      <span class="sm" style="font-weight:700;width:12px;font-size:6.5px">01</span
      ><span
        class="glowbox"
        style="width:16px;height:16px;flex:none;border:1.5px solid #111;border-radius:5px;box-shadow:1.5px 1.5px 0 #111;display:flex;align-items:center;justify-content:center"
        ><svg
          aria-hidden="true"
          class="ai"
          viewBox="0 0 24 24"
          width="9"
          height="9"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          style="overflow:visible"
        >
          <path class="ry r1" d="M12 -1V-4"></path>
          <path class="ry r2" d="M4.6 2.6 2.6 .6"></path>
          <path class="ry r3" d="M19.4 2.6l2-2"></path>
          <path class="ry r4" d="M2 9H-1"></path>
          <path class="ry r5" d="M22 9h3"></path>
          <path
            class="bulb"
            d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"
          ></path>
          <path d="M9 18h6M10 21h4"></path></svg></span
      ><span class="t" style="font-size: 7px">Problem Solving</span>
    </div>
    <div style="display:flex;align-items:center;gap:7px;padding:4px 12px;border-top:2px dashed #111;">
      <span class="sm" style="font-weight:700;width:12px;font-size:6.5px">02</span
      ><span
        style="width:16px;height:16px;flex:none;border:1.5px solid #111;border-radius:5px;box-shadow:1.5px 1.5px 0 #111;display:flex;align-items:center;justify-content:center"
        ><svg
          aria-hidden="true"
          class="ai"
          viewBox="0 0 24 24"
          width="9"
          height="9"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          style="overflow:visible"
        >
          <g class="bub"><path d="M4 5h16v11H9l-5 4z"></path></g>
          <circle class="dt d1" cx="8.5" cy="10.5" r="1.1" fill="#111" stroke="none"></circle>
          <circle class="dt d2" cx="12" cy="10.5" r="1.1" fill="#111" stroke="none"></circle>
          <circle class="dt d3" cx="15.5" cy="10.5" r="1.1" fill="#111" stroke="none"></circle></svg></span
      ><span class="t" style="font-size: 7px">Communication</span>
    </div>
    <div style="display:flex;align-items:center;gap:7px;padding:4px 12px;border-top:2px dashed #111;">
      <span class="sm" style="font-weight:700;width:12px;font-size:6.5px">03</span
      ><span
        style="width:16px;height:16px;flex:none;border:1.5px solid #111;border-radius:5px;box-shadow:1.5px 1.5px 0 #111;display:flex;align-items:center;justify-content:center"
        ><svg
          aria-hidden="true"
          class="ai"
          viewBox="0 0 24 24"
          width="9"
          height="9"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          style="overflow:visible"
        >
          <g class="pa">
            <circle cx="8" cy="8" r="3"></circle>
            <path d="M2 20c0-4 3-6 6-6s6 2 6 6"></path>
          </g>
          <g class="pb">
            <circle cx="17" cy="9" r="2.5"></circle>
            <path d="M14 15c1-.7 2-1 3-1 3 0 5 2 5 6"></path>
          </g></svg></span
      ><span class="t" style="font-size: 7px">Teamwork</span>
    </div>
    <div style="display:flex;align-items:center;gap:7px;padding:4px 12px;border-top:2px dashed #111;">
      <span class="sm" style="font-weight:700;width:12px;font-size:6.5px">04</span
      ><span
        style="width:16px;height:16px;flex:none;border:1.5px solid #111;border-radius:5px;box-shadow:1.5px 1.5px 0 #111;display:flex;align-items:center;justify-content:center"
        ><svg
          aria-hidden="true"
          class="ai"
          viewBox="0 0 24 24"
          width="9"
          height="9"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          style="overflow:visible"
        >
          <g class="rot"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"></path></g></svg></span
      ><span class="t" style="font-size: 7px">Adaptability</span>
    </div>
    <div style="display:flex;align-items:center;gap:7px;padding:4px 12px;border-top:2px dashed #111;">
      <span class="sm" style="font-weight:700;width:12px;font-size:6.5px">05</span
      ><span
        style="width:16px;height:16px;flex:none;border:1.5px solid #111;border-radius:5px;box-shadow:1.5px 1.5px 0 #111;display:flex;align-items:center;justify-content:center"
        ><svg
          aria-hidden="true"
          class="ai"
          viewBox="0 0 24 24"
          width="9"
          height="9"
          fill="none"
          stroke="#111"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          style="overflow:visible"
        >
          <path d="M6 21V4"></path>
          <path class="flag" d="M6 5h12l-3 4 3 4H6"></path></svg></span
      ><span class="t" style="font-size: 7px">Leadership</span>
    </div>
  </div>
</div>
`
  ),

  'Mob-Certificates': board(
    390,
    710,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
.more > summary::-webkit-details-marker {
  display: none;
}
.more .o2 {
  display: none;
}
.more[open] .o1 {
  display: none;
}
.more[open] .o2 {
  display: inline;
}
.more > summary {
  user-select: none;
}

.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}

.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

.more[open] {
  position: relative;
  padding-bottom: 84px;
}
.more[open] > summary.btn {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  margin: 0 auto !important;
}

.cx {
  border-radius: 8px !important;
  box-shadow: 2.5px 2.5px 0 #111 !important;
  border-width: 1.5px !important;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: 5px;
  box-sizing: border-box;
  height: 100%;
}
.cx .ci {
  aspect-ratio: 4/3;
  overflow: hidden;
  border: 1px solid #111;
  border-radius: 3px;
  background: #fff;
  flex: none;
}
.cx .ci img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  display: block;
  margin: 0 !important;
  border: 0 !important;
}
.cx .cn {
  font:
    700 7.5px/1.35 "Space Mono",
    monospace;
  margin-top: 4px;
  min-height: calc(4 * 1.35em);
  display: -webkit-box;
  -webkit-line-clamp: 6;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-align: left;
  word-break: break-word;
}
.stack > div[style*="grid-template-columns"],
.more > div[style*="grid-template-columns"] {
  align-items: stretch !important;
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(16.7% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(50.0% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(83.3% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div class="hd">
    <span class="pill" style="font-size:7.5px;padding:2px 8px!important;letter-spacing:0!important">04 · Learning</span>
    <div class="dot"><h1 class="t">Certificates</h1></div>
  </div>
  <div class="stack" style="gap:14px">
    <div class="w" style="padding:7px 12px;box-shadow:3px 3px 0 #111;width:fit-content;max-width:300px;margin:0 auto 4px">
      <p class="sm" style="text-align:center;font-size:6px;line-height:1.7">
        Courses, programs, and my engineering accreditation.
      </p>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;align-items:start;width:100%">
      <div class="w cx">
        <div class="ci">
          <img decoding="async"
            src="assets/cert-sce.jpg"
            alt="Certificate — Professional Accreditation Certificate"
          />
        </div>
        <div class="cn">Professional Accreditation Certificate</div>
      </div>
      <div class="w cx">
        <div class="ci">
          <img decoding="async"
            src="assets/cert-laravel.jpg"
            alt="Certificate — Web Development Program using PHP Laravel"
          />
        </div>
        <div class="cn">Web Development Program using PHP Laravel</div>
      </div>
      <div class="w cx">
        <div class="ci">
          <img decoding="async"
            src="assets/cert-sdaia-ai.jpg"
            alt="Certificate — Fundamentals of Artificial Intelligence"
          />
        </div>
        <div class="cn">Fundamentals of Artificial Intelligence</div>
      </div>
      <div class="w cx">
          <div class="ci">
            <img decoding="async"
              src="assets/cert-nasa.jpg"
              alt="Certificate — Galactic Problem Solver (NASA Space Apps Challenge)"
            />
          </div>
          <div class="cn">Galactic Problem Solver · NASA Space Apps Challenge</div>
        </div>
    </div>
    <details class="more" style="width:100%">
      <summary
        class="btn"
        style="justify-content:center;cursor:pointer;list-style:none;width:fit-content;margin:0 auto"
      >
        <span class="o1">Show all certificates (+7)</span><span class="o2">Show less</span>
      </summary>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;align-items:start;margin-top:16px">
        <div class="w cx">
          <div class="ci">
            <img decoding="async"
              src="assets/cert-uiux.jpg"
              alt="Certificate — User Experience and Interface Design Skills (UI/UX)"
            />
          </div>
          <div class="cn">User Experience and Interface Design Skills (UI/UX)</div>
        </div>
        <div class="w cx">
          <div class="ci">
            <img decoding="async"
              src="assets/cert-web-apps.jpg"
              alt="Certificate — Web Application Programming and Interface Development"
            />
          </div>
          <div class="cn">Web Application Programming and Interface Development</div>
        </div>
        <div class="w cx">
          <div class="ci">
            <img decoding="async"
              src="assets/cert-systems.jpg"
              alt="Certificate — Systems Analysis and Database Design Skills"
            />
          </div>
          <div class="cn">Systems Analysis and Database Design Skills</div>
        </div>
        <div class="w cx">
          <div class="ci">
            <img decoding="async"
              src="assets/cert-cyber.jpg"
              alt="Certificate — Integrated Cybersecurity Strategy"
            />
          </div>
          <div class="cn">Integrated Cybersecurity Strategy</div>
        </div>
        <div class="w cx">
          <div class="ci">
            <img decoding="async"
              src="assets/cert-data-prep.jpg"
              alt="Certificate — Data Preparation &amp; Cleaning Essentials"
            />
          </div>
          <div class="cn">Data Preparation &amp; Cleaning Essentials</div>
        </div>
        <div class="w cx">
          <div class="ci">
            <img decoding="async"
              src="assets/cert-afaq.jpg"
              alt="Certificate — Afaq for Artificial Intelligence Initiative"
            />
          </div>
          <div class="cn">Afaq for Artificial Intelligence Initiative</div>
        </div>
        <div class="w cx">
          <div class="ci">
            <img decoding="async"
              src="assets/cert-ican.jpg"
              alt="Certificate — International Conference for Capacity Building in Data and AI (ICAN)"
            />
          </div>
          <div class="cn">International Conference for Capacity Building in Data and AI (ICAN)</div>
        </div>
  
      </div>
    </details>
  </div>
</div>
`
  ),

  'Mob-Experience': board(
    390,
    854,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph3.c {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes ray {
  0%,
  100% {
    opacity: 0;
    transform: scale(0.6);
  }
  35%,
  65% {
    opacity: 1;
    transform: scale(1.25);
  }
}
.ry {
  transform-box: fill-box;
  transform-origin: center;
  stroke-width: 2.6;
  animation: ray 2.4s ease-in-out infinite;
}
.r2 {
  animation-delay: 0.15s;
}
.r3 {
  animation-delay: 0.3s;
}
.r4 {
  animation-delay: 0.45s;
}
.r5 {
  animation-delay: 0.6s;
}
@keyframes bulbf {
  0%,
  100% {
    fill: rgba(255, 226, 122, 0);
  }
  50% {
    fill: #ffe27a;
  }
}
.bulb {
  animation: bulbf 2.4s ease-in-out infinite;
}
@keyframes halo {
  0%,
  100% {
    box-shadow:
      4px 4px 0 #111,
      0 0 0 0 rgba(255, 226, 122, 0);
  }
  50% {
    box-shadow:
      4px 4px 0 #111,
      0 0 30px 12px rgba(255, 214, 64, 0.95);
  }
}
.glowbox {
  animation: halo 2.4s ease-in-out infinite;
}
@keyframes dot {
  0%,
  60%,
  100% {
    transform: translateY(0);
    opacity: 0.35;
  }
  30% {
    transform: translateY(-4.5px);
    opacity: 1;
  }
}
.dt {
  transform-box: fill-box;
  transform-origin: center;
  animation: dot 1.2s ease-in-out infinite;
}
.d2 {
  animation-delay: 0.2s;
}
.d3 {
  animation-delay: 0.4s;
}
@keyframes pop {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.18);
  }
}
.bub {
  transform-origin: 12px 20px;
  animation: pop 2.4s ease-in-out infinite;
}
@keyframes bobA {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-3.5px);
  }
}
@keyframes bobB {
  0%,
  100% {
    transform: translateY(-3.5px);
  }
  50% {
    transform: translateY(0);
  }
}
.pa {
  animation: bobA 2.2s ease-in-out infinite;
}
.pb {
  animation: bobB 2.2s ease-in-out infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.rot {
  transform-origin: 12px 12px;
  animation: spin 3.4s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}
@keyframes wave {
  0%,
  100% {
    transform: skewY(-10deg) scaleX(1);
  }
  50% {
    transform: skewY(10deg) scaleX(0.85);
  }
}
@keyframes wig {
  0%,
  100% {
    transform: translateY(0) rotate(0);
  }
  25% {
    transform: translateY(-1.5px) rotate(-8deg);
  }
  75% {
    transform: translateY(-1.5px) rotate(8deg);
  }
}
svg.ai {
  animation: wig 2.4s ease-in-out infinite;
}
.flag {
  transform-origin: 6px 9px;
  animation: wave 1.8s ease-in-out infinite;
}
.w .w {
  animation: none;
}
.ic {
  border: 1.5px solid #111;
  border-radius: 4px;
  padding: 2px 5px;
  font-weight: 700;
  font-size: 6.5px;
}
.lan {
  transform-origin: 50% -20px;
  animation: sway 5s ease-in-out infinite;
}
.lan:hover {
  animation-play-state: paused;
}
@keyframes sway {
  0%,
  100% {
    transform: rotate(-3.5deg);
  }
  50% {
    transform: rotate(3.5deg);
  }
}
.rz {
  animation: rzturn 8s linear infinite;
}
:host(.dark) .rz {
  filter: none;
}
@keyframes rzturn {
  to {
    transform: rotate(360deg);
  }
}
.stamp {
  mix-blend-mode: multiply;
  transform: rotate(-8deg);
  opacity: 0;
  animation: stampin 7s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
  filter: drop-shadow(0 0 1px rgba(75, 45, 160, 0.45));
}
@keyframes stampin {
  0%,
  2% {
    opacity: 0;
    transform: scale(2.3) rotate(-26deg);
    filter: blur(4px);
  }
  9% {
    opacity: 1;
    transform: scale(0.9) rotate(-8deg);
    filter: blur(0);
  }
  12% {
    transform: scale(1.045) rotate(-8deg);
  }
  15%,
  86% {
    opacity: 1;
    transform: scale(1) rotate(-8deg);
  }
  95%,
  100% {
    opacity: 0;
    transform: scale(1) rotate(-8deg);
  }
}
.stp .ring {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 100px;
  height: 100px;
  margin: -50px 0 0 -50px;
  border: 2px solid #111;
  border-radius: 50%;
  opacity: 0;
  animation: ripple 7s ease-out infinite;
}
@keyframes ripple {
  0%,
  8% {
    opacity: 0;
    transform: scale(0.7);
  }
  9% {
    opacity: 0.5;
    transform: scale(0.8);
  }
  20%,
  100% {
    opacity: 0;
    transform: scale(1.7);
  }
}
.stp {
  animation: thud 7s ease-out infinite;
}
@keyframes thud {
  0%,
  8%,
  14%,
  100% {
    transform: translate(0, 0);
  }
  10% {
    transform: translate(0, 3px);
  }
  12% {
    transform: translate(0, -1px);
  }
}
.w .w {
  animation: none;
}
.stp .ring {
  width: 40px;
  height: 40px;
  margin: -20px 0 0 -20px;
}
.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}

.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

:host(.dark) .lan {
  filter: hue-rotate(180deg) invert(1) contrast(1.1905);
}
:host(.dark) .stp img {
  filter: hue-rotate(180deg) invert(1) contrast(1.1905) grayscale(1) brightness(0.3);
}

.ab .pcw {
  order: 2;
  margin-left: auto;
}

.ic {
  font-size: 10.5px !important;
  padding: 2px 7px !important;
  line-height: 1.5 !important;
  border-radius: 4px !important;
  border-width: 1.5px !important;
}

.pill.dtp {
  font-size: 10.5px !important;
  padding: 1px 8px !important;
  line-height: 1.6 !important;
  border-width: 1.5px !important;
  border-radius: 8px !important;
  box-shadow: 1.5px 1.5px 0 #111 !important;
}

.act {
  width: 310px;
  margin: 26px auto 0;
  box-shadow: 4px 4px 0 #111;
}
.act .ah {
  padding: 9px 12px 7px;
  font:
    700 11px/1.3 "Space Mono",
    monospace;
}
.act .ar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-top: 1.5px dashed #111;
  min-height: 84px;
  box-sizing: border-box;
}
.act .at {
  flex: 1;
  min-width: 0;
  text-align: left;
}
.act .at b {
  display: block;
  font:
    700 10px/1.45 "Space Mono",
    monospace;
}
.act .at span {
  display: block;
  margin-top: 3px;
  font:
    400 9px/1.5 "Space Mono",
    monospace;
}
.act .av {
  width: 60px;
  height: 78px;
  flex: none;
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
}
.act .pcw2 {
  position: relative;
  width: 60px;
  height: 78px;
  overflow: hidden;
}
.act .pcw2 > div {
  position: absolute;
  top: 0;
}
.act .stp {
  position: relative;
  width: 40px;
  height: 40px;
  flex: none;
}
.act .stp img {
  position: absolute;
  left: 0;
  top: 0;
  width: 40px;
  height: auto;
  display: block;
}
.act .rz {
  width: 40px;
  height: auto;
  display: block;
}
.act .stp .ring {
  width: 40px;
  height: 40px;
  margin: -20px 0 0 -20px;
}
.act .af {
  padding: 9px 12px 11px;
  border-top: 1.5px dashed #111;
  font:
    400 9px/1.5 "Space Mono",
    monospace;
  text-align: left;
}

.act .ar {
  min-height: 96px;
  padding: 12px 14px;
}
.act .av {
  width: 68px;
  height: 104px;
  overflow: visible;
}
.act .ar + .ar .av {
  height: 64px;
}
.act .pcw2 {
  width: 68px;
  height: 104px;
  overflow: visible;
}
.act .pcw2 > div {
  left: 5px !important;
  scale: 0.29 !important;
  top: 0;
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(10.0% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(30.0% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(50.0% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(70.0% - 3px);animation-delay:-3.9s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(90.0% - 4px);animation-delay:-0.2s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div class="hd">
    <span class="pill" style="font-size:7.5px;padding:2px 8px!important;letter-spacing:0!important">Experience</span>
    <div class="dot"><h1 class="t">Experience</h1></div>
  </div>
  <div
    class="w"
    style="padding:7px 12px;box-shadow:3px 3px 0 #111;width:fit-content;max-width:300px;margin:0 auto"
  >
    <p class="sm" style="text-align: center; font-size: 6px; line-height: 1.7">
      Learning through real-world practice.
    </p>
  </div>
  <div style="margin-top:26px">
    <div class="w" style="width:300px;box-shadow:4px 4px 0 #111;margin:0 auto 0 0">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div style="padding: 9px 11px 11px; height: 85px">
        <span class="pill dtp">June 2025 – August 2025</span>
        <h2
          style="margin: 7px 0 3px; font: 800 10px/1.2 Unbounded,sans-serif; letter-spacing: -.03em; font-size: 7px"
        >
          IT / Systems Trainee
        </h2>
        <div style="font-weight: 700; font-size: 6px; margin-bottom: 5px">
          Prince Mansour Military Hospital, Taif
        </div>
        <p class="sm" style="font-size: 5px; line-height: 1.7; margin-bottom: 5px">
          My journey into the IT world started at Prince Mansour Military Hospital, where I gained hands-on
          experience supporting users, working with hospital systems, and solving technical challenges. It was
          a great opportunity to learn, explore, and grow my skills in a real work environment!
        </p>
      </div>
    </div>
    <div class="w" style="width:300px;box-shadow:4px 4px 0 #111;margin:26px 0 0 auto">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div style="padding: 9px 11px 11px; height: 85px">
        <span class="pill dtp">July 2026 – October 2026</span>
        <h2
          style="margin: 7px 0 3px; font: 800 10px/1.2 Unbounded,sans-serif; letter-spacing: -.03em; font-size: 7px"
        >
          Mobile App Development Trainee
        </h2>
        <div style="font-weight: 700; font-size: 6px; margin-bottom: 5px">Matrix Group</div>
        <p class="sm" style="font-size: 5px; line-height: 1.7; margin-bottom: 5px">
          Participated in mobile application development training with exposure to Flutter, Dart, UI/UX, and
          application development workflows.
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-top: 3px; width: 283px; height: 14px">
          <span class="ic">Flutter</span><span class="ic">Dart</span><span class="ic">UI/UX</span
          ><span class="ic">Application development workflows</span>
        </div>
      </div>
    </div>
    <div class="w act">
      <div class="wb"><span>– ×</span><span>•••</span></div>
      <div class="ah">Activities</div>
      <div class="ar">
        <div class="at">
          <b>Member of PAIC, the Programming and Artificial Intelligence Club</b
          ><span>Software Development track · member card</span>
        </div>
        <div class="av">
          <div class="pcw2">
            <div
              style="position: absolute; left: 0; top: 0; width:210px;height:350px;scale:.22;transform-origin:0 0;left:7px"
            >
              <div class="lan" style="position:relative;width:210px;height:350px;flex:none;margin-top:14px">
                <div
                  style="position:absolute;left:50%;top:-22px;margin-left:-14px;width:28px;height:72px;border:2px solid #111;border-radius:4px;background:repeating-linear-gradient(135deg,#fff 0 6px,#e6e6e6 6px 7px)"
                ></div>
                <div
                  style="position:absolute;left:50%;top:46px;margin-left:-24px;width:48px;height:22px;border:2px solid #111;border-radius:8px;background:#fff;box-shadow:3px 3px 0 #111"
                >
                  <span
                    style="position:absolute;left:8px;right:8px;top:6px;height:6px;border:2px solid #111;border-radius:3px"
                  ></span>
                </div>
                <div
                  style="position:absolute;left:50%;top:66px;margin-left:-7px;width:14px;height:22px;border:2px solid #111;border-radius:8px;background:#fff"
                ></div>
                <div
                  style="position: absolute; left: 0; right: 0; top: 84px; border: 2px solid #111; border-radius: 16px; background: #fff repeating-linear-gradient(135deg,transparent 0 10px,rgba(17,17,17,.06) 10px 11px); box-shadow: 7px 7px 0 #111; padding: 12px 14px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 6px; font-family: Cairo,sans-serif"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="#111"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14"></path>
                  </svg>
                  <div
                    style="width:62px;height:62px;border:2px solid #111;border-radius:50%;display:grid;place-items:center;background:#fff;margin-top:4px"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      width="28"
                      height="28"
                      fill="none"
                      stroke="#111"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14"></path>
                    </svg>
                  </div>
                  <span
                    style="border:2px solid #111;border-radius:999px;padding:1px 14px;font-size:11px;font-weight:700;background:#fff"
                    >بطاقة عضو</span
                  >
                  <div style="font-size:11.5px;margin-top:2px">المسار</div>
                  <div style="font-size:13px;font-weight:700;line-height:1.3">تطوير البرمجيات</div>
                  <div style="width:78%;border-top:2px solid #111;margin:4px 0 2px"></div>
                  <div style="font-size:14px;font-weight:700">رناد</div>
                  <div style="font:400 9.5px/1 'Space Mono',monospace;letter-spacing:.12em;margin-top:auto">
                    TECHNICAL COMMUNITY · 2026
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="ar">
        <div class="at"><b>Member of Tuwaiq Club</b><span>Supported by Tuwaiq Academy</span></div>
        <div class="av">
          <div class="stp">
            <span class="ring"></span
            ><img decoding="async" class="stamp" src="assets/tuwaiq-badge.png" alt="Tuwaiq Club member badge" />
          </div>
        </div>
      </div>
      <div class="ar">
        <div class="at"><b>Member of Ramz</b><span>Business automation</span></div>
        <div class="av">
          <img decoding="async" class="rz" src="assets/ramz-logo.png" alt="Ramz logo" />
        </div>
      </div>
    </div>
  </div>
</div>
`
  ),

  'Mob-Contact': board(
    390,
    632,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph3.c {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes ray {
  0%,
  100% {
    opacity: 0;
    transform: scale(0.6);
  }
  35%,
  65% {
    opacity: 1;
    transform: scale(1.25);
  }
}
.ry {
  transform-box: fill-box;
  transform-origin: center;
  stroke-width: 2.6;
  animation: ray 2.4s ease-in-out infinite;
}
.r2 {
  animation-delay: 0.15s;
}
.r3 {
  animation-delay: 0.3s;
}
.r4 {
  animation-delay: 0.45s;
}
.r5 {
  animation-delay: 0.6s;
}
@keyframes bulbf {
  0%,
  100% {
    fill: rgba(255, 226, 122, 0);
  }
  50% {
    fill: #ffe27a;
  }
}
.bulb {
  animation: bulbf 2.4s ease-in-out infinite;
}
@keyframes halo {
  0%,
  100% {
    box-shadow:
      4px 4px 0 #111,
      0 0 0 0 rgba(255, 226, 122, 0);
  }
  50% {
    box-shadow:
      4px 4px 0 #111,
      0 0 30px 12px rgba(255, 214, 64, 0.95);
  }
}
.glowbox {
  animation: halo 2.4s ease-in-out infinite;
}
@keyframes dot {
  0%,
  60%,
  100% {
    transform: translateY(0);
    opacity: 0.35;
  }
  30% {
    transform: translateY(-4.5px);
    opacity: 1;
  }
}
.dt {
  transform-box: fill-box;
  transform-origin: center;
  animation: dot 1.2s ease-in-out infinite;
}
.d2 {
  animation-delay: 0.2s;
}
.d3 {
  animation-delay: 0.4s;
}
@keyframes pop {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.18);
  }
}
.bub {
  transform-origin: 12px 20px;
  animation: pop 2.4s ease-in-out infinite;
}
@keyframes bobA {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-3.5px);
  }
}
@keyframes bobB {
  0%,
  100% {
    transform: translateY(-3.5px);
  }
  50% {
    transform: translateY(0);
  }
}
.pa {
  animation: bobA 2.2s ease-in-out infinite;
}
.pb {
  animation: bobB 2.2s ease-in-out infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.rot {
  transform-origin: 12px 12px;
  animation: spin 3.4s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}
@keyframes wave {
  0%,
  100% {
    transform: skewY(-10deg) scaleX(1);
  }
  50% {
    transform: skewY(10deg) scaleX(0.85);
  }
}
@keyframes wig {
  0%,
  100% {
    transform: translateY(0) rotate(0);
  }
  25% {
    transform: translateY(-1.5px) rotate(-8deg);
  }
  75% {
    transform: translateY(-1.5px) rotate(8deg);
  }
}
svg.ai {
  animation: wig 2.4s ease-in-out infinite;
}
.flag {
  transform-origin: 6px 9px;
  animation: wave 1.8s ease-in-out infinite;
}
.w .w {
  animation: none;
}
.w .w {
  animation: none;
}
.cc .btn {
  align-self: flex-start;
}
.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}

.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}

a.btn[target="_blank"],
a.btn[href^="mailto"] {
  align-self: stretch !important;
  min-height: 36px;
  padding: 8px 6px !important;
  box-sizing: border-box;
  display: flex !important;
  align-items: center;
  justify-content: center;
  text-align: center;
  margin-top: 6px !important;
}

a.btn[target="_blank"],
a.btn[href^="mailto"] {
  font-size: 9px !important;
  white-space: normal !important;
  line-height: 1.25 !important;
  padding: 7px 4px !important;
  min-height: 34px;
}

a.btn[target="_blank"],
a.btn[href^="mailto"] {
  align-self: flex-start !important;
  justify-content: flex-start !important;
  text-align: left !important;
  white-space: nowrap !important;
  font-size: 9px !important;
  padding: 9px 16px !important;
  min-height: 0;
  margin-top: 4px !important;
  gap: 6px;
}

a.btn[target="_blank"],
a.btn[href^="mailto"] {
  align-self: stretch !important;
  justify-content: flex-start !important;
  text-align: left !important;
  white-space: normal !important;
  font-size: 9px !important;
  line-height: 1.25 !important;
  padding: 8px 7px !important;
  gap: 4px;
  min-height: 34px;
  margin-top: 6px !important;
}

a.btn[target="_blank"],
a.btn[href^="mailto"] {
  white-space: nowrap !important;
  font-size: 10px !important;
  padding: 8px 6px !important;
}
@media (max-width: 350px) {
  a.btn[target="_blank"],
  a.btn[href^="mailto"] {
    white-space: normal !important;
  }
}

.bgr {
  display: flex !important;
  flex-direction: column;
}
.ft {
  margin-top: auto !important;
  animation: none !important;
  transform: none !important;
  transition: none !important;
}
.bgr > div[style*="grid-template-columns"] {
  margin-bottom: 44px;
}

.ft {
  padding-bottom: 52px !important;
}

a.btn[target="_blank"],
a.btn[href^="mailto"] {
  direction: ltr !important;
}
a.btn[target="_blank"] .bt,
a.btn[href^="mailto"] .bt {
  unicode-bidi: plaintext;
}
a.btn[target="_blank"]::before,
a.btn[href^="mailto"]::before {
  content: "\2197";
  order: 3;
  margin-left: 6px;
  flex: none;
}
a.btn[target="_blank"] .bt,
a.btn[href^="mailto"] .bt {
  order: 1;
}
a.btn[target="_blank"],
a.btn[href^="mailto"] {
  font-size: 8.5px !important;
  padding: 8px 4px !important;
  justify-content: center !important;
}
a.btn[target="_blank"]::before,
a.btn[href^="mailto"]::before {
  margin-left: 3px !important;
}
.ft {
  padding-top: 30px !important;
}

.ft {
  padding-top: 40px !important;
}
.bgl svg.bc:last-of-type {
  top: calc(40% - 113px) !important;
}

.bgr > div[style*="grid-template-columns"] {
  margin-bottom: 90px !important;
}
`,
    String.raw`
<div class="pg bgr" style="min-height:0">
  <div class="bgl" aria-hidden="true">
    <svg
      class="bs"
      width="9"
      height="9"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(16.7% - 4px);animation-delay:-0.0s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="7"
      height="7"
      viewBox="0 0 24 24"
      style="right:5px;top:calc(50.0% - 3px);animation-delay:-1.3s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bs"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      style="left:5px;top:calc(83.3% - 5px);animation-delay:-2.6s"
    >
      <path
        d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"
        fill="#111"
      ></path></svg
    ><svg
      class="bc"
      width="220"
      height="220"
      viewBox="0 0 500 500"
      style="left:-60px;top:calc(25.0% - 110px)"
    >
      <path
        d="M0 80 C150 -40 260 260 160 360 C100 420 20 380 40 300"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path></svg
    ><svg
      class="bc"
      width="200"
      height="226"
      viewBox="0 0 460 520"
      style="right:-55px;top:calc(75.0% - 113px)"
    >
      <path
        d="M440 40 C300 120 120 60 40 220 C-10 330 140 480 280 440"
        fill="none"
        stroke="#111"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        vector-effect="non-scaling-stroke"
      ></path>
    </svg>
  </div>
  <div class="bar">
    <span class="pill">RENAD</span
    ><span style="display:flex;gap:6px;align-items:center"
      ><a class="hb" href="#" aria-label="Arabic / English"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path></svg></a
      ><a class="hb" href="#" aria-label="Dark mode"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="11"
          height="11"
          fill="none"
          stroke="#111"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></a
      ><a class="hb" href="#" aria-label="Menu" data-grp="1"><i></i><i></i><i></i></a
    ></span>
  </div>
  <div class="hd"><span class="pill" style="font-size:7.5px;padding:2px 8px!important;letter-spacing:0!important">Let’s connect</span></div>
  <div class="w" style="padding:7px 12px;box-shadow:3px 3px 0 #111;width:fit-content;max-width:300px;margin:0 auto">
    <p class="sm" style="text-align: center; line-height: 1.7; font-size: 6px">
      Have a project or opportunity in mind? I’m always open to connecting with people who value thoughtful
      design, technology, and continuous learning.
    </p>
  </div>
  <div
    style="display: grid; grid-template-columns: repeat(2,1fr); gap: 8px; margin-top: 22px; width: 231px; margin-left: auto; margin-right: auto"
  >
    <div class="w cc" style="box-shadow: 3px 3px 0 #111; border-radius: 9px; min-width: 0">
      <div class="wb" style="font-size:5.5px;padding:0 5px"><span>– ×</span><span>•••</span></div>
      <div style="padding:8px 7px 9px;display:flex;flex-direction:column;gap:5px">
        <span
          style="width:18px;height:18px;border:1.5px solid #111;border-radius:5px;box-shadow:1.5px 1.5px 0 #111;display:flex;align-items:center;justify-content:center"
          ><svg aria-hidden="true" viewBox="0 0 24 24" width="10" height="10">
            <path
              d="M4 4l16 16M20 4L4 20"
              stroke="#111"
              stroke-width="2.6"
              stroke-linecap="round"
            ></path></svg
        ></span>
        <div style="font:800 9px/1.1 Unbounded,sans-serif;letter-spacing:-.03em;margin-top:2px">X</div>
        <a
          class="btn"
          href="https://x.com/RuYq___"
          target="_blank"
          rel="noreferrer"
          style="align-self:flex-start;margin-top:2px;font-size:5.5px;padding:3px 5px;border-width:1.5px;border-radius:6px;box-shadow:1.5px 1.5px 0 #111;gap:0;white-space:nowrap"
          ><span class="bt">Open X</span></a
        >
      </div>
    </div>
    <div class="w cc" style="box-shadow:3px 3px 0 #111;border-radius:9px;min-width:0">
      <div class="wb" style="font-size:5.5px;padding:0 5px"><span>– ×</span><span>•••</span></div>
      <div style="padding:8px 7px 9px;display:flex;flex-direction:column;gap:5px">
        <span
          style="width:18px;height:18px;border:1.5px solid #111;border-radius:5px;box-shadow:1.5px 1.5px 0 #111;display:flex;align-items:center;justify-content:center"
          ><svg aria-hidden="true" viewBox="0 0 24 24" width="10" height="10">
            <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="#111" stroke-width="2"></rect>
            <path
              d="M3 7l9 7 9-7"
              fill="none"
              stroke="#111"
              stroke-width="2"
              stroke-linejoin="round"
            ></path></svg
        ></span>
        <div style="font:800 9px/1.1 Unbounded,sans-serif;letter-spacing:-.03em;margin-top:2px">Email</div>
        <a
          class="btn"
          href="mailto:renadsa11em@gmail.com"
          style="align-self:flex-start;margin-top:2px;font-size:5.5px;padding:3px 5px;border-width:1.5px;border-radius:6px;box-shadow:1.5px 1.5px 0 #111;gap:0;white-space:nowrap"
          ><span class="bt">Send an email</span></a
        >
      </div>
    </div>
  </div>
  <div
    class="ft"
    style="margin-top:44px;border-top:2px solid #111;padding-top:16px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"
  >
    <div>
      <div style="font:800 10px Unbounded,sans-serif;letter-spacing:.2em">RENAD</div>
      <div class="sm" style="font-size:6.5px">Computer Engineer · Software Developer · UI/UX Designer</div>
    </div>
    <div class="sm" style="font-size: 5px; font-style: italic; width: 100%">
      Thoughtfully designed. Continuously evolving.
    </div>
  </div>
</div>
`
  ),

  'Mob-Menu': board(
    390,
    431,
    String.raw`
a {
  color: #111;
  text-decoration: none;
}
.w {
  border: 2px solid #111;
  border-radius: 12px;
  background: #fff;
  box-shadow: 5px 5px 0 #111;
  overflow: hidden;
  position: relative;
}
.wb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1px 7px;
  border-bottom: 2px solid #111;
  font:
    700 7.5px "Space Mono",
    monospace;
  letter-spacing: 0.1em;
}
.dot {
  background-image: radial-gradient(#111 1px, transparent 1.3px);
  background-size: 10px 10px;
}
.t {
  font-family: Unbounded, sans-serif;
  font-weight: 800;
  color: #111;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}
.sm {
  font:
    400 8.5px/1.6 "Space Mono",
    monospace;
  margin: 0;
}
.pill {
  display: inline-block;
  border: 2px solid #111;
  border-radius: 10px;
  background: #fff;
  box-shadow: 2px 2px 0 #111;
  padding: 2px 8px;
  font:
    700 8.5px "Space Mono",
    monospace;
  white-space: nowrap;
}
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid #111;
  border-radius: 9px;
  padding: 5px 10px;
  font:
    700 8.5px "Space Mono",
    monospace;
  background: #111;
  color: #fff;
  box-shadow: 3px 3px 0 #111;
}
.btn.o {
  background: #fff;
  color: #111;
}
.tag {
  display: inline-block;
  border: 1.5px solid #111;
  border-radius: 5px;
  padding: 1px 5px;
  font:
    700 8.5px "Space Mono",
    monospace;
}
.pg {
  position: relative;
  overflow: clip;
  box-sizing: border-box;
  width: 390px;
  background: #fff;
  color: #111;
  font-family: "Space Mono", monospace;
  padding: 18px 20px 40px;
  background-image: radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1.3px);
  background-size: 22px 22px;
}
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -18px -20px 26px;
  padding: 10px 20px;
  background: #fff;
  border-bottom: 2px solid #111;
}
.hb {
  width: 22px;
  height: 22px;
  border: 1.5px solid #111;
  border-radius: 6px;
  background: #fff;
  box-shadow: 1.5px 1.5px 0 #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
}
.hb i {
  display: block;
  width: 9px;
  height: 1.5px;
  background: #111;
}
.hd {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
}
.hd .dot {
  width: 100%;
  height: 34px;
  border: 2px solid #111;
  border-radius: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}
.hd h1 {
  font-size: 13px;
  padding: 0 6px;
  background: #fff;
  padding: 0 8px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sp {
  position: absolute;
}
.nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 4px;
  border-bottom: 2px dashed #111;
  font:
    700 10.5px "Space Mono",
    monospace;
}
.nav a.on::before {
  content: "";
  width: 7px;
  height: 7px;
  background: #111;
  border-radius: 50%;
  margin-right: 8px;
}
.nav a {
  letter-spacing: 0.06em;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes twinkle {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.18) rotate(30deg);
  }
}
@keyframes dots {
  to {
    background-position: 40px 40px;
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.w,
.pill,
.btn {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.stack > *:nth-child(2) {
  animation-delay: 0.08s;
}
.stack > *:nth-child(3) {
  animation-delay: 0.16s;
}
.stack > *:nth-child(4) {
  animation-delay: 0.24s;
}
.stack > *:nth-child(n + 5) {
  animation-delay: 0.32s;
}
.hd .dot {
  animation: dots 10s linear infinite;
}
svg.sp {
  animation: twinkle 5s ease-in-out infinite;
}
.ph {
  animation: bob 5s ease-in-out infinite;
}
.btn:active,
.hb:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #111;
}
::selection {
  background: #111;
  color: #fff;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}

.hd h1,
.hd .t,
.pg h1.t {
  font-size: 14px !important;
}
.hd .dot {
  height: 36px !important;
}
.hd {
  gap: 10px !important;
  margin-bottom: 18px !important;
}
.ttl,
.hd > .pill:only-child {
  font-size: 10px !important;
  padding: 4px 14px !important;
  letter-spacing: 0.04em;
}
@keyframes pop {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}
@keyframes cpdrift {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -2px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes swayl {
  0%,
  100% {
    transform: rotate(-9deg);
  }
  50% {
    transform: rotate(-7deg);
  }
}
@keyframes swayr {
  0%,
  100% {
    transform: rotate(9deg);
  }
  50% {
    transform: rotate(7deg);
  }
}
.hd h1,
.ttl,
.hd > .pill:only-child {
  animation: pop 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
}
.hd > .pill:not(:only-child) {
  animation: rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.pg > div:not(.bar):not(.hd) {
  animation: rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}
.pg > div:not(.bar):not(.hd):nth-of-type(n + 4) {
  animation-delay: 0.2s;
}
.w,
.pill,
.hb,
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

a.pill:hover {
  transform: translateY(-2px);
}
@media (hover: hover) {
  .hb:hover {
    transform: translateY(-1px);
  }
}
@media (hover: hover) {
  .btn:hover {
    transform: translateY(-1px);
  }
}
svg[style*="position:absolute"]:not(.sp) {
  animation: twinkle 5s ease-in-out infinite;
}
svg[style*="position:absolute"]:not(.sp):nth-of-type(even) {
  animation-delay: -2.2s;
}
.mug svg[style] {
  animation: none !important;
}
.sc > div[style*="dashed"] {
  animation: spin 60s linear infinite;
}
.cp {
  animation: none !important;
}
.cp:nth-of-type(2) {
  animation: none !important;
}
.cp:nth-of-type(3) {
  animation: none !important;
}
.sc .ph3.l {
  animation: swayl 6s ease-in-out infinite;
}
.sc .ph3.r {
  animation: swayr 6s ease-in-out infinite;
  animation-delay: -3s;
}

.stack .dot {
  animation: dots 10s linear infinite;
}
@keyframes yr {
  0%,
  100% {
    transform: rotate(-8deg) translateY(0) scale(1);
  }
  25% {
    transform: rotate(-3deg) translateY(-3px) scale(1.06);
  }
  50% {
    transform: rotate(-8deg) translateY(-1px) scale(1);
  }
  75% {
    transform: rotate(-12deg) translateY(-3px) scale(1.06);
  }
}
.dot > .t[style*="rotate"] {
  animation: yr 3.2s ease-in-out infinite;
  transform-origin: 50% 50%;
}
.bgr {
  isolation: isolate;
}
.bgl {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
}
.bgl svg {
  position: absolute;
  display: block;
}
@keyframes bgtw {
  0%,
  100% {
    transform: scale(1) rotate(0);
  }
  50% {
    transform: scale(1.2) rotate(30deg);
  }
}
@keyframes bgdash {
  to {
    stroke-dashoffset: -140;
  }
}
.bgl .bs {
  animation: bgtw 5s ease-in-out infinite !important;
}
.bgl .bc {
  animation: none !important;
  transform: none !important;
}
.bgl .bc path {
  animation: bgdash 14s linear infinite !important;
}

.btn,
.hb,
.nl {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease;
}
.btn:active,
.hb:active {
  transition-duration: 0.08s;
}
`,
    String.raw`
<div class="mnu" style="position:absolute;inset:0">
  <div style="position:absolute;inset:0;background:rgba(255,255,255,.72);z-index:25"></div>
  <div
    style="position:absolute;top:0;right:0;bottom:0;width:195px;z-index:26;background:#fff;border-left:2px solid #111;box-shadow:-3px 0 0 #111;box-sizing:border-box;padding:18px 14px;display:flex;flex-direction:column;gap:14px;background-image:radial-gradient(rgba(17,17,17,.10) 1px,transparent 1.3px);background-size:22px 22px"
  >
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span
        class="pill"
        style="font-size:5.5px;height:14px;box-sizing:border-box;display:inline-flex;align-items:center;padding:0 6px;border-width:1.5px;border-radius:4px;box-shadow:1px 1px 0 #111"
        >Menu</span
      ><a
        class="hb"
        href="#"
        aria-label="Close"
        style="width:14px;height:14px;border-width:1.5px;border-radius:4px;box-shadow:1px 1px 0 #111"
        ><svg
          viewBox="0 0 24 24"
          width="6"
          height="6"
          fill="none"
          stroke="#111"
          stroke-width="3"
          stroke-linecap="round"
        >
          <path d="M5 5l14 14M19 5L5 19"></path></svg
      ></a>
    </div>
    <div style="font-size: 7px">
      <a
        href="#"
        style="display:flex;justify-content:space-between;align-items:center;padding:6px 2px;border-bottom:1.5px dashed #111;font:700 7px 'Space Mono',monospace;letter-spacing:.06em"
        ><span style="display:flex;align-items:center">About</span><span>→</span></a
      ><a
        href="#"
        style="display:flex;justify-content:space-between;align-items:center;padding:6px 2px;border-bottom:1.5px dashed #111;font:700 7px 'Space Mono',monospace;letter-spacing:.06em"
        ><span style="display:flex;align-items:center">Projects</span><span>→</span></a
      ><a
        href="#"
        style="display:flex;justify-content:space-between;align-items:center;padding:6px 2px;border-bottom:1.5px dashed #111;font:700 7px 'Space Mono',monospace;letter-spacing:.06em"
        ><span style="display:flex;align-items:center">Skills</span><span>→</span></a
      ><a
        href="#"
        style="display:flex;justify-content:space-between;align-items:center;padding:6px 2px;border-bottom:1.5px dashed #111;font:700 7px 'Space Mono',monospace;letter-spacing:.06em"
        ><span style="display:flex;align-items:center">Certificates</span><span>→</span></a
      ><a
        href="#"
        style="display:flex;justify-content:space-between;align-items:center;padding:6px 2px;border-bottom:1.5px dashed #111;font:700 7px 'Space Mono',monospace;letter-spacing:.06em"
        ><span style="display:flex;align-items:center">Experience</span><span>→</span></a
      ><a
        href="#"
        style="display:flex;justify-content:space-between;align-items:center;padding:6px 2px;border-bottom:1.5px dashed #111;font:700 7px 'Space Mono',monospace;letter-spacing:.06em"
        ><span style="display:flex;align-items:center">Photography</span><span>→</span></a
      ><a
        href="#"
        style="display:flex;justify-content:space-between;align-items:center;padding:6px 2px;border-bottom:1.5px dashed #111;font:700 7px 'Space Mono',monospace;letter-spacing:.06em"
        ><span style="display:flex;align-items:center">Contact</span><span>→</span></a
      >
    </div>
  </div>
</div>
`
  )
};
