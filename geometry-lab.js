/* ============================================================
   geometry-lab.js — 도형 원리 연구소 본체
   ------------------------------------------------------------
   · 6개 실험실(무대) + 36문항 퀴즈 + 진행 저장 + StudyKey 연동
   · 학습 앱이므로 모든 수치는 계산으로 만든다 (손으로 찍은 값 없음)
   ============================================================ */
(function () {
  'use strict';
  var G = window.Geo;
  var E = G.E, T = G.T, clr = G.clear, dist = G.dist, norm = G.norm, angAt = G.angAt;
  var DEG = Math.PI / 180, PI = Math.PI;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function fmt(v, d) { return (Math.round(v * Math.pow(10, d || 1)) / Math.pow(10, d || 1)).toFixed(d || 1); }
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function poly(pts, attrs, parent) { return G.poly(pts, attrs, parent); }
  function line(a, b, attrs, parent) { return G.line(a, b, attrs, parent); }
  function sector(v, p1, p2, r, fill, parent) { return G.sector(v, p1, p2, r, fill, parent); }
  function bisPos(v, p1, p2, r) { return G.bisPos(v, p1, p2, r); }
  function dot(c, r, attrs, parent) { return G.dot(c, r, attrs, parent); }

  /* 드래그 (SVG 좌표로 변환해서 콜백) */
  /* 무대는 다시 그릴 때마다 자식이 새로 만들어지므로,
     끄는 동안의 move/up 은 사라지지 않는 window 에 붙인다. */
  function draggable(svg, handle, cb) {
    function local(e) {
      var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      var m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 };
      var p = pt.matrixTransform(m.inverse()); return { x: p.x, y: p.y };
    }
    handle.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      var id = e.pointerId;
      var move = function (ev) {
        if (ev.pointerId !== undefined && ev.pointerId !== id) return;
        ev.preventDefault();
        cb(local(ev), 'move');
      };
      var up = function (ev) {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
      };
      window.addEventListener('pointermove', move, { passive: false });
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
      cb(local(e), 'start');
    });
  }

  /* ============================================================
     ① 삼각형 내각의 합
     ============================================================ */
  var S1 = { P: [{ x: 72, y: 250 }, { x: 268, y: 250 }, { x: 170, y: 74 }], ext: false, tear: 0, anim: 0, phase: 0 };
  function s1Angles(P) {
    return [angAt(P[1], P[0], P[2]), angAt(P[0], P[1], P[2]), angAt(P[0], P[2], P[1])];
  }
  function s1Area(P) { return Math.abs((P[1].x - P[0].x) * (P[2].y - P[0].y) - (P[2].x - P[0].x) * (P[1].y - P[0].y)) / 2; }
  function s1Valid(P) {
    var A = s1Angles(P);
    if (Math.min.apply(null, A) < 14) return false;
    if (s1Area(P) < 3200) return false;
    for (var i = 0; i < 3; i++) if (P[i].x < 20 || P[i].x > 320 || P[i].y < 26 || P[i].y > 280) return false;
    return true;
  }
  function s1Wedges(P) {
    return [0, 1, 2].map(function (i) {
      var v = P[i], p1 = P[(i + 1) % 3], p2 = P[(i + 2) % 3];
      var a1 = Math.atan2(p1.y - v.y, p1.x - v.x), a2 = Math.atan2(p2.y - v.y, p2.x - v.x);
      var d = a2 - a1; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI;
      if (d < 0) { a1 += d; d = -d; }
      var r = Math.min(36, 0.3 * Math.min(dist(v, p1), dist(v, p2)));
      return { v: v, a1: a1, span: d, r: r };
    });
  }
  function s1Draw() {
    var svg = $('#s1'); if (!svg) return;
    clr(svg);
    var g = E('g', {}, svg);
    var P = S1.P, A = s1Angles(P);
    var cols = ['#FF8FB0', '#7FB2FF', '#FFC46B'];
    var fills = ['#FFC2D6', '#C2D9FF', '#FFDD9E'];
    var t = ease(S1.tear);
    var W = 340;
    // 삼각형 본체
    poly(P, { fill: S1.tear > 0.02 ? '#F6F7FD' : '#F4F7FF', stroke: '#3D6BFF', w: 2.6 }, g);
    // 변 이름
    var names = ['A', 'B', 'C'];
    P.forEach(function (p, i) {
      var c = { x: (P[0].x + P[1].x + P[2].x) / 3, y: (P[0].y + P[1].y + P[2].y) / 3 };
      var outward = norm({ x: p.x - c.x, y: p.y - c.y });
      T(p.x + outward.x * 20, p.y + outward.y * 20, names[i], 'lbl sm', g);
    });
    if (S1.tear <= 0.02) {
      var wedges = s1Wedges(P);
      wedges.forEach(function (w, i) {
        sector(w.v, P[(i + 1) % 3], P[(i + 2) % 3], w.r, fills[i], g);
        var bp = bisPos(w.v, P[(i + 1) % 3], P[(i + 2) % 3], w.r + 15);
        T(bp.x, bp.y + 4, fmt(A[i], 1) + '°', 'lbl', g);
      });
    } else {
      // 떼어 붙이기 애니메이션
      var wedges2 = s1Wedges(P);
      var cum = PI, ax = { x: 170, y: 258 }, R = 62;
      wedges2.forEach(function (w, i) {
        var tgStart = cum; cum += w.span;
        var delta = tgStart - w.a1; while (delta > PI) delta -= 2 * PI; while (delta < -PI) delta += 2 * PI;
        var apex = { x: w.v.x + (ax.x - w.v.x) * t, y: w.v.y + (ax.y - w.v.y) * t };
        var a1 = w.a1 + delta * t;
        var rr = w.r + (R - w.r) * t;
        var pts = [{ x: apex.x, y: apex.y }];
        for (var k = 0; k <= 22; k++) {
          var aa = a1 + w.span * k / 22;
          pts.push({ x: apex.x + rr * Math.cos(aa), y: apex.y + rr * Math.sin(aa) });
        }
        poly(pts, { fill: fills[i], stroke: cols[i], w: 1.8 }, g);
        if (t > 0.92) {
          var midA = a1 + w.span / 2;
          var lp = { x: apex.x + Math.cos(midA) * (rr * 0.62), y: apex.y + Math.sin(midA) * (rr * 0.62) };
          T(lp.x, lp.y + 4, fmt(A[i], 0) + '°', 'lbl', g);
        }
      });
      if (t > 0.55) {
        var op = (t - 0.55) / 0.45;
        E('line', { x1: ax.x - 90, y1: ax.y, x2: ax.x + 90, y2: ax.y, stroke: '#3D6BFF', 'stroke-width': 2, 'stroke-dasharray': '7 6', opacity: op }, g);
        T(ax.x, ax.y + 26, '일직선 = 180°', 'lbl', g);
      }
    }
    // 외각
    if (S1.ext) {
      var u = norm({ x: P[2].x - P[1].x, y: P[2].y - P[1].y });
      var X = { x: P[2].x + u.x * 88, y: P[2].y + u.y * 88 };
      line(P[2], X, { stroke: '#3D6BFF', w: 2.2, dash: '7 5' }, g);
      sector(P[2], P[0], X, 34, '#C9F5E2', g);
      var epos = bisPos(P[2], P[0], X, 50);
      T(epos.x, epos.y + 4, fmt(180 - A[2], 1) + '°', 'lbl', g);
      T((P[2].x + X.x) / 2, P[2].y + 18, '외각 = A + B', 'lbl sm', g);
    }
    // 꼭짓점 손잡이
    if (S1.tear <= 0.02) {
      P.forEach(function (p, i) {
        var h = E('circle', { cx: p.x, cy: p.y, r: 20, class: 'hit' }, g);
        var c = E('circle', { cx: p.x, cy: p.y, r: 9, class: 'handle' }, g);
        draggable(svg, h, function (pt) {
          if (S1.ext) return;
          var cand = P.map(function (q) { return { x: q.x, y: q.y }; });
          cand[i] = { x: clamp(pt.x, 20, 320), y: clamp(pt.y, 26, 280) };
          if (s1Valid(cand)) { S1.P = cand; s1Draw(); s1Badge(); }
        });
        draggable(svg, c, function (pt) {
          if (S1.ext) return;
          var cand = P.map(function (q) { return { x: q.x, y: q.y }; });
          cand[i] = { x: clamp(pt.x, 20, 320), y: clamp(pt.y, 26, 280) };
          if (s1Valid(cand)) { S1.P = cand; s1Draw(); s1Badge(); }
        });
      });
    }
  }
  function s1Badge() {
    var A = s1Angles(S1.P);
    $('#s1a').textContent = fmt(A[0], 1) + '°';
    $('#s1b').textContent = fmt(A[1], 1) + '°';
    $('#s1c').textContent = fmt(A[2], 1) + '°';
    $('#s1sum').textContent = fmt(A[0] + A[1] + A[2], 1) + '°';
  }
  function s1TearRun() {
    if (S1.anim) return;
    S1.anim = 1; S1.phase = 1;
    var t0 = performance.now();
    $('#s1cap').textContent = '세 각을 떼어 한 점에 모으는 중…';
    function tick(now) {
      var el = now - t0;
      if (S1.phase === 1) {
        S1.tear = Math.min(1, el / 800);
        if (el >= 800) {
          S1.phase = 2; t0 = now;
          $('#s1cap').textContent = '세 각을 한 점에 모았더니 → 일직선 180°! 세 각의 합이 딱 180°예요.';
        }
      } else if (S1.phase === 2) {
        if (el >= 1500) { S1.phase = 3; t0 = now; }
      } else {
        S1.tear = Math.max(0, 1 - el / 600);
        if (el >= 600) {
          S1.tear = 0; S1.anim = 0; s1Draw();
          $('#s1cap').textContent = '모양을 바꿔도 세 각의 합은 180°! 다시 눌러 확인해 보세요.';
          return;
        }
      }
      s1Draw();
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  function s1Init() {
    s1Draw(); s1Badge();
    $('#s1tear').addEventListener('click', s1TearRun);
    $('#s1ext').addEventListener('click', function () {
      S1.ext = !S1.ext; this.classList.toggle('on', S1.ext); s1Draw();
      $('#s1cap').textContent = S1.ext
        ? '한 변을 늘여 외각을 봐요. 외각 = 이웃하지 않은 두 내각의 합!'
        : '꼭짓점 3개를 움직여 보세요.';
    });
    $('#s1reset').addEventListener('click', function () {
      S1.P = [{ x: 72, y: 250 }, { x: 268, y: 250 }, { x: 170, y: 74 }];
      S1.ext = false; $('#s1ext').classList.remove('on');
      s1Draw(); s1Badge(); $('#s1cap').textContent = '꼭짓점 3개를 움직여 보세요.';
    });
  }

  /* ============================================================
     ② 이등변삼각형 & 합동
     ============================================================ */
  var S2 = { apex: 92, half: 84, alt: false, fold: 1, anim: 0, phase: 0 };
  function s2Draw() {
    var svg = $('#s2'); if (!svg) return;
    clr(svg);
    var g = E('g', {}, svg);
    var A = { x: 170, y: S2.apex }, B = { x: 170 - S2.half, y: 252 }, C = { x: 170 + S2.half, y: 252 };
    var M = { x: 170, y: 252 };
    var apexA = angAt(B, A, C), baseA = angAt(A, B, C);
    poly([A, B, C], { fill: '#FFF6FA', stroke: '#E0477F', w: 2.6 }, g);
    G.tick(A, B, 1, '#E0477F', g); G.tick(A, C, 1, '#E0477F', g);
    var rB = Math.min(32, 0.3 * Math.min(dist(B, A), dist(B, C)));
    sector(B, A, C, rB, '#FFD9E4', g);
    sector(C, A, B, rB, '#FFD9E4', g);
    sector(A, B, C, Math.min(30, 0.3 * Math.min(dist(A, B), dist(A, C))), '#FFE9C4', g);
    T(bisPos(B, A, C, rB + 16).x, bisPos(B, A, C, rB + 16).y + 4, fmt(baseA, 1) + '°', 'lbl', g);
    T(bisPos(C, A, B, rB + 16).x, bisPos(C, A, B, rB + 16).y + 4, fmt(baseA, 1) + '°', 'lbl', g);
    T(bisPos(A, B, C, 44).x, bisPos(A, B, C, 44).y + 4, fmt(apexA, 1) + '°', 'lbl', g);
    if (S2.alt) {
      line(A, M, { stroke: '#7D6BFF', w: 2.2, dash: '7 5' }, g);
      G.rightMark(M, C, A, 11, g, '#7D6BFF');
      T(M.x + 6, M.y - 22, '수선', 'lbl sm', g, 'start');
    }
    // 반 접기
    if (S2.fold < 0.999) {
      var s = S2.fold;
      var f = function (p) { return { x: 170 + s * (p.x - 170), y: p.y }; };
      var tri = [f(A), f(B), f(M)];
      poly(tri, { fill: 'rgba(116,72,224,.4)', stroke: '#7448E0', w: 2.4 }, g);
      if (s < -0.94) T(170, 276, '두 밑각이 정확히 포개졌어요!', 'lbl', g);
    }
    // 손잡이
    var hA = E('circle', { cx: A.x, cy: A.y, r: 22, class: 'hit' }, g);
    var cA = E('circle', { cx: A.x, cy: A.y, r: 10, class: 'handle' }, g);
    draggable(svg, hA, function (pt) { S2.apex = clamp(pt.y, 70, 215); s2Draw(); s2Badge(); });
    draggable(svg, cA, function (pt) { S2.apex = clamp(pt.y, 70, 215); s2Draw(); s2Badge(); });
    var hB = E('circle', { cx: B.x, cy: B.y, r: 20, class: 'hit' }, g);
    var cB = E('circle', { cx: B.x, cy: B.y, r: 9, class: 'handle' }, g);
    draggable(svg, hB, function (pt) { S2.half = clamp(170 - pt.x, 55, 128); s2Draw(); s2Badge(); });
    draggable(svg, cB, function (pt) { S2.half = clamp(170 - pt.x, 55, 128); s2Draw(); s2Badge(); });
    var hC = E('circle', { cx: C.x, cy: C.y, r: 20, class: 'hit' }, g);
    var cC = E('circle', { cx: C.x, cy: C.y, r: 9, class: 'handle' }, g);
    draggable(svg, hC, function (pt) { S2.half = clamp(pt.x - 170, 55, 128); s2Draw(); s2Badge(); });
    draggable(svg, cC, function (pt) { S2.half = clamp(pt.x - 170, 55, 128); s2Draw(); s2Badge(); });
  }
  function s2Badge() {
    var A = { x: 170, y: S2.apex }, B = { x: 170 - S2.half, y: 252 }, C = { x: 170 + S2.half, y: 252 };
    var apexA = angAt(B, A, C), baseA = angAt(A, B, C);
    $('#s2apex').textContent = fmt(apexA, 1) + '°';
    $('#s2b1').textContent = fmt(baseA, 1) + '°';
    $('#s2b2').textContent = fmt(baseA, 1) + '°';
  }
  function s2FoldRun() {
    if (S2.anim) return;
    S2.anim = 1; S2.phase = 1;
    var t0 = performance.now();
    $('#s2cap').textContent = '왼쪽 반을 접어 볼게요…';
    function tick(now) {
      var el = now - t0;
      if (S2.phase === 1) {
        S2.fold = 1 - 2 * Math.min(1, el / 800);
        if (el >= 800) {
          S2.phase = 2; t0 = now;
          $('#s2cap').textContent = '왼쪽 반을 접었더니 오른쪽 반과 정확히 겹쳐요 → 두 밑각이 같아요!';
        }
      } else if (S2.phase === 2) {
        if (el >= 1400) { S2.phase = 3; t0 = now; }
      } else {
        S2.fold = -1 + 2 * Math.min(1, el / 550);
        if (el >= 550) {
          S2.fold = 1; S2.anim = 0; s2Draw();
          $('#s2cap').textContent = '접으면 두 밑각이 정확히 포개져요 → 그래서 두 밑각은 언제나 같아요.';
          return;
        }
      }
      s2Draw();
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* --- 합동 무대 --- */
  var S2C = { cond: 'SSS', slide: 0, anim: 0 };
  function s2cGeom() {
    var bc = 150, ab = 100, ca = 112;
    var B = { x: 42, y: 176 }, C = { x: 42 + bc, y: 176 };
    var foot = (ab * ab - ca * ca + bc * bc) / (2 * bc);
    var A = { x: B.x + foot, y: 176 - Math.sqrt(ab * ab - foot * foot) };
    return { A: A, B: B, C: C, ab: ab, bc: bc, ca: ca };
  }
  function s2cDraw() {
    var svg = $('#s2c'); if (!svg) return;
    clr(svg);
    var g = E('g', {}, svg);
    var t = s2cGeom(), cond = S2C.cond, sl = ease(S2C.slide);
    var off = { x: 22 * (1 - sl), y: 16 * (1 - sl) };
    var shift = function (p) { return { x: p.x + off.x, y: p.y + off.y }; };
    var A2 = shift(t.A), B2 = shift(t.B), C2 = shift(t.C);
    poly([A2, B2, C2], { fill: 'rgba(61,107,255,.07)', stroke: '#3D6BFF', w: 2.2, cls: 'shape' }, g);
    E('polygon', { points: [A2, B2, C2].map(function (p) { return p.x + ',' + p.y; }).join(' '), fill: 'none', stroke: '#3D6BFF', 'stroke-width': 2.2, 'stroke-dasharray': '8 6' }, g);
    poly([t.A, t.B, t.C], { fill: '#FFF3F8', stroke: '#E0477F', w: 2.6 }, g);
    if (cond === 'SSS') {
      G.tick(t.A, t.B, 1, '#E0477F', g); G.tick(t.B, t.C, 2, '#E0477F', g); G.tick(t.C, t.A, 3, '#E0477F', g);
    } else if (cond === 'SAS') {
      G.tick(t.A, t.B, 1, '#E0477F', g); G.tick(t.B, t.C, 2, '#E0477F', g);
      sector(t.B, t.A, t.C, 26, '#FFD9E4', g);
      E('path', { d: G.arcBetween(t.B, t.A, t.C, 33), fill: 'none', stroke: '#E0477F', 'stroke-width': 2 }, g);
    } else {
      G.tick(t.B, t.C, 1, '#E0477F', g);
      sector(t.B, t.A, t.C, 26, '#FFD9E4', g); sector(t.C, t.A, t.B, 26, '#FFD9E4', g);
      E('path', { d: G.arcBetween(t.B, t.A, t.C, 33), fill: 'none', stroke: '#E0477F', 'stroke-width': 2 }, g);
      E('path', { d: G.arcBetween(t.C, t.A, t.B, 33), fill: 'none', stroke: '#E0477F', 'stroke-width': 2 }, g);
    }
    T(170, 208, sl > 0.98 ? '완전히 겹쳤어요! 모양과 크기가 똑같아요' : '표시한 부분이 같으면 → 겹쳐 보세요', 'lbl sm', g);
    T(30, 24, S2C.cond + ' 조건', 'lbl', g, 'start');
  }
  function s2cCaption() {
    var c = S2C.cond;
    var map = {
      SSS: '세 변의 길이가 같으면 삼각형은 하나로 정해져요. 각을 하나도 몰라도 돼요.',
      SAS: '두 변과 그 사이의 끼인각이 같으면 하나로 정해져요.',
      ASA: '한 변의 양 끝 두 각이 같으면 하나로 정해져요.'
    };
    $('#s2ccap').textContent = map[c];
  }
  function s2cSlideRun() {
    if (S2C.anim) return;
    S2C.anim = 1;
    var t0 = performance.now();
    function tick(now) {
      var k = Math.min(1, (now - t0) / 700);
      S2C.slide = k;
      s2cDraw();
      if (k >= 1) { S2C.anim = 0; return; }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  function s2Init() {
    s2Draw(); s2Badge(); s2cDraw(); s2cCaption();
    $('#s2alt').addEventListener('click', function () {
      S2.alt = !S2.alt; this.classList.toggle('on', S2.alt); s2Draw();
    });
    $('#s2fold').addEventListener('click', s2FoldRun);
    $('#s2reset').addEventListener('click', function () {
      S2.apex = 92; S2.half = 84; S2.alt = false; $('#s2alt').classList.remove('on');
      s2Draw(); s2Badge(); $('#s2cap').textContent = '꼭짓점을 위아래로 끌어 보세요. 밑각 두 개는 언제나 똑같아요.';
    });
    $$('#lab-2 [data-cong]').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('#lab-2 [data-cong]').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        S2C.cond = b.getAttribute('data-cong'); S2C.slide = 0;
        s2cDraw(); s2cCaption();
      });
    });
    $('#s2slide').addEventListener('click', function () { S2C.slide = 0; s2cDraw(); s2cSlideRun(); });
  }

  /* ============================================================
     ③ 외심 · 내심
     ============================================================ */
  var S3 = { P: [{ x: 170, y: 52 }, { x: 54, y: 252 }, { x: 288, y: 252 }], circ: true, inc: false };
  function s3Valid(P) {
    var A = [angAt(P[1], P[0], P[2]), angAt(P[0], P[1], P[2]), angAt(P[0], P[2], P[1])];
    if (Math.min.apply(null, A) < 16) return false;
    var area = Math.abs((P[1].x - P[0].x) * (P[2].y - P[0].y) - (P[2].x - P[0].x) * (P[1].y - P[0].y)) / 2;
    if (area < 5000) return false;
    for (var i = 0; i < 3; i++) if (P[i].x < 22 || P[i].x > 318 || P[i].y < 24 || P[i].y > 282) return false;
    return true;
  }
  function s3Draw() {
    var svg = $('#s3'); if (!svg) return;
    clr(svg);
    var g = E('g', {}, svg);
    var P = S3.P;
    poly(P, { fill: '#F0FBF6', stroke: '#0E9E71', w: 2.6 }, g);
    var cc = G.circum(P[0], P[1], P[2]);
    var inc = G.incenter(P[0], P[1], P[2]);
    var midAll = [[P[0], P[1]], [P[1], P[2]], [P[2], P[0]]];
    if (S3.circ) {
      G.circle(cc, cc.r, { stroke: '#9B6BFF', w: 2, dash: '6 5' }, g);
      midAll.forEach(function (m) {
        var mp = { x: (m[0].x + m[1].x) / 2, y: (m[0].y + m[1].y) / 2 };
        var u = norm({ x: m[1].x - m[0].x, y: m[1].y - m[0].y });
        line({ x: mp.x - u.y * 14, y: mp.y + u.x * 14 }, { x: mp.x + u.y * 14, y: mp.y - u.x * 14 }, { stroke: '#B7A8FF', w: 2, dash: '4 4' }, g);
      });
      dot(cc, 4.4, { fill: '#7448E0' }, g);
      T(cc.x, cc.y - 10, '외심', 'lbl', g);
      line(cc, P[0], { stroke: '#7448E0', w: 1.6, dash: '4 4' }, g);
    }
    if (S3.inc) {
      G.circle(inc, inc.r, { stroke: '#E4820A', w: 2, dash: '6 5' }, g);
      P.forEach(function (v) { line(v, inc, { stroke: '#F3B96A', w: 1.8, dash: '4 4' }, g); });
      dot(inc, 4.4, { fill: '#E4820A' }, g);
      T(inc.x, inc.y - 10, '내심', 'lbl', g);
      midAll.forEach(function (m) {
        var f = G.footOnLine(inc, m[0], m[1]);
        var rr = G.rightMark(f, m[0], inc, 8, g, '#E4820A');
      });
    }
    // 손잡이
    P.forEach(function (p, i) {
      var h = E('circle', { cx: p.x, cy: p.y, r: 22, class: 'hit' }, g);
      var c = E('circle', { cx: p.x, cy: p.y, r: 9.5, class: 'handle' }, g);
      function mv(pt) {
        var cand = P.map(function (q) { return { x: q.x, y: q.y }; });
        cand[i] = { x: clamp(pt.x, 22, 318), y: clamp(pt.y, 24, 282) };
        if (s3Valid(cand)) { S3.P = cand; s3Draw(); s3Badge(); }
      }
      draggable(svg, h, mv); draggable(svg, c, mv);
    });
  }
  function s3Badge() {
    var P = S3.P, cc = G.circum(P[0], P[1], P[2]), inc = G.incenter(P[0], P[1], P[2]);
    var A = [angAt(P[1], P[0], P[2]), angAt(P[0], P[1], P[2]), angAt(P[0], P[2], P[1])];
    var mx = Math.max.apply(null, A);
    var kind = mx > 90.7 ? '둔각삼각형' : (mx < 89.3 ? '예각삼각형' : '직각삼각형');
    $('#s3type').textContent = kind;
    $('#s3circ').textContent = '외접원 r = ' + fmt(cc.r / 20, 1) + 'cm';
    $('#s3in').textContent = '내접원 r = ' + fmt(inc.r / 20, 1) + 'cm';
    var outside = false;
    // 외심이 삼각형 밖인지: 무게중심 방향으로 판정
    var cen = { x: (P[0].x + P[1].x + P[2].x) / 3, y: (P[0].y + P[1].y + P[2].y) / 3 };
    var i0 = insideTri(cc, P);
    $('#s3cap').textContent = !S3.circ ? '내심을 켜 보세요: 세 변에 똑같이 닿는 원의 중심이에요.'
      : (i0 ? '외심이 삼각형 안에 있어요. 세 꼭짓점까지 거리가 모두 같아요.'
        : '외심이 삼각형 밖으로 나갔어요! 둔각일 때는 외접원 중심이 밖에 있어요.');
  }
  function insideTri(p, T3) {
    var s = 0;
    for (var i = 0; i < 3; i++) {
      var a = T3[i], b = T3[(i + 1) % 3];
      var cr = (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
      if (i === 0) s = cr > 0 ? 1 : -1;
      else if ((cr > 0 ? 1 : -1) !== s) return false;
    }
    return true;
  }
  function s3Init() {
    s3Draw(); s3Badge();
    $('#s3cbtn').addEventListener('click', function () {
      S3.circ = !S3.circ; this.classList.toggle('on', S3.circ); s3Draw(); s3Badge();
    });
    $('#s3ibtn').addEventListener('click', function () {
      S3.inc = !S3.inc; this.classList.toggle('on', S3.inc);
      $('#s3in').hidden = !S3.inc; s3Draw(); s3Badge();
    });
    $('#s3ac').addEventListener('click', function () {
      S3.P = [{ x: 170, y: 52 }, { x: 54, y: 252 }, { x: 288, y: 252 }]; s3Draw(); s3Badge();
    });
    $('#s3rt').addEventListener('click', function () {
      S3.P = [{ x: 68, y: 78 }, { x: 68, y: 254 }, { x: 300, y: 254 }]; s3Draw(); s3Badge();
    });
    $('#s3ob').addEventListener('click', function () {
      S3.P = [{ x: 170, y: 196 }, { x: 36, y: 258 }, { x: 304, y: 258 }]; s3Draw(); s3Badge();
    });
  }

  /* ============================================================
     ④ 피타고라스 & 닮음
     ============================================================ */
  var S4 = { a: 3, b: 4, mode: 'pyth', k: 2, fill: 0, anim: 0 };
  function s4Draw() {
    var svg = $('#s4'); if (!svg) return;
    clr(svg);
    var g = E('g', {}, svg);
    if (S4.mode === 'sim') return s4DrawSim(g);
    var a = S4.a, b = S4.b, c = Math.hypot(a, b);
    var C = { x: 0, y: 0 }, B = { x: a, y: 0 }, A = { x: 0, y: b };
    // 정사각형 꼭짓점
    var sA = [C, B, { x: a, y: -a }, { x: 0, y: -a }];
    var sB = [C, A, { x: -b, y: b }, { x: -b, y: 0 }];
    var n = { x: b / c, y: a / c };
    var sC = [A, B, { x: B.x + n.x * c, y: B.y + n.y * c }, { x: A.x + n.x * c, y: A.y + n.y * c }];
    var all = sA.concat(sB, sC);
    var f = G.fitter(all, 360, 255, 18);
    var M = function (p) { return f.map(p); };
    var msA = sA.map(M), msB = sB.map(M), msC = sC.map(M), mC = M(C), mB = M(B), mA = M(A);
    poly(msA, { fill: '#FFE3BF', stroke: '#E4820A', w: 2 }, g);
    poly(msB, { fill: '#D6E6FF', stroke: '#3D6BFF', w: 2 }, g);
    poly(msC, { fill: '#D7F5E7', stroke: '#0E9E71', w: 2 }, g);
    // 1cm 격자
    function grid(origin, e1, e2, size, color) {
      for (var i = 1; i < size; i++) {
        var p1 = { x: origin.x + e1.x * i, y: origin.y + e1.y * i };
        var p2 = { x: p1.x + e2.x * size, y: p1.y + e2.y * size };
        line(M(p1), M(p2), { stroke: color, w: 0.8 }, g);
        var q1 = { x: origin.x + e2.x * i, y: origin.y + e2.y * i };
        var q2 = { x: q1.x + e1.x * size, y: q1.y + e1.y * size };
        line(M(q1), M(q2), { stroke: color, w: 0.8 }, g);
      }
    }
    grid(C, { x: 1, y: 0 }, { x: 0, y: -1 }, a, 'rgba(228,130,10,.35)');
    grid(C, { x: 0, y: 1 }, { x: -1, y: 0 }, b, 'rgba(61,107,255,.28)');
    grid(A, { x: (B.x - A.x) / c, y: (B.y - A.y) / c }, n, c, 'rgba(14,158,113,.28)');
    poly([mA, mB, mC], { fill: '#FFFFFF', stroke: '#E4820A', w: 2.6 }, g);
    G.rightMark(mC, mB, mA, 12, g, '#E4820A');
    T((msA[0].x + msA[2].x) / 2, (msA[0].y + msA[2].y) / 2, 'a² = ' + (a * a), 'lbl', g);
    T((msB[2].x + msB[3].x) / 2, (msB[2].y + msB[3].y) / 2, 'b² = ' + (b * b), 'lbl', g);
    T((msC[2].x + msC[3].x) / 2, (msC[2].y + msC[3].y) / 2, 'c² = ' + (a * a + b * b), 'lbl', g);
    var cmid = { x: (mA.x + mB.x) / 2, y: (mA.y + mB.y) / 2 };
    var ccen = { x: (mA.x + mB.x + mC.x) / 3, y: (mA.y + mB.y + mC.y) / 3 };
    var cout = G.norm({ x: cmid.x - ccen.x, y: cmid.y - ccen.y });
    T(cmid.x + cout.x * 14, cmid.y + cout.y * 14, 'c', 'lbl', g);
    // 넓이 막대 비교
    var bx = 22, by = 338, H1 = 62;
    var unit = H1 / Math.max(a * a + b * b, 1);
    var hA = a * a * unit, hB = b * b * unit, hC = (a * a + b * b) * unit;
    var fillT = ease(S4.fill);
    var stTop = by - (hA + hB) * fillT;
    E('rect', { x: bx, y: stTop, width: 30, height: Math.max(0, hA * fillT), fill: '#FFC988', rx: 3 }, g);
    E('rect', { x: bx, y: stTop + hA * fillT, width: 30, height: Math.max(0, hB * fillT), fill: '#9CC0FF', rx: 3 }, g);
    E('rect', { x: bx + 52, y: by - hC * fillT, width: 30, height: hC * fillT, fill: '#96E3C4', rx: 4 }, g);
    if (fillT > 0.98) {
      T(bx + 15, by - hA - hB - 12, 'a²+b²', 'lbl sm', g);
      T(bx + 67, by - hC - 12, 'c²', 'lbl sm', g);
      T(bx + 100, by - hC / 2, '똑같아요!', 'lbl', g, 'start');
    }
    // 배지
    $('#s4a').textContent = a;
    $('#s4b').textContent = b;
    $('#s4l').textContent = (a * a) + ' + ' + (b * b) + ' = ' + (a * a + b * b);
    $('#s4c').textContent = (a * a + b * b);
  }
  function s4DrawSim(g) {
    var k = S4.k;
    var small = [{ x: 0, y: 0 }, { x: 30, y: 0 }, { x: 0, y: -40 }];
    var large = [{ x: 90, y: 0 }, { x: 90 + 30 * k, y: 0 }, { x: 90, y: -40 * k }];
    var f = G.fitter(small.concat(large), 360, 300, 26);
    var S = small.map(f.map), L = large.map(f.map);
    poly(S, { fill: '#FFF8EC', stroke: '#E4820A', w: 2.4 }, g);
    poly(L, { fill: '#FFE9D0', stroke: '#E4820A', w: 2.4 }, g);
    G.rightMark(S[0], S[1], S[2], 9, g, '#E4820A');
    G.rightMark(L[0], L[1], L[2], 9, g, '#E4820A');
    sector(S[1], S[0], S[2], 14, '#FFD9A8', g);
    sector(L[1], L[0], L[2], 14, '#FFD9A8', g);
    T((S[0].x + S[1].x) / 2, S[0].y + 15, '3', 'lbl sm', g);
    T(S[0].x - 8, (S[0].y + S[2].y) / 2, '4', 'lbl sm', g, 'end');
    T((L[0].x + L[1].x) / 2, L[0].y + 15, fmt(3 * k, 1), 'lbl sm', g);
    T(L[0].x - 8, (L[0].y + L[2].y) / 2, fmt(4 * k, 1), 'lbl sm', g, 'end');
    T(180, 318, '닮음비 1 : ' + fmt(k, 1) + '   ·   둘레 ' + fmt(k, 1) + '배   ·   넓이 ' + fmt(k * k, 1) + '배', 'lbl', g);
    $('#s4a').textContent = '3';
    $('#s4b').textContent = '4';
    $('#s4l').textContent = '닮음비 1 : ' + fmt(k, 1);
    $('#s4c').textContent = '넓이 ' + fmt(k * k, 1) + '배';
  }
  function s4FillRun() {
    if (S4.anim) return;
    S4.anim = 1;
    var t0 = performance.now();
    function tick(now) {
      var k = Math.min(1, (now - t0) / 1100);
      S4.fill = k; s4Draw();
      if (k >= 1) { S4.anim = 0; return; }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  function s4Set(a, b) {
    S4.a = clamp(a, 3, 12); S4.b = clamp(b, 3, 12);
    $('#s4ar').value = S4.a; $('#s4br').value = S4.b;
    S4.fill = 0; s4Draw();
    if (S4.mode === 'pyth') $('#s4cap').textContent = 'a² + b² = c² → ' + (S4.a * S4.a) + ' + ' + (S4.b * S4.b) + ' = ' + (S4.a * S4.a + S4.b * S4.b) + ', c = ' + (+(Math.hypot(S4.a, S4.b).toFixed(2))) + 'cm';
  }
  function s4Init() {
    s4Draw();
    $('#s4ar').addEventListener('input', function () { s4Set(+this.value, S4.b); });
    $('#s4br').addEventListener('input', function () { s4Set(S4.a, +this.value); });
    $$('#lab-4 [data-tri]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-tri').split(',');
        S4.mode = 'pyth';
        s4Set(+v[0], +v[1]);
        $('#s4cap').textContent = v[0] + ' : ' + v[1] + ' : ' + (+(Math.hypot(+v[0], +v[1]).toFixed(2))) + ' — 피타고라스 세 쌍이에요!';
      });
    });
    $('#s4fill').addEventListener('click', s4FillRun);
    $('#s4k').addEventListener('input', function () {
      S4.k = +this.value / 10;
      $('#s4kv').textContent = fmt(S4.k, 1);
      if (S4.mode === 'sim') s4Draw();
    });
    $('#s4sim').addEventListener('click', function () {
      S4.mode = S4.mode === 'sim' ? 'pyth' : 'sim';
      this.classList.toggle('on', S4.mode === 'sim');
      $('#s4kwrap').hidden = S4.mode !== 'sim';
      s4Draw();
      $('#s4cap').textContent = S4.mode === 'sim'
        ? '닮음비가 k배면 둘레도 k배, 넓이는 k²배!'
        : 'a·b 슬라이더를 움직여 보세요.';
    });
  }

  /* ============================================================
     ⑤ 원주각 & 접선
     ============================================================ */
  var S5 = { theta: 100, pAng: 270, mode: 'ang', d: 160 };
  function s5Draw() {
    var svg = $('#s5'); if (!svg) return;
    clr(svg);
    var g = E('g', {}, svg);
    var O = { x: 168, y: 158 }, R = 108;
    G.circle(O, R, { stroke: '#C4BFE8', w: 2.4 }, g);
    if (S5.mode === 'ang') {
      var th = S5.theta;
      var A = G.polar(O, R, 90 + th / 2), B = G.polar(O, R, 90 - th / 2), P = G.polar(O, R, S5.pAng);
      line(O, A, { stroke: '#7448E0', w: 2.2 }, g);
      line(O, B, { stroke: '#7448E0', w: 2.2 }, g);
      line(P, A, { stroke: '#3D6BFF', w: 2.2 }, g);
      line(P, B, { stroke: '#3D6BFF', w: 2.2 }, g);
      sector(O, A, B, 26, '#E4DAFF', g);
      sector(P, A, B, 30, '#D6E6FF', g);
      dot(O, 4, { fill: '#7448E0' }, g);
      T(O.x, O.y - 9, 'O', 'lbl', g);
      T(A.x, A.y - 10, 'A', 'lbl sm', g);
      T(B.x, B.y - 10, 'B', 'lbl sm', g);
      T(P.x, P.y + 18, 'P', 'lbl sm', g);
      var cpos = bisPos(O, A, B, 44), ipos = bisPos(P, A, B, 52);
      T(cpos.x, cpos.y + 4, fmt(th, 1) + '°', 'lbl', g);
      var inscribed = angAt(A, P, B);
      T(ipos.x, ipos.y + 4, fmt(inscribed, 1) + '°', 'lbl', g);
      // P 손잡이
      var h = E('circle', { cx: P.x, cy: P.y, r: 24, class: 'hit' }, g);
      var c = E('circle', { cx: P.x, cy: P.y, r: 11, class: 'handle' }, g);
      function mv(pt) {
        var v = { x: pt.x - O.x, y: pt.y - O.y };
        if (Math.hypot(v.x, v.y) < 8) return;
        S5.pAng = Math.atan2(-v.y, v.x) / DEG;
        s5Draw(); s5Badge();
      }
      draggable(svg, h, mv); draggable(svg, c, mv);
      $('#s5c').textContent = fmt(th, 1) + '°';
      $('#s5i').textContent = fmt(inscribed, 1) + '°';
      var da = Math.abs(((S5.pAng - 90) % 360 + 540) % 360 - 180);
      var onMinor = da < th / 2 + 0.001;
      $('#s5rel').textContent = onMinor ? '작은 호 위: 원주각 = 180° − 중심각÷2' : '원주각 = 중심각 ÷ 2';
      $('#s5rel').classList.toggle('ok', !onMinor);
      $('#s5cap').textContent = onMinor
        ? 'P가 작은 호 위에 있으면 원주각은 180° − 중심각/2 예요. 큰 호로 옮겨 보세요!'
        : 'P를 어디로 옮겨도 원주각은 중심각의 딱 절반!';
    } else {
      var d = S5.d, r = 108;
      O = { x: 96, y: 158 };
      var P5 = { x: O.x + d, y: O.y };
      var al = Math.acos(r / d) / DEG;
      var T1 = G.polar(O, r, al), T2 = G.polar(O, r, -al);
      line(P5, T1, { stroke: '#3D6BFF', w: 2.4 }, g);
      line(P5, T2, { stroke: '#3D6BFF', w: 2.4 }, g);
      line(O, P5, { stroke: '#7448E0', w: 1.8, dash: '5 4' }, g);
      line(O, T1, { stroke: '#7448E0', w: 2 }, g);
      line(O, T2, { stroke: '#7448E0', w: 2 }, g);
      G.rightMark(T1, O, P5, 11, g, '#7448E0');
      G.rightMark(T2, O, P5, 11, g, '#7448E0');
      dot(O, 4, { fill: '#7448E0' }, g); dot(P5, 4.5, { fill: '#3D6BFF' }, g);
      T(O.x, O.y - 9, 'O', 'lbl', g);
      T(P5.x + 10, P5.y + 4, 'P', 'lbl sm', g, 'start');
      T(T1.x + 8, T1.y - 8, 'T₁', 'lbl sm', g, 'start');
      T(T2.x + 8, T2.y + 14, 'T₂', 'lbl sm', g, 'start');
      var len = Math.sqrt(Math.max(d * d - r * r, 0));
      T((P5.x + T1.x) / 2 + 4, (P5.y + T1.y) / 2 - 8, 'a', 'lbl', g);
      T((P5.x + T2.x) / 2 + 4, (P5.y + T2.y) / 2 + 16, 'a', 'lbl', g);
      $('#s5c').textContent = '원 밖의 점 P';
      $('#s5i').textContent = '두 접선의 길이 같음';
      $('#s5rel').textContent = 'PT₁ = PT₂';
      $('#s5cap').textContent = '원 밖의 한 점에서 그은 두 접선의 길이는 언제나 같아요. 접점의 반지름은 접선과 수직!';
    }
  }
  function s5Badge() { /* s5Draw 안에서 갱신 */ }
  function s5Init() {
    s5Draw();
    $('#s5r').addEventListener('input', function () { S5.theta = +this.value; s5Draw(); });
    $('#s5pmove').addEventListener('click', function () {
      S5.pAng = 270; s5Draw();
    });
    $('#s5m1').addEventListener('click', function () {
      S5.mode = 'ang'; this.classList.add('on'); $('#s5m2').classList.remove('on');
      $('#s5dwrap').hidden = true; $('#s5r').parentNode.hidden = false; s5Draw();
    });
    $('#s5m2').addEventListener('click', function () {
      S5.mode = 'tan'; this.classList.add('on'); $('#s5m1').classList.remove('on');
      $('#s5dwrap').hidden = false; $('#s5r').parentNode.hidden = true; s5Draw();
    });
    $('#s5d').addEventListener('input', function () { S5.d = +this.value; s5Draw(); });
  }

  /* ============================================================
     ⑥ 입체도형 — 진짜로 접히는 전개도
     ============================================================ */
  var S6 = {
    solid: 'cuboid', t: 0, anim: 0,
    dims: { cuboid: { a: 3, b: 4, c: 5 }, cylinder: { r: 2, h: 5 }, cone: { r: 3, h: 4 } },
    pour: 0, pourAnim: 0
  };
  /* 카메라: t=0 이면 전개도를 정면에서(정사각형이 정사각형으로 보이게),
     t=1 이면 아이소메트릭 3D 로 부드럽게 돌아간다. */
  var CE = Math.asin(1 / Math.sqrt(3)); // 35.264°
  function camBasis(t) {
    var phi = (-90 + 135 * t) * DEG;
    var eps = (PI / 2) - (PI / 2 - CE) * t;
    var d = { x: Math.cos(eps) * Math.cos(phi), y: Math.cos(eps) * Math.sin(phi), z: Math.sin(eps) };
    var r = { x: -Math.sin(phi), y: Math.cos(phi), z: 0 };
    var u = { x: d.y * r.z - d.z * r.y, y: d.z * r.x - d.x * r.z, z: d.x * r.y - d.y * r.x };
    return { r: r, u: u, d: d };
  }
  function camMaker(pts, W, H, padX, padY, t) {
    var B = camBasis(t);
    var raw = function (p) {
      return { x: p[0] * B.r.x + p[1] * B.r.y + p[2] * B.r.z, y: -(p[0] * B.u.x + p[1] * B.u.y + p[2] * B.u.z) };
    };
    var pr = pts.map(raw);
    var minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
    pr.forEach(function (q) { if (q.x < minx) minx = q.x; if (q.x > maxx) maxx = q.x; if (q.y < miny) miny = q.y; if (q.y > maxy) maxy = q.y; });
    var sc = Math.min((W - 2 * padX) / Math.max(maxx - minx, 1e-6), (H - 2 * padY) / Math.max(maxy - miny, 1e-6));
    var ox = W / 2 - ((minx + maxx) / 2) * sc, oy = H / 2 - ((miny + maxy) / 2) * sc;
    var map = function (p) { var q = raw(p); return { x: q.x * sc + ox, y: q.y * sc + oy }; };
    map.B = B;
    return map;
  }
  function cuboidModel(a, b, c, t) {
    var th = t * Math.PI / 2, ct = Math.cos(th), st = Math.sin(th), c2 = Math.cos(2 * th), s2 = Math.sin(2 * th);
    var faces = [
      { n: 'base', p: [[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0]], fill: '#F5FAFF' },
      { n: 'back', p: [[0, b, 0], [a, b, 0], [a, b + c * ct, c * st], [0, b + c * ct, c * st]], fill: '#D8ECFF' },
      { n: 'front', p: [[0, 0, 0], [a, 0, 0], [a, -c * ct, c * st], [0, -c * ct, c * st]], fill: '#E9F5FF' },
      { n: 'right', p: [[a, 0, 0], [a, b, 0], [a + c * ct, b, c * st], [a + c * ct, 0, c * st]], fill: '#CFE7FF' },
      { n: 'left', p: [[0, 0, 0], [0, b, 0], [-c * ct, b, c * st], [-c * ct, 0, c * st]], fill: '#EDF7FF' },
      { n: 'top', p: [[0, b + c * ct, c * st], [a, b + c * ct, c * st], [a, b + c * ct + b * c2, c * st + b * s2], [0, b + c * ct + b * c2, c * st + b * s2]], fill: '#FFFFFF' }
    ];
    faces.forEach(function (f) { f.stroke = '#0F86C4'; f.w = 1.7; });
    return { faces: faces, caps: [] };
  }
  function cylinderModel(r, h, t) {
    var W = 2 * PI * r, N = 44, R = r / Math.max(t, 0.004);
    /* 옆면: 폭은 x, 높이는 y, 말리는 방향은 z  → t=0 이면 바닥에 펼친 직사각형 */
    var pt = function (u, v) { var phi = u / R; return [R * Math.sin(phi), v, R * Math.cos(phi) - R + r]; };
    var faces = [];
    for (var j = 0; j < N; j++) {
      var u0 = -W / 2 + W * j / N, u1 = -W / 2 + W * (j + 1) / N;
      faces.push({ p: [pt(u0, 0), pt(u1, 0), pt(u1, h), pt(u0, h)], fill: j % 2 ? '#E7F5FF' : '#F3FAFF' });
    }
    var circle = function (y, radius, op) {
      var pts = []; for (var k = 0; k < 40; k++) { var aa = k / 40 * 2 * PI; pts.push([radius * Math.cos(aa), y, radius * Math.sin(aa)]); }
      return { p: pts, fill: '#DCEEFF', stroke: '#0F86C4', w: 1.6, op: op };
    };
    var op = Math.min(1, Math.max(0, (t - 0.35) / 0.4));
    return { faces: faces, caps: [circle(0, r, op), circle(h, r, op)] };
  }
  function coneModel(r, h, t) {
    var l = Math.hypot(r, h), sinb0 = r / l, Phi = 2 * PI * sinb0;
    var te = sinb0 + t * (1 - sinb0);
    var sinb = Math.min(1, sinb0 / te), beta = Math.asin(sinb);
    var cosb = Math.cos(beta);
    var NS = 14, NJ = 40;
    var pt = function (s, psi) {
      var rho = s * sinb, theta = psi / sinb;
      return [rho * Math.cos(theta), rho * Math.sin(theta), -s * cosb];
    };
    var faces = [];
    for (var i = 0; i < NS; i++) {
      var s0 = l * i / NS, s1 = l * (i + 1) / NS;
      for (var j = 0; j < NJ; j++) {
        var p0 = -Phi / 2 + Phi * j / NJ, p1 = -Phi / 2 + Phi * (j + 1) / NJ;
        faces.push({ p: [pt(s0, p0), pt(s1, p0), pt(s1, p1), pt(s0, p1)], fill: (i + j) % 2 ? '#E7F5FF' : '#F4FBFF' });
      }
    }
    var capPts = [];
    var rhoMax = l * sinb;
    for (var k = 0; k < 44; k++) { var aa = k / 44 * 2 * PI; capPts.push([rhoMax * Math.cos(aa), rhoMax * Math.sin(aa), -l * cosb]); }
    return { faces: faces, caps: [{ p: capPts, fill: '#DCEEFF', stroke: '#0F86C4', w: 1.6, op: Math.min(1, Math.max(0, (t - 0.3) / 0.5)), first: true }] };
  }
  function modelPts(model) {
    var all = [];
    model.faces.forEach(function (f) { all = all.concat(f.p); });
    model.caps.forEach(function (f) { all = all.concat(f.p); });
    return all;
  }
  function drawModel(g, model, W, H, t, extraPts) {
    var all = modelPts(model).concat(extraPts || []);
    var cam = camMaker(all, W, H, 26, 26, t === undefined ? 1 : t);
    var B = cam.B;
    var avg = function (f) { var s = 0; f.p.forEach(function (p) { s += p[0] * B.d.x + p[1] * B.d.y + p[2] * B.d.z; }); return s / f.p.length; };
    var all2 = model.faces.concat(model.caps.map(function (c) { return { p: c.p, fill: c.fill, op: c.op, stroke: c.stroke, w: c.w, cap: true }; }));
    all2.sort(function (x, y) { return avg(x) - avg(y); });
    all2.forEach(function (f) {
      var pts = f.p.map(cam);
      E('polygon', {
        points: pts.map(function (q) { return q.x + ',' + q.y; }).join(' '),
        fill: f.fill, opacity: f.op === undefined ? 1 : f.op,
        stroke: f.stroke || 'rgba(15,134,196,.28)', 'stroke-width': f.w || 0.8, 'stroke-linejoin': 'round'
      }, g);
    });
  }
  function s6DimHtml() {
    var d = S6.dims[S6.solid], html = '';
    var mk = function (key, label, min, max) {
      return '<label class="pill" style="display:flex;align-items:center;gap:6px">' + label +
        ' <input type="range" data-s6="' + key + '" min="' + min + '" max="' + max + '" step="1" value="' + d[key] + '" style="width:74px"> <b data-s6v="' + key + '">' + d[key] + '</b></label>';
    };
    if (S6.solid === 'cuboid') { html = mk('a', '가로', 2, 6) + mk('b', '세로', 2, 6) + mk('c', '높이', 2, 8); }
    else if (S6.solid === 'cylinder') { html = mk('r', '반지름', 1, 4) + mk('h', '높이', 2, 8); }
    else { html = mk('r', '반지름', 1, 4) + mk('h', '높이', 2, 6); }
    return html;
  }
  function s6Draw() {
    var svg = $('#s6'); if (!svg) return;
    clr(svg); svg.setAttribute('viewBox', '0 0 360 320');
    var g = E('g', {}, svg);
    var d = S6.dims[S6.solid];
    var build = function (tt) {
      if (S6.solid === 'cuboid') return cuboidModel(d.a, d.b, d.c, tt);
      if (S6.solid === 'cylinder') return cylinderModel(d.r, d.h, tt);
      return coneModel(d.r, d.h, tt);
    };
    /* 접는 동안 크기가 튀지 않게: 펼친 상태 + 완성 상태를 함께 담는 화면으로 맞춘다 */
    var extra = modelPts(build(0)).concat(modelPts(build(1)));
    drawModel(g, build(S6.t), 360, 320, S6.t, extra);
    // 바닥 그림자
    T(180, 306, S6.t < 0.03 ? '전개도(펼친 상태)' : (S6.t > 0.97 ? '입체 완성!' : '접는 중… ' + Math.round(S6.t * 100) + '%'), 'lbl sm', g);
    // 수치 표시
    if (S6.solid === 'cuboid') {
      $('#s6p1').textContent = '가로 ' + d.a + 'cm';
      $('#s6p2').textContent = '세로 ' + d.b + 'cm';
      $('#s6p3').textContent = '높이 ' + d.c + 'cm';
      $('#s6vol').textContent = '부피 = ' + (d.a * d.b * d.c) + 'cm³';
      $('#s6area').textContent = '겉넓이 = ' + (2 * (d.a * d.b + d.b * d.c + d.a * d.c)) + 'cm²';
    } else if (S6.solid === 'cylinder') {
      $('#s6p1').textContent = '반지름 ' + d.r + 'cm';
      $('#s6p2').textContent = '높이 ' + d.h + 'cm';
      $('#s6p3').textContent = '밑넓이 ' + d.r * d.r + 'π';
      $('#s6vol').textContent = '부피 = ' + (d.r * d.r * d.h) + 'π cm³';
      $('#s6area').textContent = '겉넓이 = ' + (2 * d.r * d.r + 2 * d.r * d.h) + 'π cm²';
    } else {
      var l = Math.hypot(d.r, d.h);
      $('#s6p1').textContent = '반지름 ' + d.r + 'cm';
      $('#s6p2').textContent = '높이 ' + d.h + 'cm';
      $('#s6p3').textContent = '모선 ' + fmt(l, 1) + 'cm';
      $('#s6vol').textContent = '부피 = ' + fmt(d.r * d.r * d.h / 3, 1) + 'π cm³';
      $('#s6area').textContent = '겉넓이 = ' + fmt(d.r * d.r + d.r * l, 1) + 'π cm²';
    }
  }
  function s6Go() {
    if (S6.anim) return;
    S6.anim = 1;
    var from = S6.t < 0.5 ? 0 : 1, to = 1 - from;
    var t0 = performance.now();
    function tick(now) {
      var k = Math.min(1, (now - t0) / 1400);
      S6.t = from + (to - from) * ease(k);
      $('#s6t').value = Math.round(S6.t * 100);
      s6Draw();
      if (k >= 1) {
        S6.anim = 0;
        $('#s6cap').textContent = S6.t > 0.5 ? '접힌 모습이에요. 면이 맞닿으면 입체 완성!' : '전개도로 다시 펼쳤어요.';
        return;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  function s6PourDraw() {
    var svg = $('#s6v'); if (!svg) return;
    clr(svg); svg.setAttribute('viewBox', '0 0 320 170');
    var g = E('g', {}, svg);
    var cx = 200, top = 34, bot = 148, rx = 46, ry = 12;
    // 기둥
    poly([{ x: cx - rx, y: top }, { x: cx - rx, y: bot }, { x: cx + rx, y: bot }, { x: cx + rx, y: top }], { fill: '#F7FBFF', stroke: '#0F86C4', w: 2.2 }, g);
    E('ellipse', { cx: cx, cy: bot, rx: rx, ry: ry, fill: '#EAF6FF', stroke: '#0F86C4', 'stroke-width': 2 }, g);
    var lvl = S6.pour;
    if (lvl > 0.001) {
      var hgt = (bot - top) * lvl;
      E('rect', { x: cx - rx + 1, y: bot - hgt, width: 2 * rx - 2, height: hgt, fill: 'rgba(61,107,255,.35)' }, g);
      E('ellipse', { cx: cx, cy: bot - hgt, rx: rx - 1, ry: ry, fill: 'rgba(61,107,255,.45)' }, g);
    }
    E('ellipse', { cx: cx, cy: top, rx: rx, ry: ry, fill: '#FFFFFF', stroke: '#0F86C4', 'stroke-width': 2.2 }, g);
    // 부어 주는 뿔
    var tilt = Math.sin(Math.min(1, (S6.pour % 1) * 3) * PI) * 0.5;
    var px = 96, py = 92;
    var cone = [{ x: px, y: py - 46 }, { x: px - 26, y: py }, { x: px + 26, y: py }];
    var rot = function (p) {
      var a = tilt * 0.9; var dx = p.x - px, dy = p.y - py;
      return { x: px + dx * Math.cos(a) - dy * Math.sin(a), y: py + dx * Math.sin(a) + dy * Math.cos(a) };
    };
    poly(cone.map(rot), { fill: 'rgba(61,107,255,.3)', stroke: '#3D6BFF', w: 2.2 }, g);
    E('ellipse', { cx: px, cy: py, rx: 26, ry: 7, fill: 'none', stroke: '#3D6BFF', 'stroke-width': 1.8 }, g);
    for (var i = 0; i < 3; i++) {
      var done = S6.pour > (i + 1) / 3 - 0.02;
      T(px - 26 + i * 30, 164, done ? '✔' : '○', 'lbl sm', g);
    }
    T(64, 22, '기둥 ' + Math.round(lvl * 3) + '/3', 'lbl', g);
  }
  function s6PourRun() {
    if (S6.pourAnim) return;
    S6.pourAnim = 1; S6.pour = 0;
    var t0 = performance.now();
    function tick(now) {
      var k = Math.min(1, (now - t0) / 2700);
      S6.pour = k;
      s6PourDraw();
      if (k >= 1) {
        S6.pourAnim = 0;
        $('#s6vcap').textContent = '기둥이 가득 찼어요! 뿔 3개 = 기둥 1개 → 뿔은 기둥의 1/3';
        return;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  function s6Init() {
    $('#s6dims').innerHTML = s6DimHtml();
    s6Draw(); s6PourDraw();
    $('#s6dims').addEventListener('input', function (e) {
      var k = e.target.getAttribute('data-s6'); if (!k) return;
      var v = +e.target.value;
      S6.dims[S6.solid][k] = v;
      var b = $('#s6dims [data-s6v="' + k + '"]'); if (b) b.textContent = v;
      S6.t = $('#s6t').value / 100;
      s6Draw();
    });
    $$('#lab-6 [data-solid]').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('#lab-6 [data-solid]').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        S6.solid = b.getAttribute('data-solid');
        S6.t = 0; $('#s6t').value = 0;
        $('#s6dims').innerHTML = s6DimHtml();
        s6Draw();
        $('#s6cap').textContent = '전개도 상태예요. [▶ 접어 보기]를 눌러 보세요.';
      });
    });
    $('#s6t').addEventListener('input', function () {
      S6.t = +this.value / 100; s6Draw();
      $('#s6cap').textContent = S6.t < 0.03 ? '전개도 상태예요. [▶ 접어 보기]를 눌러 보세요.'
        : (S6.t > 0.97 ? '입체 완성! 면이 맞닿았어요.' : '접는 중… 슬라이더를 끝까지 밀어 보세요.');
    });
    $('#s6go').addEventListener('click', s6Go);
    $('#s6pour').addEventListener('click', s6PourRun);
  }

  /* ============================================================
     문제 패널 · 채점 · 진행 저장
     ============================================================ */
  var QS = [];
  try { QS = JSON.parse($('#geo-q').textContent); } catch (e) { QS = []; }
  var SOLVED = {};
  try { SOLVED = JSON.parse(localStorage.getItem('lim:geo:solved:v1') || '{}') || {}; } catch (e) { SOLVED = {}; }
  var CUR = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  var FIGINFO = {};
  var LABCOL = { 1: '#3D6BFF', 2: '#E0477F', 3: '#0E9E71', 4: '#E4820A', 5: '#7448E0', 6: '#0F86C4' };

  function qsOf(lab) { return QS.filter(function (q) { return q.lab === lab; }); }
  function saveSolved() {
    try { localStorage.setItem('lim:geo:solved:v1', JSON.stringify(SOLVED)); } catch (e) {}
  }
  function totalSolved() { return QS.filter(function (q) { return !!SOLVED[q.id]; }).length; }
  function refreshProgress() {
    var n = totalSolved();
    $('#ptext').textContent = n + ' / ' + QS.length;
    $('#pbar').style.width = (QS.length ? (n / QS.length * 100) : 0) + '%';
    [1, 2, 3, 4, 5, 6].forEach(function (lab) {
      var all = qsOf(lab).every(function (q) { return !!SOLVED[q.id]; });
      var tab = $('#tabs [data-tab="' + lab + '"] .dot');
      if (tab) tab.style.background = all ? '#22C58B' : '';
    });
    refreshKey();
  }
  function refreshKey() {
    var n = 0, done = false;
    try {
      if (window.StudyKey) {
        done = window.StudyKey.isDone('yunjin');
        n = done ? 5 : Math.min(5, window.StudyKey.count('yunjin'));
      }
    } catch (e) { n = 0; }
    $('#keyBadge').textContent = '🔑 ' + n + ' / 5' + (done ? ' ✓' : '');
    $('#keyBadge').title = done ? '오늘의 놀이 열쇠를 이미 받았어요' : '문제 5개를 맞히면 열려요';
  }
  function labChips(lab) {
    var box = $('#chips-' + lab); if (!box) return;
    var list = qsOf(lab);
    box.innerHTML = list.map(function (q, i) {
      var cls = 'chip' + (i === CUR[lab] ? ' cur' : '') + (SOLVED[q.id] ? ' done' : '');
      return '<button type="button" class="' + cls + '" data-q="' + q.id + '">' + (i + 1) + '</button>';
    }).join('');
    $$('#chips-' + lab + ' button').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-q');
        CUR[lab] = qsOf(lab).findIndex(function (q) { return q.id === id; });
        renderQ(lab);
      });
    });
  }
  function renderQ(lab) {
    var list = qsOf(lab), q = list[CUR[lab]];
    var host = $('#qbody-' + lab); if (!host || !q) return;
    var isDone = !!SOLVED[q.id];
    host.innerHTML =
      '<div class="qcard card">' +
      '<p class="qt">' + q.q + '</p>' +
      '<div class="figwrap"><svg class="qfig" data-qid="' + q.id + '"></svg></div>' +
      '<div class="qrow">' +
      (q.choices ? '<div class="choices" id="ch-' + q.id + '">' + q.choices.map(function (c, i) {
        return '<button type="button" data-i="' + i + '">' + (i + 1) + '. ' + c + '</button>';
      }).join('') + '</div>' :
        '<span class="ansbox" id="ab-' + q.id + '"><input type="text" inputmode="decimal" autocomplete="off" placeholder="?" id="in-' + q.id + '"><span class="unit">' + (q.unit || '') + '</span></span>' +
        '<button class="btn primary" type="button" id="ok-' + q.id + '">확인</button>') +
      '</div>' +
      '<div class="qrow">' +
      '<button class="btn small" type="button" id="hi-' + q.id + '">🪄 보조선 보기</button>' +
      '<button class="btn small ghost" type="button" id="nx-' + q.id + '">다음 문제 →</button>' +
      (isDone ? '<span class="solvedNote">✓ 이미 맞혔어요</span>' : '') +
      '</div>' +
      '<div id="hc-' + q.id + '"></div>' +
      '<div class="fb" id="fb-' + q.id + '"></div>' +
      '</div>';
    var svg = host.querySelector('svg.qfig');
    FIGINFO[q.id] = G.fig(svg, q.fig, q.id);
    if (isDone) {
      var fb = $('#fb-' + q.id);
      fb.className = 'fb good';
      fb.textContent = '✓ 정답이에요 · ' + q.sol;
    }
    var hintOn = false;
    $('#hi-' + q.id).addEventListener('click', function () {
      hintOn = !hintOn;
      var info = FIGINFO[q.id];
      if (hintOn) {
        G.hint(info, q.hint);
        $('#hc-' + q.id).innerHTML = '<div class="hintCap">🪄 ' + q.hint.cap + '</div>';
        this.classList.add('on');
      } else {
        G.clear(info.hintLayer);
        $('#hc-' + q.id).innerHTML = '';
        this.classList.remove('on');
      }
    });
    $('#nx-' + q.id).addEventListener('click', function () {
      CUR[lab] = (CUR[lab] + 1) % list.length;
      renderQ(lab);
    });
    if (q.choices) {
      $$('#ch-' + q.id + ' button').forEach(function (b) {
        b.addEventListener('click', function () {
          if (SOLVED[q.id]) return;
          var i = +b.getAttribute('data-i');
          if (i === q.ans) { b.classList.add('good'); right(lab, q); }
          else { b.classList.add('bad'); wrong(q); setTimeout(function () { b.classList.remove('bad'); }, 1400); }
        });
      });
    } else {
      var inp = $('#in-' + q.id), ok = $('#ok-' + q.id);
      var go = function () {
        if (SOLVED[q.id]) return;
        var raw = (inp.value || '').replace(/[^0-9.−-]/g, '').replace('-', '-');
        var v = parseFloat(raw);
        if (!isFinite(v)) { wrong(q); return; }
        if (Math.abs(v - q.ans) <= (q.tol || 0.01)) { right(lab, q, inp); }
        else { wrong(q);
          var ab = $('#ab-' + q.id); if (ab) { ab.classList.add('bad'); setTimeout(function () { ab.classList.remove('bad'); }, 1200); }
        }
      };
      ok.addEventListener('click', go);
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    }
    labChips(lab);
    /* 새 문제로 바뀌면 펜 필기도 새 종이처럼 지운다 (모듈의 자동지우기 설정을 따른다) */
    if (window.PenPad) PenPad.onNewQuestion();
  }
  function wrong(q) {
    var fb = $('#fb-' + q.id); if (!fb) return;
    fb.className = 'fb bad';
    fb.textContent = '아쉬워요! 🪄 보조선 보기를 눌러 원리를 확인해 보세요.';
  }
  function right(lab, q, inp) {
    SOLVED[q.id] = 1; saveSolved();
    if (inp) { inp.setAttribute('readonly', 'readonly'); $('#ab-' + q.id).classList.add('good'); }
    var fb = $('#fb-' + q.id);
    if (fb) { fb.className = 'fb good'; fb.textContent = '✓ 정답! ' + q.sol; }
    try { if (window.StudyKey) window.StudyKey.addCorrect('yunjin'); } catch (e) {}
    labChips(lab); refreshProgress();
  }
  function buildQuiz() {
    [1, 2, 3, 4, 5, 6].forEach(function (lab) {
      var host = $('#q-' + lab); if (!host) return;
      host.innerHTML =
        '<div class="qhead"><h3>원리 확인 문제</h3><span class="sub" id="qsub-' + lab + '">6문항</span></div>' +
        '<div class="chips" id="chips-' + lab + '"></div>' +
        '<div id="qbody-' + lab + '"></div>';
      renderQ(lab);
    });
  }

  /* ============================================================
     탭 · 시작
     ============================================================ */
  function setTab(lab) {
    $$('#tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === String(lab)); });
    $$('.lab').forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-lab') === String(lab)); });
    /* 실험실을 바꾸면 그 실험실 처음부터 보이게 */
    try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) { window.scrollTo(0, 0); }
    /* 실험실이 바뀌면 다른 도형이라 지난 필기는 남기지 않는다 */
    if (window.PenPad) PenPad.onNewQuestion();
  }
  function initTabs() {
    $$('#tabs button').forEach(function (b) {
      b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); });
    });
  }
  function boot() {
    initTabs();
    s1Init(); s2Init(); s3Init(); s4Init(); s5Init(); s6Init();
    buildQuiz();
    refreshProgress();
    try { if (window.StudyKey) window.StudyKey.sync('yunjin'); } catch (e) {}
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function () {});
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* 검산 스크립트가 읽어 가는 공개 지점 */
  window.__geoLab = {
    state: function () {
      return {
        qCount: QS.length,
        solved: Object.keys(SOLVED).length,
        labs: [1, 2, 3, 4, 5, 6].map(function (l) { return qsOf(l).length; }),
        s1: { angles: s1Angles(S1.P), sum: s1Angles(S1.P).reduce(function (a, b) { return a + b; }, 0), tear: S1.tear, anim: S1.anim, phase: S1.phase },
        s3: (function () { var c = G.circum(S3.P[0], S3.P[1], S3.P[2]); return { r: c.r, d: [dist(c, S3.P[0]), dist(c, S3.P[1]), dist(c, S3.P[2])] }; })(),
        s4: { a: S4.a, b: S4.b, c: Math.hypot(S4.a, S4.b) },
        s5: { pAng: S5.pAng, theta: S5.theta, mode: S5.mode },
        s6: S6.solid
      };
    },
    figs: function () { return FIGINFO; },
    audit: function () { return G.audit; }
  };
})();
