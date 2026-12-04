/* ============================================================
   study-key.js — 「오늘의 놀이 열쇠」
   ------------------------------------------------------------
   공부 미션(수학 5문제 또는 1스테이지·1단원 / 영단어 1세트)을
   끝내면 그날 하루 동안 게임 오락실(games.html)이 열린다.

   · 저장: localStorage  lim:studyKey:YYYY-MM-DD:{kid} = '1'
                         lim:studyCount:YYYY-MM-DD:{kid} = 숫자
   · 공유: Firebase RTDB  family-lim-7660/studyKey/YYYY-MM-DD/{kid}
           = { done:true, src:'math5'|'stage'|'vocab'|'mom', at }

   다른 기기에서 공부했어도 열리도록 games.html이 Firebase를 읽는다.
   인터넷이 없으면 이 기기에 저장된 것만으로도 열린다.
   ============================================================ */
(function () {
  'use strict';
  if (window.StudyKey) return;

  var ROOT = 'https://pokemon-quest-lim-default-rtdb.asia-southeast1.firebasedatabase.app/family-lim-7660/studyKey';
  var NEED = 5;                 /* 문제 5개를 맞히면 열쇠 */
  var KIDS = {
    yunjin:   { name: '윤진', emoji: '🦊', math: 'math-middle.html',    mathName: '중학 수학', vocab: 'vocab.html' },
    hyungwon: { name: '형원', emoji: '🐥', math: 'math-elementary.html', mathName: '초등 수학', vocab: null }
  };

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  function kDone(kid) { return 'lim:studyKey:' + today() + ':' + kid; }
  function kCount(kid) { return 'lim:studyCount:' + today() + ':' + kid; }

  function isDone(kid) { return lsGet(kDone(kid)) === '1'; }
  function count(kid) { var n = Number(lsGet(kCount(kid)) || 0); return isFinite(n) ? n : 0; }
  function need() { return NEED; }

  /* 오래된 날짜 기록 정리 (14일 지난 키 삭제) */
  function prune() {
    try {
      var keep = [];
      for (var i = 0; i < 15; i++) {
        var d = new Date(); d.setDate(d.getDate() - i);
        keep.push(d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()));
      }
      var del = [];
      for (var j = 0; j < window.localStorage.length; j++) {
        var k = window.localStorage.key(j);
        if (!k || k.indexOf('lim:study') !== 0) continue;
        var m = k.match(/(\d{4}-\d{2}-\d{2})/);
        if (m && keep.indexOf(m[1]) < 0) del.push(k);
      }
      del.forEach(function (k) { window.localStorage.removeItem(k); });
    } catch (e) {}
  }

  var pushing = {};
  function pushRemote(kid, src) {
    if (pushing[kid]) return;
    pushing[kid] = true;
    var url = ROOT + '/' + today() + '/' + kid + '.json';
    try {
      fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ done: true, src: src || 'study', at: Date.now() })
      }).catch(function () {}).then(function () { pushing[kid] = false; },
        function () { pushing[kid] = false; });
    } catch (e) { pushing[kid] = false; }
  }

  function markDone(kid, src, silent) {
    if (!KIDS[kid]) return false;
    var first = !isDone(kid);
    lsSet(kDone(kid), '1');
    if (count(kid) < NEED) lsSet(kCount(kid), String(NEED));
    pushRemote(kid, src);
    if (first && !silent) celebrate(kid);
    try {
      window.dispatchEvent(new CustomEvent('studykey:done', { detail: { kid: kid, src: src } }));
    } catch (e) {}
    return first;
  }

  function addCorrect(kid) {
    if (!KIDS[kid] || isDone(kid)) return;
    var n = count(kid) + 1;
    lsSet(kCount(kid), String(n));
    if (n >= NEED) { markDone(kid, 'math' + n); return; }
    if (n === 3 || n === 4) {
      toast(KIDS[kid].emoji + ' ' + (NEED - n) + '문제만 더 맞히면 오늘 놀이 열쇠! 🔑');
    }
  }

  function stageClear(kid) { markDone(kid, 'stage'); }

  /* 다른 기기에서 이미 열었는지 확인 → 이 기기에도 저장 */
  function sync(kid) {
    if (!KIDS[kid]) return Promise.resolve(false);
    if (isDone(kid)) return Promise.resolve(true);
    return fetch(ROOT + '/' + today() + '/' + kid + '.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (v) {
        if (v && v.done) { lsSet(kDone(kid), '1'); return true; }
        return false;
      })
      .catch(function () { return false; });
  }

  /* ---------------- 화면 알림 ---------------- */
  function injectCss() {
    if (document.getElementById('skCss')) return;
    var st = document.createElement('style');
    st.id = 'skCss';
    st.textContent =
      '.sk-toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translate(-50%,16px);' +
      'background:#2C2338;color:#fff;font-weight:800;font-size:13.5px;line-height:1.4;padding:11px 16px;border-radius:14px;' +
      'box-shadow:0 14px 30px rgba(0,0,0,.3);opacity:0;pointer-events:none;transition:.22s;z-index:9000;max-width:90vw;text-align:center}' +
      '.sk-toast.on{opacity:1;transform:translate(-50%,0)}' +
      '.sk-key{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translate(-50%,26px);' +
      'width:min(94vw,430px);background:linear-gradient(160deg,#FFFBF0,#FFE9B8 70%,#FFD166);border-radius:20px;' +
      'box-shadow:0 18px 42px rgba(120,70,0,.32),0 0 0 2px #fff inset;padding:15px 15px 13px;z-index:9001;' +
      'opacity:0;pointer-events:none;transition:.28s cubic-bezier(.2,1.4,.4,1);text-align:center}' +
      '.sk-key.on{opacity:1;pointer-events:auto;transform:translate(-50%,0)}' +
      '.sk-key .kk{font-size:26px;line-height:1}' +
      '.sk-key .kt{font-size:16px;font-weight:900;color:#6B4700;margin-top:3px;letter-spacing:-.02em}' +
      '.sk-key .kd{font-size:13px;font-weight:800;color:#7A5600;margin-top:2px;line-height:1.4}' +
      '.sk-key .krow{display:flex;gap:7px;margin-top:10px}' +
      '.sk-key .krow a{flex:1;text-decoration:none;background:linear-gradient(180deg,#FFB020,#F08A00);color:#fff;' +
      'font-weight:900;font-size:14px;padding:11px;border-radius:13px;box-shadow:0 3px 0 #C06E00}' +
      '.sk-key .krow button{flex:0 0 auto;padding:11px 13px;border-radius:13px;background:#fff;color:#7A5600;' +
      'font-weight:900;font-size:13px;box-shadow:0 0 0 1.5px #E8D8B0 inset}' +
      '.sk-key .x{position:absolute;top:7px;right:9px;background:none;color:#A98A3A;font-size:15px;padding:4px}';
    document.head.appendChild(st);
  }

  function toast(msg) {
    injectCss();
    var el = document.getElementById('skToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'skToast'; el.className = 'sk-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('on'); }, 2600);
  }

  /* 열쇠 획득 축하 카드 (하루 한 번, 그 아이 기기에서) */
  function celebrate(kid) {
    var seenKey = 'lim:studyKeySeen:' + today() + ':' + kid;
    if (lsGet(seenKey) === '1') return;
    lsSet(seenKey, '1');
    injectCss();
    var old = document.getElementById('skKey');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var box = document.createElement('div');
    box.id = 'skKey'; box.className = 'sk-key';
    box.innerHTML =
      '<button class="x" type="button" aria-label="닫기">✕</button>' +
      '<div class="kk">🔑🎉</div>' +
      '<div class="kt">' + KIDS[kid].emoji + ' ' + KIDS[kid].name + ', 오늘의 놀이 열쇠 완성!</div>' +
      '<div class="kd">공부 미션을 해냈어요. 이제 게임 오락실의 모든 게임을<br>오늘 하루 마음껏 즐길 수 있어요!</div>' +
      '<div class="krow"><a href="./games.html">🎮 게임 오락실 열러 가기</a><button type="button">나중에</button></div>';
    document.body.appendChild(box);
    setTimeout(function () { box.classList.add('on'); }, 30);
    var close = function () { box.classList.remove('on'); setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 300); };
    box.querySelector('.x').addEventListener('click', close);
    box.querySelector('.krow button').addEventListener('click', close);
    try { tone(); } catch (e) {}
  }
  function tone() {
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    var a = new C();
    [784, 988, 1175, 1568].forEach(function (f, i) {
      var o = a.createOscillator(), g = a.createGain();
      o.type = 'sine'; o.frequency.value = f;
      var t0 = a.currentTime + i * 0.08;
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(0.09, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
      o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + 0.24);
    });
    setTimeout(function () { try { a.close(); } catch (e) {} }, 900);
  }

  window.StudyKey = {
    KIDS: KIDS, NEED: NEED, today: today,
    isDone: isDone, count: count, need: need,
    addCorrect: addCorrect, stageClear: stageClear, markDone: markDone,
    sync: sync, toast: toast, celebrate: celebrate, prune: prune
  };
  try { prune(); } catch (e) {}
})();
