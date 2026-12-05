/* ============================================================
   geometry-figs.js — 문제 도형·보조선 렌더러 (도형 원리 연구소)
   ------------------------------------------------------------
   · 모든 좌표는 사양(fig)의 수치에서 계산해서 그린다.
     (각도·길이를 손으로 찍지 않으므로 그림과 문제가 어긋날 수 없다)
   · Geo.fig(svg, spec, id)  → 도형을 그리고 info(좌표)를 돌려준다
   · Geo.hint(svg, info, hint) → 점선 보조선을 덧그린다
   · Geo.audit → 그린 도형의 좌표·계산값 기록 (검산 스크립트가 읽어 간다)
   ============================================================ */
window.Geo = (function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var DEG = Math.PI / 180;
  var audit = [];

  function E(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) for (var k in attrs) if (attrs[k] !== null && attrs[k] !== undefined) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function T(x, y, s, cls, parent, anchor, dy) {
    var t = E('text', { x: r2(x), y: r2(y + (dy === undefined ? 4 : dy)), class: cls || 'lbl', 'text-anchor': anchor || 'middle' }, parent);
    t.textContent = s; return t;
  }
  function r2(v) { return Math.round(v * 100) / 100; }
  function clear(n) { while (n && n.firstChild) n.removeChild(n.firstChild); }
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function norm(p) { var l = Math.hypot(p.x, p.y) || 1; return { x: p.x / l, y: p.y / l }; }
  function angAt(a, b, c) {
    var u = { x: a.x - b.x, y: a.y - b.y }, v = { x: c.x - b.x, y: c.y - b.y };
    var cs = (u.x * v.x + u.y * v.y) / ((Math.hypot(u.x, u.y) || 1) * (Math.hypot(v.x, v.y) || 1));
    return Math.acos(Math.max(-1, Math.min(1, cs))) / DEG;
  }
  function intersect(p, d, q, e) {
    var den = d.x * e.y - d.y * e.x; if (Math.abs(den) < 1e-9) return null;
    var t = ((q.x - p.x) * e.y - (q.y - p.y) * e.x) / den;
    return { x: p.x + d.x * t, y: p.y + d.y * t };
  }
  function fitter(pts, W, H, pad) {
    var minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
    pts.forEach(function (p) { if (p.x < minx) minx = p.x; if (p.x > maxx) maxx = p.x; if (p.y < miny) miny = p.y; if (p.y > maxy) maxy = p.y; });
    var sw = Math.max(maxx - minx, 1e-6), sh = Math.max(maxy - miny, 1e-6);
    var s = Math.min((W - 2 * pad) / sw, (H - 2 * pad) / sh);
    var ox = (W - sw * s) / 2 - minx * s, oy = (H - sh * s) / 2 - miny * s;
    return { s: s, x: ox, y: oy, map: function (p) { return { x: p.x * s + ox, y: p.y * s + oy }; } };
  }
  function poly(pts, attrs, parent) {
    return E('polygon', { points: pts.map(function (p) { return r2(p.x) + ',' + r2(p.y); }).join(' '), class: attrs.cls || 'shape', fill: attrs.fill || 'none', stroke: attrs.stroke || '#3D6BFF', 'stroke-width': attrs.w || 2.4, 'stroke-linejoin': 'round' }, parent);
  }
  function line(a, b, attrs, parent) {
    return E('line', { x1: r2(a.x), y1: r2(a.y), x2: r2(b.x), y2: r2(b.y), stroke: attrs.stroke || '#3D6BFF', 'stroke-width': attrs.w || 2.2, 'stroke-dasharray': attrs.dash || null, 'stroke-linecap': 'round', class: attrs.cls || null }, parent);
  }
  function circle(c, r, attrs, parent) {
    return E('circle', { cx: r2(c.x), cy: r2(c.y), r: r2(r), fill: attrs.fill || 'none', stroke: attrs.stroke || '#3D6BFF', 'stroke-width': attrs.w || 2.2, 'stroke-dasharray': attrs.dash || null }, parent);
  }
  function dot(c, r, attrs, parent) {
    return E('circle', { cx: r2(c.x), cy: r2(c.y), r: r || 3.4, fill: (attrs && attrs.fill) || '#2B3355', stroke: (attrs && attrs.stroke) || '#fff', 'stroke-width': 1.6 }, parent);
  }
  /* 꼭짓점 v 에서 p1·p2 방향 사이(가장 짧은 쪽 = 내각) 부채꼴 */
  function sector(v, p1, p2, r, fill, parent, op) {
    var a1 = Math.atan2(p1.y - v.y, p1.x - v.x), a2 = Math.atan2(p2.y - v.y, p2.x - v.x);
    var d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    var s = { x: v.x + r * Math.cos(a1), y: v.y + r * Math.sin(a1) };
    var e = { x: v.x + r * Math.cos(a1 + d), y: v.y + r * Math.sin(a1 + d) };
    return E('path', {
      d: 'M' + r2(v.x) + ' ' + r2(v.y) + ' L' + r2(s.x) + ' ' + r2(s.y) + ' A' + r2(r) + ' ' + r2(r) + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + r2(e.x) + ' ' + r2(e.y) + ' Z',
      fill: fill, opacity: op === undefined ? 0.85 : op, stroke: 'none'
    }, parent);
  }
  function bisPos(v, p1, p2, r) {
    var a1 = Math.atan2(p1.y - v.y, p1.x - v.x), a2 = Math.atan2(p2.y - v.y, p2.x - v.x);
    var d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    var a = a1 + d / 2;
    return { x: v.x + Math.cos(a) * r, y: v.y + Math.sin(a) * r };
  }
  /* 직각 표시 (v 에서 p1, p2 방향) */
  function rightMark(v, p1, p2, size, parent, color) {
    var u = norm({ x: p1.x - v.x, y: p1.y - v.y }), w = norm({ x: p2.x - v.x, y: p2.y - v.y });
    var a = { x: v.x + u.x * size, y: v.y + u.y * size };
    var b = { x: a.x + w.x * size, y: a.y + w.y * size };
    var c = { x: v.x + w.x * size, y: v.y + w.y * size };
    return E('path', { d: 'M' + r2(a.x) + ' ' + r2(a.y) + ' L' + r2(b.x) + ' ' + r2(b.y) + ' L' + r2(c.x) + ' ' + r2(c.y), fill: 'none', stroke: color || '#2B3355', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, parent);
  }
  /* 변 위 눈금 (길이 같음 표시) */
  function tick(pa, pb, n, color, parent) {
    var m = { x: (pa.x + pb.x) / 2, y: (pa.y + pb.y) / 2 };
    var u = norm({ x: pb.x - pa.x, y: pb.y - pa.y });
    var p = { x: -u.y, y: u.x };
    for (var i = 0; i < n; i++) {
      var off = (i - (n - 1) / 2) * 4.5;
      var c = { x: m.x + u.x * off, y: m.y + u.y * off };
      line({ x: c.x - p.x * 5, y: c.y - p.y * 5 }, { x: c.x + p.x * 5, y: c.y + p.y * 5 }, { stroke: color || '#E0477F', w: 2.2 }, parent);
    }
  }
  function outward(p, c, d) {
    var u = norm({ x: p.x - c.x, y: p.y - c.y });
    return { x: p.x + u.x * d, y: p.y + u.y * d };
  }
  function labelPt(p, text, cls, anchor, parent, dx, dy) {
    return T(p.x + (dx || 0), p.y + (dy || 0), text, cls || 'lbl', parent, anchor || 'middle');
  }

  /* ============================================================
     도형 그리기 — spec.t 로 분기
     ============================================================ */
  function fig(svg, spec, id) {
    clear(svg);
    svg.setAttribute('viewBox', '0 0 260 190');
    svg.setAttribute('class', (svg.getAttribute('class') || '').replace(/\bqfig\b/g, '').trim() + ' qfig');
    var layer = E('g', {}, svg);
    var hintLayer = E('g', { class: 'hint-layer' }, svg);
    var info = { spec: spec, id: id, pts: {}, vals: {}, layer: layer, hintLayer: hintLayer, svg: svg };
    var W = 260, H = 190;

    switch (spec.t) {

      /* ---------- 두 밑각이 주어진 삼각형 ---------- */
      case 'triAB': {
        var B0 = { x: 0, y: 0 }, C0 = { x: 170, y: 0 };
        var A0 = triFrom(B0, C0, spec.b, spec.c);
        var apex = 180 - spec.b - spec.c;
        var f = fitter([B0, C0, A0], W, H, 34);
        var B = f.map(B0), C = f.map(C0), A = f.map(A0);
        poly([A, B, C], { fill: '#F2F6FF', stroke: '#3D6BFF' }, layer);
        var rB = Math.min(30, 0.3 * Math.min(dist(B, A), dist(B, C)));
        sector(B, A, C, rB, '#FFD3E0', layer);
        sector(C, A, B, Math.min(30, 0.3 * Math.min(dist(C, A), dist(C, B))), '#CFE3FF', layer);
        sector(A, B, C, Math.min(28, 0.3 * Math.min(dist(A, B), dist(A, C))), '#FFE6B8', layer);
        var cen0 = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
        labelPt(outward(bisPos(B, A, C, rB + 13), cen0, 7), spec.ask === 'B' ? '?' : spec.b + '°', spec.ask === 'B' ? 'lbl q' : 'lbl', 'middle', layer);
        labelPt(outward(bisPos(C, A, B, Math.min(30, 0.3 * Math.min(dist(C, A), dist(C, B))) + 13), cen0, 7), spec.c + '°', 'lbl', 'middle', layer);
        labelPt(bisPos(A, B, C, Math.min(28, 0.3 * Math.min(dist(A, B), dist(A, C))) + 16), spec.ask === 'apex' ? '?' : apex.toFixed(0) + '°', spec.ask === 'apex' ? 'lbl q' : 'lbl', 'middle', layer);
        labelPt(B, 'B', 'lbl sm', 'middle', layer, 0, 16);
        labelPt(C, 'C', 'lbl sm', 'middle', layer, 0, 16);
        labelPt(A, 'A', 'lbl sm', 'middle', layer, 0, -12);
        info.pts = { A: A, B: B, C: C }; info.vals = { b: spec.b, c: spec.c, apex: apex };
        break;
      }

      /* ---------- 외각이 있는 삼각형 ---------- */
      case 'triExt': {
        var CC = 180 - spec.ext, BB = 180 - spec.a - CC;
        var b0 = { x: 0, y: 0 }, c0 = { x: 140, y: 0 };
        var a0 = triFrom(b0, c0, BB, CC);
        var extP = { x: c0.x + 62, y: 0 };
        var ff = fitter([b0, c0, a0, extP], W, H, 30);
        var Bx = ff.map(b0), Cx = ff.map(c0), Ax = ff.map(a0), X = ff.map(extP);
        poly([Ax, Bx, Cx], { fill: '#F2F6FF', stroke: '#3D6BFF' }, layer);
        line(Cx, X, { stroke: '#3D6BFF', w: 2.2 }, layer);
        sector(Bx, Ax, Cx, 26, '#CFE3FF', layer);
        sector(Cx, Ax, X, 26, '#FFD3E0', layer);
        sector(Ax, Bx, Cx, 22, '#FFE6B8', layer);
        labelPt(bisPos(Cx, Ax, X, 40), spec.ext + '°', 'lbl', 'middle', layer);
        labelPt(bisPos(Ax, Bx, Cx, 34), spec.a + '°', 'lbl', 'middle', layer);
        labelPt(bisPos(Bx, Ax, Cx, 36), '?', 'lbl q', 'middle', layer);
        info.pts = { A: Ax, B: Bx, C: Cx, X: X };
        info.vals = { a: spec.a, ext: spec.ext, B: BB, C: CC };
        break;
      }

      /* ---------- 평행선과 가로지르는 직선 ---------- */
      case 'parallel': {
        var phi = (180 - spec.given) * DEG;
        var U = { x: 20, y: 0 };
        var Lp = { x: U.x + Math.cos(phi) * (66 / Math.sin(phi)), y: 66 };
        var f3 = fitter([{ x: -60, y: 0 }, { x: 130, y: 0 }, { x: -100, y: 66 }, { x: 70, y: 66 }, Lp], W, H, 30);
        var U2 = f3.map(U), L2 = f3.map(Lp), L1a = f3.map({ x: -70, y: 0 }), L1b = f3.map({ x: 120, y: 0 });
        var L2a = f3.map({ x: -100, y: 66 }), L2b = f3.map({ x: 90, y: 66 });
        E('line', { x1: r2(L1a.x), y1: r2(L1a.y), x2: r2(L1b.x), y2: r2(L1b.y), stroke: '#2B3355', 'stroke-width': 2.4 }, layer);
        E('line', { x1: r2(L2a.x), y1: r2(L2a.y), x2: r2(L2b.x), y2: r2(L2b.y), stroke: '#2B3355', 'stroke-width': 2.4 }, layer);
        line(f3.map({ x: U.x - 55 * Math.cos(phi) * -1, y: 0 }), f3.map({ x: Lp.x + 26, y: 66 + (26 * Math.sin(phi) / Math.cos(phi) * 0) }), { stroke: '#2B3355', w: 2.2 }, layer);
        // 위아래로 뻗은 가로지르는 직선 (양 끝 연장)
        var uDir = norm({ x: Lp.x - U.x, y: Lp.y - U.y });
        line({ x: U2.x - uDir.x * 26, y: U2.y - uDir.y * 26 }, { x: L2.x + uDir.x * 26, y: L2.y + uDir.y * 26 }, { stroke: '#2B3355', w: 2.2 }, layer);
        function quadAngle(pt, other, q) {
          var r = norm({ x: other.x - pt.x, y: other.y - pt.y });
          var sx = q[1] === 'r' ? 1 : -1, sy = (q[0] === 'l' || q[0] === 'd') ? 1 : -1;
          var rr = (r.y > 0 ? 1 : -1) === sy ? r : { x: -r.x, y: -r.y };
          return Math.acos(Math.max(-1, Math.min(1, sx * rr.x))) / DEG;
        }
        var gAng = quadAngle(U2, L2, spec.givenQ), aAng = quadAngle(L2, U2, spec.askQ);
        // 부채꼴은 화면 방향 그대로 (두 광선 사이)
        function quadSector(pt, other, q, r, fill) {
          var sx = q[1] === 'r' ? 1 : -1, sy = (q[0] === 'l' || q[0] === 'd') ? 1 : -1;
          var p1 = { x: pt.x + sx * 100, y: pt.y };
          var rv = norm({ x: other.x - pt.x, y: other.y - pt.y });
          if ((rv.y > 0 ? 1 : -1) !== sy) rv = { x: -rv.x, y: -rv.y };
          var p2 = { x: pt.x + rv.x * 100, y: pt.y + rv.y * 100 };
          sector(pt, p1, p2, r, fill, layer);
          return bisPos(pt, p1, p2, r + 14);
        }
        labelPt(quadSector(U2, L2, spec.givenQ, 26, '#FFD3E0'), spec.given + '°', 'lbl', 'middle', layer);
        labelPt(quadSector(L2, U2, spec.askQ, 26, '#CFE3FF'), '?', 'lbl q', 'middle', layer);
        T(12, 22, '두 직선은 평행', 'lbl sm', layer, 'start');
        info.pts = { U: U2, L: L2 }; info.vals = { given: gAng, ask: aAng, rel: aAng };
        break;
      }

      /* ---------- 각의 비 ---------- */
      case 'triRatio': {
        var sum = spec.ratio[0] + spec.ratio[1] + spec.ratio[2];
        var angs = spec.ratio.map(function (r) { return 180 * r / sum; });
        var b1 = { x: 0, y: 0 }, c1 = { x: 170, y: 0 };
        var a1 = triFrom(b1, c1, angs[1], angs[2]);
        var f4 = fitter([b1, c1, a1], W, H, 36);
        var Bp = f4.map(b1), Cp = f4.map(c1), Ap = f4.map(a1);
        poly([Ap, Bp, Cp], { fill: '#F2F6FF', stroke: '#3D6BFF' }, layer);
        var maxI = angs.indexOf(Math.max.apply(null, angs));
        var vs = [Ap, Bp, Cp];
        for (var i = 0; i < 3; i++) {
          var o1 = vs[(i + 1) % 3], o2 = vs[(i + 2) % 3];
          var rr = Math.min(28, 0.3 * Math.min(dist(vs[i], o1), dist(vs[i], o2)));
          sector(vs[i], o1, o2, rr, i === maxI ? '#FFD9A8' : '#D8E4FF', layer);
          var bp = bisPos(vs[i], o1, o2, rr + 15);
          T(bp.x, bp.y + 4, spec.ratio[i] + '칸', i === maxI ? 'lbl q' : 'lbl', layer);
        }
        T(130, 176, '세 각의 비 = ' + spec.ratio.join(' : '), 'lbl sm', layer);
        info.pts = { A: Ap, B: Bp, C: Cp }; info.vals = { angles: angs, max: Math.max.apply(null, angs) };
        break;
      }

      /* ---------- 이등변삼각형 ---------- */
      case 'iso': {
        var apexAng = spec.apex !== undefined ? spec.apex : 180 - 2 * spec.base;
        var baseAng = (180 - apexAng) / 2;
        var half = 80, hgt = half / Math.tan((apexAng / 2) * DEG);
        var B2 = { x: -half, y: 0 }, C2 = { x: half, y: 0 }, A2 = { x: 0, y: -hgt };
        var f5 = fitter([A2, B2, C2], W, H, 40);
        var Bq = f5.map(B2), Cq = f5.map(C2), Aq = f5.map(A2);
        poly([Aq, Bq, Cq], { fill: '#FFF3F8', stroke: '#E0477F' }, layer);
        tick(Aq, Bq, 1, '#E0477F', layer); tick(Aq, Cq, 1, '#E0477F', layer);
        var rr2 = Math.min(30, 0.32 * Math.min(dist(Aq, Bq), dist(Bq, Cq)));
        sector(Bq, Aq, Cq, rr2, '#FFD3E0', layer);
        sector(Cq, Aq, Bq, rr2, '#FFD3E0', layer);
        sector(Aq, Bq, Cq, Math.min(26, 0.32 * Math.min(dist(Aq, Bq), dist(Aq, Cq))), '#FFE6B8', layer);
        var ask = spec.ask;
        var cen1 = { x: (Aq.x + Bq.x + Cq.x) / 3, y: (Aq.y + Bq.y + Cq.y) / 3 };
        labelPt(outward(bisPos(Bq, Aq, Cq, rr2 + 14), cen1, 8), ask === 'base' ? '?' : baseAng.toFixed(0) + '°', ask === 'base' ? 'lbl q' : 'lbl', 'middle', layer);
        labelPt(outward(bisPos(Cq, Aq, Bq, rr2 + 14), cen1, 8), ask === 'base' ? '?' : baseAng.toFixed(0) + '°', ask === 'base' ? 'lbl q' : 'lbl', 'middle', layer);
        labelPt(bisPos(Aq, Bq, Cq, 40), ask === 'apex' ? '?' : apexAng + '°', ask === 'apex' ? 'lbl q' : 'lbl', 'middle', layer);
        info.pts = { A: Aq, B: Bq, C: Cq, M: { x: Aq.x, y: Bq.y } };
        info.vals = { apex: apexAng, base: baseAng };
        break;
      }

      /* ---------- 합동 조건 ---------- */
      case 'cong': {
        var bc = 140, cab = 104, ab = 92;
        var B3 = { x: 0, y: 0 }, C3 = { x: bc, y: 0 };
        var A3 = intersect(B3, { x: (ab * ab - cab * cab + bc * bc) / (2 * bc), y: -Math.sqrt(Math.max(ab * ab - Math.pow((ab * ab - cab * cab + bc * bc) / (2 * bc), 2), 1)) }, C3, { x: 0, y: -1 });
        var f6 = fitter([A3, B3, C3], W, H, 34);
        var Ac = f6.map(A3), Bc = f6.map(B3), Cc = f6.map(C3);
        poly([Ac, Bc, Cc], { fill: '#FFF3F8', stroke: '#E0477F' }, layer);
        var cond = spec.cond;
        if (cond === 'SSS') {
          tick(Ac, Bc, 1, '#E0477F', layer); tick(Bc, Cc, 2, '#E0477F', layer); tick(Cc, Ac, 3, '#E0477F', layer);
        } else if (cond === 'SAS') {
          tick(Ac, Bc, 1, '#E0477F', layer); tick(Bc, Cc, 2, '#E0477F', layer);
          sector(Bc, Ac, Cc, 26, '#FFD3E0', layer);
          E('path', { d: arcBetween(Bc, Ac, Cc, 32), fill: 'none', stroke: '#E0477F', 'stroke-width': 2 }, layer);
        } else {
          tick(Bc, Cc, 1, '#E0477F', layer);
          sector(Bc, Ac, Cc, 26, '#FFD3E0', layer); sector(Cc, Ac, Bc, 26, '#FFD3E0', layer);
          E('path', { d: arcBetween(Bc, Ac, Cc, 32), fill: 'none', stroke: '#E0477F', 'stroke-width': 2 }, layer);
          E('path', { d: arcBetween(Cc, Ac, Bc, 32), fill: 'none', stroke: '#E0477F', 'stroke-width': 2 }, layer);
        }
        T(130, 182, '같은 표시 = 길이가 같거나 각이 같음', 'lbl sm', layer);
        info.pts = { A: Ac, B: Bc, C: Cc }; info.vals = { cond: cond, AB: dist(Ac, Bc), BC: dist(Bc, Cc), CA: dist(Cc, Ac) };
        break;
      }

      /* ---------- 예각/직각/둔각 삼각형 ---------- */
      case 'triKind': {
        var kind = spec.kind, tri;
        if (kind === 'right') {
          tri = [{ x: 0, y: 0 }, { x: 130, y: 0 }, { x: 0, y: -105 }];
        } else if (kind === 'obtuse') {
          tri = [{ x: 0, y: 0 }, { x: 190, y: 0 }, { x: 95, y: -48 }];
        } else {
          tri = [{ x: 0, y: 0 }, { x: 150, y: 0 }, { x: 70, y: -102 }];
        }
        var f7 = fitter(tri, W, H, 30);
        var P7 = tri.map(f7.map);
        poly(P7, { fill: '#F1FBF7', stroke: '#0E9E71' }, layer);
        if (kind === 'right') { rightMark(P7[0], P7[1], P7[2], 13, layer, '#0E9E71'); T(P7[0].x + 22, P7[0].y - 20, '직각', 'lbl sm', layer); }
        if (kind === 'obtuse') { T(bisPos(P7[2], P7[0], P7[1], 40).x, bisPos(P7[2], P7[0], P7[1], 40).y, '둔각', 'lbl sm', layer); }
        if (kind === 'acute') { T(130, 20, '예각삼각형', 'lbl sm', layer); }
        info.pts = { A: P7[2], B: P7[0], C: P7[1] }; info.vals = { kind: kind };
        break;
      }

      /* ---------- 외심 + 외접원 ---------- */
      case 'circum': {
        var B4 = { x: 0, y: 0 }, C4 = { x: 140, y: 0 }, A4 = { x: 66, y: -104 };
        var cc = circum(B4, C4, A4);
        var f8 = fitter([A4, { x: cc.x - cc.r, y: cc.y - cc.r }, { x: cc.x + cc.r, y: cc.y + cc.r }], W, H, 26);
        var Aa = f8.map(A4), Bb = f8.map(B4), Cb = f8.map(C4), Oo = f8.map(cc);
        circle(Oo, cc.r * f8.s, { stroke: '#9B6BFF', w: 2, dash: '5 5' }, layer);
        poly([Aa, Bb, Cb], { fill: '#F6F2FF', stroke: '#0E9E71' }, layer);
        dot(Oo, 4, { fill: '#7448E0' }, layer);
        line(Oo, Aa, { stroke: '#7448E0', w: 2, dash: '4 4' }, layer);
        var mid = { x: (Oo.x + Aa.x) / 2, y: (Oo.y + Aa.y) / 2 };
        T(mid.x + 12, mid.y, spec.r + 'cm', 'lbl', layer);
        T(Oo.x - 10, Oo.y - 8, '외심', 'lbl sm', layer, 'end');
        info.pts = { A: Aa, B: Bb, C: Cb, O: Oo }; info.vals = { r: dist(Oo, Aa) };
        break;
      }

      /* ---------- 내심 + 내접원 ---------- */
      case 'incenterR': {
        var B5 = { x: 0, y: 0 }, C5 = { x: 150, y: 0 }, A5 = { x: 70, y: -108 };
        var inc = incenter(A5, B5, C5);
        var f9 = fitter([A5, B5, C5], W, H, 30);
        var A2p = f9.map(A5), B2p = f9.map(B5), C2p = f9.map(C5), I2 = f9.map(inc);
        poly([A2p, B2p, C2p], { fill: '#F1FBF7', stroke: '#0E9E71' }, layer);
        circle(I2, inc.r * f9.s, { stroke: '#E4820A', w: 2, dash: '5 5' }, layer);
        dot(I2, 4, { fill: '#E4820A' }, layer);
        var foot = footOnLine(I2, B2p, C2p);
        line(I2, foot, { stroke: '#E4820A', w: 2 }, layer);
        rightMark(foot, B2p, I2, 8, layer, '#E4820A');
        T((I2.x + foot.x) / 2 + 4, (I2.y + foot.y) / 2 - 4, spec.r + 'cm', 'lbl', layer, 'start');
        T(I2.x + 12, I2.y - 8, '내심', 'lbl sm', layer, 'start');
        info.pts = { A: A2p, B: B2p, C: C2p, I: I2 }; info.vals = { r: dist(I2, foot) };
        break;
      }

      /* ---------- 내심과 ∠BIC ---------- */
      case 'incenterAngle': {
        var C6 = 180 - spec.A - 62, B6 = 62;
        var b2 = { x: 0, y: 0 }, c2 = { x: 150, y: 0 };
        var a2 = triFrom(b2, c2, B6, C6);
        var inc2 = incenter(a2, b2, c2);
        var f10 = fitter([a2, b2, c2], W, H, 32);
        var Ai = f10.map(a2), Bi = f10.map(b2), Ci = f10.map(c2), Ii = f10.map(inc2);
        poly([Ai, Bi, Ci], { fill: '#F1FBF7', stroke: '#0E9E71' }, layer);
        line(Ii, Bi, { stroke: '#E4820A', w: 1.9 }, layer);
        line(Ii, Ci, { stroke: '#E4820A', w: 1.9 }, layer);
        line(Ii, Ai, { stroke: '#E4820A', w: 1.9, dash: '4 4' }, layer);
        sector(Ai, Bi, Ci, 26, '#FFE6B8', layer);
        sector(Ii, Bi, Ci, 26, '#FFD3E0', layer);
        labelPt(bisPos(Ai, Bi, Ci, 42), spec.A + '°', 'lbl', 'middle', layer);
        labelPt(bisPos(Ii, Bi, Ci, 40), '?', 'lbl q', 'middle', layer);
        dot(Ii, 4, { fill: '#E4820A' }, layer);
        T(Ii.x, Ii.y + 17, 'I', 'lbl sm', layer);
        info.pts = { A: Ai, B: Bi, C: Ci, I: Ii };
        info.vals = { A: spec.A, BIC: 90 + spec.A / 2 };
        break;
      }

      /* ---------- 중심각 ↔ 원주각 ---------- */
      case 'circleAng': {
        var O = { x: 130, y: 95 }, R = 66;
        var th = spec.ask === 'central' ? spec.given * 2 : spec.given;
        var aA = 90 + th / 2, aB = 90 - th / 2;
        var A = polar(O, R, aA), B = polar(O, R, aB), P = polar(O, R, 270);
        circle(O, R, { stroke: '#B9C2DE', w: 2.2 }, layer);
        line(O, A, { stroke: '#7448E0', w: 2 }, layer);
        line(O, B, { stroke: '#7448E0', w: 2 }, layer);
        line(P, A, { stroke: '#3D6BFF', w: 2 }, layer);
        line(P, B, { stroke: '#3D6BFF', w: 2 }, layer);
        sector(O, A, B, 24, '#E4DAFF', layer);
        sector(P, A, B, 26, '#CFE3FF', layer);
        dot(O, 3.6, { fill: '#7448E0' }, layer);
        T(O.x, O.y - 8, 'O', 'lbl sm', layer);
        T(A.x, A.y - 9, 'A', 'lbl sm', layer);
        T(B.x, B.y - 9, 'B', 'lbl sm', layer);
        T(P.x, P.y + 16, 'P', 'lbl sm', layer);
        if (spec.ask === 'central') {
          labelPt(bisPos(O, A, B, 44), '?', 'lbl q', 'middle', layer);
          labelPt(bisPos(P, A, B, 46), spec.given + '°', 'lbl', 'middle', layer);
        } else {
          labelPt(bisPos(O, A, B, 44), spec.given + '°', 'lbl', 'middle', layer);
          labelPt(bisPos(P, A, B, 46), '?', 'lbl q', 'middle', layer);
        }
        info.pts = { O: O, A: A, B: B, P: P }; info.vals = { central: th, inscribed: th / 2 };
        break;
      }

      /* ---------- 접선의 길이 ---------- */
      case 'tangentLen': {
        var s = 6.0, O2 = { x: 88, y: 96 }, r2r = spec.r * s, d2 = spec.d * s;
        var P2 = { x: O2.x + d2, y: O2.y };
        var al = Math.acos(spec.r / spec.d) / DEG;
        var T1 = polar(O2, r2r, al), T2 = polar(O2, r2r, -al);
        var f11 = fitter([{ x: O2.x - r2r, y: O2.y - r2r }, { x: P2.x, y: O2.y + r2r }, T1, T2, P2], W, H, 24);
        var Oc = f11.map(O2), Pc = f11.map(P2), Tc1 = f11.map(T1), Tc2 = f11.map(T2);
        circle(Oc, r2r * f11.s, { stroke: '#B9C2DE', w: 2.2 }, layer);
        line(Pc, Tc1, { stroke: '#3D6BFF', w: 2.3 }, layer);
        line(Pc, Tc2, { stroke: '#3D6BFF', w: 2.3 }, layer);
        line(Oc, Pc, { stroke: '#7448E0', w: 1.8, dash: '5 4' }, layer);
        line(Oc, Tc1, { stroke: '#7448E0', w: 2 }, layer);
        rightMark(Tc1, Oc, Pc, 9, layer);
        dot(Oc, 3.4, { fill: '#7448E0' }, layer);
        T(Oc.x, Oc.y - 7, 'O', 'lbl sm', layer);
        T(Pc.x + 8, Pc.y + 4, 'P', 'lbl sm', layer, 'start');
        T((Oc.x + Pc.x) / 2, Oc.y - 8, spec.d + 'cm', 'lbl', layer);
        T((Oc.x + Tc1.x) / 2 + 8, (Oc.y + Tc1.y) / 2, spec.r + 'cm', 'lbl', layer, 'start');
        T((Pc.x + Tc2.x) / 2, (Pc.y + Tc2.y) / 2 + 14, '?', 'lbl q', layer);
        info.pts = { O: Oc, P: Pc, T1: Tc1, T2: Tc2 }; info.vals = { r: spec.r, d: spec.d, tangent: Math.sqrt(spec.d * spec.d - spec.r * spec.r) };
        break;
      }

      /* ---------- 접선과 반지름 ---------- */
      case 'tangent90': {
        var O3 = { x: 130, y: 108 }, R3 = 60;
        var Tt = polar(O3, R3, 90);
        circle(O3, R3, { stroke: '#B9C2DE', w: 2.2 }, layer);
        line({ x: Tt.x - 62, y: Tt.y }, { x: Tt.x + 62, y: Tt.y }, { stroke: '#3D6BFF', w: 2.4 }, layer);
        line(O3, Tt, { stroke: '#7448E0', w: 2.2 }, layer);
        rightMark(Tt, O3, { x: Tt.x + 50, y: Tt.y }, 12, layer);
        dot(O3, 3.4, { fill: '#7448E0' }, layer);
        T(O3.x, O3.y + 17, 'O', 'lbl sm', layer);
        T(Tt.x, Tt.y - 12, 'T', 'lbl sm', layer);
        T(Tt.x + 26, Tt.y - 16, '?', 'lbl q', layer);
        T(Tt.x + 48, Tt.y + 18, '접선', 'lbl sm', layer);
        info.pts = { O: O3, T: Tt }; info.vals = { angle: 90 };
        break;
      }

      /* ---------- 지름이 만드는 원주각 ---------- */
      case 'semiCircle': {
        var O4 = { x: 130, y: 108 }, R4 = 62;
        var A4b = { x: O4.x - R4, y: O4.y }, B4b = { x: O4.x + R4, y: O4.y }, Pp = polar(O4, R4, 58);
        circle(O4, R4, { stroke: '#B9C2DE', w: 2.2 }, layer);
        line(A4b, B4b, { stroke: '#7448E0', w: 2.2 }, layer);
        line(Pp, A4b, { stroke: '#3D6BFF', w: 2.2 }, layer);
        line(Pp, B4b, { stroke: '#3D6BFF', w: 2.2 }, layer);
        sector(Pp, A4b, B4b, 26, '#CFE3FF', layer);
        dot(O4, 3.4, { fill: '#7448E0' }, layer);
        T(O4.x, O4.y + 16, 'O', 'lbl sm', layer);
        T(A4b.x + 4, A4b.y - 8, 'A', 'lbl sm', layer);
        T(B4b.x - 4, B4b.y - 8, 'B', 'lbl sm', layer);
        T(Pp.x, Pp.y - 10, 'P', 'lbl sm', layer);
        labelPt(bisPos(Pp, A4b, B4b, 44), '?', 'lbl q', 'middle', layer);
        info.pts = { O: O4, A: A4b, B: B4b, P: Pp }; info.vals = { angle: 90 };
        break;
      }

      /* ---------- 직각삼각형 (피타고라스) ---------- */
      case 'rightTri': {
        var a = spec.a, b = spec.b, c = spec.c;
        if (!b && c) b = Math.sqrt(c * c - a * a);
        if (!c) c = Math.sqrt(a * a + b * b);
        var C7 = { x: 0, y: 0 }, B7 = { x: a, y: 0 }, A7 = { x: 0, y: -b };
        var f12 = fitter([A7, B7, C7], W, H, 38);
        var Ap2 = f12.map(A7), Bp2 = f12.map(B7), Cp2 = f12.map(C7);
        poly([Ap2, Bp2, Cp2], { fill: '#FFF8EC', stroke: '#E4820A' }, layer);
        rightMark(Cp2, Bp2, Ap2, 11, layer, '#E4820A');
        T((Cp2.x + Bp2.x) / 2, Cp2.y + 16, a + 'cm', 'lbl', layer);
        T(Cp2.x - 12, (Cp2.y + Ap2.y) / 2, b + 'cm', 'lbl', layer, 'end');
        T((Ap2.x + Bp2.x) / 2 + 12, (Ap2.y + Bp2.y) / 2 - 4, spec.ask === 'c' ? '?' : c + 'cm', spec.ask === 'c' ? 'lbl q' : 'lbl', layer, 'start');
        info.pts = { A: Ap2, B: Bp2, C: Cp2 }; info.vals = { a: a, b: b, c: c };
        break;
      }

      /* ---------- 닮음 ---------- */
      case 'similar': {
        var kk = spec.k || 2, u = 26;
        var small = [{ x: 0, y: 0 }, { x: 3 * u, y: 0 }, { x: 0, y: -4 * u }];
        var large = [{ x: 3 * u + 34, y: 0 }, { x: 3 * u + 34 + 3 * u * kk, y: 0 }, { x: 3 * u + 34, y: -4 * u * kk }];
        var f13 = fitter(small.concat(large), W, H, 26);
        var S = small.map(f13.map), L = large.map(f13.map);
        poly(S, { fill: '#FFF8EC', stroke: '#E4820A' }, layer);
        poly(L, { fill: '#FFF3E0', stroke: '#E4820A' }, layer);
        rightMark(S[0], S[1], S[2], 9, layer, '#E4820A');
        rightMark(L[0], L[1], L[2], 9, layer, '#E4820A');
        T((S[0].x + S[1].x) / 2, S[0].y + 14, '3', 'lbl sm', layer);
        T(S[0].x - 8, (S[0].y + S[2].y) / 2, '4', 'lbl sm', layer, 'end');
        T((L[0].x + L[1].x) / 2, L[0].y + 14, (3 * kk) + '', 'lbl sm', layer);
        T(L[0].x - 8, (L[0].y + L[2].y) / 2, (4 * kk) + '', 'lbl sm', layer, 'end');
        T((S[1].x + S[2].x) / 2 + 2, 24, spec.area ? '넓이 ' + spec.area + 'cm²' : '작은 도형', 'lbl sm', layer);
        T((L[1].x + L[2].x) / 2 - 6, 24, spec.ask === 'ratio' ? '넓이 ?배' : '넓이 ?', 'lbl sm', layer);
        T(130, 182, '닮음비 1 : ' + kk, 'lbl sm', layer);
        info.pts = { small: S, large: L }; info.vals = { k: kk, areaRatio: kk * kk };
        break;
      }

      /* ---------- 직육면체 ---------- */
      case 'cuboid': {
        var sf = 1, aa = spec.a, bb = spec.b, cc2 = spec.c;
        var wmax = Math.max(aa, bb), hmax = Math.max(cc2, Math.min(aa, bb));
        var sc = Math.min(120 / Math.max(wmax, 1), 74 / Math.max(cc2, 1), 22);
        var Wd = aa * sc, Hd = cc2 * sc, Dd = bb * sc * 0.55;
        var ox = 74 - Wd / 2 + 10, oy = 128;
        var p1 = { x: ox, y: oy }, p2 = { x: ox + Wd, y: oy }, p3 = { x: ox + Wd, y: oy - Hd }, p4 = { x: ox, y: oy - Hd };
        var dp = { x: Dd * 0.8, y: -Dd * 0.62 };
        var off = function (p) { return { x: p.x + dp.x, y: p.y + dp.y }; };
        // 뒤·위·옆면
        poly([off(p4), off(p3), p3, p4], { fill: '#EAF4FF', stroke: '#0F86C4', w: 2 }, layer);
        poly([off(p1), off(p2), off(p3), off(p4)], { fill: '#F5FAFF', stroke: '#0F86C4', w: 2 }, layer);
        poly([off(p2), off(p3), p3, p2], { fill: '#DCEEFF', stroke: '#0F86C4', w: 2 }, layer);
        poly([p1, p2, p3, p4], { fill: '#FFFFFF', stroke: '#0F86C4', w: 2.4 }, layer);
        T((p1.x + p2.x) / 2, p1.y + 15, aa + 'cm', 'lbl', layer);
        T((p2.x + p3.x) / 2 + 26, (p2.y + p3.y) / 2 + 2, cc2 + 'cm', 'lbl', layer, 'start');
        T((p2.x + off(p2).x) / 2 + 16, (p2.y + off(p2).y) / 2 + 16, bb + 'cm', 'lbl', layer, 'middle');
        T(130, 176, spec.ask === 'V' ? '부피 = ?' : '겉넓이 = ?', 'lbl q', layer);
        info.pts = { p1: p1, p2: p2, p3: p3, p4: p4, dp: dp };
        info.vals = { a: aa, b: bb, c: cc2, V: aa * bb * cc2, S: 2 * (aa * bb + bb * cc2 + aa * cc2) };
        break;
      }

      /* ---------- 원기둥 ---------- */
      case 'cylinder': {
        var r = spec.r, h = spec.h;
        var sc2 = Math.min(58 / Math.max(r, 1), 96 / Math.max(h, 1));
        var rx = r * sc2, ry = rx * 0.32, hh = h * sc2;
        var cx = 118, cy = 150;
        poly([{ x: cx - rx, y: cy - hh }, { x: cx - rx, y: cy }, { x: cx + rx, y: cy }, { x: cx + rx, y: cy - hh }], { fill: '#EAF7FF', stroke: '#0F86C4', w: 2.2 }, layer);
        E('ellipse', { cx: cx, cy: cy, rx: rx, ry: ry, fill: '#DCEEFF', stroke: '#0F86C4', 'stroke-width': 2 }, layer);
        E('ellipse', { cx: cx, cy: cy - hh, rx: rx, ry: ry, fill: '#FFFFFF', stroke: '#0F86C4', 'stroke-width': 2.2 }, layer);
        line({ x: cx, y: cy - hh }, { x: cx + rx, y: cy - hh }, { stroke: '#7448E0', w: 1.8, dash: '3 3' }, layer);
        T(cx + rx / 2, cy - hh - 6, r + 'cm', 'lbl', layer);
        line({ x: cx + rx + 12, y: cy - hh }, { x: cx + rx + 12, y: cy }, { stroke: '#7448E0', w: 1.8, dash: '3 3' }, layer);
        T(cx + rx + 24, cy - hh / 2, h + 'cm', 'lbl', layer, 'start');
        T(130, 180, spec.ask === 'S' ? '겉넓이 = ?' : '부피 = ?', 'lbl q', layer);
        info.pts = { topC: { x: cx, y: cy - hh }, botC: { x: cx, y: cy }, right: { x: cx + rx, y: cy }, topRight: { x: cx + rx, y: cy - hh } };
        info.vals = { r: r, h: h, V: Math.PI * r * r * h, S: 2 * Math.PI * r * r + 2 * Math.PI * r * h };
        break;
      }

      /* ---------- 원뿔 ---------- */
      case 'cone': {
        var r2v = spec.r, h2 = spec.h, l = Math.hypot(r2v, h2);
        var sc3 = Math.min(52 / Math.max(r2v, 1), 96 / Math.max(h2, 1));
        var rx2 = r2v * sc3, ry2 = rx2 * 0.3, hh2 = h2 * sc3;
        var cx2 = 110, cy2 = 150;
        poly([{ x: cx2, y: cy2 - hh2 }, { x: cx2 - rx2, y: cy2 }, { x: cx2 + rx2, y: cy2 }], { fill: '#EAF7FF', stroke: '#0F86C4', w: 2.2 }, layer);
        E('path', { d: 'M' + (cx2 - rx2) + ' ' + cy2 + ' A' + rx2 + ' ' + ry2 + ' 0 0 0 ' + (cx2 + rx2) + ' ' + cy2, fill: 'none', stroke: '#0F86C4', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, layer);
        line({ x: cx2, y: cy2 - hh2 }, { x: cx2, y: cy2 }, { stroke: '#7448E0', w: 1.8, dash: '4 4' }, layer);
        rightMark({ x: cx2, y: cy2 }, { x: cx2 + 40, y: cy2 }, { x: cx2, y: cy2 - hh2 }, 9, layer, '#7448E0');
        line({ x: cx2, y: cy2 }, { x: cx2 + rx2, y: cy2 }, { stroke: '#7448E0', w: 1.8, dash: '3 3' }, layer);
        T(cx2 + rx2 / 2, cy2 + 16, r2v + 'cm', 'lbl', layer);
        T(cx2 - 8, cy2 - hh2 / 2, h2 + 'cm', 'lbl', layer, 'end');
        if (spec.ask === 'ratio') {
          var cx3 = 205, rx3 = rx2 * 0.92, ry3 = ry2 * 0.92;
          poly([{ x: cx3 - rx3, y: cy2 - hh2 }, { x: cx3 - rx3, y: cy2 }, { x: cx3 + rx3, y: cy2 }, { x: cx3 + rx3, y: cy2 - hh2 }], { fill: '#F4FAFF', stroke: '#0F86C4', w: 2, dash: '5 4' }, layer);
          E('ellipse', { cx: cx3, cy: cy2, rx: rx3, ry: ry3, fill: 'none', stroke: '#0F86C4', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, layer);
          E('ellipse', { cx: cx3, cy: cy2 - hh2, rx: rx3, ry: ry3, fill: 'none', stroke: '#0F86C4', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, layer);
          T(cx3, cy2 - hh2 / 2, '기둥', 'lbl sm', layer);
          T(160, cy2 - hh2 / 2, '?', 'lbl q', layer);
        }
        T(130, 182, spec.ask === 'ratio' ? '원뿔 : 기둥 = ?' : '부피 = ?', 'lbl q', layer);
        info.pts = { apex: { x: cx2, y: cy2 - hh2 }, baseR: { x: cx2 + rx2, y: cy2 }, baseL: { x: cx2 - rx2, y: cy2 }, baseC: { x: cx2, y: cy2 } };
        info.vals = { r: r2v, h: h2, l: l, V: Math.PI * r2v * r2v * h2 / 3, S: Math.PI * r2v * r2v + Math.PI * r2v * l };
        break;
      }

      default:
        T(130, 100, '도형을 그릴 수 없어요', 'lbl', layer);
    }

    /* 기록 (검산용) */
    audit.push({ id: id, t: spec.t, spec: spec, pts: info.pts, vals: info.vals });
    return info;
  }

  /* ============================================================
     계산 도우미
     ============================================================ */
  function triFrom(B, C, bDeg, cDeg) {
    var d1 = { x: Math.cos(bDeg * DEG), y: -Math.sin(bDeg * DEG) };
    var d2 = { x: -Math.cos(cDeg * DEG), y: -Math.sin(cDeg * DEG) };
    return intersect(B, d1, C, d2);
  }
  function polar(O, R, deg) { return { x: O.x + R * Math.cos(deg * DEG), y: O.y - R * Math.sin(deg * DEG) }; }
  function circum(A, B, C) {
    var d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
    var ux = ((A.x * A.x + A.y * A.y) * (B.y - C.y) + (B.x * B.x + B.y * B.y) * (C.y - A.y) + (C.x * C.x + C.y * C.y) * (A.y - B.y)) / d;
    var uy = ((A.x * A.x + A.y * A.y) * (C.x - B.x) + (B.x * B.x + B.y * B.y) * (A.x - C.x) + (C.x * C.x + C.y * C.y) * (B.x - A.x)) / d;
    var O = { x: ux, y: uy };
    return { x: ux, y: uy, r: dist(O, A) };
  }
  function incenter(A, B, C) {
    var a = dist(B, C), b = dist(C, A), c = dist(A, B), s = a + b + c;
    var I = { x: (a * A.x + b * B.x + c * C.x) / s, y: (a * A.y + b * B.y + c * C.y) / s };
    var area = Math.abs((B.x - A.x) * (C.y - A.y) - (C.x - A.x) * (B.y - A.y)) / 2;
    return { x: I.x, y: I.y, r: 2 * area / s };
  }
  function footOnLine(P, A, B) {
    var u = norm({ x: B.x - A.x, y: B.y - A.y });
    var t = (P.x - A.x) * u.x + (P.y - A.y) * u.y;
    return { x: A.x + u.x * t, y: A.y + u.y * t };
  }
  function arcBetween(v, p1, p2, r) {
    var a1 = Math.atan2(p1.y - v.y, p1.x - v.x), a2 = Math.atan2(p2.y - v.y, p2.x - v.x);
    var d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    var s = { x: v.x + r * Math.cos(a1), y: v.y + r * Math.sin(a1) };
    var e = { x: v.x + r * Math.cos(a1 + d), y: v.y + r * Math.sin(a1 + d) };
    return 'M' + r2(s.x) + ' ' + r2(s.y) + ' A' + r2(r) + ' ' + r2(r) + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + r2(e.x) + ' ' + r2(e.y);
  }

  /* ============================================================
     보조선 그리기
     ============================================================ */
  function hint(info, hintObj) {
    var L = info.hintLayer, k = hintObj.k, p = info.pts, v = info.vals, spec = info.spec;
    clear(L);
    if (k === 'sum' && p.A) {
      var u = norm({ x: p.C.x - p.B.x, y: p.C.y - p.B.y });
      var len = Math.max(dist(p.A, p.B), dist(p.A, p.C)) * 0.95;
      line({ x: p.A.x - u.x * len, y: p.A.y - u.y * len }, { x: p.A.x + u.x * len, y: p.A.y + u.y * len }, { cls: 'hintline' }, L);
      labelPt({ x: p.A.x - u.x * (len * 0.55), y: p.A.y - u.y * (len * 0.55) - 6 }, '평행', 'lbl sm', 'middle', L);
    } else if (k === 'ext' && p.A) {
      var u2 = norm({ x: p.X.x - p.C.x, y: p.X.y - p.C.y });
      line(p.C, { x: p.X.x + u2.x * 24, y: p.X.y + u2.y * 24 }, { cls: 'hintline' }, L);
      labelPt(bisPos(p.B, p.A, p.C, 52), '엇각', 'lbl sm', 'middle', L);
      labelPt(bisPos(p.A, p.B, p.C, 50), 'A?' , 'lbl sm', 'middle', L);
    } else if (k === 'z' && p.U) {
      var dirx = p.L.x > p.U.x ? -1 : 1;
      line({ x: p.U.x + dirx * 46, y: p.U.y }, p.L, { cls: 'hintline' }, L);
      line(p.L, { x: p.L.x - dirx * 46, y: p.L.y }, { cls: 'hintline' }, L);
    } else if (k === 'ratio' && p.A) {
      line(p.A, { x: (p.B.x + p.C.x) / 2, y: p.B.y }, { cls: 'hintline' }, L);
      T(130, 20, '180° ÷ 9칸 = 20°', 'lbl sm', L);
    } else if (k === 'alt' && p.A) {
      var M = { x: (p.B.x + p.C.x) / 2, y: p.B.y };
      line(p.A, M, { cls: 'hintline' }, L);
      rightMark(M, p.C, p.A, 9, L, '#E04A8C');
      labelPt({ x: (p.B.x + M.x) / 2, y: p.B.y - 8 }, '= ' + ('같음'), 'lbl sm', 'middle', L);
      labelPt({ x: (M.x + p.C.x) / 2, y: p.B.y - 8 }, '= 같음', 'lbl sm', 'middle', L);
    } else if (k === 'marks' && p.A) {
      var mid = { x: (p.B.x + p.C.x) / 2, y: p.B.y };
      circle({ x: p.A.x, y: p.A.y - 14 }, 9, { stroke: '#E04A8C', w: 2, dash: '4 3' }, L);
    } else if (k === 'circum' && p.A) {
      var cc = circum(p.A, p.B, p.C);
      circle(cc, cc.r, { stroke: '#E04A8C', w: 2, dash: '6 5' }, L);
      dot(cc, 3.6, { fill: '#E04A8C' }, L);
      var mids = [{ a: p.A, b: p.B }, { a: p.B, b: p.C }, { a: p.C, b: p.A }];
      mids.forEach(function (m) {
        var mp = { x: (m.a.x + m.b.x) / 2, y: (m.a.y + m.b.y) / 2 };
        var uu = norm({ x: m.b.x - m.a.x, y: m.b.y - m.a.y });
        line({ x: mp.x - uu.y * 16, y: mp.y + uu.x * 16 }, { x: mp.x + uu.y * 16, y: mp.y - uu.x * 16 }, { cls: 'hintline', w: 2 }, L);
      });
      T(cc.x, cc.y - 8, '외심', 'lbl sm', L);
    } else if (k === 'bisector' && p.A) {
      var inc = incenter(spec.t === 'incenterAngle' ? p.A : p.A, p.B, p.C);
      [p.A, p.B, p.C].forEach(function (vv) { line(vv, inc, { cls: 'hintline' }, L); });
      dot(inc, 3.4, { fill: '#E04A8C' }, L);
    } else if (k === 'half' && p.O) {
      var O = p.O, P = p.P;
      var u3 = norm({ x: P.x - O.x, y: P.y - O.y });
      var far = { x: O.x - u3.x * (dist(P, O)), y: O.y - u3.y * (dist(P, O)) };
      line(P, far, { cls: 'hintline' }, L);
      dot(O, 3.2, { fill: '#E04A8C' }, L);
    } else if (k === 'radius' && p.O) {
      var T0 = p.T1 || p.T;
      line(p.O, T0, { cls: 'hintline' }, L);
      var other = p.T2 || { x: T0.x + 50, y: T0.y };
      rightMark(T0, p.O, other, 10, L, '#E04A8C');
    } else if (k === 'pyth' && p.A) {
      var A = p.A, B = p.B, C = p.C;
      var uu2 = norm({ x: B.x - A.x, y: B.y - A.y });
      var nrm = { x: -uu2.y, y: uu2.x };
      var dC = (C.x - A.x) * nrm.x + (C.y - A.y) * nrm.y;
      if (dC > 0) nrm = { x: -nrm.x, y: -nrm.y };
      var Lc = dist(A, B);
      poly([A, B, { x: B.x + nrm.x * Lc, y: B.y + nrm.y * Lc }, { x: A.x + nrm.x * Lc, y: A.y + nrm.y * Lc }], { fill: 'none', stroke: '#E04A8C', w: 2, cls: 'hintline' }, L);
      T((A.x + B.x) / 2 + nrm.x * Lc / 2, (A.y + B.y) / 2 + nrm.y * Lc / 2, 'c²', 'lbl sm', L);
    } else if (k === 'scale' && p.small) {
      [0, 1, 2].forEach(function (i) {
        line(p.small[i], p.large[i], { cls: 'hintline', w: 1.6 }, L);
      });
      T(130, 20, '가로 ×' + v.k + ', 세로 ×' + v.k + ' → 넓이 ×' + v.areaRatio, 'lbl sm', L);
    } else if (k === 'net' && p.topC) {
      line({ x: p.topRight.x + 14, y: p.topRight.y }, { x: p.topRight.x + 14, y: p.botC.y }, { cls: 'hintline' }, L);
      T(p.topRight.x + 22, (p.topRight.y + p.botC.y) / 2, '높이', 'lbl sm', L, 'start');
      line(p.topC, p.topRight, { cls: 'hintline' }, L);
      T((p.topC.x + p.topRight.x) / 2, p.topC.y - 6, '밑면 반지름', 'lbl sm', L);
    } else if (k === 'third' && p.apex) {
      line(p.apex, p.baseR, { cls: 'hintline' }, L);
      T((p.apex.x + p.baseR.x) / 2 + 4, (p.apex.y + p.baseR.y) / 2, '모선', 'lbl sm', L, 'start');
      var cc3 = { x: 130, y: 150 };
      T(130, 22, '뿔 3개 = 기둥 1개', 'lbl sm', L);
    } else if (k === 'net' && p.p1) {
      line(p.p1, p.p4, { cls: 'hintline' }, L);
      line(p.p2, p.p3, { cls: 'hintline' }, L);
    } else if (k === 'third' && p.A) {
      T(130, 20, '뿔 1/3 + 1/3 + 1/3 = 기둥 1', 'lbl sm', L);
    }
    return true;
  }

  return {
    fig: fig, hint: hint, audit: audit,
    E: E, T: T, clear: clear, dist: dist, norm: norm, angAt: angAt, intersect: intersect,
    sector: sector, bisPos: bisPos, rightMark: rightMark, tick: tick, line: line, circle: circle,
    poly: poly, dot: dot, polar: polar, circum: circum, incenter: incenter, footOnLine: footOnLine,
    triFrom: triFrom, fitter: fitter, arcBetween: arcBetween, labelPt: labelPt
  };
})();
