/* ============================================================
   👀 live-watch.js — 엄마 라이브 보기 송신기 (2026-12-19)
   ------------------------------------------------------------
   윤진이 공부 앱(중등 수학·고등 수학·초등 오답노트·매일국어·한국사)에서
   지금 화면·터치·누른 버튼·입력 상태를 Firebase RTDB
     family-lim-7660/momLive
   로 보내, 엄마 폰의 mom-live.html 이 실시간으로 볼 수 있게 해요.

   · 아이 화면은 바뀌지 않아요 — 이 스크립트 한 줄만 추가합니다.
   · 입력한 글자·비밀번호·PIN 값은 절대 보내지 않아요
     (입력창은 '입력 중…'/'입력 완료' 상태만 보냅니다).
   · 모든 동작은 try/catch + fetch.catch 로 조용히 무시 →
     인터넷이 끊기거나 Firebase 오류가 나도 공부 앱에 영향 0.

   보내는 것 (family-lim-7660/momLive)
     status : { online, ts, since, app, appLabel, title, scrollPct, vw, vh, typing }  5초마다
     apps/{app} : { ts, title, appLabel, online }  5초마다 (마지막 접속 카드용)
     touch  : { x(0~100), y(0~100), label, kind, app, appLabel, ts }  pointerdown · 300ms 쓰로틀
     events : 최근 20건 배열(최신순)  [{ ts, app, appLabel, type, label, x?, y? }]
   ============================================================ */
(function () {
  'use strict';
  if (window.__momLiveWatch) return;
  window.__momLiveWatch = true;

  var ROOT = 'https://pokemon-quest-lim-default-rtdb.asia-southeast1.firebasedatabase.app/family-lim-7660/momLive';
  var APPS = {
    'math-middle':  '중등 수학',
    'math-high':    '고등 수학',
    'math':         '초등 오답노트',
    'daily-korean': '매일국어',
    'history':      '한국사'
  };

  var APP = null;
  try {
    var path = String(location.pathname || '');
    var file = path.split('/').pop().replace(/\.html?$/i, '').toLowerCase();
    if (APPS[file]) APP = file;
    else if (path.indexOf('/daily-korean') >= 0) APP = 'daily-korean';
  } catch (e) {}
  if (!APP) return;
  var APP_LABEL = APPS[APP];

  var HEARTBEAT_MS = 5000;
  var TOUCH_THROTTLE_MS = 300;
  var MAX_EVENTS = 20;
  var EVENT_KEEP_MS = 12 * 3600 * 1000;

  var events = [];
  var seeded = false;
  var lastTitle = '';
  var typing = false;
  var online = !document.hidden;
  var sessionStart = Date.now();
  var hbTimer = 0;
  var titleTimer = 0;
  var lastTouchAt = 0;

  function now() { return Date.now(); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function round1(n) { return Math.round(n * 10) / 10; }

  /* ---------- 조용한 전송 ---------- */
  function fire(method, path, body, keepalive) {
    try {
      if (typeof fetch !== 'function') return;
      var opt = { method: method, headers: { 'Content-Type': 'application/json' }, cache: 'no-store' };
      if (body !== undefined) opt.body = JSON.stringify(body);
      if (keepalive) opt.keepalive = true;
      var p = fetch(ROOT + path, opt);
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  /* ---------- 최근 활동 20건 ---------- */
  function mergeEvents(a, b) {
    var seen = {}, out = [], cutoff = now() - EVENT_KEEP_MS;
    function add(ev) {
      try {
        if (!ev || typeof ev.ts !== 'number' || ev.ts < cutoff) return;
        var k = ev.ts + '|' + (ev.type || '') + '|' + (ev.label || '');
        if (seen[k]) return;
        seen[k] = 1; out.push(ev);
      } catch (e) {}
    }
    (a || []).forEach(add);
    (b || []).forEach(add);
    out.sort(function (x, y) { return y.ts - x.ts; });
    return out.slice(0, MAX_EVENTS);
  }
  function pushEvents() {
    try { if (events.length) fire('PUT', '/events.json', events); } catch (e) {}
  }
  function addEvent(type, label, x, y) {
    try {
      var ev = { ts: now(), app: APP, appLabel: APP_LABEL, type: type, label: String(label || '').replace(/\s+/g, ' ').trim().slice(0, 40) };
      if (typeof x === 'number' && isFinite(x)) ev.x = round1(clamp(x, 0, 100));
      if (typeof y === 'number' && isFinite(y)) ev.y = round1(clamp(y, 0, 100));
      events = mergeEvents([ev], events);
      pushEvents();
    } catch (e) {}
  }
  function seedEvents() {
    try {
      if (typeof fetch !== 'function') { seeded = true; return; }
      fetch(ROOT + '/events.json', { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (list) {
          if (Array.isArray(list) && list.length) {
            events = mergeEvents(list, events);
            pushEvents();           /* 오래된 기록은 정리해서 다시 저장 */
          }
          seeded = true;
        })
        .catch(function () { seeded = true; });
    } catch (e) { seeded = true; }
  }

  /* ---------- 현재 화면 제목 ---------- */
  function isVisible(el) {
    try {
      if (!el || !el.getClientRects || !el.getClientRects().length) return false;
      var cs = window.getComputedStyle ? window.getComputedStyle(el) : null;
      return !cs || (cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0');
    } catch (e) { return false; }
  }
  function cleanText(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function firstVisible(sel) {
    try {
      var list = document.querySelectorAll(sel);
      for (var i = 0; i < list.length; i++) {
        if (isVisible(list[i])) {
          var t = cleanText(list[i].textContent);
          if (t) return t;
        }
      }
    } catch (e) {}
    return '';
  }
  function detectTitle() {
    try {
      var t = firstVisible('#playTitle, #quizTitle, #listTitle, #qUnit, #doneTitle, #rTitle');
      if (t) return t.slice(0, 60);
      t = firstVisible('#barTitle');
      if (t) return t.slice(0, 60);
      t = firstVisible('#view .pickhero b, #view .kidbar b, #view .qhead b, #view .sechead h2');
      if (t) return t.slice(0, 60);
      t = firstVisible('main.screen:not([hidden]) h1, main.screen:not([hidden]) h2');
      if (t) return t.slice(0, 60);
      t = firstVisible('.bar .ttl b');
      if (t) return t.slice(0, 60);
      t = firstVisible('h1, h2');
      if (t) return t.slice(0, 60);
      return cleanText(document.title).slice(0, 60) || APP_LABEL;
    } catch (e) { return APP_LABEL; }
  }

  /* ---------- 스크롤 위치 0~100 ---------- */
  function pctOf(el) {
    try {
      if (!el) return -1;
      var max = el.scrollHeight - el.clientHeight;
      if (max < 8) return -1;
      return Math.round(clamp(el.scrollTop / max, 0, 1) * 100);
    } catch (e) { return -1; }
  }
  function scrollPct() {
    try {
      var se = document.scrollingElement || document.documentElement;
      var p = pctOf(se);
      if (p >= 0) return p;
      var list = document.querySelectorAll('main.screen:not([hidden]), #view, .app, #app');
      for (var i = 0; i < list.length; i++) {
        if (!isVisible(list[i])) continue;
        var q = pctOf(list[i]);
        if (q >= 0) return q;
      }
      return 0;
    } catch (e) { return 0; }
  }

  /* ---------- 하트비트 ---------- */
  function heartbeat(forceOff) {
    try {
      var t = now();
      var on = forceOff ? false : (online && !document.hidden);
      var title = detectTitle();
      var body = {
        status: {
          online: on,
          ts: t,
          since: sessionStart,
          app: APP,
          appLabel: APP_LABEL,
          title: title,
          scrollPct: scrollPct(),
          vw: window.innerWidth || 0,
          vh: window.innerHeight || 0,
          typing: on ? !!typing : false
        }
      };
      body.apps = {};
      body.apps[APP] = { ts: t, title: title, appLabel: APP_LABEL, online: on };
      fire('PATCH', '.json', body, forceOff);
      if (title && title !== lastTitle) {
        var first = !lastTitle;
        lastTitle = title;
        if (!first && on) addEvent('nav', title);
      }
    } catch (e) {}
  }
  function startHeartbeat() {
    try {
      if (hbTimer) clearInterval(hbTimer);
      hbTimer = setInterval(function () {
        try { if (!document.hidden) heartbeat(false); } catch (e) {}
      }, HEARTBEAT_MS);
    } catch (e) {}
  }
  function scheduleTitleCheck() {
    try {
      if (titleTimer) return;
      titleTimer = setTimeout(function () {
        titleTimer = 0;
        try {
          if (document.hidden) return;
          var t = detectTitle();
          if (t && t !== lastTitle) {
            lastTitle = t;
            addEvent('nav', t);
            heartbeat(false);   /* 제목이 바뀌면 화면·앱 카드에 바로 반영 */
          }
        } catch (e) {}
      }, 250);
    } catch (e) {}
  }

  /* ---------- 터치한 곳의 짧은 이름 (입력값 절대 X) ---------- */
  var INTERACTIVE = 'button, a, summary, label, [role="button"], [role="tab"], [role="option"], [role="radio"], [role="checkbox"], select, input, textarea, [data-act], [data-g], [data-unit], [onclick]';
  function isSensitive(el) {
    try {
      if (!el) return false;
      var tag = (el.tagName || '').toLowerCase();
      if (tag === 'input' && String(el.getAttribute('type') || '').toLowerCase() === 'password') return true;
      var s = String((el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : '') + ' ' +
        (el.getAttribute ? (el.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('name') || '') + ' ' + (el.getAttribute('autocomplete') || '') : '')).toLowerCase();
      return /(password|passwd|passcode|secret|\bpin\b|pinin|pass|주민|비밀)/.test(s);
    } catch (e) { return false; }
  }
  function targetInfo(target) {
    try {
      var el = target && target.nodeType === 1 ? target : (target && target.parentElement);
      if (!el) return { kind: 'tap', label: '' };
      var inter = null;
      try { inter = el.closest ? el.closest(INTERACTIVE) : null; } catch (e) { inter = null; }
      if (!inter) return { kind: 'tap', label: '' };   /* 빈 화면 터치 — 컨테이너 글자는 읽지 않음 */
      var tag = (inter.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        if (isSensitive(inter)) return { kind: 'input', label: '🔒 비밀 입력창' };
        return { kind: 'input', label: '입력창' };
      }
      if (isSensitive(inter)) return { kind: 'input', label: '🔒 비밀 입력창' };
      var label = '';
      try { label = inter.getAttribute('aria-label') || ''; } catch (e) {}
      if (!label) {
        /* 단원 카드·큰 버튼은 안쪽 제목(.h/.name/b…)만 짧게 */
        try {
          var pref = inter.querySelector ? inter.querySelector('.h, .name, .ttl, .label, b, strong') : null;
          if (pref) {
            var pt = cleanText(pref.textContent);
            if (pt && pt.length <= 30) label = pt;
          }
        } catch (e) {}
      }
      if (!label) label = cleanText(inter.innerText || inter.textContent || '');
      label = cleanText(label);
      if (label.length > 30) label = label.slice(0, 30);
      var kind = 'tap';
      try {
        if (inter.closest && inter.closest('#qStage, #answerZone, #answerBox, #solveQuiz, #scrQuiz, #scrPlay, #scrQuiz, .qstage, .answerzone, .quiz, [data-quiz]')) kind = 'quiz';
      } catch (e) {}
      return { kind: kind, label: label };
    } catch (e) { return { kind: 'tap', label: '' }; }
  }
  function sendTouch(e) {
    try {
      var t = now();
      if (t - lastTouchAt < TOUCH_THROTTLE_MS) return;
      lastTouchAt = t;
      var x = (e.clientX / (window.innerWidth || 1)) * 100;
      var y = (e.clientY / (window.innerHeight || 1)) * 100;
      x = round1(clamp(x, 0, 100));
      y = round1(clamp(y, 0, 100));
      var info = targetInfo(e.target);
      fire('PUT', '/touch.json', { x: x, y: y, label: info.label, kind: info.kind, app: APP, appLabel: APP_LABEL, ts: t });
    } catch (err) {}
  }

  /* ---------- 이벤트 듣기 ---------- */
  function wire() {
    try {
      document.addEventListener('pointerdown', sendTouch, true);
    } catch (e) {}

    try {
      document.addEventListener('click', function (e) {
        try {
          var info = targetInfo(e.target);
          if (info.kind === 'input') return;   /* 입력창은 focusin/focusout 에서만 */
          var x = (e.clientX / (window.innerWidth || 1)) * 100;
          var y = (e.clientY / (window.innerHeight || 1)) * 100;
          if (!isFinite(x)) x = null;
          if (!isFinite(y)) y = null;
          var labelVal = info.label || (info.kind === 'quiz' ? '선택' : '화면 터치');
          addEvent(info.kind === 'quiz' ? 'quiz' : 'tap', labelVal, x, y);
        } catch (err) {}
      }, true);
    } catch (e) {}

    try {
      document.addEventListener('focusin', function (e) {
        try {
          var el = e.target;
          if (!el || !el.tagName) return;
          var tag = el.tagName.toLowerCase();
          if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') return;
          typing = true;
          addEvent('input', isSensitive(el) ? '🔒 비밀 입력 중…' : '✍️ 입력 중…');
          heartbeat(false);
        } catch (err) {}
      }, true);
      document.addEventListener('focusout', function (e) {
        try {
          var el = e.target;
          if (!el || !el.tagName) return;
          var tag = el.tagName.toLowerCase();
          if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') return;
          typing = false;
          var has = false;
          try { has = tag === 'select' ? true : String(el.value || '').length > 0; } catch (_) {}
          addEvent('input', has ? '입력 완료' : '입력창 닫힘');
          heartbeat(false);
        } catch (err) {}
      }, true);
    } catch (e) {}

    try {
      document.addEventListener('visibilitychange', function () {
        try {
          if (document.hidden) {
            online = false;
            if (hbTimer) { clearInterval(hbTimer); hbTimer = 0; }
            heartbeat(true);              /* online:false 1회 전송 */
          } else {
            online = true;
            sessionStart = now();
            heartbeat(false);
            startHeartbeat();
            seedEvents();
          }
        } catch (e) {}
      });
    } catch (e) {}

    try {
      window.addEventListener('pagehide', function () { try { heartbeat(true); } catch (e) {} });
      window.addEventListener('pageshow', function () {
        try {
          if (!document.hidden) { online = true; sessionStart = now(); heartbeat(false); startHeartbeat(); }
        } catch (e) {}
      });
    } catch (e) {}

    try {
      if (window.MutationObserver) {
        var sel = '#barTitle, #playTitle, #quizTitle, #listTitle, #qUnit, #doneTitle, #rTitle, #view';
        var targets = document.querySelectorAll(sel);
        if (targets.length) {
          var mo = new MutationObserver(function () { scheduleTitleCheck(); });
          for (var i = 0; i < targets.length; i++) {
            try { mo.observe(targets[i], { childList: true, subtree: true, characterData: true }); } catch (e) {}
          }
        }
      }
    } catch (e) {}
  }

  function boot() {
    try {
      wire();
      seedEvents();
      lastTitle = detectTitle();
      online = !document.hidden;
      sessionStart = now();
      if (online) {
        addEvent('app', APP_LABEL + ' 공부 시작');
        heartbeat(false);
        startHeartbeat();
      }
    } catch (e) {}
  }

  try {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  } catch (e) {}
})();
