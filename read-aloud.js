/* ============================================================
   하루 10분 원서 리딩 — 신문(idol.html) Read Aloud 코너의 읽기 창
   - 줄 위 작은 한글 해석 · 🎧 듣기에서 읽는 단어 분홍 하이라이트
   - 🌐 번역 끄고 스스로 읽기 · 단어 눌러 뜻/발음
   - 오늘 읽은 시간 10분 목표는 이 기기(localStorage)에만 저장
   데이터: read-aloud-data.js (window.READ_ALOUD)
   ============================================================ */
(function () {
  'use strict';

  var D = window.READ_ALOUD;
  if (!D || !D.books || !D.books.length) return;

  var KEY = 'idol-reader-v1';
  var GOAL = 600;                     /* 10분 */
  var ALIAS = {
    'wonder': ['wonder'],
    'wild-robot': ['wild robot'],
    'holes': ['holes'],
    'little-prince': ['little prince', '어린 왕자'],
    'helen': ['story of my life', 'helen keller', '헬렌']
  };

  function $(id) { return document.getElementById(id); }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- 저장 ---------- */
  var store = (function () {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function secsToday() { return (store.days && store.days[todayKey()]) || 0; }
  function addSec(n) { store.days = store.days || {}; var k = todayKey(); store.days[k] = (store.days[k] || 0) + n; }
  function isDone(bid, cid) { return !!(store.done && store.done[bid] && store.done[bid][cid]); }
  function markDone(bid, cid) { store.done = store.done || {}; store.done[bid] = store.done[bid] || {}; store.done[bid][cid] = 1; save(); }
  function doneCount(b) { var n = 0; for (var i = 0; i < b.chapters.length; i++) if (isDone(b.id, b.chapters[i].id)) n++; return n; }
  function minLabel(sec) {
    sec = Math.max(0, Math.floor(sec));
    if (sec < 60) return sec + '초';
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + '분' + (s ? ' ' + s + '초' : '');
  }

  /* ---------- 책 찾기 ---------- */
  function byId(id) { for (var i = 0; i < D.books.length; i++) if (D.books[i].id === id) return D.books[i]; return null; }
  function chapById(b, id) { for (var i = 0; i < b.chapters.length; i++) if (b.chapters[i].id === id) return b.chapters[i]; return null; }
  function matchBook(title) {
    var t = String(title || '').toLowerCase();
    if (!t) return null;
    for (var id in ALIAS) {
      if (!ALIAS.hasOwnProperty(id)) continue;
      var names = ALIAS[id];
      for (var i = 0; i < names.length; i++) if (t.indexOf(names[i]) >= 0) return id;
    }
    return null;
  }

  /* ---------- 단어 사전 조회 (build.py의 검증과 같은 규칙) ---------- */
  var DICT = D.dict || {}, IRR = D.irregular || {};
  function lookup(raw) {
    var w = String(raw || '').toLowerCase().replace(/^['’\-]+|['’\-]+$/g, '');
    if (!w) return null;
    if (DICT[w]) return DICT[w];
    if (w.slice(-2) === "'s" || w.slice(-2) === '’s') w = w.slice(0, -2);
    if (DICT[w]) return DICT[w];
    if (IRR[w] && DICT[IRR[w]]) return DICT[IRR[w]];
    var c = [];
    if (/ies$/.test(w)) c.push(w.slice(0, -3) + 'y');
    if (/ied$/.test(w)) c.push(w.slice(0, -3) + 'y');
    if (/es$/.test(w)) c.push(w.slice(0, -2));
    if (/s$/.test(w)) c.push(w.slice(0, -1));
    if (/ed$/.test(w)) {
      c.push(w.slice(0, -2)); c.push(w.slice(0, -1));
      if (w.length > 4 && w.charAt(w.length - 3) === w.charAt(w.length - 4)) c.push(w.slice(0, -3));
    }
    if (/ing$/.test(w)) {
      c.push(w.slice(0, -3)); c.push(w.slice(0, -3) + 'e');
      if (w.length > 5 && w.charAt(w.length - 4) === w.charAt(w.length - 5)) c.push(w.slice(0, -4));
    }
    if (/ly$/.test(w)) c.push(w.slice(0, -2));
    if (/er$/.test(w)) { c.push(w.slice(0, -2)); c.push(w.slice(0, -1)); }
    if (/est$/.test(w)) c.push(w.slice(0, -3));
    for (var i = 0; i < c.length; i++) {
      if (DICT[c[i]]) return DICT[c[i]];
      if (IRR[c[i]] && DICT[IRR[c[i]]]) return DICT[IRR[c[i]]];
    }
    for (var j = 0; j < c.length; j++) {
      if (DICT[c[j] + 'e']) return DICT[c[j] + 'e'];
      if (DICT[c[j] + 'y']) return DICT[c[j] + 'y'];
    }
    return null;
  }

  /* ---------- 책장 (신문 안) ---------- */
  function shelfHTML() {
    var today = secsToday();
    var pct = Math.min(100, Math.round(today / GOAL * 100));
    var cards = D.books.map(function (b) {
      var d = doneCount(b), n = b.chapters.length;
      var p = Math.round(d / n * 100);
      return '<button class="rar-book' + (d === n ? ' done' : '') + '" type="button" data-read-book="' + b.id + '"'
        + ' aria-label="' + esc(b.title + ' 읽기, ' + n + '장 중 ' + d + '장 완료') + '">'
        + '<span class="e" aria-hidden="true">' + esc(b.emoji || '📖') + '</span>'
        + '<span class="t">' + esc(b.title) + '</span>'
        + '<span class="s">' + esc(b.ko || '') + ' · ' + esc(b.author || '') + '</span>'
        + '<span class="bar" aria-hidden="true"><i style="width:' + p + '%"></i></span>'
        + '<span class="p">' + d + '/' + n + '장 읽음</span>'
        + '</button>';
    }).join('');
    return '<div class="rar-top">'
      + '<span aria-hidden="true" style="font-size:18px">📖</span>'
      + '<span class="rar-t">하루 10분 · 줄마다 해석하며 읽기</span>'
      + '<span class="rar-today" id="rarToday">오늘 ' + minLabel(today) + ' / 10분</span>'
      + '<p class="rar-s">영어 줄 위에 작은 한글 해석이 있어요. 🌐 번역을 끄면 스스로 읽기 시험! '
      + '🎧 듣기를 누르면 지금 읽는 단어가 분홍색으로 짚여요. 모르는 단어는 눌러서 뜻을 봐요.</p>'
      + '</div>'
      + '<div class="rar-books">' + cards + '</div>';
  }

  function mount() {
    var el = $('raReader');
    if (!el) return;
    el.innerHTML = shelfHTML();
  }

  /* ---------- 읽기 창 ---------- */
  var rdr, page, wordEl, cur = null, chap = null;
  var state = { line: 0, rate: store.rate || 0.95, mode: store.mode || 'read' };

  function ready() {
    rdr = $('rdr'); page = $('rdrPage'); wordEl = $('rdrWord');
    if (!rdr || !page) return false;
    return true;
  }

  function paintBookbar() {
    var box = $('rdrBookbar');
    if (!box) return;
    box.innerHTML = D.books.map(function (b) {
      return '<button class="rdr-bchip' + (b.id === cur.id ? ' on' : '') + '" type="button" data-rbook="' + b.id + '">'
        + esc(b.title) + '</button>';
    }).join('');
  }

  function paintChapbar() {
    var box = $('rdrChapbar');
    if (!box) return;
    box.innerHTML = cur.chapters.map(function (c) {
      var on = c.id === chap.id, dn = isDone(cur.id, c.id);
      return '<button class="rdr-cchip' + (on ? ' on' : '') + (dn ? ' done' : '') + '" type="button" data-rchap="' + c.id + '">'
        + '<span class="n">' + esc(c.no || '') + '</span>' + esc(c.title || '') + '</button>';
    }).join('');
  }

  function tokenize(en) {
    var out = [], re = /([A-Za-z0-9][A-Za-z0-9'\-]*)|([^A-Za-z0-9]+)/g, m;
    while ((m = re.exec(en))) out.push({ t: m[0], w: !!m[1], s: m.index, e: m.index + m[0].length });
    return out;
  }

  function lineHTML(line, i) {
    var toks = tokenize(line.en), h = '';
    for (var k = 0; k < toks.length; k++) {
      var t = toks[k];
      if (t.w) h += '<span class="rw" data-w="' + esc(t.t) + '" data-s="' + t.s + '" data-e="' + t.e + '">' + esc(t.t) + '</span>';
      else h += esc(t.t);
    }
    return '<p class="rl' + (i === state.line ? ' now' : '') + '" data-line="' + i + '">'
      + '<span class="ko">' + esc(line.ko) + '</span>'
      + '<span class="en">' + h + '</span></p>';
  }

  function paintPage() {
    var meta = '<div class="rdr-meta">'
      + (cur.level ? '<span class="lv">' + esc(cur.level) + '</span>' : '')
      + '<span class="mi">' + esc(chap.no || '') + ' · ' + esc(chap.title || '') + '</span>'
      + '<span class="mi">약 ' + (chap.minutes || 4) + '분</span>'
      + '<span class="nt">' + esc(cur.note || '') + '</span>'
      + '</div>';
    var body = '';
    for (var i = 0; i < chap.lines.length; i++) body += lineHTML(chap.lines[i], i);
    page.innerHTML = meta
      + '<p class="rdr-hint">👆 영어 단어를 누르면 뜻이 나와요 · 영어 줄 위의 작은 글씨가 우리말 해석이에요</p>'
      + body
      + '<p class="rdr-note">원작을 윤진이 눈높이로 다시 쓴 각색본이에요 · 원문 그대로가 아니에요. '
      + '모르는 단어를 누르면 뜻과 발음을 들을 수 있어요.</p>';
    page.scrollTop = 0;
    paintTools();
  }

  function paintTools() {
    var h = $('rdrTitle'), s = $('rdrSub');
    if (h) h.textContent = cur.title;
    if (s) s.textContent = (chap.no || '') + ' · ' + (chap.title || '') + '  (' + (indexOfChap() + 1) + '/' + cur.chapters.length + ')';
    var modes = rdr.querySelectorAll('.rdr-modes button[data-rmode]');
    for (var i = 0; i < modes.length; i++) {
      var on = modes[i].getAttribute('data-rmode') === state.mode;
      modes[i].classList.toggle('on', on);
      modes[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    var trBtn = $('rdrTr');
    if (trBtn) {
      var trOn = !(store.tr && store.tr[cur.id] === 0);
      rdr.classList.toggle('hide-tr', !trOn);
      trBtn.classList.toggle('on', trOn);
      trBtn.setAttribute('aria-pressed', trOn ? 'true' : 'false');
      trBtn.textContent = trOn ? '🌐 번역 켬' : '🌐 번역 끔';
    }
    var sp = rdr.querySelectorAll('.rdr-speed button');
    for (var j = 0; j < sp.length; j++) sp[j].classList.toggle('on', parseFloat(sp[j].getAttribute('data-rate')) === state.rate);
    var prev = $('rdrPrev'), next = $('rdrNext');
    var ix = indexOfChap();
    if (prev) prev.disabled = ix <= 0;
    if (next) next.disabled = ix >= cur.chapters.length - 1;
    var dn = $('rdrDone');
    if (dn) {
      var d = isDone(cur.id, chap.id);
      dn.classList.toggle('done', d);
      dn.textContent = d ? '✓ 읽었어요' : '다 읽었어요 ✓';
    }
    paintPlay();
    paintTime();
  }

  function indexOfChap() {
    for (var i = 0; i < cur.chapters.length; i++) if (cur.chapters[i].id === chap.id) return i;
    return 0;
  }

  function paintPlay() {
    var b = $('rdrPlay');
    if (!b) return;
    b.classList.toggle('on', playing);
    b.textContent = playing ? '⏸ 그만 듣기' : (state.mode === 'listen' ? '🎧 듣기 시작' : '▶ 듣기');
  }

  function paintTime() {
    var t = secsToday();
    var bar = $('rdrTbar'), lab = $('rdrTlabel');
    if (bar) bar.style.width = Math.min(100, t / GOAL * 100) + '%';
    if (lab) lab.textContent = '오늘 ' + minLabel(t) + ' / 10분' + (t >= GOAL ? ' 🎉' : '');
    var shelf = $('rarToday');
    if (shelf) shelf.textContent = '오늘 ' + minLabel(t) + ' / 10분';
  }

  function openBook(bookId, chapId) {
    if (!ready()) return;
    var b = byId(bookId) || D.books[0];
    var c = chapId ? chapById(b, chapId) : null;
    if (!c && store.last && store.last.book === b.id) c = chapById(b, store.last.chap);
    if (!c) c = b.chapters[0];
    cur = b; chap = c; state.line = 0;
    paintBookbar(); paintChapbar(); paintPage();
    rdr.classList.add('show'); rdr.setAttribute('aria-hidden', 'false');
    rdr.setAttribute('tabindex', '-1');
    try { document.body.classList.add('reader-open'); } catch (e) {}
    var cl = $('rdrClose'); if (cl) cl.focus();
    startClock();
    saveLast();
  }

  function saveLast() { if (cur && chap) { store.last = { book: cur.id, chap: chap.id }; save(); } }

  function switchChap(cid) {
    if (!cur) return;
    var c = chapById(cur, cid);
    if (!c || c.id === chap.id) return;
    stopSpeech();
    chap = c; state.line = 0;
    paintChapbar(); paintPage(); saveLast();
  }

  function switchBook(bid) {
    if (!cur || bid === cur.id) return;
    stopSpeech();
    var b = byId(bid);
    if (!b) return;
    cur = b;
    chap = (store.last && store.last.book === b.id && chapById(b, store.last.chap)) || b.chapters[0];
    state.line = 0;
    paintBookbar(); paintChapbar(); paintPage(); saveLast();
  }

  function markNow(i) {
    state.line = i;
    var ls = page.querySelectorAll('.rl');
    for (var k = 0; k < ls.length; k++) ls[k].classList.toggle('now', +ls[k].getAttribute('data-line') === i);
    var now = page.querySelector('.rl[data-line="' + i + '"]');
    if (now && now.scrollIntoView) {
      try { now.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { }
    }
  }

  function closeReader() {
    if (!ready()) return;
    stopSpeech();
    stopClock();
    flushClock();
    rdr.classList.remove('show'); rdr.setAttribute('aria-hidden', 'true');
    try { document.body.classList.remove('reader-open'); } catch (e) {}
    mount();
  }

  /* ---------- 시간 ---------- */
  var tick = null, lastSave = 0, goalTold = !!(store.goalDay && store.goalDay === todayKey());
  function startClock() {
    stopClock();
    tick = setInterval(function () {
      if (document.hidden) return;
      addSec(1);
      if (Date.now() - lastSave > 4000) { save(); lastSave = Date.now(); }
      paintTime();
      if (!goalTold && secsToday() >= GOAL) {
        goalTold = true; store.goalDay = todayKey(); save();
        toast('🎉 오늘 10분 다 읽었어요! 정말 잘했어요');
      }
    }, 1000);
  }
  function stopClock() { if (tick) { clearInterval(tick); tick = null; } }
  function flushClock() { save(); }

  /* ---------- 읽어 주기 ---------- */
  var synth = ('speechSynthesis' in window) ? window.speechSynthesis : null;
  var playing = false, token = 0, estTimer = null, voice = null;

  function pickVoice() {
    if (!synth) return null;
    var vs = [];
    try { vs = synth.getVoices() || []; } catch (e) { return null; }
    if (!vs.length) return null;
    var pref = ['Google US English', 'Samantha', 'Aria', 'Zira', 'Google UK English Female', 'Daniel'];
    for (var p = 0; p < pref.length; p++) {
      for (var i = 0; i < vs.length; i++) if (vs[i].name && vs[i].name.indexOf(pref[p]) >= 0) return vs[i];
    }
    for (var j = 0; j < vs.length; j++) if (/^en[-_]US/i.test(vs[j].lang || '')) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en/i.test(vs[k].lang || '')) return vs[k];
    return null;
  }
  if (synth) {
    voice = pickVoice();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', function () { voice = pickVoice(); });
    else synth.onvoiceschanged = function () { voice = pickVoice(); };
  }

  function clearHL(lineEl) {
    if (!lineEl) return;
    var ws = lineEl.querySelectorAll('.rw.on');
    for (var i = 0; i < ws.length; i++) ws[i].classList.remove('on');
  }
  function clearAllHL() {
    if (!page) return;
    var ws = page.querySelectorAll('.rw.on');
    for (var i = 0; i < ws.length; i++) ws[i].classList.remove('on');
  }
  function setOn(lineEl, el) {
    var ws = lineEl.querySelectorAll('.rw');
    for (var i = 0; i < ws.length; i++) ws[i].classList.toggle('on', ws[i] === el);
  }
  function stopEst() { if (estTimer) { clearInterval(estTimer); estTimer = null; } }

  function highlightAt(lineEl, charIndex) {
    var ws = lineEl.querySelectorAll('.rw'), pick = null;
    for (var i = 0; i < ws.length; i++) {
      var s = +ws[i].getAttribute('data-s');
      if (charIndex >= s) pick = ws[i]; else break;
    }
    setOn(lineEl, pick);
  }

  function estimate(lineEl, my) {
    var ws = lineEl.querySelectorAll('.rw');
    if (!ws.length) return;
    var wts = [], total = 0, en = chap.lines[state.line].en;
    for (var i = 0; i < ws.length; i++) {
      var w = ws[i].textContent;
      var wt = 0.185 + 0.0205 * Math.min(14, w.length);
      var after = en.substr(+ws[i].getAttribute('data-e'), 3);
      if (/[,;:]/.test(after)) wt += 0.13;
      if (/[.!?]/.test(after)) wt += 0.24;
      wts.push(wt); total += wt;
    }
    var t0 = Date.now();
    estTimer = setInterval(function () {
      if (my !== token) { stopEst(); return; }
      var t = (Date.now() - t0) / 1000 * state.rate;
      var acc = 0, idx = ws.length - 1;
      for (var k = 0; k < wts.length; k++) { acc += wts[k]; if (t < acc) { idx = k; break; } }
      setOn(lineEl, ws[idx]);
    }, 70);
  }

  function stopSpeech() {
    token++;
    stopEst();
    if (synth) { try { synth.cancel(); } catch (e) {} }
    playing = false;
    clearAllHL();
    paintPlay();
  }

  function speakLine(i) {
    if (!synth) { toast('이 브라우저에서는 듣기가 안 돼요. 읽기로 해 볼까요?'); return; }
    if (!chap || i < 0 || i >= chap.lines.length) return;
    var wasPlaying = playing;
    stopSpeech();
    var my = token;               /* stopSpeech가 token을 올렸으므로 이 값이 이번 재생의 표식 */
    var lineEl = page.querySelector('.rl[data-line="' + i + '"]');
    if (!lineEl) return;
    markNow(i);
    var u = new SpeechSynthesisUtterance(chap.lines[i].en);
    u.lang = 'en-US'; u.rate = state.rate; u.pitch = 1;
    if (voice) { try { u.voice = voice; } catch (e) {} }
    var gotBoundary = false;
    u.onstart = function () { if (my !== token) return; if (!gotBoundary) estimate(lineEl, my); };
    u.onboundary = function (ev) {
      if (my !== token) return;
      if (ev && (ev.name === 'word' || typeof ev.charIndex === 'number')) {
        gotBoundary = true; stopEst();
        highlightAt(lineEl, ev.charIndex || 0);
      }
    };
    u.onend = function () {
      if (my !== token) return;
      stopEst();
      var nx = i + 1;
      if (nx >= chap.lines.length) clearHL(lineEl);
      if (nx < chap.lines.length) {
        var wait = /[.!?]['"]?$/.test(chap.lines[i].en) ? 430 : 240;
        var myNow = token;
        setTimeout(function () { if (myNow === token) speakLine(nx); }, wait);
      } else {
        playing = false; paintPlay();
        var end = page.querySelector('.rdr-note');
        if (end && end.scrollIntoView) { try { end.scrollIntoView({ behavior: 'smooth', block: 'end' }); } catch (e) {} }
      }
    };
    u.onerror = function (e) {
      if (my !== token) return;
      stopEst(); clearHL(lineEl); playing = false; paintPlay();
      var err = e && e.error;
      if (err === 'not-allowed' || err === 'interrupted') return;
      toast('소리를 재생하지 못했어요. 한 번 더 눌러 주세요');
    };
    playing = true; paintPlay();
    /* 안드로이드 크롬은 cancel 직후 speak 를 바로 하면 첫 줄을 건너뛰기도 해서 아주 짧게 쉰다 */
    function fire() {
      if (my !== token) return;
      try { synth.speak(u); } catch (e) { playing = false; paintPlay(); toast('소리를 재생하지 못했어요'); }
    }
    if (wasPlaying) setTimeout(fire, 70); else fire();
  }

  function togglePlay() {
    if (!ready()) return;
    if (playing) { stopSpeech(); return; }
    if (state.mode !== 'listen') { state.mode = 'listen'; store.mode = 'listen'; save(); paintTools(); }
    speakLine(state.line);
  }

  function speakWord(w) {
    if (!synth) return;
    stopSpeech();
    var u = new SpeechSynthesisUtterance(w);
    u.lang = 'en-US'; u.rate = 0.9;
    if (voice) { try { u.voice = voice; } catch (e) {} }
    try { synth.speak(u); } catch (e) {}
  }

  /* ---------- 단어 카드 ---------- */
  var wordNow = '';
  function showWord(el) {
    if (!wordEl) return;
    var raw = el.getAttribute('data-w') || el.textContent;
    wordNow = raw;
    var m = lookup(raw);
    wordEl.querySelector('.we').textContent = raw;
    wordEl.querySelector('.wk').textContent = m || '아직 사전에 없는 단어예요';
    wordEl.querySelector('.ws').textContent = m ? '발음을 들으려면 [🔊 발음]을 눌러요' : (lookupBase(raw) || '발음만 들을 수 있어요');
    wordEl.classList.add('show');
    wordEl.setAttribute('aria-hidden', 'false');
    speakWord(raw);
  }
  function lookupBase(raw) {
    var w = String(raw || '').toLowerCase();
    if (IRR[w] && DICT[IRR[w]]) return '기본형: ' + IRR[w] + ' — ' + DICT[IRR[w]];
    return '';
  }
  function hideWord() {
    if (!wordEl) return;
    wordEl.classList.remove('show');
    wordEl.setAttribute('aria-hidden', 'true');
  }

  /* ---------- 안내 ---------- */
  var toastT = null;
  function toast(msg) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* ---------- 연결 ---------- */
  function bind() {
    if (!ready()) return;

    rdr.addEventListener('click', function (e) {
      var t = e.target;
      if (t === rdr) { closeReader(); return; }
    });
    $('rdrClose').addEventListener('click', closeReader);

    $('rdrBookbar').addEventListener('click', function (e) {
      var b = closest(e.target, '[data-rbook]');
      if (b) switchBook(b.getAttribute('data-rbook'));
    });
    $('rdrChapbar').addEventListener('click', function (e) {
      var b = closest(e.target, '[data-rchap]');
      if (b) switchChap(b.getAttribute('data-rchap'));
    });

    page.addEventListener('click', function (e) {
      var w = closest(e.target, '.rw');
      if (w) { showWord(w); return; }
      hideWord();
    });

    var modes = rdr.querySelectorAll('.rdr-modes button[data-rmode]');
    for (var i = 0; i < modes.length; i++) {
      modes[i].addEventListener('click', function () {
        var m = this.getAttribute('data-rmode');
        if (m === 'tr') { toggleTr(); return; }
        state.mode = m; store.mode = m; save();
        paintTools();
        if (m === 'listen' && !playing) speakLine(state.line);
        if (m === 'read' && playing) stopSpeech();
      });
    }
    var sp = rdr.querySelectorAll('.rdr-speed button');
    for (var j = 0; j < sp.length; j++) {
      sp[j].addEventListener('click', function () {
        state.rate = parseFloat(this.getAttribute('data-rate')) || 0.95;
        store.rate = state.rate; save();
        paintTools();
        if (playing) speakLine(state.line);
      });
    }
    $('rdrPlay').addEventListener('click', togglePlay);
    $('rdrPrev').addEventListener('click', function () {
      var ix = indexOfChap();
      if (ix > 0) { switchChap(cur.chapters[ix - 1].id); }
    });
    $('rdrNext').addEventListener('click', function () {
      var ix = indexOfChap();
      if (ix < cur.chapters.length - 1) { switchChap(cur.chapters[ix + 1].id); }
    });
    $('rdrDone').addEventListener('click', function () {
      if (!cur || !chap) return;
      var first = !isDone(cur.id, chap.id);
      markDone(cur.id, chap.id);
      paintChapbar(); paintTools();
      if (first) {
        var d = doneCount(cur);
        var all = d === cur.chapters.length;
        toast(all ? '🌟 ' + cur.title + ' 다 읽었어요! 최고예요' : '✅ ' + (chap.no || '') + ' 완료! ' + cur.title + ' ' + d + '/' + cur.chapters.length + '장');
      }
    });

    wordEl.querySelector('.say').addEventListener('click', function () { if (wordNow) speakWord(wordNow); });
    wordEl.querySelector('.line').addEventListener('click', function () {
      hideWord();
      if (!playing) speakLine(state.line);
    });
    wordEl.querySelector('.wx').addEventListener('click', hideWord);

    document.addEventListener('keydown', function (e) {
      if (!rdr.classList.contains('show')) return;
      if (e.key === 'Escape') { closeReader(); }
    });

    document.addEventListener('click', function (e) {
      var b = closest(e.target, '[data-read-book]');
      if (b) { e.preventDefault(); openBook(b.getAttribute('data-read-book')); }
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden && playing) stopSpeech();
    });
    window.addEventListener('pagehide', function () { if (playing) stopSpeech(); save(); });
  }

  function closest(el, sel) {
    while (el && el !== document) {
      if (el.nodeType === 1 && el.matches && el.matches(sel)) return el;
      el = el.parentNode;
    }
    return null;
  }

  function toggleTr() {
    if (!cur) return;
    store.tr = store.tr || {};
    var on = !(store.tr[cur.id] === 0);
    store.tr[cur.id] = on ? 0 : 1;
    save();
    paintTools();
  }

  window.ReadAloud = {
    mount: mount,
    open: openBook,
    matchBook: matchBook,
    books: D.books
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
