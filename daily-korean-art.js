/* ============================================================
   daily-korean-art.js — 매일국어 그림 카드 (SVG)
   ------------------------------------------------------------
   · 낱말마다 수채화 삽화 한 장(assets/daily-korean/art/{코드}.webp 256×256)을 그대로 보여 준다
   · 삽화가 없는 낱말은 예전 SVG 그림으로 대신한다 (fallback)
   · window.dkArt(keys, tint, word) → <img class="art"> 또는 카드 SVG 문자열
   ============================================================ */
(function () {
  'use strict';

  var C = {
    sun: '#FFC53D', sunD: '#F5A623', moon: '#FFD966',
    leaf: '#5FBF6A', leafD: '#3F9E50', trunk: '#A9744F',
    sky: '#8FC7F0', deep: '#5C86B5', snow: '#FFFFFF',
    water: '#5CB3E8', waterD: '#2F8FCE', cloud: '#EAF3FC', cloudL: '#C9DEF2',
    skin: '#FFD9B8', skinD: '#EFC09B',
    red: '#E2544C', pink: '#F06292', gold: '#FFD54A',
    ink: '#3A4660', gray: '#9AA7B8', grayD: '#7C8A9C',
    purple: '#9B7BE0', blue: '#5B8DEF', green: '#4CB782', orange: '#F2994A',
    paper: '#FFFFFF', wood: '#D9A566'
  };

  function g(cx, cy, s, inner) {
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')">' + inner + '</g>';
  }

  /* ---------- 그림 하나하나 (중심 0,0 · 반지름 40 안쪽) ---------- */
  var A = {
    sun: function () {
      var out = '<circle r="26" fill="' + C.sun + '"/>';
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        var x1 = Math.cos(a) * 32, y1 = Math.sin(a) * 32;
        var x2 = Math.cos(a) * 42, y2 = Math.sin(a) * 42;
        out += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) +
          '" stroke="' + C.sunD + '" stroke-width="5" stroke-linecap="round"/>';
      }
      return out + '<circle r="17" fill="#FFE08A"/>';
    },
    moon: function () {
      return '<path d="M8,-30 A30,30 0 1,0 8,30 A24,24 0 1,1 8,-30 Z" fill="' + C.moon + '"/>' +
        '<circle cx="-18" cy="-6" r="3.4" fill="#F0C55A"/>' +
        '<circle cx="-8" cy="12" r="2.6" fill="#F0C55A"/>' +
        '<path d="M22,-22 l3.2,7 7,3.2 -7,3.2 -3.2,7 -3.2,-7 -7,-3.2 7,-3.2 Z" fill="' + C.gold + '"/>';
    },
    star: function () {
      return '<path d="M0,-34 L9.5,-11 L34,-9 L15,7 L21,31 L0,18 L-21,31 L-15,7 L-34,-9 L-9.5,-11 Z" fill="' + C.gold + '" stroke="#E8B41E" stroke-width="2"/>';
    },
    cloud: function () {
      return '<g fill="' + C.cloud + '" stroke="' + C.cloudL + '" stroke-width="3">' +
        '<circle cx="-16" cy="2" r="18"/><circle cx="10" cy="-6" r="21"/><circle cx="28" cy="6" r="14"/>' +
        '<rect x="-30" y="2" width="60" height="18" rx="9"/></g>';
    },
    rain: function () {
      return A.cloud() +
        '<g stroke="' + C.water + '" stroke-width="5" stroke-linecap="round">' +
        '<line x1="-14" y1="22" x2="-20" y2="36"/><line x1="4" y1="22" x2="-2" y2="36"/><line x1="22" y1="22" x2="16" y2="36"/></g>';
    },
    rainbow: function () {
      return '<path d="M-36,26 A36,36 0 0,1 36,26" fill="none" stroke="' + C.red + '" stroke-width="7"/>' +
        '<path d="M-27,26 A27,27 0 0,1 27,26" fill="none" stroke="' + C.orange + '" stroke-width="7"/>' +
        '<path d="M-18,26 A18,18 0 0,1 18,26" fill="none" stroke="' + C.leaf + '" stroke-width="7"/>' +
        '<path d="M-9,26 A9,9 0 0,1 9,26" fill="none" stroke="' + C.sky + '" stroke-width="7"/>';
    },
    mountain: function () {
      return '<path d="M-38,30 L-10,-26 L18,30 Z" fill="' + C.deep + '"/>' +
        '<path d="M-14,-8 L-10,-26 L-4,-14 Z" fill="' + C.snow + '"/>' +
        '<path d="M-2,30 L24,-14 L46,30 Z" fill="#7FA8CE"/>' +
        '<path d="M20,0 L24,-14 L28,0 Z" fill="' + C.snow + '"/>';
    },
    tree: function () {
      return '<rect x="-6" y="4" width="12" height="30" rx="5" fill="' + C.trunk + '"/>' +
        '<circle cx="0" cy="-10" r="22" fill="' + C.leaf + '"/>' +
        '<circle cx="-17" cy="4" r="14" fill="' + C.leafD + '"/>' +
        '<circle cx="17" cy="4" r="14" fill="' + C.leaf + '"/>' +
        '<circle cx="-6" cy="-22" r="5" fill="#7ED08A"/>';
    },
    leaf: function () {
      return '<path d="M-24,26 C-30,-6 -6,-30 26,-30 C30,4 6,30 -24,26 Z" fill="' + C.leaf + '"/>' +
        '<path d="M-22,24 C-8,8 6,-8 24,-28" fill="none" stroke="' + C.leafD + '" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M-8,10 L2,2 M-2,2 L6,-6 M-14,16 L-6,10" stroke="' + C.leafD + '" stroke-width="2.4" stroke-linecap="round" fill="none"/>';
    },
    flower: function () {
      var p = '';
      for (var i = 0; i < 5; i++) {
        var a = (i * 72 - 90) * Math.PI / 180;
        p += '<circle cx="' + (Math.cos(a) * 18).toFixed(1) + '" cy="' + (Math.sin(a) * 18).toFixed(1) + '" r="13" fill="#FF9EC4"/>';
      }
      return '<rect x="-2.5" y="10" width="5" height="30" rx="2.5" fill="' + C.leaf + '"/>' +
        '<path d="M0,26 q14,-4 18,-16" fill="none" stroke="' + C.leaf + '" stroke-width="4" stroke-linecap="round"/>' +
        p + '<circle r="11" fill="' + C.gold + '"/>';
    },
    sprout: function () {
      return '<rect x="-3" y="-4" width="6" height="34" rx="3" fill="' + C.leaf + '"/>' +
        '<path d="M0,-2 C-4,-22 -22,-26 -30,-22 C-24,-6 -10,2 0,-2 Z" fill="' + C.leaf + '"/>' +
        '<path d="M2,-8 C8,-28 26,-30 32,-24 C26,-8 12,-2 2,-8 Z" fill="#7ED08A"/>' +
        '<rect x="-30" y="28" width="60" height="6" rx="3" fill="' + C.wood + '"/>';
    },
    root: function () {
      return '<path d="M0,-26 C-4,-10 -22,-8 -30,-4 C-22,4 -8,4 0,-6 C8,4 22,4 30,-4 C22,-8 4,-10 0,-26 Z" fill="' + C.leaf + '"/>' +
        '<rect x="-2.5" y="-6" width="5" height="16" fill="' + C.leafD + '"/>' +
        '<path d="M0,10 L0,30 M0,14 L-14,28 M0,14 L14,28 M0,22 L-8,34 M0,22 L8,34" stroke="#B98A5E" stroke-width="3.4" stroke-linecap="round" fill="none"/>' +
        '<rect x="-34" y="26" width="68" height="6" rx="3" fill="' + C.wood + '"/>';
    },
    water: function () {
      return '<path d="M-36,-8 q12,-10 24,0 t24,0 t24,0" fill="none" stroke="' + C.water + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M-36,8 q12,-10 24,0 t24,0 t24,0" fill="none" stroke="' + C.waterD + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M-36,24 q12,-10 24,0 t24,0 t24,0" fill="none" stroke="' + C.water + '" stroke-width="7" stroke-linecap="round" opacity=".7"/>';
    },
    drop: function () {
      return '<path d="M0,-34 C10,-16 26,2 26,14 A26,26 0 0,1 -26,14 C-26,2 -10,-16 0,-34 Z" fill="' + C.water + '"/>' +
        '<path d="M-9,10 a9,9 0 0,0 9,10" fill="none" stroke="#BEE4FA" stroke-width="4" stroke-linecap="round"/>';
    },
    bowl: function () {
      return '<path d="M-34,2 A34,30 0 0,0 34,2 Z" fill="' + C.orange + '"/>' +
        '<ellipse cx="0" cy="2" rx="34" ry="9" fill="#FFD9A8"/>' +
        '<path d="M-26,-2 A26,18 0 0,1 26,-2 Z" fill="' + C.paper + '"/>' +
        '<path d="M-14,-8 q4,-6 9,-2 q5,-6 9,2" fill="none" stroke="#F0E2CC" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="-30" y="28" width="60" height="5" rx="2.5" fill="#E9D9C3"/>';
    },
    riceplant: function () {
      var s = '';
      for (var i = -1; i <= 1; i++) {
        var x = i * 13;
        s += '<path d="M' + x + ',30 C' + (x - 4) + ',10 ' + (x - 6) + ',-10 ' + x + ',-26" fill="none" stroke="#9CCB5A" stroke-width="4" stroke-linecap="round"/>';
        for (var k = 0; k < 3; k++) {
          s += '<ellipse cx="' + (x + (k % 2 ? 6 : -6)) + '" cy="' + (-24 + k * 9) + '" rx="4.2" ry="6.4" fill="' + C.gold + '" transform="rotate(' + (k % 2 ? 24 : -24) + ' ' + (x + (k % 2 ? 6 : -6)) + ' ' + (-24 + k * 9) + ')"/>';
        }
      }
      return s;
    },
    apple: function () {
      return '<circle cx="-9" cy="6" r="21" fill="' + C.red + '"/>' +
        '<circle cx="11" cy="6" r="19" fill="#D9483F"/>' +
        '<path d="M0,-12 q2,-12 10,-16" fill="none" stroke="#8A5A2B" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M0,-10 q12,-12 22,-6 q-6,12 -22,6 Z" fill="' + C.leaf + '"/>' +
        '<ellipse cx="-14" cy="-1" rx="5" ry="7" fill="#F2897F" opacity=".8"/>';
    },
    elephant: function () {
      return '<ellipse cx="6" cy="2" rx="28" ry="22" fill="' + C.gray + '"/>' +
        '<circle cx="-26" cy="-4" r="17" fill="' + C.gray + '"/>' +
        '<ellipse cx="-22" cy="0" rx="9" ry="12" fill="#B6C1CF"/>' +
        '<path d="M-36,8 q-6,14 2,22 q7,6 10,-2" fill="none" stroke="' + C.grayD + '" stroke-width="7" stroke-linecap="round"/>' +
        '<circle cx="-32" cy="-9" r="2.4" fill="' + C.ink + '"/>' +
        '<rect x="-16" y="20" width="9" height="16" rx="4" fill="' + C.grayD + '"/>' +
        '<rect x="14" y="20" width="9" height="16" rx="4" fill="' + C.grayD + '"/>';
    },
    bird: function () {
      return '<ellipse cx="0" cy="6" rx="24" ry="17" fill="#7BC4E8"/>' +
        '<circle cx="18" cy="-8" r="12" fill="#8FD0F0"/>' +
        '<path d="M28,-8 l12,4 -12,5 Z" fill="' + C.orange + '"/>' +
        '<circle cx="22" cy="-11" r="2.6" fill="' + C.ink + '"/>' +
        '<path d="M-12,2 q-10,-14 -22,-8 q4,14 22,8 Z" fill="#5FB2DA"/>' +
        '<path d="M-22,16 l-12,10 M-4,20 l-4,12" stroke="' + C.orange + '" stroke-width="3.4" stroke-linecap="round"/>';
    },
    fish: function () {
      return '<ellipse cx="-2" cy="0" rx="27" ry="17" fill="#6CC7F0"/>' +
        '<path d="M-28,0 l-14,-12 v24 Z" fill="#3FA8D8"/>' +
        '<circle cx="12" cy="-4" r="3" fill="#1F4B66"/>' +
        '<path d="M-6,-14 q8,14 0,28" fill="none" stroke="#BEE4FA" stroke-width="3"/>' +
        '<path d="M2,4 q16,-6 22,2" fill="none" stroke="#BEE4FA" stroke-width="3" stroke-linecap="round"/>';
    },
    house: function () {
      return '<path d="M-36,0 L0,-32 L36,0 Z" fill="' + C.red + '"/>' +
        '<rect x="-28" y="-2" width="56" height="34" rx="4" fill="#FFF3E0"/>' +
        '<rect x="-8" y="10" width="16" height="22" rx="2" fill="#C98A5B"/>' +
        '<rect x="-22" y="6" width="10" height="10" rx="2" fill="#9ED1F0"/>' +
        '<rect x="12" y="6" width="10" height="10" rx="2" fill="#9ED1F0"/>';
    },
    school: function () {
      return '<rect x="-34" y="-10" width="68" height="40" rx="4" fill="#F7E4C4"/>' +
        '<path d="M-38,-10 L0,-32 L38,-10 Z" fill="' + C.red + '"/>' +
        '<rect x="-6" y="10" width="12" height="20" rx="2" fill="#B98A5E"/>' +
        '<g fill="#9ED1F0"><rect x="-28" y="-2" width="12" height="11" rx="2"/><rect x="16" y="-2" width="12" height="11" rx="2"/><rect x="-28" y="14" width="12" height="11" rx="2"/><rect x="16" y="14" width="12" height="11" rx="2"/></g>' +
        '<line x1="0" y1="-32" x2="0" y2="-42" stroke="#8A6A4B" stroke-width="3"/>' +
        '<path d="M0,-42 l16,5 -16,5 Z" fill="' + C.gold + '"/>';
    },
    book: function () {
      return '<path d="M-32,-22 q16,-8 32,0 v44 q-16,-8 -32,0 Z" fill="' + C.paper + '" stroke="#D6C7A8" stroke-width="2"/>' +
        '<path d="M32,-22 q-16,-8 -32,0 v44 q16,-8 32,0 Z" fill="#FBF4E4" stroke="#D6C7A8" stroke-width="2"/>' +
        '<line x1="0" y1="-22" x2="0" y2="22" stroke="#C9A227" stroke-width="4"/>' +
        '<g stroke="#DCCFB6" stroke-width="2.4" stroke-linecap="round"><line x1="8" y1="-6" x2="24" y2="-6"/><line x1="8" y1="2" x2="22" y2="2"/><line x1="-24" y1="-6" x2="-8" y2="-6"/><line x1="-22" y1="2" x2="-8" y2="2"/></g>';
    },
    pencil: function () {
      return '<g transform="rotate(-35)">' +
        '<rect x="-30" y="-9" width="52" height="18" rx="3" fill="' + C.gold + '"/>' +
        '<rect x="-30" y="-9" width="8" height="18" rx="3" fill="#F06292"/>' +
        '<path d="M22,-9 L34,0 L22,9 Z" fill="#F2D9B8"/>' +
        '<path d="M30,-2 L34,0 L30,2 Z" fill="' + C.ink + '"/>' +
        '</g>';
    },
    person: function () {
      return '<circle cx="0" cy="-16" r="13" fill="' + C.skin + '"/>' +
        '<path d="M-19,30 v-12 a19,19 0 0,1 38,0 v12 Z" fill="' + C.blue + '"/>' +
        '<circle cx="-4" cy="-17" r="1.8" fill="' + C.ink + '"/><circle cx="4" cy="-17" r="1.8" fill="' + C.ink + '"/>' +
        '<path d="M-4,-11 q4,3 8,0" fill="none" stroke="' + C.ink + '" stroke-width="2" stroke-linecap="round"/>';
    },
    kid: function () {
      return '<circle cx="0" cy="-10" r="12" fill="' + C.skin + '"/>' +
        '<path d="M-16,30 v-10 a16,16 0 0,1 32,0 v10 Z" fill="' + C.pink + '"/>' +
        '<circle cx="-4" cy="-11" r="1.8" fill="' + C.ink + '"/><circle cx="4" cy="-11" r="1.8" fill="' + C.ink + '"/>' +
        '<path d="M-4,-5 q4,3 8,0" fill="none" stroke="' + C.ink + '" stroke-width="2" stroke-linecap="round"/>';
    },
    family: function () {
      return '<g transform="translate(-20,2) scale(.72)">' + A.person() + '</g>' +
        '<g transform="translate(20,2) scale(.72)">' + A.person() + '</g>' +
        '<g transform="translate(0,26) scale(.6)">' + A.kid() + '</g>' +
        '<path d="M-2,-34 c6,-10 20,-4 20,4 c0,8 -14,13 -20,19 c-6,-6 -20,-11 -20,-19 c0,-8 14,-14 20,-4 Z" fill="' + C.pink + '" transform="translate(30,-24) scale(.42)"/>';
    },
    hand: function () {
      return '<rect x="-16" y="-4" width="32" height="30" rx="12" fill="' + C.skin + '"/>' +
        '<g fill="' + C.skin + '"><rect x="-18" y="-30" width="9" height="30" rx="4.5"/><rect x="-6" y="-36" width="9" height="34" rx="4.5"/><rect x="6" y="-32" width="9" height="30" rx="4.5"/><rect x="17" y="-22" width="8" height="24" rx="4"/></g>' +
        '<path d="M-17,4 q-14,4 -13,13 q1,7 9,5 l10,-6" fill="' + C.skinD + '"/>';
    },
    foot: function () {
      return '<path d="M-14,-28 q11,-6 18,4 q6,10 4,22 q-2,14 -14,14 q-12,0 -13,-14 q-1,-14 5,-26 Z" fill="' + C.skin + '"/>' +
        '<g fill="' + C.skinD + '"><circle cx="-18" cy="-24" r="4"/><circle cx="-19" cy="-12" r="3.4"/><circle cx="-18" cy="-1" r="3"/></g>';
    },
    eye: function () {
      return '<path d="M-34,0 q34,-30 68,0 q-34,30 -68,0 Z" fill="' + C.paper + '" stroke="' + C.ink + '" stroke-width="3"/>' +
        '<circle cx="0" cy="0" r="14" fill="#7FB3D5"/>' +
        '<circle cx="0" cy="0" r="7" fill="' + C.ink + '"/>' +
        '<circle cx="-4" cy="-4" r="3" fill="#FFFFFF"/>';
    },
    ear: function () {
      return '<path d="M8,-30 q-26,0 -26,28 q0,16 12,24 q12,8 18,-2 q4,-8 -4,-12 q-8,-4 -8,-14 q0,-10 12,-10 q10,0 10,10" fill="' + C.skin + '" stroke="' + C.skinD + '" stroke-width="3"/>' +
        '<path d="M4,-6 q-8,2 -8,10 q0,8 8,10" fill="none" stroke="' + C.skinD + '" stroke-width="3" stroke-linecap="round"/>';
    },
    magnifier: function () {
      return '<circle cx="-6" cy="-6" r="24" fill="#CFE9FA" fill-opacity=".65" stroke="' + C.ink + '" stroke-width="6"/>' +
        '<path d="M12,12 L30,32" stroke="' + C.ink + '" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="M-18,-14 q6,-8 14,-4" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/>';
    },
    bulb: function () {
      return '<circle cx="0" cy="-6" r="22" fill="#FFE066" stroke="#E8B41E" stroke-width="2"/>' +
        '<path d="M-8,16 h16 v7 a4,4 0 0,1 -4,4 h-8 a4,4 0 0,1 -4,-4 Z" fill="#B9C2CC"/>' +
        '<path d="M-6,-14 q6,-8 12,0 q4,6 -2,10 h-8 q-6,-4 -2,-10 Z" fill="#FFF7C2"/>' +
        '<g stroke="' + C.sunD + '" stroke-width="3.4" stroke-linecap="round"><line x1="0" y1="-36" x2="0" y2="-30"/><line x1="-30" y1="-14" x2="-25" y2="-12"/><line x1="30" y1="-14" x2="25" y2="-12"/></g>';
    },
    heart: function () {
      return '<path d="M0,26 c-30,-16 -38,-34 -28,-44 c9,-9 24,-5 28,7 c4,-12 19,-16 28,-7 c10,10 2,28 -28,44 Z" fill="' + C.pink + '"/>' +
        '<path d="M-26,-20 c4,-6 12,-4 14,2" fill="none" stroke="#F8B9CE" stroke-width="3.4" stroke-linecap="round"/>';
    },
    bubble: function () {
      return '<path d="M-34,-28 h56 a12,12 0 0,1 12,12 v18 a12,12 0 0,1 -12,12 h-28 l-16,14 v-14 h-12 a12,12 0 0,1 -12,-12 v-18 a12,12 0 0,1 12,-12 Z" fill="' + C.paper + '" stroke="#C9D6E4" stroke-width="3"/>' +
        '<g fill="#9AA7B8"><circle cx="-16" cy="-6" r="4"/><circle cx="0" cy="-6" r="4"/><circle cx="16" cy="-6" r="4"/></g>';
    },
    scale: function () {
      return '<line x1="0" y1="-30" x2="0" y2="24" stroke="#8A6A4B" stroke-width="5" stroke-linecap="round"/>' +
        '<line x1="-30" y1="-20" x2="30" y2="-20" stroke="#8A6A4B" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M-30,-20 l-9,18 h18 Z" fill="' + C.sky + '"/>' +
        '<path d="M30,-20 l-9,18 h18 Z" fill="' + C.sky + '"/>' +
        '<rect x="-14" y="24" width="28" height="6" rx="3" fill="#8A6A4B"/>' +
        '<circle cx="0" cy="-30" r="4.5" fill="' + C.gold + '"/>';
    },
    blocks: function () {
      return '<rect x="-32" y="-2" width="19" height="32" rx="3" fill="' + C.blue + '"/>' +
        '<rect x="-6" y="-16" width="19" height="46" rx="3" fill="' + C.sun + '"/>' +
        '<rect x="20" y="-30" width="19" height="60" rx="3" fill="' + C.green + '"/>';
    },
    shield: function () {
      return '<path d="M0,-34 L30,-22 v22 q0,24 -30,34 q-30,-10 -30,-34 v-22 Z" fill="#5C9EAD"/>' +
        '<path d="M0,-26 L22,-17 v17 q0,18 -22,26 q-22,-8 -22,-26 v-17 Z" fill="#7FBCC9"/>' +
        '<path d="M-10,0 l8,9 15,-17" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    },
    globe: function () {
      return '<circle r="30" fill="#6CC7F0"/>' +
        '<path d="M-22,-14 q10,-8 18,2 q6,8 -2,14 q-10,6 -18,-2 q-4,-8 2,-14 Z" fill="' + C.green + '"/>' +
        '<path d="M2,10 q10,-4 16,4 q2,10 -8,12 q-10,0 -10,-8 Z" fill="' + C.green + '"/>' +
        '<ellipse rx="30" ry="11" fill="none" stroke="#BEE4FA" stroke-width="2.4"/>' +
        '<path d="M0,-30 v60" stroke="#BEE4FA" stroke-width="2.4"/>';
    },
    planet: function () {
      return '<circle r="26" fill="' + C.purple + '"/>' +
        '<ellipse rx="44" ry="12" fill="none" stroke="#E5D2FF" stroke-width="6" transform="rotate(-16)"/>' +
        '<circle cx="-9" cy="-8" r="7" fill="#B79BEF"/>' +
        '<circle cx="10" cy="8" r="5" fill="#8A67D0"/>';
    },
    rocket: function () {
      return '<path d="M0,-36 q16,12 16,34 v10 h-32 v-10 q0,-22 16,-34 Z" fill="#F3F5F8" stroke="#C9D2DC" stroke-width="2"/>' +
        '<circle cx="0" cy="-8" r="8" fill="#6CC7F0" stroke="#B9DDF2" stroke-width="2"/>' +
        '<path d="M-16,8 l-10,16 h10 Z" fill="' + C.red + '"/><path d="M16,8 l10,16 h-10 Z" fill="' + C.red + '"/>' +
        '<path d="M-7,8 h14 v6 q-7,16 -7,16 q0,0 -7,-16 Z" fill="' + C.orange + '"/>';
    },
    thermometer: function () {
      return '<rect x="-7" y="-34" width="14" height="46" rx="7" fill="' + C.paper + '" stroke="#C9D6E4" stroke-width="2.6"/>' +
        '<circle cx="0" cy="20" r="14" fill="' + C.paper + '" stroke="#C9D6E4" stroke-width="2.6"/>' +
        '<circle cx="0" cy="20" r="9" fill="' + C.red + '"/>' +
        '<rect x="-4" y="-6" width="8" height="26" rx="4" fill="' + C.red + '"/>' +
        '<g stroke="#C9D6E4" stroke-width="2"><line x1="8" y1="-24" x2="14" y2="-24"/><line x1="8" y1="-14" x2="14" y2="-14"/><line x1="8" y1="-4" x2="14" y2="-4"/></g>';
    },
    gear: function () {
      var teeth = '';
      for (var i = 0; i < 8; i++) {
        teeth += '<rect x="-6" y="-32" width="12" height="12" rx="3" fill="#78909C" transform="rotate(' + (i * 45) + ')"/>';
      }
      return teeth + '<circle r="22" fill="#90A4AE"/><circle r="9" fill="' + C.paper + '"/>';
    },
    chain: function () {
      return '<rect x="-32" y="-12" width="34" height="24" rx="12" fill="none" stroke="#8E9BAA" stroke-width="8"/>' +
        '<rect x="-2" y="-12" width="34" height="24" rx="12" fill="none" stroke="#B0BCC9" stroke-width="8"/>';
    },
    flag: function () {
      return '<line x1="-18" y1="-34" x2="-18" y2="32" stroke="#8A6A4B" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M-18,-32 q18,8 34,0 v22 q-16,8 -34,0 Z" fill="' + C.red + '"/>' +
        '<path d="M-6,-24 q10,-4 18,-1" stroke="#FFD1CC" stroke-width="3" fill="none" stroke-linecap="round"/>';
    },
    bus: function () {
      return '<rect x="-34" y="-26" width="68" height="42" rx="8" fill="' + C.gold + '"/>' +
        '<rect x="-27" y="-19" width="56" height="18" rx="4" fill="#BEE4FA"/>' +
        '<rect x="-30" y="8" width="60" height="9" rx="3" fill="#E8B41E"/>' +
        '<circle cx="-18" cy="18" r="7" fill="#4A5568"/><circle cx="18" cy="18" r="7" fill="#4A5568"/>';
    },
    stall: function () {
      var st = '';
      for (var i = 0; i < 5; i++) {
        st += '<path d="M' + (-36 + i * 15) + ',-30 h15 l-3,14 h-15 Z" fill="' + (i % 2 ? '#FFFFFF' : C.red) + '"/>';
      }
      return st + '<path d="M-36,-30 q36,-8 72,0" fill="none" stroke="#C9A227" stroke-width="3"/>' +
        '<rect x="-32" y="-16" width="64" height="8" fill="#E9C89A"/>' +
        '<rect x="-30" y="-8" width="6" height="40" fill="' + C.wood + '"/><rect x="24" y="-8" width="6" height="40" fill="' + C.wood + '"/>' +
        '<rect x="-38" y="-6" width="76" height="12" rx="3" fill="#F3D9B0"/>' +
        '<circle cx="-14" cy="-1" r="5" fill="' + C.red + '"/><circle cx="2" cy="-1" r="5" fill="' + C.green + '"/><circle cx="18" cy="-1" r="5" fill="' + C.orange + '"/>';
    },
    hanok: function () {
      return '<path d="M-40,-6 q20,-16 40,-16 q20,0 40,16 l-6,6 q-16,-10 -34,-10 q-18,0 -34,10 Z" fill="#5C6B7A"/>' +
        '<rect x="-26" y="0" width="52" height="28" fill="#F5E6CE"/>' +
        '<rect x="-24" y="0" width="7" height="28" fill="#C98A5B"/><rect x="17" y="0" width="7" height="28" fill="#C98A5B"/>' +
        '<rect x="-6" y="6" width="12" height="22" fill="#EAD9BE"/>' +
        '<rect x="-34" y="28" width="68" height="6" rx="3" fill="#D9C7A8"/>';
    },
    map: function () {
      return '<path d="M-34,-24 l22,-8 l24,8 l22,-8 v50 l-22,8 l-24,-8 l-22,8 Z" fill="#DCEFE0" stroke="#A9CFB5" stroke-width="2.4"/>' +
        '<path d="M-12,-32 v50 M12,-32 v50" stroke="#A9CFB5" stroke-width="2"/>' +
        '<path d="M2,-18 a9,9 0 0,1 9,9 c0,7 -9,17 -9,17 s-9,-10 -9,-17 a9,9 0 0,1 9,-9 Z" fill="' + C.red + '"/>' +
        '<circle cx="2" cy="-9" r="3.2" fill="#FFFFFF"/>';
    },
    arrow: function () {
      return '<path d="M0,26 v-46" stroke="' + C.blue + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M-13,-12 L0,-30 L13,-12 Z" fill="' + C.blue + '"/>';
    },
    cycle: function () {
      return '<path d="M-24,-8 a24,24 0 0,1 44,-10" fill="none" stroke="' + C.green + '" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M22,6 a24,24 0 0,1 -44,10" fill="none" stroke="' + C.blue + '" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M20,-30 l6,14 -15,2 Z" fill="' + C.green + '"/>' +
        '<path d="M-20,30 l-6,-14 15,-2 Z" fill="' + C.blue + '"/>';
    },
    moonorbit: function () {
      return '<circle r="20" fill="#7FB3D5"/>' +
        '<ellipse rx="38" ry="14" fill="none" stroke="#BEE4FA" stroke-width="2.6" transform="rotate(-20)"/>' +
        '<circle cx="30" cy="-12" r="7" fill="' + C.moon + '"/>' +
        '<circle cx="-22" cy="10" r="5" fill="#6CC7F0"/>';
    },
    sparkle: function () {
      return '<path d="M-14,-24 l5,11 11,5 -11,5 -5,11 -5,-11 -11,-5 11,-5 Z" fill="' + C.gold + '"/>' +
        '<path d="M18,4 l3.6,8 8,3.6 -8,3.6 -3.6,8 -3.6,-8 -8,-3.6 8,-3.6 Z" fill="#FFE08A"/>' +
        '<path d="M-22,10 l2.6,5.6 5.6,2.6 -5.6,2.6 -2.6,5.6 -2.6,-5.6 -5.6,-2.6 5.6,-2.6 Z" fill="#FFE9A8"/>';
    }
  };

  /* ---------- 카드 ---------- */
  var BG = {
    1: ['#FBF4E4', '#F2E6CE'],
    2: ['#FCF7EC', '#F1E6C9'],
    3: ['#F6F2E2', '#E7E7D2'],
    4: ['#FBF1E7', '#F0DFD2']
  };

  window.DK_ART_KEYS = Object.keys(A);

  /* ---------- 낱말별 수채화 삽화 (한자 → 파일 코드) ---------- */
  var IMG = {
    "觀察": "h01-1",
    "發見": "h01-2",
    "記錄": "h01-3",
    "動物": "h02-1",
    "安全": "h02-2",
    "保護": "h02-3",
    "道具": "h03-1",
    "實驗": "h03-2",
    "發明": "h03-3",
    "規則": "h04-1",
    "約束": "h04-2",
    "順序": "h04-3",
    "地圖": "h05-1",
    "冒險": "h05-2",
    "祕密": "h05-3",
    "問題": "h06-1",
    "配慮": "h06-2",
    "解決": "h06-3",
    "方向": "h07-1",
    "音樂": "h07-2",
    "說明": "h07-3",
    "準備": "h08-1",
    "勇氣": "h08-2",
    "幸福": "h08-3",
    "意味": "y01-1",
    "脈絡": "y01-2",
    "解釋": "y01-3",
    "慣用": "y01-4",
    "抽象": "y02-1",
    "具體": "y02-2",
    "槪念": "y02-3",
    "批判": "y02-4",
    "人口": "y03-1",
    "都市": "y03-2",
    "移動": "y03-3",
    "影響": "y03-4",
    "傳統": "y04-1",
    "祝祭": "y04-2",
    "共有": "y04-3",
    "多樣": "y04-4",
    "需要": "y05-1",
    "供給": "y05-2",
    "均衡": "y05-3",
    "價格": "y05-4",
    "氣候": "y06-1",
    "生態": "y06-2",
    "適應": "y06-3",
    "變化": "y06-4",
    "情報": "y07-1",
    "自動": "y07-2",
    "處理": "y07-3",
    "效率": "y07-4",
    "感覺": "y08-1",
    "調和": "y08-2",
    "作品": "y08-3",
    "鑑賞": "y08-4",
    "業績": "y09-1",
    "民衆": "y09-2",
    "文字": "y09-3",
    "硏究": "y09-4",
    "環境": "y10-1",
    "破壞": "y10-2",
    "復元": "y10-3",
    "持續": "y10-4",
    "象徵": "y11-1",
    "沈默": "y11-2",
    "回想": "y11-3",
    "餘韻": "y11-4",
    "諷刺": "y12-1",
    "智慧": "y12-2",
    "結末": "y12-3",
    "敎訓": "y12-4"
  };
  window.DK_ART_IMG = IMG;
  window.DK_ART_DIR = './assets/daily-korean/art/';

  window.dkArt = function (keys, tint, word) {
    /* 삽화 한 장이 있으면 그것만 보여 준다 — 뜻이 한눈에 들어오도록 */
    var code = word && IMG[word];
    if (code) {
      return '<img class="art" src="' + window.DK_ART_DIR + code + '.webp" width="88" height="88" alt="" aria-hidden="true" loading="lazy" decoding="async">';
    }
    keys = (keys && keys.length ? keys : ['sparkle']).filter(function (k) { return !!A[k]; });
    if (!keys.length) keys = ['sparkle'];
    var bg = BG[tint || 1] || BG[1];
    var uid = 'g' + Math.random().toString(36).slice(2, 8);

    var pos, sc;
    if (keys.length === 1) { pos = [[100, 78]]; sc = [1.15]; }
    else if (keys.length === 2) { pos = [[60, 74], [142, 74]]; sc = [0.78, 0.78]; }
    else { pos = [[48, 68], [152, 68], [100, 116]]; sc = [0.58, 0.58, 0.5]; }

    var body = '';
    for (var i = 0; i < keys.length; i++) {
      body += g(pos[i][0], pos[i][1], sc[i], A[keys[i]]());
    }

    return '<svg class="art" viewBox="0 0 200 150" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="' + uid + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + bg[0] + '"/><stop offset="1" stop-color="' + bg[1] + '"/></linearGradient></defs>' +
      '<rect width="200" height="150" rx="3" fill="url(#' + uid + ')"/>' +
      body + '</svg>';
  };

  /* Node 검사용 */
  if (typeof module !== 'undefined' && module.exports) module.exports = { A: A, dkArt: window.dkArt };
})();
