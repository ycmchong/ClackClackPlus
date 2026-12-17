// 品种专属纹理与轮廓。绘制时由 coat 的布尔标志选择。
import { breeds } from "./breeds.js";
// 狸花
const pe = breeds.lihua.coat.fur,
  ba = "#bcb39e",
  va = "#989080",
  Pt = "#25241f",
  xa = breeds.lihua.coat.whisker,
  mn = "#b0a895",
  Jo = breeds.lihua.coat.iris,
  ma = "#d8d9a0",
  wa = breeds.lihua.coat.nose,
  Ma = "#4b4140",
  ss = breeds.lihua.coat.edge,
  is = new Map();
function U(t, o, e = Pt, n = 1.8) {
  let s = is.get(o);
  s || ((s = new Path2D(o)), is.set(o, s));
  t.fillStyle = e;
  n > 0 && (t.save(), (t.shadowColor = e), (t.shadowBlur = n), t.fill(s), t.restore());
  t.fill(s);
}
function drawLihuaCoat(ctx, amount, project, n = true) {
  const s = project(0, 0),
    a = project(60, 0),
    i = project(0, -150);
  ctx.save();
  ctx.transform(
    (a[0] - s[0]) / 60,
    (a[1] - s[1]) / 60,
    (s[0] - i[0]) / 150,
    (s[1] - i[1]) / 150,
    ...s,
  );
  const r = Math.max(0, Math.min(1, amount / 0.48)),
    l = 1 - r * r * (3 - 2 * r);
  l > 0.005 &&
    (ctx.save(),
    (ctx.globalAlpha *= l),
    ctx.translate(18 * r, 0),
    n || ctx.scale(-1, 1),
    ctx.translate(-231, -330),
    Sa(ctx, amount),
    ctx.restore());
  const h = Math.max(0, Math.min(1, (amount - 0.22) / 0.56)),
    d = h * h * (3 - 2 * h);
  d > 0.005 &&
    (ctx.save(),
    (ctx.globalAlpha *= d),
    ctx.translate(-28 * (1 - d), 0),
    ctx.scale(0.58 + 0.42 * d, 1),
    Ta(ctx),
    ctx.restore());
  ctx.restore();
}
function Sa(t, o) {
  t.save();
  t.globalAlpha *= Math.max(0, 1 - o / 0.24);
  t.save();
  t.translate(231, 281);
  t.scale(0.65, 1);
  const e = t.createRadialGradient(0, 0, 5, 0, 0, 64);
  e.addColorStop(0, "#c4bdac");
  e.addColorStop(0.55, "#b6ae9b99");
  e.addColorStop(1, "#98908000");
  t.fillStyle = e;
  t.fillRect(-66, -66, 132, 132);
  t.restore();
  t.restore();
  for (const n of [-1, 1]) {
    t.save();
    t.translate(231, 0);
    t.scale(n, 1);
    U(t, "M77 201 Q65 206 45 203 Q56 214 77 209Z");
    U(t, "M80 222 Q66 235 47 229 Q58 240 70 237 L82 229Z");
    U(t, "M75 278 Q62 287 48 281 Q58 293 74 285Z");
    U(t, "M65 303 Q58 309 47 307 Q56 314 66 309Z");
    t.restore();
  }
  U(t, "M178 170 Q231 204 284 170 Q273 193 232 196 Q191 190 178 170Z");
}
function Ta(t) {
  const o = t.createLinearGradient(0, -175, 0, -80);
  o.addColorStop(0, "#514c3c66");
  o.addColorStop(0.5, "#6d655018");
  o.addColorStop(1, "#a49a8100");
  t.fillStyle = o;
  t.fillRect(-100, -195, 210, 125);
  U(
    t,
    "M-87 -133 Q-63 -173 -27 -171 Q10 -168 49 -151 L48 -147 Q9 -161 -27 -165 Q-64 -166 -87 -128Z",
  );
  U(t, "M-65 -163 Q-58 -146 -65 -126 Q-67 -118 -66 -114 Q-55 -122 -55 -140 Q-54 -152 -60 -165Z");
  U(t, "M-43 -170 Q-33 -149 -41 -128 Q-45 -118 -42 -104 Q-32 -115 -33 -132 Q-27 -151 -37 -170Z");
  U(t, "M-19 -168 Q-10 -149 -17 -130 Q-21 -118 -18 -100 Q-9 -109 -10 -128 Q-4 -149 -13 -167Z");
  U(t, "M5 -161 Q13 -145 7 -126 Q4 -115 6 -107 Q15 -113 16 -129 Q21 -145 11 -160Z");
  U(t, "M29 -154 Q36 -141 30 -127 Q27 -117 30 -112 Q39 -119 39 -134 Q41 -145 35 -153Z");
  U(t, "M47 -137 Q62 -125 81 -123 Q72 -117 58 -125 Q50 -128 47 -137Z");
}
const as = new Map();
function wn(t, o, e, n = 0, s = 0, a = false) {
  const i = n > 0.75,
    r = `${i}:${a}`;
  let l = as.get(r);
  if (!l) {
    l = document.createElement("canvas");
    l.width = 96;
    l.height = 512;
    const p = l.getContext("2d");
    p.fillStyle = pe;
    p.fillRect(0, 0, 96, 512);
    p.translate(0, 200);
    const g = p.createLinearGradient(0, 0, 0, 160);
    g.addColorStop(0, pe);
    g.addColorStop(0.42, pe);
    g.addColorStop(0.8, i ? "#948c7c" : "#ada38e");
    g.addColorStop(1, mn);
    p.fillStyle = g;
    p.fillRect(0, 0, 96, 312);
    p.translate(48, 0);
    a
      ? (U(p, "M-24 57 Q-5 65 24 57 L24 63 Q3 72 -24 64Z", "#2c2a24"),
        U(p, "M-24 85 Q-5 91 10 87 L24 82 L24 90 Q0 100 -24 92Z", "#302d27"),
        U(p, "M-24 112 Q0 121 24 109 L24 116 Q2 129 -24 120Z", "#39362e"))
      : (U(p, "M-24 55 Q-8 58 3 67 Q-7 66 -24 62Z", "#2c2a24"),
        U(p, "M24 73 Q8 78 -3 89 Q10 86 24 81Z", "#302d27"),
        U(p, "M-24 104 Q-7 104 4 114 Q-8 113 -24 111Z", "#39362e"));
    as.set(r, l);
  }
  const h = t.createPattern(l, "repeat"),
    d = e[0] - o[0],
    c = e[1] - o[1],
    f = Math.max(1, Math.hypot(d, c)),
    u = c / f,
    y = -d / f;
  h.setTransform(
    new DOMMatrix([
      u,
      y,
      d / 160,
      c / 160,
      o[0] - 48 * u - (200 * d) / 160,
      o[1] - 48 * y - (200 * c) / 160,
    ]),
  );
  return h;
}
function rs(t) {
  const o = t.createRadialGradient(0, 6, 8, 0, 2, 68);
  o.addColorStop(0, ba);
  o.addColorStop(0.65, va);
  o.addColorStop(1, pe);
  return o;
}
function Ca(t, o, e, n) {
  if (o < 1) {
    t.save();
    t.globalAlpha *= 1 - o;
    t.save();
    const s = e(0, 0, 7),
      a = e(1, 0, 7),
      i = e(0, 1, 7);
    t.transform(a[0] - s[0], a[1] - s[1], i[0] - s[0], i[1] - s[1], ...s);
    U(t, "M-3 -44 Q-5 -32 0 -24 Q4 -31 3 -44Z");
    for (const f of [-1, 1]) {
      t.save();
      t.scale(f, 1);
      U(t, "M21 -44 Q23 -34 18 -27 L12 -17 Q7 -22 4 -29 L11 -24 Q17 -33 15 -44Z");
      t.restore();
    }
    t.restore();
    const r = n * 0.35,
      l = e(0, r, 13),
      h = e(1, r, 13),
      d = e(0, r + 1, 13);
    t.transform(h[0] - l[0], h[1] - l[1], d[0] - l[0], d[1] - l[1], ...l);
    t.save();
    t.translate(0, -1);
    t.scale(0.66, 1.05);
    const c = t.createRadialGradient(0, 0, 0, 0, 0, 14);
    c.addColorStop(0, "rgba(77,80,76,0.32)");
    c.addColorStop(0.6, "rgba(106,110,103,0.2)");
    c.addColorStop(1, "rgba(135,139,130,0)");
    t.fillStyle = c;
    t.fillRect(-14, -14, 28, 28);
    t.restore();
    for (const f of [-1, 1]) {
      t.save();
      t.scale(f, 1);
      U(t, "M34 1 Q45 0 59 -9 Q55 -1 48 3 Q43 8 35 8Z");
      U(t, "M28 14 Q40 21 53 12 L49 20 Q37 26 28 18Z", "#302d27");
      t.restore();
    }
    t.restore();
  }
  o > 0 &&
    (t.save(),
    (t.globalAlpha *= o),
    (t.strokeStyle = Pt),
    (t.lineCap = "round"),
    U(t, "M3 5 Q-15 5 -38 -5 Q-28 6 -8 9 Q0 9 3 5Z"),
    U(t, "M5 16 Q-9 21 -29 13 Q-19 24 -6 23 Q1 22 5 16Z", "#302d27"),
    (t.lineWidth = 2.9),
    t.beginPath(),
    t.moveTo(18, -14),
    t.quadraticCurveTo(2, -26, -18, -32),
    t.save(),
    (t.shadowColor = Pt),
    (t.shadowBlur = 1.8),
    t.stroke(),
    t.restore(),
    t.stroke(),
    t.restore());
}
// 尾纹与三花
const qs = [
    [0.02, 0.16, Pt],
    [0.32, 0.47, Pt],
    [0.62, 0.76, Pt],
    [0.84, 1, Pt],
  ],
  ls = breeds.calico.coat.fur,
  Pa = breeds.calico.coat.edge,
  Tt = "#e38c3e",
  Ct = "#292528",
  ka = breeds.calico.coat.iris,
  La = breeds.calico.coat.nose,
  Ra = breeds.calico.coat.innerEar,
  hs = new Map();
function oo(t, o, e, n = 2) {
  t.fillStyle = e;
  n > 0 && (t.save(), (t.shadowColor = e), (t.shadowBlur = n), t.fill(o), t.restore());
  t.fill(o);
}
function Ut(t, o, e) {
  let n = hs.get(o);
  n || ((n = new Path2D(o)), hs.set(o, n));
  oo(t, n, e, 2);
}
function ze(t) {
  const o = Math.max(0, Math.min(1, t));
  return o * o * (3 - 2 * o);
}
function Ea(t, o, e) {
  return [t[0] + (o[0] - t[0]) * e, t[1] + (o[1] - t[1]) * e];
}
function Ns(t) {
  return t
    ? {
        near: Ct,
        far: Tt,
      }
    : {
        near: Tt,
        far: Ct,
      };
}
function Qa(t) {
  return t ? Tt : Ct;
}
function drawCalicoCoat(ctx, amount, project, n = true) {
  const s = Math.max(0, Math.min(1, amount)),
    a = project(0, 0),
    i = project(60, 0),
    r = project(0, -150);
  ctx.save();
  ctx.transform(
    (i[0] - a[0]) / 60,
    (i[1] - a[1]) / 60,
    (a[0] - r[0]) / 150,
    (a[1] - r[1]) / 150,
    ...a,
  );
  const l = ze(s / 0.52);
  if (l < 1) {
    ctx.save();
    n || ctx.scale(-1, 1);
    const d = 1 - l;
    ctx.save();
    ctx.translate(-86, 0);
    ctx.scale(d, 1);
    ctx.translate(86, 0);
    Ut(
      ctx,
      "M-86 -122 Q-70 -126 -62 -112 Q-55 -98 -60 -84 Q-52 -68 -59 -52 Q-68 -38 -86 -42 Z",
      Ct,
    );
    Ut(ctx, "M-86 -46 Q-71 -48 -63 -36 Q-57 -24 -65 -12 Q-74 -4 -86 -6 Z", Tt);
    ctx.restore();
    ctx.save();
    ctx.translate(86, 0);
    ctx.scale(d, 1);
    ctx.translate(-86, 0);
    Ut(ctx, "M86 -130 Q68 -128 60 -114 Q54 -100 61 -86 Q55 -70 64 -58 Q74 -50 86 -54 Z", Tt);
    Ut(ctx, "M86 -58 Q74 -58 68 -48 Q64 -38 72 -28 Q79 -24 86 -26 Z", Ct);
    ctx.restore();
    ctx.restore();
  }
  const h = ze((s - 0.14) / 0.54);
  if (h > 0.005) {
    const d = n ? Ct : Tt,
      c = n ? Tt : Ct,
      f = n ? Ct : Tt;
    ctx.save();
    ctx.translate(0, -196);
    ctx.scale(1, h);
    ctx.translate(0, 196);
    Ut(
      ctx,
      "M-12 -204 Q32 -206 86 -184 Q108 -162 104 -102 Q84 -92 66 -108 Q52 -124 38 -134 Q24 -118 10 -128 Q-4 -116 -16 -130 Q-22 -148 -16 -174 Z",
      d,
    );
    Ut(
      ctx,
      "M-94 -192 Q-58 -204 -18 -196 Q-4 -176 -12 -150 Q-2 -128 -16 -108 Q-30 -94 -44 -104 Q-58 -86 -76 -96 Q-92 -106 -98 -134 Z",
      c,
    );
    Ut(ctx, "M-98 -132 Q-78 -136 -68 -118 Q-60 -100 -70 -84 Q-82 -74 -96 -82 Z", f);
    ctx.restore();
  }
  ctx.restore();
}
function Aa(t, o, e, n = true) {
  const s = ze(o),
    { near: a, far: i } = Ns(n),
    r = [
      e(76, 16, 0),
      e(76, -92, 0),
      e(-2, -92, 0),
      e(6, -60, 14),
      e(10, -40, 20),
      e(16, -24, 22),
      e(24, -18, 22),
      e(28, -4, 20),
      e(40, 2, 14),
      e(52, 8, 8),
      e(64, 6, 4),
      e(76, 16, 0),
    ],
    l = [
      [-58, 14],
      [-58, -96],
      [14, -96],
      [10, -64],
      [12, -44],
      [6, -28],
      [-2, -18],
      [0, -4],
      [-12, 4],
      [-22, 10],
      [-28, 0],
      [-58, 14],
    ],
    h = new Path2D(),
    d = (u) => Ea(r[u], l[u], s);
  h.moveTo(...d(0));
  h.lineTo(...d(1));
  h.lineTo(...d(2));
  h.bezierCurveTo(...d(3), ...d(4), ...d(5));
  h.bezierCurveTo(...d(6), ...d(7), ...d(8));
  h.bezierCurveTo(...d(9), ...d(10), ...d(11));
  h.closePath();
  oo(t, h, a, 2);
  const c = ze(s / 0.58);
  if (c < 1) {
    t.save();
    t.translate(-52 * c, -10 * c);
    const u = new Path2D();
    u.moveTo(...e(-76, 10, 0));
    u.lineTo(...e(-76, -92, 0));
    u.lineTo(...e(6, -92, 0));
    u.bezierCurveTo(...e(0, -64, 14), ...e(-8, -42, 20), ...e(-10, -28, 22));
    u.bezierCurveTo(...e(-20, -22, 22), ...e(-22, -10, 20), ...e(-34, -4, 16));
    u.bezierCurveTo(...e(-44, 4, 12), ...e(-58, 2, 6), ...e(-76, 10, 0));
    u.closePath();
    oo(t, u, i, 2);
    t.restore();
  }
  const f = ze((s - 0.32) / 0.68);
  if (f > 0.005) {
    t.save();
    t.translate(36 * (1 - f), 0);
    const u = new Path2D();
    u.moveTo(12, -96);
    u.lineTo(54, -96);
    u.lineTo(54, -2);
    u.bezierCurveTo(44, -6, 36, -2, 28, -10);
    u.bezierCurveTo(22, -18, 24, -28, 16, -36);
    u.bezierCurveTo(10, -48, 14, -68, 12, -96);
    u.closePath();
    oo(t, u, i, 2);
    t.restore();
  }
}
function $s(t, o, e, n, s, a) {
  const i = (l) => {
      const h = 1 - l;
      return [
        h * h * h * o[0] + 3 * h * h * l * e[0] + 3 * h * l * l * n[0] + l * l * l * s[0],
        h * h * h * o[1] + 3 * h * h * l * e[1] + 3 * h * l * l * n[1] + l * l * l * s[1],
      ];
    },
    r = [
      [0, 0.26, Tt],
      [0.26, 0.52, Ct],
      [0.52, 0.74, Tt],
      [0.74, 0.86, Ct],
    ];
  t.save();
  t.lineWidth = Math.max(1, a - 0.4);
  t.lineCap = "butt";
  for (const [l, h, d] of r) {
    t.beginPath();
    t.moveTo(...i(l));
    for (let c = 1; c <= 10; c++) t.lineTo(...i(l + ((h - l) * c) / 10));
    t.strokeStyle = d;
    t.stroke();
  }
  t.restore();
}
// 蓝白
const uo = breeds.bluewhite.coat.fur,
  Ot = "#717986",
  Os = "#4a505c",
  ds = breeds.bluewhite.coat.edge,
  Ba = breeds.bluewhite.coat.iris,
  za = breeds.bluewhite.coat.nose,
  Wa = breeds.bluewhite.coat.innerEar,
  Da = breeds.bluewhite.coat.whisker,
  fs = new Map();
function Fo(t, o, e, n = 3) {
  let s = fs.get(o);
  s || ((s = new Path2D(o)), fs.set(o, s));
  t.fillStyle = e;
  n > 0 && (t.save(), (t.shadowColor = e), (t.shadowBlur = n), t.fill(s), t.restore());
  t.fill(s);
}
function jo(t) {
  const o = Math.max(0, Math.min(1, t));
  return o * o * (3 - 2 * o);
}
function Ia(t, o, e) {
  return [t[0] + (o[0] - t[0]) * e, t[1] + (o[1] - t[1]) * e];
}
function drawBlueWhiteCoat(ctx, amount, project, n = true) {
  const s = Math.max(0, Math.min(1, amount)),
    a = project(0, 0),
    i = project(60, 0),
    r = project(0, -150);
  ctx.save();
  ctx.transform(
    (i[0] - a[0]) / 60,
    (i[1] - a[1]) / 60,
    (a[0] - r[0]) / 150,
    (a[1] - r[1]) / 150,
    ...a,
  );
  const l = jo(s / 0.52);
  if (l < 1) {
    ctx.save();
    n || ctx.scale(-1, 1);
    const d = 1 - l;
    ctx.save();
    ctx.translate(-92, 0);
    ctx.scale(d, 1);
    ctx.translate(92, 0);
    Fo(
      ctx,
      "M-92 -162 Q-66 -156 -56 -138 Q-48 -120 -58 -104 Q-50 -86 -58 -68 Q-68 -52 -78 -44 L-92 -40 Z",
      Ot,
    );
    ctx.restore();
    ctx.save();
    ctx.translate(92, 0);
    ctx.scale(d, 1);
    ctx.translate(-92, 0);
    Fo(
      ctx,
      "M92 -156 Q70 -152 60 -132 Q54 -114 62 -98 Q50 -78 58 -60 Q68 -44 76 -36 L92 -34 Z",
      Ot,
    );
    ctx.restore();
    ctx.restore();
  }
  const h = jo((s - 0.14) / 0.54);
  h > 0.005 &&
    (ctx.save(),
    ctx.translate(0, -198),
    ctx.scale(1, h),
    ctx.translate(0, 198),
    Fo(
      ctx,
      "M-108 -204 L108 -204 L108 -116 Q86 -114 70 -124 Q54 -132 42 -112 Q30 -92 14 -100 Q-2 -108 -14 -86 Q-26 -66 -46 -78 Q-62 -86 -74 -64 Q-86 -48 -108 -56 Z",
      Ot,
    ),
    ctx.restore());
  ctx.restore();
}
function Zs(t, o, e, n = 0, s = uo, a = 3, i = 0) {
  const r = jo(o),
    l = Math.max(0, Math.min(1, n)),
    h = i,
    d = i * 0.88,
    c = i * 0.55,
    f = i * 0.55,
    u = i * 0.35,
    y = [
      e(-76, 36, 0),
      e(-56, 38, 6),
      e(-36, 26, 14),
      e(-14, 21, 21),
      e(-6, 10, 23),
      e(-5, -8 + c, 24),
      e(-2, -26 + d, 24),
      e(0, -30 + h, 24),
      e(2, -26 + d, 24),
      e(5, -8 + c, 24),
      e(6, 10, 23),
      e(14, 21, 21),
      e(36, 26, 14),
      e(56, 38, 6),
      e(76, 36, 0),
    ],
    p = [
      [-64, 40],
      [-40, 42],
      [-14, 33 + 3 * l],
      [8 + 10 * l, 29 + 7 * l],
      [18.5 + 11 * l, 24 + 9 * l],
      [21.5 + 10.5 * l, 12 + 12 * l],
      [22.8 + 9.8 * l, -6 + u + 11 * l],
      [24.4 + 8.7 * l, -17 + f + 12 * l],
      [25.8 + 8 * l, -6 + u + 11 * l],
      [26.4 + 7.6 * l, 10 + 13 * l],
      [27.5 + 7.5 * l, 19 + 11 * l],
      [33 + 6.5 * l, 20.5 + 11 * l],
      [42 + 5 * l, 21.5 + 11 * l],
      [54 + 4 * l, 23 + 10 * l],
      [66 + 3 * l, 25 + 9 * l],
    ],
    g = (x) => Ia(y[x], p[x], r),
    m = new Path2D();
  m.moveTo(-88, 76);
  m.lineTo(-88, g(0)[1]);
  m.lineTo(...g(0));
  m.quadraticCurveTo(...g(1), ...g(2));
  m.bezierCurveTo(...g(3), ...g(4), ...g(5));
  m.quadraticCurveTo(...g(6), ...g(7));
  m.quadraticCurveTo(...g(8), ...g(9));
  m.bezierCurveTo(...g(10), ...g(11), ...g(12));
  m.quadraticCurveTo(...g(13), ...g(14));
  m.lineTo(88, g(14)[1]);
  m.lineTo(88, 76);
  m.closePath();
  t.fillStyle = s;
  a > 0 && (t.save(), (t.shadowColor = s), (t.shadowBlur = a), t.fill(m), t.restore());
  t.fill(m);
}
function Ga(t, o, e, n = 0) {
  t.fillStyle = Ot;
  t.fillRect(-100, -110, 200, 200);
  Zs(t, o, e, n, uo);
}
// 橘白虎斑与奶牛
const Te = breeds.huangzongzi.coat.muzzle.fill,
  Rt = breeds.tuxedo.coat.muzzle.fill,
  We = "#aa632f",
  tn = breeds.huangzongzi.coat.fur;
function mixColor(t, o, e) {
  if (e === 0 || t === o) return t;
  if (e === 1) return o;
  const n = parseInt(t.slice(1), 16),
    s = parseInt(o.slice(1), 16),
    a = (i) => {
      const r = (n >> i) & 255,
        l = (s >> i) & 255;
      return Math.round(r + (l - r) * e);
    };
  return `rgb(${a(16)},${a(8)},${a(0)})`;
}
function Mn(t, o, e, n, s = 0, a = false) {
  const i = e[0] - o[0],
    r = e[1] - o[1],
    l = Math.hypot(i, r),
    h = t.createLinearGradient(...o, ...e),
    d = mixColor(tn, "#be8046", s),
    c = a ? mixColor(tn, "#be8046", s * s * s) : d,
    f = mixColor("#bf7c40", "#a66d39", s),
    u = Math.max(l, 1),
    y = l > 136 ? 136 / u : 1,
    p = l > 136 ? 1 - (1 - (n ? 0.71 : 0.8)) * (136 / u) : n ? 0.71 : 0.8,
    g = (m) => Math.min(p - 0.04, m * y);
  for (const [m, x] of [
    [0, c],
    [g(0.24), d],
    [g(0.31), d],
    [g(0.33), f],
    [g(0.38), f],
    [g(0.4), d],
    [g(0.52), d],
    [g(0.54), f],
    [g(0.58), f],
    [g(0.6), d],
    [p, d],
    [Math.min(1, p + 0.038), mixColor(Te, "#eddec6", s)],
  ])
    h.addColorStop(m, x);
  return h;
}
function co(
  t,
  o,
  e,
  n,
  s,
  a,
  i = [
    [0.08, 0.24, We],
    [0.46, 0.64, We],
    [0.82, 1, "#efc394"],
  ],
) {
  const r = (l) => {
    const h = 1 - l;
    return [0, 1].map(
      (d) => h * h * h * o[d] + 3 * h * h * l * e[d] + 3 * h * l * l * n[d] + l * l * l * s[d],
    );
  };
  t.save();
  t.lineWidth = a;
  t.lineCap = "butt";
  for (const [l, h, d] of i) {
    t.beginPath();
    t.moveTo(...r(l));
    for (let c = 1; c <= 8; c++) t.lineTo(...r(l + ((h - l) * c) / 8));
    t.strokeStyle = d;
    t.stroke();
  }
  t.fillStyle = i[i.length - 1][2];
  t.beginPath();
  t.arc(...s, a / 2, 0, 2 * Math.PI);
  t.fill();
  t.restore();
}
function Us(t, o, e = 1) {
  e > 0 &&
    (t.save(),
    (t.lineJoin = "round"),
    (t.lineCap = "round"),
    (t.strokeStyle = `rgba(246,216,178,${(0.36 * e).toFixed(3)})`),
    (t.lineWidth = 7.6 * e),
    t.stroke(o),
    (t.strokeStyle = `rgba(252,234,206,${(0.58 * e).toFixed(3)})`),
    (t.lineWidth = 3.8 * e),
    t.stroke(o),
    t.restore());
  t.fillStyle = Te;
  t.fill(o);
}
function po(t, o, e) {
  t.fillStyle = o;
  t.save();
  t.shadowColor = o;
  t.shadowBlur = e;
  t.fill();
  t.restore();
  t.fill();
}
function Ks(t, o, e, n) {
  t.fillStyle = e;
  t.save();
  t.shadowColor = e;
  t.shadowBlur = n;
  t.fill(o);
  t.restore();
  t.fill(o);
}
function drawTabbyCoat(ctx, amount, project) {
  const n = (c, f, u, y) => project(c + (u - c) * amount, f + (y - f) * amount),
    s = Math.max(0, 1 - amount / 0.32),
    a = new Path2D();
  s > 0 &&
    (a.moveTo(...n(-13, -104, 18, -94)),
    a.bezierCurveTo(...n(-12, -41, 18, -78), ...n(-26, -18, 16, -68), ...n(-38, 3, 14, -62)),
    a.lineTo(...n(37, 3, 30, -62)),
    a.bezierCurveTo(...n(25, -18, 28, -68), ...n(12, -41, 26, -78), ...n(13, -104, 26, -94)),
    a.closePath(),
    ctx.save(),
    (ctx.globalAlpha *= s),
    Us(ctx, a, 0.75 + 0.25 * amount),
    ctx.restore());
  ctx.save();
  const i = new Path2D();
  i.rect(-2048, -2048, 4096, 4096);
  s > 0 && i.addPath(a);
  ctx.clip(i, "evenodd");
  ctx.fillStyle = "#bf8046";
  const r = Math.max(0, Math.min(1, amount / 0.48)),
    l = 1 - r * r * (3 - 2 * r);
  if (l > 0.005) {
    ctx.save();
    ctx.globalAlpha *= l;
    for (const c of [-1, 1])
      for (let f = 0; f < 3; f++) {
        const u = -130 + 23 * f;
        ctx.beginPath();
        ctx.moveTo(...project(c * 72, u));
        ctx.quadraticCurveTo(...project(c * 53, u + 15), ...project(c * 38, u + 12));
        ctx.quadraticCurveTo(...project(c * 55, u + 24), ...project(c * 73, u + 9));
        po(ctx, "#bf8046", 2.4);
      }
    ctx.restore();
  }
  const h = Math.max(0, Math.min(1, (amount - 0.22) / 0.56)),
    d = h * h * (3 - 2 * h);
  if (d > 0.005) {
    ctx.save();
    ctx.globalAlpha *= d;
    for (let c = 0; c < 6; c++) {
      const f = -65 + 13.5 * c;
      ctx.beginPath();
      ctx.moveTo(...project(f, -192));
      ctx.quadraticCurveTo(...project(f - 6, -148), ...project(f + 7, -124 + (c % 2) * 11));
      ctx.quadraticCurveTo(...project(f + 10, -152), ...project(f + 13, -192));
      po(ctx, "#bf8046", 2.4);
    }
    ctx.restore();
  }
  ctx.restore();
}
function Js(t, o, e) {
  const n = (r, l, h, d) => e(r + (h - r) * o, l + (d - l) * o),
    s = new Path2D();
  s.moveTo(...n(-46, -190, 56, -148));
  s.bezierCurveTo(...n(-30, -154, 58, -131), ...n(-16, -142, 60, -117), ...n(-13, -106, 65, -110));
  s.bezierCurveTo(...n(-13, -86, 70, -104), ...n(13, -86, 78, -103), ...n(13, -106, 86, -105));
  s.bezierCurveTo(...n(16, -142, 98, -112), ...n(30, -154, 102, -126), ...n(48, -190, 86, -148));
  s.closePath();
  const a = 0.65 + 0.35 * o;
  t.save();
  t.lineJoin = "round";
  t.lineCap = "round";
  const i = new Path2D();
  i.moveTo(...n(-46, -190, 56, -148));
  i.bezierCurveTo(...n(-30, -154, 58, -131), ...n(-16, -142, 60, -117), ...n(-13, -106, 65, -110));
  i.moveTo(...n(13, -106, 86, -105));
  i.bezierCurveTo(...n(16, -142, 98, -112), ...n(30, -154, 102, -126), ...n(48, -190, 86, -148));
  t.strokeStyle = `rgba(246,216,178,${(0.36 * a).toFixed(3)})`;
  t.lineWidth = 7.6 * a;
  t.stroke(i);
  t.strokeStyle = `rgba(252,234,206,${(0.58 * a).toFixed(3)})`;
  t.lineWidth = 3.8 * a;
  t.stroke(i);
  if (o > 0) {
    const r = new Path2D();
    r.moveTo(...n(-13, -106, 65, -110));
    r.bezierCurveTo(...n(-13, -86, 70, -104), ...n(13, -86, 78, -103), ...n(13, -106, 86, -105));
    t.globalAlpha *= o;
    t.strokeStyle = `rgba(246,216,178,${(0.36 * a).toFixed(3)})`;
    t.lineWidth = 7.6 * a;
    t.stroke(r);
    t.strokeStyle = `rgba(252,234,206,${(0.58 * a).toFixed(3)})`;
    t.lineWidth = 3.8 * a;
    t.stroke(r);
  }
  t.restore();
  t.fillStyle = Te;
  t.fill(s);
}
function Ya(t, o, e = 0) {
  const n = new Path2D();
  n.moveTo(...o(-52, 42, 3));
  n.bezierCurveTo(...o(-35, 36, 12), ...o(-15, 37, 24), ...o(0, 31, 28));
  n.bezierCurveTo(...o(14, 37, 24), ...o(36, 36, 12), ...o(52, 42, 3));
  n.lineTo(...o(65, 73, 0));
  n.lineTo(...o(-65, 73, 0));
  n.closePath();
  Us(t, n, 0.6);
  t.fillStyle = We;
  for (const i of [-15, -5, 5, 15]) {
    const r = Math.abs(i) < 10;
    t.beginPath();
    t.moveTo(...o(i, -41, 2));
    t.quadraticCurveTo(...o(i - 5, -24, 16), ...o(i * 0.85, r ? -11 : -18, 21));
    t.quadraticCurveTo(...o(i + 4, -23, 16), ...o(i + 3, -41, 2));
    po(t, We, 2.4);
  }
  for (const i of [-1, 1])
    for (const r of [8, 18]) {
      t.beginPath();
      t.moveTo(...o(i * 57, r - 8, 0));
      t.quadraticCurveTo(...o(i * 44, r + 3, 10), ...o(i * 32, r + 4, 21));
      t.quadraticCurveTo(...o(i * 42, r + 10, 12), ...o(i * 57, r, 0));
      po(t, We, 2.4);
    }
  const s = Math.max(0, Math.min(1, e / 0.65)),
    a = 1 - s * s * (3 - 2 * s);
  a > 0.01 &&
    (t.save(),
    (t.globalAlpha *= a),
    (t.fillStyle = "#af6d57"),
    t.beginPath(),
    t.moveTo(...o(-4, 17, 26)),
    t.quadraticCurveTo(...o(0, 15, 27), ...o(4, 17, 26)),
    t.quadraticCurveTo(...o(0, 25, 28), ...o(-4, 17, 26)),
    t.fill(),
    t.restore());
}
function Sn(t, o, e, n, s = 0, a = false, i = false, r = 1) {
  const l = t.createLinearGradient(...o, ...e),
    h = mixColor("#19171b", "#232127", s),
    d = a ? mixColor("#19171b", "#232127", s * s * s) : h,
    c = mixColor(Rt, "#efede7", s),
    f = i ? 0.45 : 0.65 - 0.2 * Number(n),
    u = i ? 0.72 + (f - 0.72) * r : f;
  l.addColorStop(0, d);
  l.addColorStop(u, h);
  l.addColorStop(u + 0.035, c);
  l.addColorStop(1, c);
  return l;
}
function js(t, o, e, n, s, a) {
  const i = (r) => {
    const l = 1 - r;
    return [0, 1].map(
      (h) => l * l * l * o[h] + 3 * l * l * r * e[h] + 3 * l * r * r * n[h] + r * r * r * s[h],
    );
  };
  t.save();
  t.lineCap = "butt";
  t.beginPath();
  t.moveTo(...i(0.79));
  for (let r = 1; r <= 8; r++) t.lineTo(...i(0.79 + (0.21 * r) / 8));
  t.strokeStyle = "#333036";
  t.lineWidth = a + 2.4;
  t.stroke();
  t.fillStyle = "#333036";
  t.beginPath();
  t.arc(...s, a / 2 + 1.2, 0, 2 * Math.PI);
  t.fill();
  t.beginPath();
  t.moveTo(...i(0.79));
  for (let r = 1; r <= 8; r++) t.lineTo(...i(0.79 + (0.21 * r) / 8));
  t.strokeStyle = Rt;
  t.lineWidth = a - 0.4;
  t.stroke();
  t.fillStyle = Rt;
  t.beginPath();
  t.arc(...s, a / 2 - 0.2, 0, 2 * Math.PI);
  t.fill();
  t.restore();
}
function ti(t, o) {
  const e = (s, a) => t(s * o, a),
    n = new Path2D();
  n.moveTo(...e(-48, -190));
  n.bezierCurveTo(...e(-34, -156), ...e(-20, -140), ...e(-20, -110));
  n.bezierCurveTo(...e(-20, -45), ...e(-30, -18), ...e(-40, 4));
  n.lineTo(...e(39, 4));
  n.bezierCurveTo(...e(29, -18), ...e(20, -45), ...e(20, -110));
  n.bezierCurveTo(...e(20, -140), ...e(35, -156), ...e(48, -190));
  n.closePath();
  return n;
}
function drawTuxedoCoat(ctx, amount, project) {
  const n = (a, i, r, l) => project(a + (r - a) * amount, i + (l - i) * amount),
    s = Math.min(1, amount / 0.34);
  if (s < 1) {
    const a = 1 - s * s,
      i = ti((r, l) => n(r, l, 22, Math.max(-148, l)), a);
    Ks(ctx, i, Rt, 1.5);
  }
}
function oi(t, o, e) {
  const n = (a, i, r, l) => e(a + (r - a) * o, i + (l - i) * o),
    s = new Path2D();
  s.moveTo(...n(-48, -190, 56, -148));
  s.bezierCurveTo(...n(-34, -156, 58, -130), ...n(-20, -140, 60, -116), ...n(-20, -110, 65, -108));
  s.bezierCurveTo(...n(-20, -85, 70, -102), ...n(20, -85, 78, -101), ...n(20, -110, 86, -103));
  s.bezierCurveTo(...n(20, -140, 98, -110), ...n(35, -156, 102, -124), ...n(48, -190, 86, -148));
  s.closePath();
  Ks(t, s, Rt, 1.5);
}
// 豹猫
const ye = breeds.bengal.coat.fur,
  Fa = "#dbb57b",
  _a = "#c5965e",
  de = "#805333",
  K = "#38261e",
  ni = breeds.bengal.coat.whisker,
  Tn = "#e2c390",
  en = breeds.bengal.coat.iris,
  qa = "#a4c88d",
  Na = breeds.bengal.coat.nose,
  Xa = "#382017",
  us = breeds.bengal.coat.edge;
function le(t, o, e = 2) {
  t.fillStyle = o;
  e > 0 && (t.save(), (t.shadowColor = o), (t.shadowBlur = e), t.fill(), t.restore());
  t.fill();
}
function Xt(t, o, e, n, s, a, i = "none") {
  t.save();
  t.translate(o, e);
  t.rotate(a);
  t.beginPath();
  t.moveTo(-n * 0.88, -s * 0.22);
  t.bezierCurveTo(-n * 0.75, -s * 0.95, n * 0.25, -s * 1.02, n * 0.85, -s * 0.42);
  t.bezierCurveTo(n * 1.06, s * 0.12, n * 0.72, s * 0.92, -n * 0.08, s * 0.94);
  t.bezierCurveTo(-n * 0.78, s * 0.92, -n * 1.04, s * 0.34, -n * 0.88, -s * 0.22);
  t.closePath();
  le(t, de, 2);
  t.beginPath();
  t.moveTo(-n * 1.02, -s * 0.1);
  t.bezierCurveTo(-n * 0.92, -s * 1.12, n * 0.32, -s * 1.18, n * 0.98, -s * 0.44);
  t.bezierCurveTo(n * 0.72, -s * 0.68, -n * 0.48, -s * 0.74, -n * 0.74, -s * 0.04);
  t.closePath();
  le(t, K, 2);
  i !== "left" &&
    (t.beginPath(),
    t.moveTo(-n * 0.96, -s * 0.28),
    t.bezierCurveTo(-n * 1.18, s * 0.28, -n * 0.86, s * 0.98, -n * 0.18, s * 1.02),
    t.bezierCurveTo(-n * 0.56, s * 0.74, -n * 0.78, s * 0.22, -n * 0.68, -s * 0.2),
    t.closePath(),
    le(t, K, 2));
  i !== "right" &&
    (t.beginPath(),
    t.moveTo(n * 0.88, -s * 0.48),
    t.bezierCurveTo(n * 1.16, s * 0.08, n * 0.88, s * 0.94, n * 0.12, s * 1.02),
    t.bezierCurveTo(n * 0.58, s * 0.72, n * 0.78, s * 0.08, n * 0.64, -s * 0.34),
    t.closePath(),
    le(t, K, 2));
  i === "none" &&
    (t.beginPath(),
    t.ellipse(-n * 0.04, s * 0.88, n * 0.36, s * 0.18, 0.08, 0, Math.PI * 2),
    le(t, K, 2));
  t.restore();
}
function cs(t, o, e, n, s, a = 0, i = K) {
  t.save();
  t.translate(o, e);
  t.rotate(a);
  t.beginPath();
  t.ellipse(0, 0, n, s, 0, 0, Math.PI * 2);
  le(t, i, 2);
  t.restore();
}
const ps = new Map();
function $(t, o, e = K, n = 2) {
  let s = ps.get(o);
  s || ((s = new Path2D(o)), ps.set(o, s));
  t.fillStyle = e;
  n > 0 && (t.save(), (t.shadowColor = e), (t.shadowBlur = n), t.fill(s), t.restore());
  t.fill(s);
}
function drawBengalCoat(ctx, amount, project, n = true) {
  const s = project(0, 0),
    a = project(60, 0),
    i = project(0, -150);
  ctx.save();
  ctx.transform(
    (a[0] - s[0]) / 60,
    (a[1] - s[1]) / 60,
    (s[0] - i[0]) / 150,
    (s[1] - i[1]) / 150,
    ...s,
  );
  const r = Math.max(0, Math.min(1, amount / 0.48)),
    l = 1 - r * r * (3 - 2 * r);
  l > 0.005 &&
    (ctx.save(),
    (ctx.globalAlpha *= l),
    ctx.translate(18 * r, 0),
    n || ctx.scale(-1, 1),
    ctx.translate(-231, -330),
    $a(ctx, amount),
    ctx.restore());
  const h = Math.max(0, Math.min(1, (amount - 0.22) / 0.56)),
    d = h * h * (3 - 2 * h);
  d > 0.005 &&
    (ctx.save(),
    (ctx.globalAlpha *= d),
    ctx.translate(-28 * (1 - d), 0),
    ctx.scale(0.58 + 0.42 * d, 1),
    Oa(ctx),
    ctx.restore());
  ctx.restore();
}
function $a(t, o) {
  t.save();
  t.globalAlpha *= Math.max(0, 1 - o / 0.24);
  const e = new Path2D();
  e.moveTo(212, 236);
  e.bezierCurveTo(206, 272, 198, 304, 192, 330);
  e.lineTo(270, 330);
  e.bezierCurveTo(264, 304, 256, 272, 250, 236);
  e.quadraticCurveTo(231, 224, 212, 236);
  e.closePath();
  t.strokeStyle = "rgba(251, 243, 228, 0.55)";
  t.lineWidth = 7;
  t.stroke(e);
  t.fillStyle = ni;
  t.fill(e);
  $(t, "M214 260 Q227 261 232 268 Q222 268 217 265Z", "#c9ad82");
  $(t, "M246 276 Q237 273 230 279 Q238 281 244 279Z", "#d3bb95");
  $(t, "M211 292 Q223 288 230 294 Q219 297 213 295Z", "#d3bb95");
  t.restore();
  Xt(t, 169, 205, 16, 13, -0.25, "right");
  Xt(t, 163, 244, 19, 15, -0.15, "right");
  Xt(t, 166, 282, 16, 12, 0.1, "bottom");
  Xt(t, 293, 205, 16, 13, 0.25, "left");
  Xt(t, 299, 244, 19, 15, 0.15, "left");
  Xt(t, 296, 282, 16, 12, -0.1, "bottom");
  for (const n of [-1, 1]) {
    const s = 231 + n * 55;
    cs(t, s + n * 5, 303, 5, 3, n * -0.5, K);
    cs(t, s - n * 3, 313, 3, 2, n * 0.4, de);
  }
  for (const n of [-1, 1]) {
    t.save();
    t.translate(231, 0);
    t.scale(n, 1);
    $(t, "M55 163 Q35 181 5 187 Q23 189 40 180 Q52 174 55 167Z");
    $(
      t,
      n < 0
        ? "M47 183 Q32 198 10 202 Q2 204 -1 204 Q8 207 22 203 Q40 199 47 183Z"
        : "M46 185 Q31 197 7 203 Q20 204 35 198 Q44 193 46 185Z",
    );
    t.restore();
  }
}
function Oa(t) {
  t.save();
  t.translate(-5, -77);
  t.scale(2.9, 1);
  const o = t.createRadialGradient(0, 0, 0, 0, 0, 13);
  o.addColorStop(0, "#f6e6cc");
  o.addColorStop(0.52, "#e8cfaa");
  o.addColorStop(1, "rgba(216,183,136,0)");
  t.fillStyle = o;
  t.fillRect(-13, -13, 26, 26);
  t.restore();
  $(t, "M-23 -84 Q-16 -85 -9 -80 Q-17 -80 -23 -82Z", "#c9ad82");
  $(t, "M-3 -81 Q3 -83 8 -78 Q2 -78 -3 -80Z", "#d3bb95");
  const e = new Path2D();
  e.moveTo(46, -158);
  e.bezierCurveTo(18, -148, -4, -172, -40, -163);
  e.bezierCurveTo(-60, -160, -76, -144, -82, -124);
  e.bezierCurveTo(-68, -138, -54, -149, -36, -152);
  e.bezierCurveTo(-2, -158, 20, -138, 46, -150);
  e.closePath();
  t.fillStyle = K;
  t.save();
  t.shadowColor = K;
  t.shadowBlur = 2;
  t.fill(e);
  t.restore();
  t.fill(e);
  $(t, "M29 -146 Q17 -146 16 -136 Q17 -127 10 -118 Q17 -118 23 -128 Q29 -137 29 -146Z");
  $(t, "M11 -151 C0 -151 -12 -150 -21 -144 Q-29 -136 -16 -133 C-5 -131 3 -139 11 -143Z", de);
  $(
    t,
    "M12 -151 C-3 -153 -18 -150 -25 -142 Q-31 -133 -17 -132 Q-23 -137 -16 -142 Q-6 -146 6 -145Z",
  );
  $(t, "M4 -141 Q-3 -133 -15 -131 Q-1 -127 8 -138Z");
  $(
    t,
    "M6 -120 C-2 -123 -9 -117 -17 -116 C-27 -115 -40 -120 -45 -112 Q-50 -103 -38 -98 C-26 -97 -18 -104 -10 -102 Q3 -101 6 -111Z",
    de,
  );
  $(
    t,
    "M6 -121 C-4 -127 -13 -117 -21 -118 C-32 -118 -44 -121 -49 -111 Q-54 -100 -41 -96 Q-47 -103 -42 -109 C-36 -116 -28 -109 -18 -112 C-9 -113 -4 -120 4 -116Z",
  );
  $(
    t,
    "M6 -115 Q8 -101 -7 -98 Q-19 -98 -28 -94 Q-35 -92 -39 -96 Q-30 -96 -20 -102 Q-9 -106 -4 -104 Q2 -105 6 -115Z",
  );
  Xt(t, -48, -137, 15, 8.6, -0.29, "left");
  Xt(t, -65, -120, 8.2, 6, -0.68, "bottom");
  $(t, "M-58 -147 Q-50 -154 -42 -152 Q-50 -150 -54 -147Z", de);
  $(t, "M-79 -99 Q-71 -109 -62 -106 Q-58 -101 -65 -97 Q-61 -103 -67 -102 Q-76 -99 -79 -93Z");
  $(t, "M-72 -88 Q-63 -94 -58 -91 Q-60 -86 -68 -84Z", de);
  $(t, "M16 -108 Q24 -114 33 -112 Q29 -106 19 -104Z");
  t.strokeStyle = K;
  t.lineCap = "round";
  t.lineWidth = 4.6;
  t.beginPath();
  t.moveTo(48, -140);
  t.quadraticCurveTo(64, -126, 86, -120);
  t.save();
  t.shadowColor = K;
  t.shadowBlur = 2;
  t.stroke();
  t.restore();
  t.stroke();
  t.lineWidth = 4.2;
  t.beginPath();
  t.moveTo(46, -118);
  t.quadraticCurveTo(62, -104, 80, -100);
  t.save();
  t.shadowColor = K;
  t.shadowBlur = 2;
  t.stroke();
  t.restore();
  t.stroke();
}
const ys = new Map();
function Cn(t, o, e, n = 0, s = 0) {
  const a = n > 0.75;
  let i = ys.get(a);
  if (!i) {
    i = document.createElement("canvas");
    i.width = 96;
    i.height = 512;
    const u = i.getContext("2d");
    u.fillStyle = ye;
    u.fillRect(0, 0, 96, 512);
    u.translate(0, 200);
    const y = u.createLinearGradient(0, 0, 0, 160);
    y.addColorStop(0, ye);
    y.addColorStop(0.42, ye);
    y.addColorStop(0.8, a ? "#bd9461" : "#d6b17b");
    y.addColorStop(1, Tn);
    u.fillStyle = y;
    u.fillRect(0, 0, 96, 312);
    u.translate(48, 0);
    $(u, "M-19 62 Q-11 66 1 64 Q8 62 13 60 Q9 70 -1 71 Q-12 72 -19 66Z", "#64432d");
    $(u, "M18 87 Q9 92 -2 89 Q-8 86 -13 86 Q-5 97 5 97 Q15 97 18 91Z", "#805333");
    $(u, "M-18 115 Q-7 119 1 114 Q6 110 10 110 Q5 122 -4 124 Q-13 125 -18 120Z", "#755035");
    ys.set(a, i);
  }
  const r = t.createPattern(i, "repeat"),
    l = e[0] - o[0],
    h = e[1] - o[1],
    d = Math.max(1, Math.hypot(l, h)),
    c = h / d,
    f = -l / d;
  r.setTransform(
    new DOMMatrix([
      c,
      f,
      l / 160,
      h / 160,
      o[0] - 48 * c - (200 * l) / 160,
      o[1] - 48 * f - (200 * h) / 160,
    ]),
  );
  return r;
}
function gs(t) {
  const o = t.createRadialGradient(0, 6, 8, 0, 2, 68);
  o.addColorStop(0, Fa);
  o.addColorStop(0.65, _a);
  o.addColorStop(1, ye);
  return o;
}
function Ha(t, o, e, n) {
  if (o < 1) {
    t.save();
    t.globalAlpha *= 1 - o;
    t.save();
    const s = e(0, 0, 7),
      a = e(1, 0, 7),
      i = e(0, 1, 7);
    t.transform(a[0] - s[0], a[1] - s[1], i[0] - s[0], i[1] - s[1], ...s);
    for (const f of [-1, 1]) {
      t.save();
      t.scale(f, 1);
      $(t, "M18 -40 C18 -34 15 -26 11 -18 Q7 -23 3 -29 Q7 -28 11 -24 Q14 -33 13 -40Z");
      $(t, "M36 -31 Q35 -22 28 -17 Q31 -24 31 -30Z", "#795132");
      t.restore();
    }
    t.restore();
    const r = n * 0.35,
      l = e(0, r, 13),
      h = e(1, r, 13),
      d = e(0, r + 1, 13);
    t.transform(h[0] - l[0], h[1] - l[1], d[0] - l[0], d[1] - l[1], ...l);
    t.save();
    t.translate(0, -1);
    t.scale(0.66, 1.05);
    const c = t.createRadialGradient(0, 0, 0, 0, 0, 14);
    c.addColorStop(0, "rgba(108,66,36,0.44)");
    c.addColorStop(0.6, "rgba(141,90,53,0.26)");
    c.addColorStop(1, "rgba(152,101,61,0)");
    t.fillStyle = c;
    t.fillRect(-14, -14, 28, 28);
    t.restore();
    for (const f of [-1, 1]) {
      t.save();
      t.scale(f, 1);
      $(t, "M36 4 Q48 1 58 -6 Q55 2 47 5 Q41 8 36 7Z");
      $(t, "M30 15 Q41 18 53 11 Q47 20 36 21 Q32 20 30 15Z", "#65422c");
      t.restore();
    }
    t.restore();
  }
  o > 0 &&
    (t.save(),
    (t.globalAlpha *= o),
    (t.strokeStyle = K),
    (t.lineCap = "round"),
    $(t, "M3 5 Q-15 5 -38 -5 Q-28 6 -8 9 Q0 9 3 5Z"),
    $(t, "M5 16 Q-9 21 -29 13 Q-19 24 -6 23 Q1 22 5 16Z", "#65422c"),
    (t.lineWidth = 2.9),
    t.beginPath(),
    t.moveTo(18, -14),
    t.quadraticCurveTo(2, -26, -18, -32),
    t.save(),
    (t.shadowColor = K),
    (t.shadowBlur = 2),
    t.stroke(),
    t.restore(),
    t.stroke(),
    t.restore());
}
// 尾斑与布偶猫
const ii = [
    [0.02, 0.16, K],
    [0.32, 0.47, K],
    [0.62, 0.76, K],
    [0.84, 1, K],
  ],
  on = breeds.ragdoll.coat.fur,
  Za = "#544537",
  Ye = "#85725e",
  ai = "#b5a390",
  Ua = "#cec0b0",
  Pn = breeds.ragdoll.coat.edge;
function Y(t, o, e) {
  return [t[0] + (o[0] - t[0]) * e, t[1] + (o[1] - t[1]) * e];
}
function ct(t, o, e, n, s) {
  t.quadraticCurveTo(o[0], o[1], e[0], e[1]);
  t.quadraticCurveTo(n[0], n[1], s[0], s[1]);
}
function bs(t, o, e, n, s) {
  const a = Y(t, o, s),
    i = Y(o, e, s),
    r = Y(e, n, s),
    l = Y(a, i, s),
    h = Y(i, r, s),
    d = Y(l, h, s);
  return [t, a, l, d, h, r, n];
}
function _o(t, o, e, n, s) {
  const a = 1 - s,
    i = [
      a * a * a * t[0] + 3 * a * a * s * o[0] + 3 * a * s * s * e[0] + s * s * s * n[0],
      a * a * a * t[1] + 3 * a * a * s * o[1] + 3 * a * s * s * e[1] + s * s * s * n[1],
    ],
    r = 3 * (a * a * (o[0] - t[0]) + 2 * a * s * (e[0] - o[0]) + s * s * (n[0] - e[0])),
    l = 3 * (a * a * (o[1] - t[1]) + 2 * a * s * (e[1] - o[1]) + s * s * (n[1] - e[1])),
    h = Math.hypot(r, l) || 1,
    d = [r / h, l / h],
    c = [-d[1], d[0]];
  return {
    pt: i,
    tan: d,
    outNormal: c,
  };
}
function kt(t, o, e, n, s, a) {
  const i = a.amount ?? 1;
  if (i <= 0.02) {
    t.bezierCurveTo(e[0], e[1], n[0], n[1], s[0], s[1]);
    return;
  }
  const [, r, l, h, d, c, f] = bs(o, e, n, s, a.tStart);
  a.tStart > 0.001 && t.bezierCurveTo(r[0], r[1], l[0], l[1], h[0], h[1]);
  const u = (a.tEnd - a.tStart) / Math.max(0.001, 1 - a.tStart),
    [, , , y, p, g, m] = bs(h, d, c, f, u),
    x = a.tips.reduce((b, w) => b + w.span, 0) || 1;
  let v = 0;
  for (let b = 0; b < a.tips.length; b++) {
    const w = a.tips[b],
      M = v,
      T = v + w.span / x;
    v = T;
    const C = a.tStart + (a.tEnd - a.tStart) * M,
      A = a.tStart + (a.tEnd - a.tStart) * T,
      L = a.tStart + (a.tEnd - a.tStart) * (M + (T - M) * (a.flowDir > 0 ? 0.65 : 0.35)),
      k = _o(o, e, n, s, C),
      z = _o(o, e, n, s, L),
      I = _o(o, e, n, s, A),
      P = w.out * i,
      Q = w.sweep * a.flowDir * i,
      G = [
        z.pt[0] + z.outNormal[0] * P + z.tan[0] * Q,
        z.pt[1] + z.outNormal[1] * P + z.tan[1] * Q,
      ],
      Z =
        b === a.tips.length - 1
          ? y
          : [I.pt[0] + I.outNormal[0] * (0.8 * i), I.pt[1] + I.outNormal[1] * (0.8 * i)];
    if (a.flowDir > 0) {
      const lt = [
          Y(k.pt, G, 0.52)[0] + z.outNormal[0] * (P * 0.42),
          Y(k.pt, G, 0.52)[1] + z.outNormal[1] * (P * 0.42),
        ],
        dt = [Y(G, Z, 0.52)[0] + z.tan[0] * (Q * 0.14), Y(G, Z, 0.52)[1] + z.tan[1] * (Q * 0.14)];
      ct(t, lt, G, dt, Z);
    } else {
      const lt = [
          Y(k.pt, G, 0.48)[0] + z.tan[0] * (Q * 0.14),
          Y(k.pt, G, 0.48)[1] + z.tan[1] * (Q * 0.14),
        ],
        dt = [
          Y(G, Z, 0.48)[0] + z.outNormal[0] * (P * 0.42),
          Y(G, Z, 0.48)[1] + z.outNormal[1] * (P * 0.42),
        ];
      ct(t, lt, G, dt, Z);
    }
  }
  a.tEnd < 0.999 && t.bezierCurveTo(p[0], p[1], g[0], g[1], m[0], m[1]);
}
function vs(t, o, e, n, s) {
  if (o === "left") {
    const a = n(163, 254);
    kt(t, e, n(185, 183), n(169, 216), a, {
      tStart: 0.52,
      tEnd: 0.9,
      flowDir: 1,
      tips: [
        {
          out: 3,
          sweep: 4.5,
          span: 0.52,
        },
        {
          out: 3.6,
          sweep: 5.2,
          span: 0.48,
        },
      ],
    });
    kt(t, a, n(158, 277), n(161, 302), s, {
      tStart: 0.14,
      tEnd: 0.56,
      flowDir: 1,
      tips: [
        {
          out: 3.4,
          sweep: 4.6,
          span: 0.55,
        },
        {
          out: 2.6,
          sweep: 3.6,
          span: 0.45,
        },
      ],
    });
  } else {
    const a = n(294, 229);
    kt(t, s, n(304, 295), n(304, 260), a, {
      tStart: 0.44,
      tEnd: 0.86,
      flowDir: -1,
      tips: [
        {
          out: 2.6,
          sweep: 3.6,
          span: 0.45,
        },
        {
          out: 3.4,
          sweep: 4.6,
          span: 0.55,
        },
      ],
    });
    kt(t, a, n(288, 209), n(277, 176), e, {
      tStart: 0.12,
      tEnd: 0.48,
      flowDir: -1,
      tips: [
        {
          out: 3.6,
          sweep: 5.2,
          span: 0.48,
        },
        {
          out: 3,
          sweep: 4.5,
          span: 0.52,
        },
      ],
    });
  }
}
const ri = {
    start: [43, -44],
    innerUp: {
      c1: [68, -54],
      c2: [66, -104],
      end: [74, -144],
    },
    crownNotch: {
      c1: [77, -162],
      tip: [90, -178],
      c2: [89, -170],
      end: [93, -167],
    },
    dome: {
      c1: [106, -188],
      c2: [144, -184],
      end: [148, -156],
    },
    overhang1: {
      c1: [150, -142],
      tip: [140, -128],
      c2: [134, -133],
      end: [130, -135],
    },
    overhang2: {
      c1: [139, -125],
      tip: [133, -113],
      c2: [126, -117],
      end: [122, -119],
    },
    upperBelly: {
      c1: [128, -102],
      c2: [126, -82],
      end: [116, -68],
    },
    lowerTuft1: {
      c1: [119, -58],
      tip: [108, -46],
      c2: [103, -51],
      end: [98, -53],
    },
    lowerTuft2: {
      c1: [99, -42],
      tip: [86, -33],
      c2: [82, -38],
      end: [77, -39],
    },
    baseReturn: {
      c1: [65, -29],
      c2: [52, -26],
      end: [43, -27],
    },
  },
  li = {
    start: [-70, -108],
    innerUp: {
      c1: [-104, -122],
      c2: [-122, -164],
      end: [-112, -206],
    },
    crownNotch: {
      c1: [-108, -224],
      tip: [-94, -242],
      c2: [-93, -234],
      end: [-89, -231],
    },
    dome: {
      c1: [-74, -252],
      c2: [-36, -246],
      end: [-38, -218],
    },
    overhang1: {
      c1: [-39, -206],
      tip: [-50, -194],
      c2: [-55, -199],
      end: [-59, -201],
    },
    overhang2: {
      c1: [-51, -191],
      tip: [-58, -180],
      c2: [-64, -184],
      end: [-68, -186],
    },
    upperBelly: {
      c1: [-62, -170],
      c2: [-64, -152],
      end: [-72, -140],
    },
    lowerTuft1: {
      c1: [-68, -132],
      tip: [-72, -121],
      c2: [-76, -125],
      end: [-78, -127],
    },
    lowerTuft2: {
      c1: [-75, -119],
      tip: [-75, -112],
      c2: [-77, -115],
      end: [-76, -117],
    },
    baseReturn: {
      c1: [-72, -114],
      c2: [-66, -114],
      end: [-60, -115],
    },
  },
  Ka = {
    start: [-43, -27],
    innerUp: {
      c1: [-68, -28],
      c2: [-116, -48],
      end: [-122, -119],
    },
    crownNotch: {
      c1: [-133, -113],
      tip: [-142, -128],
      c2: [-136, -133],
      end: [-134, -135],
    },
    dome: {
      c1: [-152, -152],
      c2: [-144, -186],
      end: [-93, -172],
    },
    overhang1: {
      c1: [-82, -176],
      tip: [-76, -162],
      c2: [-81, -157],
      end: [-79, -152],
    },
    overhang2: {
      c1: [-72, -144],
      tip: [-69, -131],
      c2: [-74, -128],
      end: [-74, -122],
    },
    upperBelly: {
      c1: [-72, -104],
      c2: [-70, -84],
      end: [-66, -68],
    },
    lowerTuft1: {
      c1: [-62, -58],
      tip: [-58, -48],
      c2: [-62, -46],
      end: [-60, -45],
    },
    lowerTuft2: {
      c1: [-56, -42],
      tip: [-51, -37],
      c2: [-53, -39],
      end: [-50, -41],
    },
    baseReturn: {
      c1: [-48, -43],
      c2: [-45, -44],
      end: [-43, -44],
    },
  };
function hi(t, o, e, n) {
  t.moveTo(...o(e.start, n.start, 0));
  t.bezierCurveTo(
    ...o(e.innerUp.c1, n.innerUp.c1, 0.18),
    ...o(e.innerUp.c2, n.innerUp.c2, 0.42),
    ...o(e.innerUp.end, n.innerUp.end, 0.66),
  );
  ct(
    t,
    o(e.crownNotch.c1, n.crownNotch.c1, 0.76),
    o(e.crownNotch.tip, n.crownNotch.tip, 0.82),
    o(e.crownNotch.c2, n.crownNotch.c2, 0.82),
    o(e.crownNotch.end, n.crownNotch.end, 0.84),
  );
  t.bezierCurveTo(
    ...o(e.dome.c1, n.dome.c1, 0.94),
    ...o(e.dome.c2, n.dome.c2, 1),
    ...o(e.dome.end, n.dome.end, 0.95),
  );
  ct(
    t,
    o(e.overhang1.c1, n.overhang1.c1, 0.9),
    o(e.overhang1.tip, n.overhang1.tip, 0.86),
    o(e.overhang1.c2, n.overhang1.c2, 0.84),
    o(e.overhang1.end, n.overhang1.end, 0.82),
  );
  ct(
    t,
    o(e.overhang2.c1, n.overhang2.c1, 0.78),
    o(e.overhang2.tip, n.overhang2.tip, 0.74),
    o(e.overhang2.c2, n.overhang2.c2, 0.72),
    o(e.overhang2.end, n.overhang2.end, 0.7),
  );
  t.bezierCurveTo(
    ...o(e.upperBelly.c1, n.upperBelly.c1, 0.62),
    ...o(e.upperBelly.c2, n.upperBelly.c2, 0.52),
    ...o(e.upperBelly.end, n.upperBelly.end, 0.44),
  );
  ct(
    t,
    o(e.lowerTuft1.c1, n.lowerTuft1.c1, 0.38),
    o(e.lowerTuft1.tip, n.lowerTuft1.tip, 0.34),
    o(e.lowerTuft1.c2, n.lowerTuft1.c2, 0.32),
    o(e.lowerTuft1.end, n.lowerTuft1.end, 0.3),
  );
  ct(
    t,
    o(e.lowerTuft2.c1, n.lowerTuft2.c1, 0.24),
    o(e.lowerTuft2.tip, n.lowerTuft2.tip, 0.2),
    o(e.lowerTuft2.c2, n.lowerTuft2.c2, 0.18),
    o(e.lowerTuft2.end, n.lowerTuft2.end, 0.16),
  );
  t.bezierCurveTo(
    ...o(e.baseReturn.c1, n.baseReturn.c1, 0.1),
    ...o(e.baseReturn.c2, n.baseReturn.c2, 0.04),
    ...o(e.baseReturn.end, n.baseReturn.end, 0),
  );
  t.closePath();
}
function drawRagdollTail(ctx, pose) {
  const e = pose.tail * 0.28,
    n = pose.tailTip * 0.38,
    s = ([c, f], u) => {
      const y = Math.sin(Math.min(1, u * 1.2) * Math.PI * 0.85),
        p = u * u;
      return [231 + c + p * n * 0.18, 330 + f + y * e + p * n];
    };
  ctx.save();
  const a = new Path2D();
  hi(a, (c, f, u) => s(c, u), ri, li);
  const [i, r] = s([48, -34], 0),
    [l, h] = s([124, -176], 1),
    d = ctx.createLinearGradient(i, r, l, h);
  d.addColorStop(0, "#dbd2c7");
  d.addColorStop(0.34, ai);
  d.addColorStop(0.72, Ye);
  d.addColorStop(1, "#615040");
  ctx.fillStyle = d;
  ctx.fill(a);
  ctx.save();
  ctx.clip(a);
  ctx.strokeStyle = "rgba(252, 250, 246, 0.36)";
  ctx.lineWidth = 6.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(...s([56, -42], 0.08));
  ctx.bezierCurveTo(...s([80, -68], 0.36), ...s([78, -142], 0.76), ...s([126, -168], 0.96));
  ctx.stroke();
  ctx.strokeStyle = "rgba(84, 69, 55, 0.24)";
  ctx.lineWidth = 1.25;
  for (const [c, f, u, y, p] of [
    [[64, -40], [82, -62], [90, -90], 0.14, 0.42],
    [[82, -64], [96, -94], [104, -126], 0.36, 0.68],
    [[90, -112], [102, -138], [122, -156], 0.62, 0.88],
    [[82, -124], [90, -148], [108, -166], 0.7, 0.92],
  ]) {
    ctx.beginPath();
    ctx.moveTo(...s(c, y));
    ctx.quadraticCurveTo(...s(f, (y + p) * 0.5), ...s(u, p));
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = Pn;
  ctx.lineWidth = 1.45;
  ctx.lineJoin = "round";
  ctx.stroke(a);
  ctx.restore();
}
function Ja(t, o, e, n, s, a, i = 0, r = 0) {
  const l = Math.max(0, Math.min(1, e * Math.abs(n))),
    h = n < 0 ? -1 : 1,
    d = l * l * (3 - 2 * l),
    c = h > 0 ? 38 * Math.sin(d * Math.PI) : -4 * Math.sin(d * Math.PI),
    f = h > 0 ? ri : Ka,
    u = ([w, M], T) => {
      const C = T * 4.5 * r * Math.sin(i - T * 0.8),
        A = (1 - a) * 9 * T;
      return [w + C * 0.45, M + s + A + C * 0.55];
    },
    y = (w, M, T) => {
      if (d === 0) return w;
      const C = u(M, T);
      return [w[0] + (C[0] - w[0]) * d, w[1] + (C[1] - w[1]) * d + c * (0.25 + 0.75 * T)];
    };
  t.save();
  const p = new Path2D();
  hi(p, y, f, li);
  const g = y([48 * h, -34], [-60, -114], 0),
    m = y([124 * h, -176], [-56, -242], 1),
    x = t.createLinearGradient(g[0], g[1], m[0], m[1]);
  x.addColorStop(0, "#dbd2c7");
  x.addColorStop(0.34, ai);
  x.addColorStop(0.72, Ye);
  x.addColorStop(1, "#615040");
  t.fillStyle = x;
  t.fill(p);
  t.save();
  t.clip(p);
  t.strokeStyle = "rgba(252, 250, 246, 0.36)";
  t.lineWidth = 6;
  t.lineCap = "round";
  t.beginPath();
  t.moveTo(...y([56 * h, -42], [-70, -122], 0.1));
  t.bezierCurveTo(
    ...y([80 * h, -68], [-98, -156], 0.38),
    ...y([78 * h, -142], [-96, -214], 0.76),
    ...y([126 * h, -168], [-50, -234], 0.96),
  );
  t.stroke();
  t.strokeStyle = "rgba(84, 69, 55, 0.24)";
  t.lineWidth = 1.25;
  const v = [
      [
        [64 * h, -40],
        [82 * h, -62],
        [90 * h, -90],
      ],
      [
        [82 * h, -64],
        [96 * h, -94],
        [104 * h, -126],
      ],
      [
        [90 * h, -112],
        [102 * h, -138],
        [122 * h, -156],
      ],
      [
        [82 * h, -124],
        [90 * h, -148],
        [108 * h, -166],
      ],
    ],
    b = [
      [
        [-66, -128],
        [-84, -154],
        [-86, -182],
      ],
      [
        [-72, -150],
        [-84, -182],
        [-72, -212],
      ],
      [
        [-82, -182],
        [-78, -210],
        [-52, -228],
      ],
      [
        [-92, -190],
        [-88, -216],
        [-70, -234],
      ],
    ];
  for (let w = 0; w < 4; w++) {
    const M = v[w],
      T = b[w];
    t.beginPath();
    t.moveTo(...y(M[0], T[0], 0.24));
    t.quadraticCurveTo(...y(M[1], T[1], 0.56), ...y(M[2], T[2], 0.88));
    t.stroke();
  }
  t.restore();
  t.strokeStyle = Pn;
  t.lineWidth = 1.45;
  t.lineJoin = "round";
  t.stroke(p);
  t.restore();
}
function drawRagdollCoat(ctx, amount, project) {
  if (amount < 0.75) {
    const n = Math.max(0, 1 - amount / 0.75);
    ctx.save();
    ctx.globalAlpha *= n;
    for (const s of [-1, 1]) {
      const [a, i] = project(s * 74, -92),
        r = ctx.createRadialGradient(a, i, 4, a, i + 4, 62);
      r.addColorStop(0, "rgba(198, 182, 165, 0.50)");
      r.addColorStop(0.55, "rgba(218, 206, 193, 0.22)");
      r.addColorStop(1, "rgba(250, 248, 244, 0)");
      ctx.fillStyle = r;
      ctx.beginPath();
      ctx.ellipse(a, i + 2, 54, 72, s * -0.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  if (amount > 0.02) {
    const n = Math.min(1, amount / 0.62),
      s = n * n * (3 - 2 * n),
      a = project(0, 0),
      i = project(60, 0),
      r = project(0, -150);
    ctx.save();
    ctx.globalAlpha *= s;
    ctx.transform(
      (i[0] - a[0]) / 60,
      (i[1] - a[1]) / 60,
      (a[0] - r[0]) / 150,
      (a[1] - r[1]) / 150,
      ...a,
    );
    const l = new Path2D(
        "M-118 -225 L76 -225 L76 -136 Q52 -128 32 -112 Q8 -90 -24 -82 Q-56 -76 -80 -64 Q-98 -56 -118 -64 Z",
      ),
      h = ctx.createLinearGradient(-18, -190, -8, -62);
    h.addColorStop(0, "#bfb09f");
    h.addColorStop(0.46, Ua);
    h.addColorStop(0.76, "rgba(214, 202, 188, 0.66)");
    h.addColorStop(1, "rgba(250, 248, 244, 0)");
    ctx.save();
    ctx.shadowColor = "rgba(208, 195, 181, 0.72)";
    ctx.shadowBlur = 10;
    ctx.fillStyle = h;
    ctx.fill(l);
    ctx.restore();
    ctx.fillStyle = h;
    ctx.fill(l);
    ctx.restore();
  }
}
function Kt(t, o, e, n, s, a, i, r) {
  const l = new Path2D();
  l.moveTo(...o);
  let h = o;
  const d = [];
  for (const f of n) {
    l.quadraticCurveTo(...f.c1, ...f.tip);
    l.quadraticCurveTo(...f.c2, ...f.end);
    d.push({
      p0: h,
      s: f,
    });
    h = f.end;
  }
  l.quadraticCurveTo(...e, ...o);
  l.closePath();
  if (r) {
    t.save();
    t.clip(r);
    t.translate(0, 4.8);
    const f = t.createLinearGradient(s[0], s[1], a[0], a[1]);
    f.addColorStop(0, "rgba(176, 160, 144, 0.30)");
    f.addColorStop(0.75, "rgba(198, 186, 172, 0.18)");
    f.addColorStop(1, "rgba(234, 228, 220, 0)");
    t.fillStyle = f;
    t.fill(l);
    t.restore();
  }
  const c = t.createLinearGradient(s[0], s[1], a[0], a[1]);
  for (const [f, u] of i) c.addColorStop(f, u);
  t.fillStyle = c;
  t.fill(l);
  t.save();
  t.lineCap = "round";
  t.lineJoin = "round";
  for (const { p0: f, s: u } of d) {
    if (!u.wisp || u.wisp === "none") continue;
    const y = u.wisp === "softTip";
    t.lineWidth = y ? 0.95 : 1.1;
    const p = t.createLinearGradient(f[0], f[1], u.tip[0], u.tip[1]);
    p.addColorStop(0, "rgba(186, 172, 157, 0.04)");
    p.addColorStop(0.55, y ? "rgba(186, 172, 157, 0.28)" : "rgba(180, 166, 151, 0.44)");
    p.addColorStop(1, y ? "rgba(180, 166, 151, 0.34)" : "rgba(174, 160, 145, 0.52)");
    t.strokeStyle = p;
    t.beginPath();
    t.moveTo(...Y(f, u.c1, y ? 0.35 : 0.18));
    t.quadraticCurveTo(...u.c1, ...u.tip);
    u.wisp === "both" || y
      ? t.quadraticCurveTo(...u.c2, ...Y(u.tip, u.end, y ? 0.62 : 0.72))
      : t.quadraticCurveTo(...u.c2, ...Y(u.tip, u.end, 0.42));
    t.stroke();
  }
  t.restore();
  return l;
}
function xs(t, o) {
  const e = (l, h) => o(l, h);
  t.save();
  const n = Kt(
    t,
    e(-53, -169),
    e(0, -176),
    [
      {
        c1: e(-64, -162),
        tip: e(-61, -148),
        c2: e(-56, -150),
        end: e(-54, -153),
        wisp: "both",
      },
      {
        c1: e(-65, -144),
        tip: e(-61, -130),
        c2: e(-56, -133),
        end: e(-53, -137),
        wisp: "both",
      },
      {
        c1: e(-61, -128),
        tip: e(-55, -114),
        c2: e(-49, -118),
        end: e(-46, -122),
        wisp: "both",
      },
      {
        c1: e(-52, -115),
        tip: e(-45, -104),
        c2: e(-39, -108),
        end: e(-36, -112),
        wisp: "both",
      },
      {
        c1: e(-34, -105),
        tip: e(-27, -97),
        c2: e(-23, -101),
        end: e(-20, -104),
        wisp: "softTip",
      },
      {
        c1: e(-17, -98),
        tip: e(-10, -93),
        c2: e(-6, -98),
        end: e(-3, -102),
        wisp: "softTip",
      },
      {
        c1: e(0, -95),
        tip: e(6, -91),
        c2: e(10, -96),
        end: e(13, -100),
        wisp: "both",
      },
      {
        c1: e(17, -96),
        tip: e(24, -94),
        c2: e(28, -99),
        end: e(30, -103),
        wisp: "softTip",
      },
      {
        c1: e(33, -100),
        tip: e(38, -99),
        c2: e(40, -106),
        end: e(39, -112),
        wisp: "softTip",
      },
      {
        c1: e(43, -108),
        tip: e(45, -104),
        c2: e(52, -115),
        end: e(46, -122),
        wisp: "both",
      },
      {
        c1: e(50, -118),
        tip: e(55, -114),
        c2: e(61, -128),
        end: e(53, -137),
        wisp: "both",
      },
      {
        c1: e(57, -133),
        tip: e(61, -130),
        c2: e(65, -144),
        end: e(54, -153),
        wisp: "both",
      },
      {
        c1: e(57, -150),
        tip: e(61, -148),
        c2: e(64, -162),
        end: e(53, -169),
        wisp: "both",
      },
    ],
    e(0, -158),
    e(0, -91),
    [
      [0, "#ddd5cb"],
      [0.44, "#f4f0ea"],
      [1, "#ffffff"],
    ],
  );
  Kt(
    t,
    e(-49, -171),
    e(0, -178),
    [
      {
        c1: e(-59, -164),
        tip: e(-56, -152),
        c2: e(-51, -154),
        end: e(-49, -157),
        wisp: "both",
      },
      {
        c1: e(-58, -150),
        tip: e(-54, -138),
        c2: e(-48, -141),
        end: e(-45, -145),
        wisp: "both",
      },
      {
        c1: e(-51, -138),
        tip: e(-45, -127),
        c2: e(-39, -131),
        end: e(-36, -135),
        wisp: "both",
      },
      {
        c1: e(-33, -127),
        tip: e(-26, -118),
        c2: e(-21, -122),
        end: e(-18, -126),
        wisp: "none",
      },
      {
        c1: e(-16, -119),
        tip: e(-9, -113),
        c2: e(-5, -118),
        end: e(-2, -122),
        wisp: "none",
      },
      {
        c1: e(1, -115),
        tip: e(8, -111),
        c2: e(12, -116),
        end: e(15, -120),
        wisp: "none",
      },
      {
        c1: e(19, -115),
        tip: e(26, -114),
        c2: e(30, -119),
        end: e(32, -123),
        wisp: "none",
      },
      {
        c1: e(35, -120),
        tip: e(39, -121),
        c2: e(40, -128),
        end: e(38, -135),
        wisp: "none",
      },
      {
        c1: e(41, -131),
        tip: e(45, -127),
        c2: e(51, -138),
        end: e(45, -145),
        wisp: "both",
      },
      {
        c1: e(49, -141),
        tip: e(54, -138),
        c2: e(58, -150),
        end: e(49, -157),
        wisp: "both",
      },
      {
        c1: e(52, -154),
        tip: e(56, -152),
        c2: e(59, -164),
        end: e(49, -171),
        wisp: "both",
      },
    ],
    e(0, -164),
    e(0, -111),
    [
      [0, "#e8e2da"],
      [0.38, "#f9f6f2"],
      [1, "#ffffff"],
    ],
    n,
  );
  t.save();
  t.strokeStyle = "rgba(180, 166, 152, 0.54)";
  t.lineWidth = 1.3;
  t.lineCap = "round";
  t.lineJoin = "round";
  t.beginPath();
  t.moveTo(...e(-26, -142));
  t.quadraticCurveTo(...e(-33, -135), ...e(-23, -133));
  t.quadraticCurveTo(...e(-27, -123), ...e(-17, -125));
  t.quadraticCurveTo(...e(-17, -116), ...e(-9, -121));
  t.stroke();
  t.strokeStyle = "rgba(188, 175, 162, 0.46)";
  t.lineWidth = 1.2;
  t.beginPath();
  t.moveTo(...e(25, -134));
  t.quadraticCurveTo(...e(29, -124), ...e(20, -119));
  t.moveTo(...e(14, -121));
  t.quadraticCurveTo(...e(16, -113), ...e(8, -110));
  t.stroke();
  t.restore();
  const s = new Path2D();
  s.moveTo(...e(-36, -163));
  s.bezierCurveTo(...e(-22, -146), ...e(22, -146), ...e(36, -163));
  s.quadraticCurveTo(...e(0, -169), ...e(-36, -163));
  s.closePath();
  const a = e(0, -165),
    i = e(0, -146),
    r = t.createLinearGradient(a[0], a[1], i[0], i[1]);
  r.addColorStop(0, "rgba(218, 210, 200, 0.72)");
  r.addColorStop(0.68, "rgba(236, 232, 226, 0.48)");
  r.addColorStop(1, "rgba(255, 255, 255, 0)");
  t.fillStyle = r;
  t.fill(s);
  t.strokeStyle = "rgba(188, 175, 162, 0.46)";
  t.lineWidth = 1.15;
  for (const [l, h, d] of [
    [
      [-19, -152],
      [-23, -148],
      [-21, -144],
    ],
    [
      [4, -150],
      [8, -147],
      [9, -144],
    ],
    [
      [13, -151],
      [17, -148],
      [18, -145],
    ],
  ]) {
    t.beginPath();
    t.moveTo(...e(l[0], l[1]));
    t.quadraticCurveTo(...e(h[0], h[1]), ...e(d[0], d[1]));
    t.stroke();
  }
  t.restore();
}
function fe(t, o, e) {
  return [t[0] + (o[0] - t[0]) * e, t[1] + (o[1] - t[1]) * e];
}
function qo(t, o, e) {
  return e <= 0.001
    ? t
    : e >= 0.999
      ? o
      : t.map((n, s) => {
          const a = o[s];
          return {
            c1: fe(n.c1, a.c1, e),
            tip: fe(n.tip, a.tip, e),
            c2: fe(n.c2, a.c2, e),
            end: fe(n.end, a.end, e),
            wisp: n.wisp,
          };
        });
}
function ja(t, o, e = 0) {
  const n = (p, g) => o(p, g),
    s = Math.max(0, Math.min(1, e)),
    a = s * s * (3 - 2 * s);
  t.save();
  a > 0.01 &&
    (t.save(),
    (t.globalAlpha *= a),
    Kt(
      t,
      n(42, -162 - 8 * s),
      n(56, -158 - 6 * s),
      [
        {
          c1: n(30, -161 - 6 * s),
          tip: n(26, -151 - 4 * s),
          c2: n(30, -149 - 3 * s),
          end: n(34, -148 - 2 * s),
          wisp: "both",
        },
        {
          c1: n(24, -143 - 2 * s),
          tip: n(22.5, -133),
          c2: n(28, -134),
          end: n(34, -136),
          wisp: "both",
        },
      ],
      n(44, -162 - 6 * s),
      n(32, -133),
      [
        [0, "#dcd4ca"],
        [0.52, "#f2eee8"],
        [1, "#faf8f4"],
      ],
    ),
    t.restore());
  const i = [
      {
        c1: n(10, -114),
        tip: n(13, -102),
        c2: n(19, -106),
        end: n(23, -110),
        wisp: "both",
      },
      {
        c1: n(21, -99),
        tip: n(28, -86),
        c2: n(34, -90),
        end: n(38, -94),
        wisp: "both",
      },
      {
        c1: n(40, -83),
        tip: n(48, -72),
        c2: n(54, -77),
        end: n(58, -81),
        wisp: "both",
      },
      {
        c1: n(62, -73),
        tip: n(69, -68),
        c2: n(75, -75),
        end: n(77, -80),
        wisp: "both",
      },
      {
        c1: n(84, -76),
        tip: n(87, -85),
        c2: n(85, -94),
        end: n(81, -99),
        wisp: "both",
      },
      {
        c1: n(86, -104),
        tip: n(85, -113),
        c2: n(82, -119),
        end: n(78, -123),
        wisp: "outer",
      },
    ],
    r = [
      {
        c1: n(18, -114),
        tip: n(20, -103),
        c2: n(25, -107),
        end: n(28, -110),
        wisp: "both",
      },
      {
        c1: n(25, -99),
        tip: n(30, -87),
        c2: n(36, -91),
        end: n(39, -94),
        wisp: "both",
      },
      {
        c1: n(40, -83),
        tip: n(48, -72),
        c2: n(54, -77),
        end: n(58, -81),
        wisp: "both",
      },
      {
        c1: n(62, -73),
        tip: n(69, -68),
        c2: n(75, -75),
        end: n(77, -80),
        wisp: "both",
      },
      {
        c1: n(84, -76),
        tip: n(87, -85),
        c2: n(85, -94),
        end: n(81, -99),
        wisp: "both",
      },
      {
        c1: n(86, -104),
        tip: n(85, -113),
        c2: n(82, -119),
        end: n(78, -123),
        wisp: "outer",
      },
    ],
    l = Kt(t, fe(n(15, -130), n(21, -124), a), n(54, -138), qo(i, r, a), n(40, -132), n(69, -68), [
      [0, "#dcd4ca"],
      [0.45, "#f4f0ea"],
      [1, "#ffffff"],
    ]),
    h = [
      {
        c1: n(10, -152),
        tip: n(8, -141),
        c2: n(11.5, -140.5),
        end: n(13.5, -140.5),
        wisp: "both",
      },
      {
        c1: n(9.5, -135),
        tip: n(13, -124),
        c2: n(18, -126.5),
        end: n(22, -129.5),
        wisp: "both",
      },
      {
        c1: n(20, -120),
        tip: n(25, -107),
        c2: n(31, -111),
        end: n(35, -114),
        wisp: "both",
      },
      {
        c1: n(35, -104),
        tip: n(42, -92),
        c2: n(48, -96),
        end: n(51, -99),
        wisp: "both",
      },
      {
        c1: n(53, -90),
        tip: n(60, -80),
        c2: n(66, -85),
        end: n(69, -89),
        wisp: "both",
      },
      {
        c1: n(75, -82),
        tip: n(81, -79),
        c2: n(84, -86),
        end: n(83, -92),
        wisp: "both",
      },
      {
        c1: n(89, -90),
        tip: n(89, -99),
        c2: n(85, -107),
        end: n(80, -119),
        wisp: "both",
      },
    ],
    d = [
      {
        c1: n(26, -145),
        tip: n(25, -136),
        c2: n(29, -136.5),
        end: n(32, -137),
        wisp: "both",
      },
      {
        c1: n(21, -125),
        tip: n(22.5, -115),
        c2: n(27.5, -117),
        end: n(31, -119),
        wisp: "both",
      },
      {
        c1: n(23, -112),
        tip: n(26, -103),
        c2: n(32, -107),
        end: n(36, -111),
        wisp: "both",
      },
      {
        c1: n(36, -102),
        tip: n(42, -91),
        c2: n(48, -96),
        end: n(51, -99),
        wisp: "both",
      },
      {
        c1: n(53, -90),
        tip: n(60, -80),
        c2: n(66, -85),
        end: n(69, -89),
        wisp: "both",
      },
      {
        c1: n(75, -82),
        tip: n(81, -79),
        c2: n(84, -86),
        end: n(83, -92),
        wisp: "both",
      },
      {
        c1: n(89, -90),
        tip: n(89, -99),
        c2: n(85, -107),
        end: n(80, -119),
        wisp: "both",
      },
    ],
    c = Kt(
      t,
      fe(n(22, -155), n(30, -148), a),
      n(58, -146),
      qo(h, d, a),
      n(46, -142),
      n(74, -79),
      [
        [0, "#e3dcd4"],
        [0.42, "#f6f3ee"],
        [1, "#ffffff"],
      ],
      l,
    ),
    f = [
      {
        c1: n(18, -151),
        tip: n(18, -140),
        c2: n(24, -142),
        end: n(27, -144),
        wisp: "both",
      },
      {
        c1: n(23, -135),
        tip: n(27, -124),
        c2: n(33, -127),
        end: n(36, -130),
        wisp: "both",
      },
      {
        c1: n(34, -121),
        tip: n(40, -109),
        c2: n(46, -113),
        end: n(49, -116),
        wisp: "both",
      },
      {
        c1: n(50, -107),
        tip: n(57, -97),
        c2: n(62, -101),
        end: n(65, -104),
        wisp: "both",
      },
      {
        c1: n(70, -96),
        tip: n(77, -91),
        c2: n(81, -97),
        end: n(82, -101),
        wisp: "both",
      },
      {
        c1: n(88, -98),
        tip: n(89, -105),
        c2: n(86, -112),
        end: n(81, -120),
        wisp: "both",
      },
    ],
    u = [
      {
        c1: n(20, -150),
        tip: n(19.5, -139),
        c2: n(23.5, -140),
        end: n(26, -141.5),
        wisp: "both",
      },
      {
        c1: n(22, -133),
        tip: n(26, -123),
        c2: n(32, -126),
        end: n(35, -129),
        wisp: "both",
      },
      {
        c1: n(34, -120),
        tip: n(40, -109),
        c2: n(46, -113),
        end: n(49, -116),
        wisp: "both",
      },
      {
        c1: n(50, -107),
        tip: n(57, -97),
        c2: n(62, -101),
        end: n(65, -104),
        wisp: "both",
      },
      {
        c1: n(70, -96),
        tip: n(77, -91),
        c2: n(81, -97),
        end: n(82, -101),
        wisp: "both",
      },
      {
        c1: n(88, -98),
        tip: n(89, -105),
        c2: n(86, -112),
        end: n(81, -120),
        wisp: "both",
      },
    ],
    y = Kt(
      t,
      n(28, -155.5),
      n(61, -148),
      qo(f, u, a),
      n(52, -144),
      n(77, -91),
      [
        [0, "#e8e2da"],
        [0.38, "#faf8f5"],
        [1, "#ffffff"],
      ],
      c,
    );
  Kt(
    t,
    n(33, -154),
    n(64, -148),
    [
      {
        c1: n(27, -148),
        tip: n(30, -137),
        c2: n(36, -140),
        end: n(39, -142),
        wisp: "both",
      },
      {
        c1: n(39, -135),
        tip: n(43, -124),
        c2: n(49, -127),
        end: n(52, -129),
        wisp: "both",
      },
      {
        c1: n(54, -121),
        tip: n(60, -112),
        c2: n(65, -115),
        end: n(68, -118),
        wisp: "both",
      },
      {
        c1: n(74, -112),
        tip: n(81, -109),
        c2: n(83, -116),
        end: n(80, -122),
        wisp: "both",
      },
    ],
    n(58, -146),
    n(75, -109),
    [
      [0, "rgba(222, 214, 204, 0.88)"],
      [0.45, "rgba(250, 248, 244, 0.97)"],
      [1, "rgba(255, 255, 255, 1.00)"],
    ],
    y,
  );
  t.restore();
}
function drawRagdollCollar(t, o, e, n) {
  const s = Math.max(0, Math.min(1, o));
  if (s <= 0.01) {
    xs(t, e);
    return;
  }
  const a = s * s * (3 - 2 * s),
    i = n?.hx ?? 67,
    r = n?.hy ?? -146,
    l = n?.tension ?? 0,
    h = i - 67,
    d = r - -146,
    c = s < 0.34 ? Math.max(0, 1 - s / 0.34) : 0,
    f = Math.min(1, Math.max(0, (s - 0.12) / 0.24)),
    u = e(0, -169)[1],
    y = n ? r + 26 : u,
    p = Math.min(0, y - u),
    g = (v, b) => {
      const w = e(v, b);
      return [w[0] + (n ? i * 0.42 : 0), w[1] + p];
    },
    m = Math.sin(a * Math.PI),
    x = (v, b) => {
      const w = Math.max(0, Math.min(1, (v - 4) / 80)),
        M = 0.25 + 0.5 * w,
        T = (-6 * (1 - w) + 12 * w) * m,
        C = (6 * w - 3 * (1 - w)) * m;
      return [v + h * (0.46 + 0.54 * w) + T, b + d * M + C];
    };
  c > 0.01 && (t.save(), (t.globalAlpha *= c), xs(t, g), t.restore());
  f > 0.01 && (t.save(), (t.globalAlpha *= f), ja(t, x, l), t.restore());
}
function nn(t, o, e, n) {
  const s = Y(o.outer, o.inner, 0.5),
    a = o.inner[0] - o.outer[0],
    i = o.inner[1] - o.outer[1],
    r = Math.hypot(a, i) || 1;
  let l = -i / r,
    h = a / r,
    d = (s[0] - o.tip[0]) * l + (s[1] - o.tip[1]) * h;
  d < 0 && ((l = -l), (h = -h), (d = -d));
  const c = d * (e > 0 ? 0.65 : 1),
    f = o.tip[0] - l * c,
    u = o.tip[1] - h * c,
    y = Math.hypot(o.outer[0] - f, o.outer[1] - u),
    p = t.createRadialGradient(f, u, c * 0.75, f, u, y * 1.12);
  p.addColorStop(0, n ? "#44372c" : Za);
  p.addColorStop(0.45, n ? "#57483a" : "#6b5a49");
  p.addColorStop(0.75, n ? "#756452" : Ye);
  p.addColorStop(0.95, "rgba(181, 163, 144, 0.45)");
  p.addColorStop(1, "rgba(250, 248, 244, 0)");
  t.fillStyle = p;
  const g = new Path2D();
  g.moveTo(...o.outer);
  g.bezierCurveTo(...o.outerBase, ...o.outerTip, ...o.tip);
  g.bezierCurveTo(...o.innerTip, ...o.innerBase, ...o.inner);
  g.quadraticCurveTo(s[0] + l * 12, s[1] + h * 12, ...o.outer);
  g.closePath();
  t.fill(g);
}
function tr(t, o, e, n) {
  if (o < 1) {
    t.save();
    t.globalAlpha *= 1 - o;
    for (const a of [-1, 1]) {
      const [i, r] = e(a * 32, -3, 14);
      t.save();
      t.translate(i, r);
      t.rotate(a * 0.22);
      const l = t.createRadialGradient(a * 4, -2, 6, 0, 2, 40);
      l.addColorStop(0, Ye);
      l.addColorStop(0.5, "rgba(146, 128, 108, 0.84)");
      l.addColorStop(0.78, "rgba(194, 179, 163, 0.40)");
      l.addColorStop(1, "rgba(250, 248, 244, 0)");
      t.fillStyle = l;
      t.beginPath();
      t.ellipse(0, 0, 36, 33, 0, 0, Math.PI * 2);
      t.fill();
      t.restore();
    }
    const s = new Path2D();
    s.moveTo(...e(0, -30, 20));
    s.bezierCurveTo(...e(-5, -15, 22), ...e(-11, 0, 24), ...e(-22, 17, 22));
    s.bezierCurveTo(...e(-34, 30, 14), ...e(-48, 34, 6), ...e(-72, 32, 0));
    s.lineTo(...e(-72, 72, 0));
    s.lineTo(...e(72, 72, 0));
    s.lineTo(...e(72, 32, 0));
    s.bezierCurveTo(...e(48, 34, 6), ...e(34, 30, 14), ...e(22, 17, 22));
    s.bezierCurveTo(...e(11, 0, 24), ...e(5, -15, 22), ...e(0, -30, 20));
    s.closePath();
    t.fillStyle = on;
    t.fill(s);
    t.restore();
  }
  if (o > 0) {
    t.save();
    t.globalAlpha *= o;
    const s = t.createRadialGradient(-6, -13, 8, -6, -10, 52);
    s.addColorStop(0, Ye);
    s.addColorStop(0.56, "rgba(142, 124, 104, 0.82)");
    s.addColorStop(0.84, "rgba(198, 184, 168, 0.28)");
    s.addColorStop(1, "rgba(250, 248, 244, 0)");
    t.fillStyle = s;
    t.beginPath();
    t.ellipse(-6, -11, 51, 40, -0.14, 0, Math.PI * 2);
    t.fill();
    t.restore();
  }
  nn(t, n[0], o, false);
  o <= 0.02 && nn(t, n[1], 0, false);
}
function er(t, o, e) {
  for (const n of e) {
    if (o > 0.35 && n.side > 0) continue;
    const s = n.side,
      a = Y(n.outer, n.inner, 0.5),
      i = Y(a, n.tip, 0.12),
      r = (m) => Y(m, i, 0.25),
      l = r(n.inner),
      h = r(n.tip),
      d = Y(l, h, 0.3),
      c = Y(l, i, 0.52),
      f = Y(d, c, 0.5),
      u = 1 - 0.45 * o,
      y = [
        {
          tRoot: 0,
          tip: [n.outer[0] + s * 4.2 * u, n.outer[1] - 20.5],
          archY: -4.2,
        },
        {
          tRoot: 0.24,
          tip: [n.outer[0] + s * 3 * u, n.outer[1] - 15.8],
          archY: -3.6,
        },
        {
          tRoot: 0.48,
          tip: [n.outer[0] + s * 1.4 * u, n.outer[1] - 11.2],
          archY: -3,
        },
        {
          tRoot: 0.72,
          tip: [n.outer[0] - s * 0.4 * u, n.outer[1] - 7],
          archY: -2.4,
        },
        {
          tRoot: 0.94,
          tip: [n.outer[0] - s * 2.2 * u, n.outer[1] - 3.2],
          archY: -1.8,
        },
      ],
      p = new Path2D();
    p.moveTo(d[0], d[1]);
    for (let m = 0; m < y.length; m++) {
      const x = y[m],
        v = Y(d, c, x.tRoot),
        b = [Y(v, x.tip, 0.52)[0], Y(v, x.tip, 0.52)[1] + x.archY];
      p.quadraticCurveTo(b[0], b[1], x.tip[0], x.tip[1]);
      if (m < y.length - 1) {
        const w = y[m + 1],
          M = Y(d, c, (x.tRoot + w.tRoot) * 0.5),
          T = Y(M, Y(x.tip, w.tip, 0.5), 0.36),
          C = [Y(T, x.tip, 0.5)[0], Y(T, x.tip, 0.5)[1] + x.archY * 0.55];
        p.quadraticCurveTo(C[0], C[1], T[0], T[1]);
      } else {
        const w = [Y(c, x.tip, 0.5)[0], Y(c, x.tip, 0.5)[1] + x.archY * 0.4];
        p.quadraticCurveTo(w[0], w[1], c[0], c[1]);
      }
    }
    p.quadraticCurveTo(f[0] - s * 1.5, f[1], d[0], d[1]);
    p.closePath();
    t.save();
    o > 0 && n.side > 0 && (t.globalAlpha *= Math.max(0, 1 - o / 0.35));
    const g = t.createLinearGradient(f[0], f[1], y[0].tip[0], y[0].tip[1]);
    g.addColorStop(0, "rgba(253, 252, 249, 0.06)");
    g.addColorStop(0.32, "rgba(253, 252, 249, 0.58)");
    g.addColorStop(1, "rgba(253, 252, 249, 0.46)");
    t.fillStyle = g;
    t.fill(p);
    t.restore();
  }
}
function ms(t, o, e, n, s, a) {
  const i = o(e, 4, -34.5),
    r = Math.max(0, 1 - a * 1.1);
  if (r <= 0.04) {
    t.quadraticCurveTo(...i, ...s);
    return;
  }
  const l = Y(n, s, 0.35),
    h = Y(n, s, 0.67);
  ct(
    t,
    [n[0] + (l[0] - n[0]) * 0.48, i[1] + 0.6 * r],
    [l[0] + 3 * r, i[1] - 1.5 * r],
    [l[0] + 1.4 * r, i[1] + 0.4 * r],
    [l[0] + 0.6 * r, i[1] + 1 * r],
  );
  ct(
    t,
    [Y(l, h, 0.52)[0], i[1] - 1.6 * r],
    [h[0] + 3.6 * r, i[1] - 1.1 * r],
    [h[0] + 2 * r, i[1] + 0.6 * r],
    [h[0] + 1 * r, i[1] + 1.2 * r],
  );
  t.quadraticCurveTo(Y(h, s, 0.55)[0], i[1] + 1.3 * r, ...s);
}
function ws(t, o, e, n) {
  ct(
    t,
    o(e(-56, 39, 1), -38, 43),
    o(e(-62, 33, 0), -42.5, 36),
    o(e(-59, 30, 0), -40, 33),
    o(e(-58, 26, 0), -39.5, 29),
  );
  ct(
    t,
    o(e(-64, 21, 0), -44, 24),
    o(e(-64.5, 14, 0), -44.5, 17),
    o(e(-59.5, 12, 0), -41, 14),
    o(e(-58, 9, 0), -40, 11),
  );
  t.quadraticCurveTo(...o(e(-56, 0, 0), -39, 1), ...n);
}
function or(t, o, e, n, s, a, i, r, l) {
  if (o >= 0.72) {
    t.bezierCurveTo(...n, ...s, ...a);
    t.bezierCurveTo(...i, ...r, ...l);
    return;
  }
  const h = 1 - o / 0.72,
    d = (c, f) => [f[0] + (c[0] - f[0]) * h, f[1] + (c[1] - f[1]) * h];
  t.quadraticCurveTo(...d(e(56, 0, 0), n), ...d(e(58, 9, 0), a));
  ct(
    t,
    d(e(59.5, 12, 0), i),
    d(e(64.5, 14, 0), Y(i, r, 0.35)),
    d(e(64, 21, 0), Y(i, r, 0.7)),
    d(e(58, 26, 0), r),
  );
  ct(
    t,
    d(e(59, 30, 0), Y(r, l, 0.32)),
    d(e(62, 33, 0), Y(r, l, 0.58)),
    d(e(56, 39, 1), Y(r, l, 0.84)),
    l,
  );
}
export {
  Pt,
  mn,
  Jo,
  ma,
  Ma,
  wn,
  rs,
  Ca,
  qs,
  Ns,
  Qa,
  Aa,
  $s,
  Ot,
  Os,
  Zs,
  Ga,
  Te,
  Rt,
  Mn,
  co,
  Js,
  Ya,
  Sn,
  js,
  ti,
  oi,
  K,
  Tn,
  en,
  qa,
  Xa,
  Cn,
  gs,
  Ha,
  ii,
  kt,
  vs,
  Ja,
  nn,
  tr,
  er,
  ms,
  ws,
  or,
  drawLihuaCoat,
  drawCalicoCoat,
  drawBlueWhiteCoat,
  drawTabbyCoat,
  drawTuxedoCoat,
  drawBengalCoat,
  drawRagdollCoat,
  drawRagdollTail,
  drawRagdollCollar,
  mixColor,
};
