/* ============================================================
   pen-pad.js — 채씨네 공용 펜 필기 모듈 (S펜 · 애플펜슬 · 손가락)
   ------------------------------------------------------------
   수학 문제 위에 직접 밑줄·동그라미·세로셈을 긋거나,
   넓은 화면에서 오른쪽 연습장에 식을 적을 수 있게 해 준다.

   쓰는 법 (1줄 연결):
     <script src="./pen-pad.js"></script>
     PenPad.init({ container:'#quizView', mount:'.qhead' });
     // 새 문제로 넘어갈 때마다
     PenPad.onNewQuestion();

   옵션:
     container : 필기를 덮어쓸 스크롤 영역 (필수)
     mount     : '✏️ 펜 필기' 버튼을 넣을 곳 (없으면 container 맨 위)
     stem      : 문제 글씨 요소 (넣으면 글이 바뀔 때 자동으로 새 문제로 인식)
     autoclear : 새 문제에서 자동 지우기 기본값 (기본 true)

   동작 상태: 'off' → 'draw'(쓰는 중) → 'view'(필기 남긴 채 답 고르기)
   ============================================================ */
(function () {
  'use strict';
  if (window.PenPad) return;

  var COLORS = [
    { id: 'ink', label: '검정 연필', css: '#17212E', hi: false },
    { id: 'red', label: '빨강 채점', css: '#E5344B', hi: false },
    { id: 'blue', label: '파랑 풀이', css: '#1F6BFF', hi: false },
    { id: 'hi', label: '노랑 형광펜', css: 'rgba(255,206,0,0.42)', hi: true }
  ];
  var THIN = 2.4, THICK = 5.4;
  var KEY = 'pq:penpad:v1';

  var S = {
    ready: false,
    state: 'off',          // off | draw | view
    split: false,          // 오른쪽 연습장 모드
    autoclear: true,
    visible: true,         // 눈 아이콘
    eraser: false,
    color: 'ink',
    width: 0,              // 0=얇게, 1=굵게
    container: null,
    mount: null,
    stem: null,
    toggle: null,
    bar: null,
    splitBox: null,
    splitSf: null,
    overlay: null,
    lastPenAt: 0,
    penDown: 0,
    active: null,          // 지금 쓰는 surface
    pointer: null,
    toastShown: false
  };

  /* ---------- 작은 도우미 ---------- */
  function $(sel, root) { return root ? root.querySelector(sel) : document.querySelector(sel); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function loadPrefs() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var o = JSON.parse(raw);
      if (o) {
        if (o.color && COLORS.some(function (c) { return c.id === o.color; })) S.color = o.color;
        if (o.width === 0 || o.width === 1) S.width = o.width;
        if (typeof o.autoclear === 'boolean') S.autoclear = o.autoclear;
        if (typeof o.split === 'boolean') S.split = o.split;
      }
    } catch (e) { /* 저장값이 깨져도 그냥 기본값 */ }
  }
  function savePrefs() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ color: S.color, width: S.width, autoclear: S.autoclear, split: S.split }));
    } catch (e) { /* 사생활 보호 모드 등 */ }
  }

  /* ---------- 스타일 ---------- */
  function injectCSS() {
    if (document.getElementById('ppStyle')) return;
    var css = [
      /* 상단 토글 버튼 */
      '.pp-toggle{position:relative;z-index:9;display:inline-flex;align-items:center;gap:3px;height:30px;padding:0 10px;border-radius:999px;',
      'font-size:12.5px;font-weight:900;letter-spacing:-.03em;white-space:nowrap;flex:0 0 auto;line-height:1;',
      'background:linear-gradient(180deg,#FFFFFF,#EAF4FF);color:#1B4A78;border:2px solid #CFE3F5;',
      'box-shadow:0 2px 0 rgba(60,120,170,.18),0 4px 10px rgba(40,90,140,.12);cursor:pointer;',
      '-webkit-user-select:none;user-select:none;touch-action:manipulation;font-family:inherit}',
      '.pp-toggle:active{transform:translateY(1px)}',
      '.pp-toggle[data-state="draw"]{background:linear-gradient(180deg,#FFEBA8,#FFD34D);color:#7A4A00;border-color:#F0BE2A;box-shadow:0 2px 0 #E7B928}',
      '.pp-toggle[data-state="view"]{background:linear-gradient(180deg,#E8FFF0,#C6F4D6);color:#0B6B3A;border-color:#8FE0AC;box-shadow:0 2px 0 #7CCF9B}',

      /* 필기 캔버스 */
      '.pp-canvas{position:absolute;left:0;top:0;display:none;z-index:5;pointer-events:none;',
      'touch-action:none;overscroll-behavior:contain;-webkit-user-select:none;user-select:none;',
      '-webkit-touch-callout:none;cursor:crosshair}',
      '.pp-canvas.pp-on{display:block}',
      '.pp-canvas.pp-live{pointer-events:auto}',
      '.pp-canvas.pp-hide{opacity:0}',

      /* 플로팅 펜 툴바 */
      '.pp-bar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom,0px));',
      'z-index:9991;display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:center;',
      'width:min(94vw,430px);padding:6px 7px;border-radius:18px;background:rgba(18,32,50,.93);',
      '-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 10px 26px rgba(10,20,40,.36);',
      'font-family:inherit}',
      '.pp-bar[hidden]{display:none!important}',
      '.pp-sw{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.55);flex:0 0 auto;',
      'background:var(--sw);box-shadow:inset 0 1px 2px rgba(255,255,255,.4);cursor:pointer;padding:0}',
      '.pp-sw[aria-pressed="true"]{border-color:#FFE066;box-shadow:0 0 0 2px rgba(255,224,102,.55),inset 0 1px 2px rgba(255,255,255,.4);transform:scale(1.08)}',
      '.pp-btn{width:28px;height:28px;border-radius:9px;background:rgba(255,255,255,.12);color:#fff;font-size:14px;',
      'display:grid;place-items:center;flex:0 0 auto;cursor:pointer;padding:0;line-height:1}',
      '.pp-btn[aria-pressed="true"]{background:#FFD34D;color:#3A2400}',
      '.pp-btn:active{transform:translateY(1px)}',
      '.pp-dot{display:block;border-radius:50%;background:#fff}',
      '.pp-dot.d0{width:5px;height:5px}',
      '.pp-dot.d1{width:11px;height:11px}',
      '.pp-sep{width:1px;height:18px;background:rgba(255,255,255,.22);margin:0 1px;flex:0 0 auto}',
      '.pp-chip{height:26px;padding:0 8px;border-radius:999px;background:rgba(255,255,255,.12);color:#fff;',
      'font-size:11px;font-weight:900;letter-spacing:-.03em;white-space:nowrap;flex:0 0 auto;cursor:pointer;padding:0 8px;line-height:1}',
      '.pp-chip[aria-pressed="true"]{background:#7BE3A6;color:#0A4023}',
      '.pp-done{height:28px;padding:0 10px;border-radius:999px;background:linear-gradient(180deg,#8CFFC0,#3ED488);',
      'color:#08401F;font-size:12px;font-weight:900;letter-spacing:-.03em;white-space:nowrap;flex:0 0 auto;cursor:pointer;line-height:1}',
      '.pp-splitbtn{display:none}',
      '@media (min-width:768px){.pp-splitbtn{display:inline-flex;align-items:center}}',

      /* 오른쪽 연습장 */
      '#ppSplit{position:fixed;top:0;bottom:0;right:0;width:var(--pp-pad-w,300px);z-index:70;display:flex;',
      'flex-direction:column;background:#FFFDF6;box-shadow:-10px 0 28px rgba(20,40,70,.18);font-family:inherit}',
      '#ppSplit[hidden]{display:none!important}',
      '#ppSplit .pp-split-head{flex:0 0 auto;display:flex;align-items:center;gap:6px;padding:0 10px;',
      'padding-top:env(safe-area-inset-top,0px);min-height:34px;font-size:12.5px;font-weight:900;color:#8A5300;',
      'background:linear-gradient(180deg,#FFF3C6,#FFE59A);border-bottom:2px solid #F3D265}',
      '#ppSplit .pp-split-head b{flex:1 1 auto;letter-spacing:-.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#ppSplit .pp-split-head button{width:24px;height:24px;border-radius:8px;background:rgba(255,255,255,.7);',
      'color:#8A5300;font-size:13px;font-weight:900;flex:0 0 auto;cursor:pointer;line-height:1}',
      '#ppSplit canvas{flex:1 1 auto;display:block;width:100%;height:100%;min-height:0;touch-action:none;',
      'background:repeating-linear-gradient(0deg,#DCE9F8 0 1px,transparent 1px 27px),',
      'repeating-linear-gradient(90deg,#EEF4FC 0 1px,transparent 1px 27px),#FFFDF6;-webkit-user-select:none;user-select:none}',

      /* 넓은 화면에서 앱을 왼쪽으로 밀고 연습장 자리 만들기 */
      'body.pp-split .app{left:0!important;right:auto!important;margin:0!important;',
      'width:var(--pp-app-w,560px)!important}',
      'body.pp-split .pp-bar{left:calc((100vw - var(--pp-pad-w,300px)) / 2)}',

      /* 펜 쓰는 동안에는 뒤 화면이 흔들리지 않게 */
      'body.pp-drawing .app{-webkit-user-select:none;user-select:none}',

      /* 안내 토스트 */
      '.pp-toast{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);',
      'z-index:9992;max-width:90vw;padding:8px 13px;border-radius:999px;background:rgba(18,32,50,.92);color:#fff;',
      'font-size:12.5px;font-weight:900;letter-spacing:-.02em;text-align:center;box-shadow:0 8px 20px rgba(10,20,40,.3);',
      'pointer-events:none;transition:opacity .3s}'
    ].join('\n');
    var st = el('style');
    st.id = 'ppStyle';
    st.textContent = css;
    document.head.appendChild(st);
  }

  /* ---------- 표면(surface) 와 그리기 ---------- */
  function makeSurface(canvas) {
    return { cv: canvas, ctx: canvas.getContext('2d'), strokes: [], w: 0, h: 0, dpr: 1, cur: null, drawn: 0 };
  }

  function strokeW(st, p) {
    if (st.eraser) return st.wbase;
    if (st.hi) return st.wbase * 4.4;
    var q = (p == null ? 0.5 : p);
    return st.wbase * (0.55 + 0.85 * q);
  }

  /* s번째 점에서 새로 그리는 조각만 그린다 (전체 다시 그리기와 똑같은 모양) */
  function paintStroke(sf, st, from) {
    var pts = st.pts, n = pts.length, ctx = sf.ctx;
    if (n < 2) return n;
    ctx.save();
    ctx.globalCompositeOperation = st.eraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = st.css;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (var i = Math.max(1, from || 1); i < n; i++) {
      var p0 = pts[i - 1], p1 = pts[i];
      var q0 = i >= 2 ? pts[i - 2] : p0;
      ctx.lineWidth = strokeW(st, p1.p);
      ctx.beginPath();
      ctx.moveTo((q0.x + p0.x) / 2, (q0.y + p0.y) / 2);
      ctx.quadraticCurveTo(p0.x, p0.y, (p0.x + p1.x) / 2, (p0.y + p1.y) / 2);
      ctx.stroke();
    }
    ctx.restore();
    return n;
  }

  function dot(sf, st) {
    var p = st.pts[0], ctx = sf.ctx;
    ctx.save();
    ctx.globalCompositeOperation = st.eraser ? 'destination-out' : 'source-over';
    ctx.fillStyle = st.css;
    ctx.beginPath();
    ctx.arc(p.x, p.y, Math.max(1, strokeW(st, p.p) / 2), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function replay(sf) {
    if (!sf) return;
    sf.ctx.clearRect(0, 0, sf.w, sf.h);
    sf.strokes.forEach(function (st) {
      if (st.pts.length === 1) dot(sf, st);
      else { paintStroke(sf, st, 1); }
      st.drawn = st.pts.length;
    });
  }

  function resizeOverlay() {
    var sf = S.overlay, box = S.container;
    if (!sf || !box) return;
    var w = box.clientWidth, h = box.clientHeight;
    if (w <= 0 || h <= 0) return;
    /* 캔버스 높이는 '내용 전체 높이'에 맞춘다(스크롤해도 필기가 글에 붙어 있게) */
    sf.cv.style.height = '0px';
    var full = Math.max(box.scrollHeight, h);
    var dpr = Math.min(window.devicePixelRatio || 1, 3);
    var oldW = sf.w;
    sf.cv.width = Math.round(w * dpr);
    sf.cv.height = Math.round(full * dpr);
    sf.cv.style.width = w + 'px';
    sf.cv.style.height = full + 'px';
    sf.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sf.w = w; sf.h = full; sf.dpr = dpr;
    if (oldW > 0 && Math.abs(oldW - w) > 1) {
      var r = w / oldW;   /* 화면 폭이 바뀌면 필기도 같은 비율로 옮긴다 */
      sf.strokes.forEach(function (st) { st.pts.forEach(function (p) { p.x *= r; p.y *= r; }); });
    }
    replay(sf);
  }

  function resizeSplit() {
    var sf = S.splitSf;
    if (!sf || !S.splitBox || S.splitBox.hidden) return;
    var cv = sf.cv;
    var w = cv.clientWidth || S.splitBox.clientWidth;
    var h = cv.clientHeight || (S.splitBox.clientHeight - 36);
    if (w <= 0 || h <= 0) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 3);
    var oldW = sf.w;
    sf.cv.width = Math.round(w * dpr);
    sf.cv.height = Math.round(h * dpr);
    sf.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sf.w = w; sf.h = h; sf.dpr = dpr;
    if (oldW > 0 && Math.abs(oldW - w) > 1) {
      var r = w / oldW;
      sf.strokes.forEach(function (st) { st.pts.forEach(function (p) { p.x *= r; p.y *= r; }); });
    }
    replay(sf);
  }

  /* ---------- 포인터 → 선 ---------- */
  function toLocal(sf, e) {
    var r = sf.cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function pressureOf(e, sf, prev) {
    if (e.pointerType === 'pen') {
      var p = e.pressure;
      return (typeof p === 'number' && p > 0 && p < 1) ? p : 0.5;
    }
    if (prev) {
      var d = Math.sqrt(Math.pow(e.clientX - prev.cx, 2) + Math.pow(e.clientY - prev.cy, 2));
      return Math.max(0.42, Math.min(1, 1.06 - d / 15));
    }
    return 0.6;
  }

  function begin(sf, e) {
    if (S.state !== 'draw' || sf !== activeSurface()) return;
    if (e.pointerType === 'mouse' && e.button !== 0 && e.pointerType !== undefined) {
      if (e.button !== 0) return;
    }
    /* 손바닥 걸러내기: 방금 펜이 닿았으면 손가락은 무시 */
    if (e.pointerType === 'touch' && (Date.now() - S.lastPenAt < 1500 || S.penDown > 0)) return;
    if (e.pointerType === 'pen') { S.lastPenAt = Date.now(); S.penDown++; }

    e.preventDefault();
    var col = COLORS.filter(function (c) { return c.id === S.color; })[0] || COLORS[0];
    var base = S.eraser ? (S.width === 1 ? 30 : 18) : (S.width === 1 ? THICK : THIN);
    var pt = toLocal(sf, e);
    var st = {
      css: col.css, hi: col.hi, eraser: S.eraser, wbase: base,
      pts: [{ x: pt.x, y: pt.y, p: pressureOf(e, sf, null) }], drawn: 1
    };
    sf.strokes.push(st);
    sf.cur = st;
    S.pointer = { id: e.pointerId, cx: e.clientX, cy: e.clientY, type: e.pointerType };
    try { sf.cv.setPointerCapture(e.pointerId); } catch (err) { /* 구형 브라우저 */ }
    document.body.classList.add('pp-drawing');
  }

  function move(sf, e) {
    if (!sf.cur || !S.pointer || S.pointer.id !== e.pointerId) return;
    e.preventDefault();
    var list = (e.getCoalescedEvents && e.getCoalescedEvents().length) ? e.getCoalescedEvents() : [e];
    var st = sf.cur;
    for (var i = 0; i < list.length; i++) {
      var ev = list[i];
      var pt = toLocal(sf, ev);
      var last = st.pts[st.pts.length - 1];
      if (Math.abs(pt.x - last.x) < 0.15 && Math.abs(pt.y - last.y) < 0.15) continue;
      st.pts.push({ x: pt.x, y: pt.y, p: pressureOf(ev, sf, S.pointer) });
      S.pointer.cx = ev.clientX; S.pointer.cy = ev.clientY;
      paintStroke(sf, st, st.drawn);
      st.drawn = st.pts.length;
    }
  }

  function end(sf, e) {
    if (!sf.cur) return;
    if (S.pointer && e && e.pointerId !== undefined && S.pointer.id !== e.pointerId) return;
    if (sf.cur.pts.length === 1) dot(sf, sf.cur);
    sf.cur = null;
    S.pointer = null;
    if (e && e.pointerType === 'pen') S.penDown = Math.max(0, S.penDown - 1);
    document.body.classList.remove('pp-drawing');
  }

  function bindSurface(sf) {
    var cv = sf.cv;
    cv.addEventListener('pointerdown', function (e) { begin(sf, e); }, { passive: false });
    cv.addEventListener('pointermove', function (e) { move(sf, e); }, { passive: false });
    cv.addEventListener('pointerup', function (e) { end(sf, e); });
    cv.addEventListener('pointercancel', function (e) { end(sf, e); });
    cv.addEventListener('pointerleave', function (e) { if (sf.cur && e.pointerType !== 'pen') end(sf, e); });
    cv.addEventListener('pointerout', function (e) { if (sf.cur && e.pointerType !== 'pen') end(sf, e); });
    cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    cv.addEventListener('touchstart', function (e) { if (S.state === 'draw') e.preventDefault(); }, { passive: false });
  }

  /* ---------- 상태 ---------- */
  function activeSurface() { return (S.split && S.splitSf) ? S.splitSf : S.overlay; }

  function containerVisible() {
    return !!(S.container && S.container.offsetParent !== null && S.container.clientHeight > 0);
  }

  function applyState() {
    var on = S.state !== 'off';
    if (S.overlay) {
      S.overlay.cv.classList.toggle('pp-on', on);
      S.overlay.cv.classList.toggle('pp-live', S.state === 'draw' && !S.split);
      S.overlay.cv.style.pointerEvents = (S.state === 'draw' && !S.split) ? 'auto' : 'none';
    }
    if (S.splitBox) {
      var showSplit = on && S.split && containerVisible();
      S.splitBox.hidden = !showSplit;
      document.body.classList.toggle('pp-split', showSplit);
      if (showSplit) {
        var appW = Math.min(560, Math.max(320, window.innerWidth - 266));
        var padW = Math.max(250, window.innerWidth - appW - 16);
        document.body.style.setProperty('--pp-pad-w', Math.round(padW) + 'px');
        document.body.style.setProperty('--pp-app-w', Math.round(appW) + 'px');
        if (S.splitSf) {
          S.splitSf.cv.style.pointerEvents = (S.state === 'draw') ? 'auto' : 'none';
        }
        requestAnimationFrame(resizeSplit);
      } else {
        document.body.classList.remove('pp-split');
      }
    }
    if (S.bar) S.bar.hidden = S.state !== 'draw' || !containerVisible();
    if (S.toggle) {
      S.toggle.setAttribute('data-state', S.state);
      S.toggle.setAttribute('aria-pressed', S.state === 'draw' ? 'true' : 'false');
      S.toggle.textContent = S.state === 'off' ? '✏️ 펜 필기'
        : S.state === 'view' ? '✏️ 계속 쓰기' : '✅ 답 고르기';
    }
    if (S.state === 'draw') {
      document.body.classList.add('pp-draw-on');
      if (S.container) { try { S.container.scrollTop = S.container.scrollTop; } catch (e) {} }
      requestAnimationFrame(function () { resizeOverlay(); });
    } else {
      document.body.classList.remove('pp-draw-on');
    }
    if (on && !S.split) requestAnimationFrame(resizeOverlay);
    syncButtons();
  }

  function setState(next) {
    S.state = next;
    applyState();
  }

  function enable() {
    if (!S.ready) return;
    S.state = 'draw';
    applyState();
    resizeOverlay();
    if (S.split) requestAnimationFrame(resizeSplit);
    if (!S.toastShown) {
      S.toastShown = true;
      toast('✏️ 펜으로 문제 위에 바로 써 보세요 · S펜이면 더 부드러워요');
    }
  }
  function disable() { S.state = 'off'; applyState(); }
  function toggle() {
    if (S.state === 'off') enable();
    else if (S.state === 'draw') setState('view');
    else enable();
  }

  function toast(msg) {
    var t = el('div', 'pp-toast', msg);
    document.body.appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; }, 2300);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2800);
  }

  /* ---------- 툴바 ---------- */
  function syncButtons() {
    if (!S.bar) return;
    Array.prototype.forEach.call(S.bar.querySelectorAll('[data-color]'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-color') === S.color ? 'true' : 'false');
    });
    Array.prototype.forEach.call(S.bar.querySelectorAll('[data-width]'), function (b) {
      b.setAttribute('aria-pressed', Number(b.getAttribute('data-width')) === S.width ? 'true' : 'false');
    });
    var er = S.bar.querySelector('[data-act="eraser"]');
    if (er) er.setAttribute('aria-pressed', S.eraser ? 'true' : 'false');
    var eye = S.bar.querySelector('[data-act="eye"]');
    if (eye) { eye.setAttribute('aria-pressed', S.visible ? 'false' : 'true'); eye.textContent = S.visible ? '👁️' : '🙈'; }
    var ac = S.bar.querySelector('[data-act="autoclear"]');
    if (ac) ac.setAttribute('aria-pressed', S.autoclear ? 'true' : 'false');
    var sp = S.bar.querySelector('[data-act="split"]');
    if (sp) sp.setAttribute('aria-pressed', S.split ? 'true' : 'false');
  }

  function buildBar() {
    var bar = el('div', 'pp-bar');
    bar.id = 'ppBar';
    bar.setAttribute('role', 'toolbar');
    bar.setAttribute('aria-label', '펜 필기 도구');
    var html = [];
    COLORS.forEach(function (c) {
      html.push('<button class="pp-sw" data-color="' + c.id + '" aria-label="' + c.label + '" title="' + c.label + '" style="--sw:' + c.css + '"></button>');
    });
    html.push('<span class="pp-sep"></span>');
    html.push('<button class="pp-btn" data-width="0" aria-label="얇게 쓰기" title="얇게"><i class="pp-dot d0"></i></button>');
    html.push('<button class="pp-btn" data-width="1" aria-label="굵게 쓰기" title="굵게"><i class="pp-dot d1"></i></button>');
    html.push('<span class="pp-sep"></span>');
    html.push('<button class="pp-btn" data-act="eraser" aria-label="지우개" title="지우개">🧽</button>');
    html.push('<button class="pp-btn" data-act="undo" aria-label="되돌리기" title="되돌리기">↩</button>');
    html.push('<button class="pp-btn" data-act="clear" aria-label="전체 지우기" title="전체 지우기">🗑️</button>');
    html.push('<button class="pp-btn" data-act="eye" aria-label="필기 숨기기" title="필기 숨기기 / 보기">👁️</button>');
    html.push('<button class="pp-chip" data-act="autoclear" title="문제가 바뀌면 필기를 자동으로 지워요">🧹 자동지우기</button>');
    html.push('<button class="pp-chip pp-splitbtn" data-act="split" title="오른쪽에 넓은 연습장">⿻ 연습장</button>');
    html.push('<button class="pp-done" data-act="view">✅ 답 고르기</button>');
    html.push('<button class="pp-btn" data-act="close" aria-label="필기 닫기" title="필기 닫기(필기는 남아 있어요)">✕</button>');
    bar.innerHTML = html.join('');

    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      e.preventDefault();
      e.stopPropagation();
      var col = b.getAttribute('data-color');
      if (col) { S.color = col; S.eraser = false; savePrefs(); syncButtons(); return; }
      var wd = b.getAttribute('data-width');
      if (wd != null) { S.width = Number(wd); S.eraser = false; savePrefs(); syncButtons(); return; }
      var act = b.getAttribute('data-act');
      if (act === 'eraser') { S.eraser = !S.eraser; syncButtons(); return; }
      if (act === 'undo') { undo(); return; }
      if (act === 'clear') { clearAll(); return; }
      if (act === 'eye') { S.visible = !S.visible; applyVisible(); syncButtons(); return; }
      if (act === 'autoclear') { S.autoclear = !S.autoclear; savePrefs(); syncButtons(); return; }
      if (act === 'split') { setSplit(!S.split); return; }
      if (act === 'view') { setState('view'); return; }
      if (act === 'close') { disable(); return; }
    });
    document.body.appendChild(bar);
    S.bar = bar;
  }

  function applyVisible() {
    [S.overlay, S.splitSf].forEach(function (sf) {
      if (sf) sf.cv.classList.toggle('pp-hide', !S.visible);
    });
  }

  function undo() {
    var sf = activeSurface();
    if (!sf || !sf.strokes.length) return;
    sf.strokes.pop();
    replay(sf);
  }

  function clearSurface(sf) {
    if (!sf) return;
    sf.strokes.length = 0;
    sf.cur = null;
    sf.ctx.clearRect(0, 0, sf.w, sf.h);
  }

  function clearAll() {
    clearSurface(S.overlay);
    clearSurface(S.splitSf);
  }

  function setSplit(on) {
    S.split = !!on;
    savePrefs();
    if (S.split && !S.splitSf) buildSplit();
    applyState();
    if (S.split) setTimeout(resizeSplit, 30);
    syncButtons();
  }

  function buildSplit() {
    if (S.splitBox) return;
    var box = el('div');
    box.id = 'ppSplit';
    box.hidden = true;
    box.innerHTML = '<div class="pp-split-head"><b>✏️ 연습장 — 여기에 식을 써 봐요</b>'
      + '<button id="ppSplitClose" aria-label="연습장 닫기" title="연습장 닫기">✕</button></div>';
    var cv = el('canvas');
    cv.setAttribute('aria-label', '연습장 필기장');
    box.appendChild(cv);
    document.body.appendChild(box);
    S.splitBox = box;
    S.splitSf = makeSurface(cv);
    bindSurface(S.splitSf);
    box.querySelector('#ppSplitClose').addEventListener('click', function (e) {
      e.preventDefault();
      setSplit(false);
    });
  }

  /* ---------- 새 문제 ---------- */
  function onNewQuestion() {
    if (!S.ready || S.state === 'off') return;
    if (!S.autoclear) return;
    clearAll();
    requestAnimationFrame(function () { resizeOverlay(); if (S.split) resizeSplit(); });
  }

  /* ---------- init ---------- */
  function init(opts) {
    opts = opts || {};
    var box = typeof opts.container === 'string' ? $(opts.container) : opts.container;
    if (!box) { if (window.console) console.warn('[PenPad] container 없음:', opts.container); return; }
    if (S.ready) { /* 이미 켜져 있으면 컨테이너만 갱신 */ S.container = box; resizeOverlay(); return; }

    injectCSS();
    loadPrefs();
    S.container = box;
    var cs = window.getComputedStyle(box);
    if (cs.position === 'static') box.style.position = 'relative';

    var cv = el('canvas', 'pp-canvas');
    cv.setAttribute('aria-hidden', 'true');
    box.appendChild(cv);
    S.overlay = makeSurface(cv);
    bindSurface(S.overlay);

    /* 필기를 넣을 버튼 자리 */
    var mount = typeof opts.mount === 'string' ? $(opts.mount) : (opts.mount || null);
    if (!mount) mount = box.firstElementChild || box;
    var tg = el('button', 'pp-toggle');
    tg.type = 'button';
    tg.setAttribute('aria-label', '펜으로 필기하기');
    tg.setAttribute('data-state', 'off');
    tg.textContent = '✏️ 펜 필기';
    tg.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggle(); });
    mount.appendChild(tg);
    S.toggle = tg;

    S.stem = typeof opts.stem === 'string' ? $(opts.stem) : (opts.stem || null);
    if (typeof opts.autoclear === 'boolean') S.autoclear = opts.autoclear;

    buildBar();
    applyVisible();

    /* 화면 크기·내용 변화에 맞춰 캔버스 크기 따라가기 */
    var pending = 0;
    function later() {
      if (pending) return;
      pending = requestAnimationFrame(function () {
        pending = 0;
        var vis = containerVisible();
        if (S.bar) S.bar.hidden = S.state !== 'draw' || !vis;
        if (!vis && S.state !== 'off' && S.autoclear) {
          /* 문제 화면을 벗어났다(단원 끝·홈·다른 놀이) — 지워진 화면의 필기는 남기지 않는다 */
          clearSurface(S.overlay); clearSurface(S.splitSf);
        }
        if (S.splitBox && S.state !== 'off' && S.split) {
          S.splitBox.hidden = !vis;
          document.body.classList.toggle('pp-split', vis);
        }
        if (S.state !== 'off') { resizeOverlay(); if (S.split) resizeSplit(); }
      });
    }
    if (window.ResizeObserver) {
      try {
        var ro = new ResizeObserver(later);
        ro.observe(box);
      } catch (e) { /* 무시 */ }
    }
    if (window.MutationObserver) {
      try {
        var mo = new MutationObserver(function () {
          later();
        });
        mo.observe(box, { childList: true, subtree: true, characterData: true });
      } catch (e) { /* 무시 */ }
    }
    /* 문제 글씨가 통째로 바뀌면 새 문제로 본다(자동 지우기) */
    if (S.stem && window.MutationObserver) {
      try {
        var last = S.stem.textContent;
        var mo2 = new MutationObserver(function () {
          var now = S.stem.textContent;
          if (now !== last) { last = now; onNewQuestion(); }
        });
        mo2.observe(S.stem, { childList: true, subtree: true, characterData: true });
      } catch (e) { /* 무시 */ }
    }
    window.addEventListener('resize', function () { later(); }, { passive: true });
    window.addEventListener('orientationchange', function () { setTimeout(function () { later(); }, 250); });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) later();
    });

    S.ready = true;
    applyState();
  }

  window.PenPad = {
    init: init,
    onNewQuestion: onNewQuestion,
    enable: enable,
    disable: disable,
    toggle: toggle,
    clear: clearAll,
    setSplit: setSplit,
    undo: undo,
    isOn: function () { return S.state !== 'off'; },
    state: function () { return S.state; },
    strokes: function () {
      return (S.overlay ? S.overlay.strokes.length : 0) + (S.splitSf ? S.splitSf.strokes.length : 0);
    },
    _S: S
  };
})();
