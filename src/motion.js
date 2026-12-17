// 动作模型、姿势投影、键鼠与 DJ 操作台。
import { S as W } from "./event.js";
import {
  K as gn,
  f as xe,
  d as io,
  r as ao,
  k as Bo,
  a as ht,
  b as $i,
  c as Oi,
  e as Hi,
  g as $t,
  C as ro,
  N as lo,
  h as ho,
  i as Ds,
} from "./settings-panel.js";
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/event.js", "assets/event-BqLoqWtC.css"]),
) => i.map((i) => d[i]);
const j = {
  cx: 231,
  y0: 334,
  y1: 444,
  halfW0: 170,
  halfW1: 202,
  h: 13,
};
function O(t, o, e = 0) {
  const n = o * (0.93 + 0.07 * o),
    s = j.halfW0 + (j.halfW1 - j.halfW0) * n;
  return {
    x: j.cx + t * s,
    y: j.y0 + (j.y1 - j.y0) * n - e,
  };
}
function gt(t, o, e, n, s = 0) {
  return [O(t, o, s), O(e, o, s), O(e, n, s), O(t, n, s)];
}
function vt(t, o, e) {
  t.beginPath();
  for (let n = 0; n < o.length; n++) {
    const s = o[(n - 1 + o.length) % o.length],
      a = o[n],
      i = o[(n + 1) % o.length],
      r = s.x - a.x,
      l = s.y - a.y,
      h = i.x - a.x,
      d = i.y - a.y,
      c = Math.hypot(r, l) || 1,
      f = Math.hypot(h, d) || 1,
      u = Math.min(e, c * 0.45, f * 0.45),
      y = a.x + (r / c) * u,
      p = a.y + (l / c) * u,
      g = a.x + (h / f) * u,
      m = a.y + (d / f) * u;
    n === 0 ? t.moveTo(y, p) : t.lineTo(y, p);
    t.quadraticCurveTo(a.x, a.y, g, m);
  }
  t.closePath();
}
function zo(t, o) {
  const e = parseInt(t.slice(1), 16),
    n = Math.min(255, Math.max(0, Math.round(((e >> 16) & 255) * o))),
    s = Math.min(255, Math.max(0, Math.round(((e >> 8) & 255) * o))),
    a = Math.min(255, Math.max(0, Math.round((e & 255) * o)));
  return `rgb(${n},${s},${a})`;
}
const ea = Array.from(
  {
    length: 6,
  },
  (t, o) => {
    const e = o / 6,
      n = (o + 1) / 6,
      s = [0, j.h].flatMap((r) => gt(-1, e, 1, n, r)),
      a = Math.min(...s.map((r) => r.x)),
      i = Math.min(...s.map((r) => r.y));
    return {
      x: a,
      y: i,
      width: Math.max(...s.map((r) => r.x)) - a,
      height: Math.max(...s.map((r) => r.y)) - i,
      kind: "rect",
    };
  },
);
function et(t, o, e, n, s, a, i, r, l, h = false) {
  const d = gt(o, e, n, s, a + i),
    c = zo(r, 0.58);
  t.save();
  const f = gt(o - 0.003, e - 0.003, n + 0.003, s + 0.005, a - 0.3);
  vt(t, f, l + 0.4);
  t.fillStyle = "rgba(10, 12, 18, 0.40)";
  t.fill();
  for (let y = 0; y < 3; y++) {
    const p = a + (y / 3) * i,
      g = gt(o, e, n, s, p);
    vt(t, g, l);
    t.fillStyle = c;
    t.fill();
    y === 0 && ((t.strokeStyle = "rgba(16, 20, 28, 0.52)"), (t.lineWidth = 0.7), t.stroke());
  }
  vt(t, d, l);
  const u = t.createLinearGradient(d[0].x, d[0].y, d[3].x, d[3].y);
  u.addColorStop(0, zo(r, 1.11));
  u.addColorStop(0.65, r);
  u.addColorStop(1, zo(r, 0.9));
  t.fillStyle = u;
  h && ((t.shadowColor = r), (t.shadowBlur = 7));
  t.fill();
  t.shadowBlur = 0;
  t.strokeStyle = h ? "rgba(20, 24, 34, 0.32)" : "rgba(18, 22, 30, 0.48)";
  t.lineWidth = 0.65;
  t.stroke();
  t.strokeStyle = h ? "rgba(255, 255, 255, 0.52)" : "rgba(255, 255, 255, 0.22)";
  t.lineWidth = 0.85;
  t.beginPath();
  t.moveTo(d[0].x + l * 0.7, d[0].y + 1);
  t.lineTo(d[1].x - l * 0.7, d[1].y + 1);
  t.stroke();
  t.restore();
}
function Ue(t, o, e, n, s, a) {
  const i = O(o, e, j.h),
    r = O(o, e, j.h + 3.4),
    l = n * 0.62;
  t.save();
  t.fillStyle = "rgba(10, 12, 18, 0.45)";
  t.beginPath();
  t.ellipse(i.x, i.y + 1.1, n * 1.12, l * 1.12, 0, 0, Math.PI * 2);
  t.fill();
  const h = t.createLinearGradient(i.x - n, i.y, i.x + n, i.y);
  h.addColorStop(0, "#242934");
  h.addColorStop(0.5, "#3e4657");
  h.addColorStop(1, "#1e222c");
  t.fillStyle = h;
  t.beginPath();
  t.ellipse(i.x, i.y, n, l, 0, 0, Math.PI);
  t.lineTo(r.x - n, r.y);
  t.ellipse(r.x, r.y, n, l, 0, Math.PI, 0, true);
  t.closePath();
  t.fill();
  t.strokeStyle = "rgba(16, 20, 28, 0.55)";
  t.lineWidth = 0.75;
  t.stroke();
  const d = t.createLinearGradient(r.x, r.y - l, r.x, r.y + l);
  d.addColorStop(0, "#5a6378");
  d.addColorStop(1, "#3e4556");
  t.fillStyle = d;
  t.beginPath();
  t.ellipse(r.x, r.y, n * 0.96, l * 0.96, 0, 0, Math.PI * 2);
  t.fill();
  t.strokeStyle = a ? s : "rgba(20, 24, 32, 0.55)";
  t.lineWidth = a ? 1.45 : 0.75;
  a && ((t.shadowColor = s), (t.shadowBlur = 5));
  t.stroke();
  t.shadowBlur = 0;
  t.strokeStyle = "rgba(255, 255, 255, 0.28)";
  t.lineWidth = 0.8;
  t.beginPath();
  t.ellipse(r.x, r.y, n * 0.68, l * 0.68, 0, Math.PI * 1.15, Math.PI * 1.85);
  t.stroke();
  t.restore();
}
function ae(t, o, e, n, s = 5) {
  const a = O(o, e, j.h),
    i = O(o, e, j.h + 5.6),
    r = s * 0.62;
  t.save();
  t.fillStyle = "rgba(10, 12, 18, 0.38)";
  t.beginPath();
  t.ellipse(a.x, a.y + 1.1, s * 1.14, r * 1.14, 0, 0, Math.PI * 2);
  t.fill();
  const l = t.createLinearGradient(a.x - s, a.y, a.x + s, a.y);
  l.addColorStop(0, "#20252f");
  l.addColorStop(0.45, "#485163");
  l.addColorStop(1, "#1c2029");
  t.fillStyle = l;
  t.beginPath();
  t.moveTo(a.x - s, a.y);
  t.lineTo(i.x - s * 0.84, i.y);
  t.lineTo(i.x + s * 0.84, i.y);
  t.lineTo(a.x + s, a.y);
  t.closePath();
  t.fill();
  t.strokeStyle = "rgba(16, 20, 28, 0.65)";
  t.lineWidth = 0.75;
  t.stroke();
  t.fillStyle = "#3b4252";
  t.beginPath();
  t.ellipse(i.x, i.y, s * 0.84, r * 0.84, 0, 0, Math.PI * 2);
  t.fill();
  t.strokeStyle = "rgba(18, 22, 30, 0.6)";
  t.lineWidth = 0.7;
  t.stroke();
  t.strokeStyle = "#eef3fc";
  t.lineWidth = 1.4;
  t.lineCap = "round";
  t.beginPath();
  t.moveTo(i.x, i.y);
  t.lineTo(i.x + Math.cos(n) * s * 0.66, i.y + Math.sin(n) * r * 0.66);
  t.stroke();
  t.restore();
}
function Nn(t, o, e, n, s, a, i, r) {
  const l = O(o, e, j.h),
    h = O(o, e, j.h + 5),
    d = 46,
    c = 28;
  t.save();
  t.fillStyle = "#1f242e";
  t.beginPath();
  t.ellipse(l.x, l.y + 1, d * 1.1, c * 1.1, 0, 0, Math.PI * 2);
  t.fill();
  t.strokeStyle = "rgba(16, 20, 28, 0.75)";
  t.lineWidth = 1.4;
  t.stroke();
  const f = t.createLinearGradient(l.x - d, l.y, l.x + d, l.y);
  f.addColorStop(0, "#2a303c");
  f.addColorStop(0.3, "#525b6d");
  f.addColorStop(0.6, "#39404f");
  f.addColorStop(0.85, "#596378");
  f.addColorStop(1, "#252a35");
  t.fillStyle = f;
  t.beginPath();
  t.ellipse(l.x, l.y, d, c, 0, 0, Math.PI * 2);
  t.fill();
  t.strokeStyle = "rgba(18, 22, 30, 0.7)";
  t.lineWidth = 1.25;
  t.stroke();
  t.strokeStyle = "rgba(20, 24, 32, 0.38)";
  t.lineWidth = 1.1;
  for (let v = 0; v < 24; v++) {
    const b = (v / 24) * Math.PI * 2 + n * 0.35;
    if (Math.sin(b) > -0.15) {
      const w = l.x + Math.cos(b) * d * 0.96,
        M = l.y + Math.sin(b) * c * 0.96;
      t.beginPath();
      t.moveTo(w, M - 4);
      t.lineTo(w, M);
      t.stroke();
    }
  }
  const u = t.createRadialGradient(h.x - d * 0.18, h.y - c * 0.18, 3, h.x, h.y, d * 0.9);
  u.addColorStop(0, "#444c5c");
  u.addColorStop(0.55, "#2b303c");
  u.addColorStop(1, "#1d212a");
  t.fillStyle = u;
  t.beginPath();
  t.ellipse(h.x, h.y, d * 0.88, c * 0.88, 0, 0, Math.PI * 2);
  t.fill();
  t.strokeStyle = "rgba(18, 22, 30, 0.65)";
  t.lineWidth = 1;
  t.stroke();
  const y = h.x + Math.cos(n) * d * 0.54,
    p = h.y + Math.sin(n) * c * 0.54;
  t.strokeStyle = "rgba(225, 212, 245, 0.48)";
  t.lineWidth = 1.1;
  t.beginPath();
  t.moveTo(h.x + Math.cos(n) * d * 0.28, h.y + Math.sin(n) * c * 0.28);
  t.lineTo(y, p);
  t.stroke();
  t.fillStyle = "rgba(245, 235, 255, 0.85)";
  t.beginPath();
  t.arc(y, p, 1.55, 0, Math.PI * 2);
  t.fill();
  t.fillStyle = "#252a35";
  t.beginPath();
  t.ellipse(h.x, h.y, d * 0.27, c * 0.27, 0, 0, Math.PI * 2);
  t.fill();
  t.strokeStyle = "rgba(208, 158, 255, 0.82)";
  t.lineWidth = 2;
  t.shadowColor = "#c486ff";
  t.shadowBlur = 5 + s * 4;
  t.stroke();
  t.shadowBlur = 0;
  t.strokeStyle = "rgba(255, 248, 255, 0.72)";
  t.lineWidth = 0.85;
  t.beginPath();
  t.ellipse(h.x, h.y, d * 0.24, c * 0.24, 0, 0, Math.PI * 2);
  t.stroke();
  const g = d * 0.78,
    m = c * 0.78,
    x = Math.min(1, s * 0.45 + a * 0.45 + i * 0.65);
  if (s > 0.08 || i > 0.05) {
    const v = 3 + x * 12.5;
    t.save();
    for (let b = 0; b < 2; b++) {
      const w = b === 0 ? Math.PI : 0,
        M = b === 0 ? Math.PI * 2 : Math.PI,
        T = b === 0 ? 1 : 0.62,
        C = 24;
      t.beginPath();
      for (let L = 0; L <= C; L++) {
        const k = w + (M - w) * (L / C),
          z = h.x + Math.cos(k) * g,
          I = h.y + Math.sin(k) * m;
        L === 0 ? t.moveTo(z, I) : t.lineTo(z, I);
      }
      for (let L = C; L >= 0; L--) {
        const k = w + (M - w) * (L / C),
          z = h.x + Math.cos(k) * (g + v * T * 0.42),
          I = h.y + Math.sin(k) * (m + v * T * 0.08) - v * T;
        t.lineTo(z, I);
      }
      t.closePath();
      const A = t.createLinearGradient(0, h.y + m, 0, h.y - m - v);
      A.addColorStop(0, `rgba(196, 138, 255, ${0.14 + 0.22 * x})`);
      A.addColorStop(0.55, `rgba(218, 178, 255, ${0.06 + 0.12 * x})`);
      A.addColorStop(1, "rgba(196, 138, 255, 0)");
      t.fillStyle = A;
      t.fill();
    }
    t.restore();
  }
  t.save();
  t.strokeStyle = `rgba(186, 130, 255, ${0.32 + 0.36 * x})`;
  t.lineWidth = 3.8 + x * 4.2;
  t.shadowColor = "#b97aff";
  t.shadowBlur = 8 + x * 12;
  t.beginPath();
  t.ellipse(h.x, h.y, g, m, 0, 0, Math.PI * 2);
  t.stroke();
  t.restore();
  if (s > 0.08 || i > 0.05) {
    t.save();
    const v = 32;
    for (let b = 0; b < v; b++) {
      const w = (b / v) * Math.PI * 2 + 0.07,
        M = Math.cos(w),
        T = Math.sin(w),
        C = Math.abs(Math.sin(w * 4 + r * 2.6)),
        A = Math.abs(Math.cos(w * 9 - r * 3.8)),
        k = (0.22 + 0.78 * (C * 0.55 + A * 0.45)) * (0.28 * s + 0.52 * a + 0.78 * i),
        z = T > 0 ? 1 - 0.34 * T : 1.05,
        I = (3.5 + k * 17) * z,
        P = h.x + M * g,
        Q = h.y + T * m,
        G = P + M * (I * 0.44),
        Z = Q - I + T * (I * 0.1),
        lt = Math.min(0.76, 0.32 + x * 0.42),
        dt = t.createLinearGradient(P, Q, G, Z);
      dt.addColorStop(0, `rgba(248, 236, 255, ${lt})`);
      dt.addColorStop(0.45, `rgba(210, 160, 255, ${lt * 0.55})`);
      dt.addColorStop(1, "rgba(182, 120, 255, 0)");
      const Yt = 0.95 + Math.min(1, k) * 0.85;
      t.fillStyle = dt;
      t.beginPath();
      t.moveTo(P - Yt, Q);
      t.lineTo(G, Z);
      t.lineTo(P + Yt, Q);
      t.closePath();
      t.fill();
    }
    t.restore();
  }
  t.save();
  t.strokeStyle = `rgba(255, 248, 255, ${0.78 + 0.2 * i})`;
  t.lineWidth = 1.7 + i * 0.8;
  t.shadowColor = "#d296ff";
  t.shadowBlur = 6 + x * 8;
  t.beginPath();
  t.ellipse(h.x, h.y, g, m, 0, 0, Math.PI * 2);
  t.stroke();
  t.restore();
  t.restore();
}
function drawDecks(t, o, e = false) {
  const n = j.h;
  if (!e) {
    t.save();
    const v = gt(-1.02, -0.02, 1.02, 1.05, 0);
    t.filter = "blur(8px)";
    t.fillStyle = "rgba(20, 18, 24, 0.24)";
    vt(t, v, 17);
    t.fill();
    t.filter = "none";
    t.restore();
  }
  t.save();
  const s = 8;
  for (let v = 0; v < s; v++) {
    const b = v / (s - 1),
      w = b * (n - 1),
      M = gt(-1, 0, 1, 1, w);
    vt(t, M, 16);
    const T = Math.round(24 + b * 14);
    t.fillStyle = `rgb(${T}, ${T + 4}, ${T + 12})`;
    t.fill();
    v === 0 && ((t.strokeStyle = "#14171e"), (t.lineWidth = 2.4), t.stroke());
  }
  const a = gt(-1, 0, 1, 1, n);
  vt(t, a, 16);
  const i = t.createLinearGradient(a[0].x, a[0].y, a[3].x, a[3].y);
  i.addColorStop(0, "#3a414f");
  i.addColorStop(0.5, "#313744");
  i.addColorStop(1, "#292e39");
  t.fillStyle = i;
  t.fill();
  t.strokeStyle = "#161a22";
  t.lineWidth = 2;
  t.stroke();
  const r = gt(-0.975, 0.03, 0.975, 0.97, n);
  vt(t, r, 12.5);
  t.strokeStyle = "rgba(210, 224, 245, 0.22)";
  t.lineWidth = 1.05;
  t.stroke();
  t.strokeStyle = "rgba(18, 21, 28, 0.50)";
  t.lineWidth = 1.15;
  for (const v of [-0.25, 0.25]) {
    const b = O(v, 0.05, n),
      w = O(v, 0.95, n);
    t.beginPath();
    t.moveTo(b.x, b.y);
    t.lineTo(w.x, w.y);
    t.stroke();
    t.strokeStyle = "rgba(200, 215, 240, 0.13)";
    t.beginPath();
    t.moveTo(b.x + 1, b.y);
    t.lineTo(w.x + 1, w.y);
    t.stroke();
    t.strokeStyle = "rgba(18, 21, 28, 0.50)";
  }
  t.restore();
  t.save();
  t.strokeStyle = "rgba(200, 215, 240, 0.28)";
  t.lineWidth = 0.9;
  for (let v = -3; v <= 3; v++) {
    const b = v * 0.042,
      w = O(b, 0.085, n),
      M = O(b, 0.155, n);
    t.beginPath();
    t.moveTo(w.x, w.y);
    t.lineTo(M.x, M.y);
    t.stroke();
  }
  const l = gt(-0.14, 0.112, 0.14, 0.128, n);
  vt(t, l, 1);
  t.fillStyle = "#14171f";
  t.fill();
  const h = o.crossfader * 0.105;
  et(t, h - 0.025, 0.085, h + 0.025, 0.155, n, 4.6, "#5a6478", 2.2, false);
  const d = O(h, 0.095, n + 4.9),
    c = O(h, 0.145, n + 4.9);
  t.strokeStyle = "#eef4ff";
  t.lineWidth = 1.4;
  t.beginPath();
  t.moveTo(d.x, d.y);
  t.lineTo(c.x, c.y);
  t.stroke();
  t.restore();
  Ue(t, -0.87, 0.12, 8.2, "#78f0b8", o.energy > 0.08);
  Ue(t, -0.87, 0.24, 5.6, "#ffae66", o.energy > 0.18);
  Ue(t, 0.87, 0.12, 8.2, "#78f0b8", o.energy > 0.08);
  Ue(t, 0.87, 0.24, 5.6, "#ffae66", o.energy > 0.18);
  const f = [
      "#8cd4ff",
      "#b7a0ff",
      "#f7c2d0",
      "#f7ceb2",
      "#78c8ff",
      "#a892ff",
      "#f08ec0",
      "#ffad73",
    ],
    u = ["#f5c7b8", "#f7dcd4", "#edf0f7", "#ffba80", "#88a6ff", "#c68eff", "#e68fd8", "#ffb078"];
  for (let v = 0; v < 2; v++) {
    const b = v === 0 ? 0.08 : 0.18,
      w = v === 0 ? 0.155 : 0.255;
    for (let M = 0; M < 4; M++) {
      const T = -0.76 + M * 0.104,
        C = T + 0.088,
        A = v * 4 + M,
        L = o.litPads.has(A);
      et(t, T, b, C, w, n, 3, L ? f[A] : "#464e5f", 2.8, L);
      const k = 0.35 + M * 0.104,
        z = k + 0.088,
        I = 8 + v * 4 + M,
        P = o.litPads.has(I);
      et(t, k, b, z, w, n, 3, P ? u[v * 4 + M] : "#464e5f", 2.8, P);
    }
  }
  for (let v = 0; v < 3; v++) {
    const b = 0.08 + v * 0.058;
    et(t, -0.33, b, -0.28, b + 0.036, n, 2, "#485062", 1.8, false);
    et(t, 0.28, b, 0.33, b + 0.036, n, 2, "#485062", 1.8, false);
  }
  const y = (v, b) => {
    t.save();
    t.strokeStyle = "rgba(200, 215, 240, 0.26)";
    t.lineWidth = 0.9;
    for (let A = 0; A <= 4; A++) {
      const L = 0.23 + (A / 4) * 0.2,
        k = O(v - 0.055, L, n),
        z = O(v + 0.055, L, n);
      t.beginPath();
      t.moveTo(k.x, k.y);
      t.lineTo(z.x, z.y);
      t.stroke();
    }
    const w = gt(v - 0.01, 0.22, v + 0.01, 0.44, n);
    vt(t, w, 1);
    t.fillStyle = "#14171f";
    t.fill();
    const M = 0.24 + b * 0.18;
    et(t, v - 0.046, M - 0.025, v + 0.046, M + 0.025, n, 4.3, "#586276", 2.2, false);
    const T = O(v - 0.036, M, n + 4.6),
      C = O(v + 0.036, M, n + 4.6);
    t.strokeStyle = "#eef4ff";
    t.lineWidth = 1.4;
    t.beginPath();
    t.moveTo(T.x, T.y);
    t.lineTo(C.x, C.y);
    t.stroke();
    t.restore();
  };
  y(-0.15, o.ch1Fader);
  y(0.15, o.ch2Fader);
  const p = 7;
  for (let v = 0; v < 2; v++) {
    const b = v === 0 ? -0.04 : 0.04,
      w = v === 0 ? o.vuLeft : o.vuRight;
    for (let M = 0; M < p; M++) {
      const T = M / (p - 1),
        C = 0.24 + T * 0.2,
        A = w > T * 0.88,
        L = gt(b - 0.025, C - 0.012, b + 0.025, C + 0.012, n + 0.8);
      t.save();
      vt(t, L, 1.4);
      if (A) {
        const k = M >= 5 ? "#ffbe6b" : M >= 3 ? "#f082c8" : "#9b82ff";
        t.fillStyle = k;
        t.shadowColor = k;
        t.shadowBlur = 5;
      } else t.fillStyle = "#212631";
      t.fill();
      t.restore();
    }
  }
  Nn(t, -0.6, 0.54, o.leftAngle, o.energy, o.bass, o.beatPulse, o.phase);
  Nn(t, 0.6, 0.54, o.rightAngle, o.energy, o.bass, o.beatPulse, o.phase + 1.1);
  et(
    t,
    -0.075,
    0.49,
    0.075,
    0.56,
    n,
    2.8,
    o.energy > 0.16 ? "#6df0c2" : "#434b5c",
    2.6,
    o.energy > 0.16,
  );
  et(
    t,
    -0.075,
    0.59,
    0.075,
    0.66,
    n,
    2.8,
    o.energy > 0.24 ? "#ff9d78" : "#434b5c",
    2.6,
    o.energy > 0.24,
  );
  et(
    t,
    -0.075,
    0.69,
    0.075,
    0.76,
    n,
    2.8,
    o.energy > 0.34 ? "#7f98ff" : "#434b5c",
    2.6,
    o.energy > 0.34,
  );
  const g = [0.51, 0.63, 0.75, 0.88];
  for (let v = 0; v < g.length; v++) {
    ae(t, -0.17, g[v], -0.9 + v * 0.65 + o.energy * 0.35, 4.4);
    ae(t, 0.17, g[v], -0.3 - v * 0.55 - o.energy * 0.35, 4.4);
  }
  t.save();
  const m = gt(-0.1, 0.815, 0.1, 0.94, n + 0.5);
  vt(t, m, 3.5);
  t.fillStyle = "#0e1420";
  t.fill();
  t.strokeStyle = "rgba(20, 25, 35, 0.65)";
  t.lineWidth = 0.9;
  t.stroke();
  const x = O(0, 0.875, n + 1);
  t.save();
  t.translate(x.x, x.y);
  t.rotate(Math.PI);
  t.fillStyle = o.energy > 0.08 ? "#7ae4ff" : "#4a7085";
  t.font = "700 10px -apple-system, ui-monospace, SFMono-Regular, monospace";
  t.textAlign = "center";
  t.textBaseline = "middle";
  t.fillText(o.bpm > 0 ? String(o.bpm) : "---", 0, 1.5);
  for (let v = 0; v < 4; v++) {
    t.fillStyle = v === Math.floor(o.phase) % 4 && o.energy > 0.08 ? "#ff9de2" : "#2a3c52";
    t.beginPath();
    t.arc(-9 + v * 6, -4.2, 1.2, 0, Math.PI * 2);
    t.fill();
  }
  t.restore();
  t.restore();
  ae(t, -0.86, 0.9, -0.8, 4.8);
  ae(t, -0.35, 0.9, 0.6, 4.6);
  ae(t, 0.35, 0.9, -0.4, 4.6);
  ae(t, 0.86, 0.9, 0.9, 4.8);
  et(t, -0.74, 0.835, -0.62, 0.88, n, 2.2, "#4b5466", 2.2, false);
  et(
    t,
    -0.59,
    0.835,
    -0.47,
    0.88,
    n,
    2.2,
    o.energy > 0.25 ? "#f0a65c" : "#4b5466",
    2.2,
    o.energy > 0.25,
  );
  et(
    t,
    -0.74,
    0.9,
    -0.62,
    0.945,
    n,
    2.2,
    o.energy > 0.16 ? "#7098ff" : "#464f61",
    2.2,
    o.energy > 0.16,
  );
  et(
    t,
    -0.59,
    0.9,
    -0.47,
    0.945,
    n,
    2.2,
    o.energy > 0.16 ? "#e37ab8" : "#464f61",
    2.2,
    o.energy > 0.16,
  );
  et(t, 0.47, 0.835, 0.59, 0.88, n, 2.2, "#4b5466", 2.2, false);
  et(t, 0.62, 0.835, 0.74, 0.88, n, 2.2, "#4b5466", 2.2, false);
  et(t, 0.47, 0.9, 0.59, 0.945, n, 2.2, "#4b5466", 2.2, false);
  et(
    t,
    0.62,
    0.9,
    0.74,
    0.945,
    n,
    2.2,
    o.energy > 0.25 ? "#e89b68" : "#4b5466",
    2.2,
    o.energy > 0.25,
  );
}
function $n(t, o, e) {
  t.save();
  const n = t.createRadialGradient(o.x, o.y, 2, o.x, o.y, 24);
  n.addColorStop(0, e);
  n.addColorStop(1, "rgba(0,0,0,0)");
  t.globalAlpha = 0.36;
  t.fillStyle = n;
  t.beginPath();
  t.arc(o.x, o.y, 24, 0, Math.PI * 2);
  t.fill();
  t.restore();
}
function drawNotes(t, o, e = false) {
  for (const n of o)
    n.alpha <= 0.01 ||
      (t.save(),
      t.translate(n.x, n.y),
      e && t.scale(-1, 1),
      (t.globalAlpha = n.alpha),
      (t.font = "700 20px -apple-system, PingFang SC, sans-serif"),
      (t.fillStyle = n.color),
      t.fillText(n.text, 0, 0),
      t.restore());
}
function projectHead(t, o) {
  const e = Math.cos(t),
    n = Math.sin(t),
    s = Math.cos(o),
    a = Math.sin(o),
    i = Math.hypot(e, 0.76 * n),
    r = (h, d, c) => [h * e + c * n, d * s + (c * e - h * n) * a],
    l = (h, d, c) => [h * i + c * n, d * s + (c * e - h * n) * a];
  return {
    project: r,
    contour: l,
    crownControl: l(0, -38, -9),
    cy: e,
    cp: s,
  };
}
function headRoll(t) {
  return t.turn * 0.008 + t.headLean.x * 35e-5;
}
function Uo(t, o, e, devon = false, silver = false) {
  const n = (r, l, h = 0) => {
      const d = Math.max(0, (-36 - l) / 23) * e,
        c = -5 - (r - 34) * 0.5 + (l + 28) * 0.22 + h;
      return t(o * r + 0.38 * d, l, c - o * 0.4 * d);
    },
    s = n(50, -14),
    a = t(o * 57, 2, -3),
    i = [s[0] + (s[0] - a[0]) * 0.75, s[1] + (s[1] - a[1]) * 0.75];
  // 宽耳根、外展的尖耳。共用投影和耳朵抖动，命中区域也取相同坐标。
  if (devon) return {
    side: o, point: n,
    outer: n(52, -3), outerBase: n(71, -20), outerTip: n(77, -74),
    tip: n(71, -79), innerTip: n(65, -83), innerBase: n(29, -41),
    inner: n(15, -32), temple: t(o * 60, 12, -3),
  };
  return {
    side: o,
    point: n,
    outer: s,
    outerBase: silver ? n(53,-28) : i,
    outerTip: silver ? n(48,-55) : n(47,-57),
    temple: a,
    inner: n(16, -34),
    innerBase: n(20, -36),
    innerTip: silver ? n(35,-62) : n(36,-61),
    tip: n(41, -59),
  };
}
function xn(t) {
  const { project: o } = projectHead(t.headYaw, t.headPitch),
    e = headRoll(t),
    n = Math.cos(e),
    s = Math.sin(e),
    a = ([i, r]) => [231 + i * n - r * s, 126 + t.breath + i * s + r * n];
  return [-1, 1].map((i) => {
    const r = Uo(o, i, i < 0 ? t.earLeft : t.earRight, t.devon, t.silver),
      [l, h] = a(r.tip),
      [d, c] = a(r.outer),
      [f] = a(r.inner),
      u = Math.abs(d - f) + 2,
      y = c - h + 5;
    return {
      x: (l + (d + f) / 2) / 2 - u / 2,
      y: h - 1,
      width: u,
      height: y,
      kind: "ellipse",
    };
  });
}
const Dt = 0.84,
  Ko = {
    x: 96,
    y: 344,
  },
  St = {
    left: 73,
    right: 106,
    top: 329,
    bottom: 361,
  },
  na = 700,
  On = 0.063,
  sa = 440,
  ia = 800,
  Is = 1e3;
function Gs(t) {
  return t.startsWith("Wheel") ? Is : 1150;
}
const xt = {
  left: {
    x: 209,
    y: 322,
  },
  right: {
    x: 250,
    y: 323,
  },
};
function Hn(t, o, e) {
  const n = e ? 0 : 16 * Math.max(0, Math.min(1, 1 - (o - t.at) / 38));
  return {
    x: t.x,
    y: t.y - n,
  };
}
function torsoWeight(t) {
  const o = Math.max(0, Math.min(1, (312 - t) / 186));
  return o * (0.8 + 0.2 * o);
}
function headOffset(t) {
  return {
    x: t.headLean.x + t.turn * 1.35,
    y: t.headLean.y + t.gaze.y * 0.65,
  };
}
function shoulderPosition(t, o) {
  const e = torsoWeight(211);
  return {
    x: (o === "left" ? 200 : 265) + t.trunk.x * e,
    y: 211 + (t.trunk.y + t.breath) * e + (t.lie || 0)*81,
  };
}
function Zn(t, o) {
  const e = xt[o],
    n = t.keyboardReady;
  return {
    x: e.x + n * ((o === "left" ? 5 : 1) + t.trunk.x * torsoWeight(257)),
    y: e.y + n * (258 + t.trunk.y * torsoWeight(257) - e.y),
  };
}
function ce(t, o) {
  const e = o * Dt;
  return {
    x: (t.x - W.anchorX) / e + W.anchorX,
    y: (t.y - W.anchorY) / e + W.anchorY,
  };
}
function Un(t, o, e = false) {
  const n = ce(t, o);
  return e
    ? {
        x: 2 * W.anchorX - n.x,
        y: n.y,
      }
    : n;
}
function aa(t, o) {
  const e = o * Dt;
  return {
    x: (t.x - W.anchorX) * e + W.anchorX,
    y: (t.y - W.anchorY) * e + W.anchorY,
  };
}
function fo(t, o, e, n, s = false) {
  if (n) {
    t.x = o.x;
    t.y = o.y;
    t.vx = t.vy = 0;
    return;
  }
  const a = Math.max(1, Math.ceil(e / (1 / 120))),
    i = Math.min(e / a, 1 / 120),
    r = s ? 6100 : 410,
    l = s ? 130 : 33;
  for (let h = 0; h < a; h++) {
    t.vx += ((o.x - t.x) * r - t.vx * l) * i;
    t.vy += ((o.y - t.y) * r - t.vy * l) * i;
    t.x += t.vx * i;
    t.y += t.vy * i;
  }
}
const Wo = {
    x: 173,
    y: 84,
    width: 116,
    height: 100,
    kind: "ellipse",
  },
  ra = [
    {
      x: 175,
      y: 154,
      width: 111,
      height: 100,
      kind: "ellipse",
    },
    {
      x: 163,
      y: 193,
      width: 135,
      height: 108,
      kind: "ellipse",
    },
    {
      x: 162,
      y: 239,
      width: 138,
      height: 93,
      kind: "ellipse",
    },
  ];
function la(t, o) {
  const e = torsoWeight(t.y + t.height / 2);
  return {
    ...t,
    x: t.x + o.x * e,
    y: t.y + o.y * e,
  };
}
function ha(t, o) {
  return (((t.x - o.x) / o.width) * 2 - 1) ** 2 + (((t.y - o.y) / o.height) * 2 - 1) ** 2 <= 1;
}
function Kn(t, o) {
  return Ys(headOffset(o), o.trunk, o.tail, o.tailTip, xn(o)).some((e) => ha(t, e));
}
const da = Array.from(
    {
      length: 6,
    },
    (t, o) => {
      const e = ht.height / 6,
        n = ht.y + o * e,
        s = [0, gn].flatMap((r) => xe(ht.x, n, ht.width, e, r)),
        a = Math.min(...s.map((r) => r.x)),
        i = Math.min(...s.map((r) => r.y));
      return {
        x: a,
        y: i,
        width: Math.max(...s.map((r) => r.x)) - a,
        height: Math.max(...s.map((r) => r.y)) - i,
        kind: "rect",
      };
    },
  ),
  fa = xn({
    headYaw: 0,
    headPitch: 0,
    turn: 0,
    headLean: {
      x: 0,
    },
    breath: 0,
    earLeft: 0,
    earRight: 0,
  });
function Ys(t, o, e, n, s) {
  return [
    {
      ...Wo,
      x: Wo.x + t.x,
      y: Wo.y + t.y,
    },
    ...ra.map((a) => la(a, o)),
    ...s.map((a) => ({
      ...a,
      x: a.x + t.x,
      y: a.y + t.y,
    })),
    {
      x: 277,
      y: 279,
      width: 46,
      height: 18,
      kind: "ellipse",
    },
    {
      x: 311,
      y: 260 + e * 0.28,
      width: 30,
      height: 31,
      kind: "ellipse",
    },
    {
      x: 330,
      y: 243 + n * 0.38,
      width: 43,
      height: 26,
      kind: "ellipse",
    },
  ];
}
function ua(
  t,
  o = Ko,
  e = 0,
  n = 0,
  s = {
    x: 0,
    y: 0,
  },
  a = {
    x: 0,
    y: 0,
  },
  i = fa,
  r = Ys(s, a, e, n, i),
  l = false,
  h = "desk",
) {
  return (
    h === "dj"
      ? [...r, ...ea]
      : [
          ...r,
          ...da,
          {
            x: o.x - 20,
            y: o.y - 16,
            width: 40,
            height: 41,
            kind: "ellipse",
          },
        ]
  ).map((c) => {
    const f = aa(c, t),
      u = c.width * t * Dt,
      y = c.height * t * Dt;
    return {
      ...c,
      x: l ? 2 * W.anchorX - f.x - u : f.x,
      y: f.y,
      width: u,
      height: y,
    };
  });
}
class PoseController {
  constructor(o, e = io()) {
    this.pose = {
      devon: o.breed === "devon",
      silver: o.breed === "american",
      mouse: {
        ...Ko,
      },
      mouseReach: 0,
      headYaw: 0,
      headPitch: 0,
      left: {
        ...xt.left,
        vx: 0,
        vy: 0,
      },
      right: {
        ...xt.right,
        vx: 0,
        vy: 0,
      },
      trunk: {
        x: 0,
        y: 0,
      },
      headLean: {
        x: 0,
        y: 0,
      },
      keyboardReady: 0,
      gaze: {
        x: 0,
        y: 0,
      },
      turn: 0,
      breath: 0,
      closed: 0,
      petting: 0,
      tail: 0,
      tailTip: 0,
      earLeft: 0,
      earRight: 0,
      time: 0,
      active: false,
      sleeping: false,
      privacy: false,
      paused: false,
      anonymousTyping: false,
      pressed: new Set(),
      buttons: new Set(),
      flashes: new Map(),
      bubbles: [],
    };
    this.frame = null;
    this.seenPulse = 0;
    this.scrollBubble = null;
    this.latestPress = new Map();
    this.lastAction = Date.now();
    this.previousCursor = null;
    this.mouseSample = null;
    this.mouseTarget = {
      ...Ko,
    };
    this.capsOn = false;
    this.lookUpUntil = 0;
    this.gripUntil = 0;
    this.graspStart = null;
    this.graspTime = 0;
    this.readyUntil = 0;
    this.keyDirection = 0;
    this.lastSeq = -1;
    this.breathPhase = 0;
    this.tailPhase = 0;
    this.nextBlink = 2.4;
    this.blinkIndex = 0;
    this.settings = {
      ...o,
    };
    this.platform = e;
    this.pose.platform = e;
    this.pose.layout = this.activeLayout();
  }
  setPlatform(o) {
    this.platform = o;
    this.pose.platform = o;
  }
  activeLayout() {
    return ao(this.settings.keyboardLayout, this.frame?.inputLayout);
  }
  configure(o) {
    this.pose.devon = o.breed === "devon";
    this.pose.silver = o.breed === "american";
    const e = !!o.mirrorMode != !!this.settings.mirrorMode;
    this.settings = {
      ...o,
    };
    this.pose.layout = this.activeLayout();
    e && (this.previousCursor = null);
    o.paused || o.privacyMode
      ? this.resetInput(true)
      : o.showKeyBubbles || ((this.pose.bubbles = []), (this.scrollBubble = null));
  }
  receive(o, e = Date.now()) {
    if (o.seq <= this.lastSeq) return;
    this.lastSeq = o.seq;
    this.frame = o;
    this.pose.layout = this.activeLayout();
    this.sampleMouse(o, e);
    const n =
      o.privacy || o.systemPrivacy || o.paused || this.settings.privacyMode || this.settings.paused;
    this.pose.privacy = !!(o.privacy || o.systemPrivacy || this.settings.privacyMode);
    this.pose.paused = o.paused || this.settings.paused;
    if (n) {
      this.resetInput(true);
      if (this.settings.privacyMode && !o.systemPrivacy && !o.paused && this.settings.showKeyBubbles)
        this.pose.bubbles = o.maskedBubbles ?? [];
      return;
    }
    const s = !!(o.capsLock && (!o.permissions.supported || o.permissions.listenerRunning));
    o.permissions.supported && !o.permissions.listenerRunning
      ? ((this.lookUpUntil = 0), (this.pose.capsAlpha = 0))
      : s !== this.capsOn && ((this.lookUpUntil = e + 400), (this.lastAction = e));
    this.capsOn = s;
    this.pose.pressed = new Set(o.keys);
    this.pose.buttons = new Set(o.buttons);
    const a = o.pulses[o.pulses.length - 1];
    this.scrollBubble &&
      !(a && a.id > this.seenPulse && a.code.startsWith("Wheel")) &&
      Math.hypot(o.cursor.x - this.scrollBubble.cursor.x, o.cursor.y - this.scrollBubble.cursor.y) >
        6 &&
      (this.scrollBubble = null);
    for (const i of o.pulses) {
      if (i.id <= this.seenPulse) continue;
      this.seenPulse = i.id;
      this.latestPress.set(i.code, i.atMs);
      this.pose.flashes.set(i.code, i.atMs);
      this.lastAction = e;
      const r = i.code.startsWith("Wheel");
      r || (this.scrollBubble = null);
      if (this.settings.showKeyBubbles && e - i.atMs < 1e3) {
        if (r) {
          if (this.scrollBubble && i.atMs - this.scrollBubble.atMs < Is) {
            this.scrollBubble.cursor = o.cursor;
            continue;
          }
          this.scrollBubble = {
            atMs: i.atMs,
            cursor: o.cursor,
          };
        }
        const h =
          i.code.startsWith("Mouse") || r
            ? this.pose.mouse
            : (Bo(i.code, this.activeLayout(), this.platform, this.settings.showNumpad) ?? {
                x: 248,
                y: ht.y,
              });
        this.pose.bubbles.push({
          ...i,
          x: h.x,
          y: Math.min(h.y - 35, ht.y - 26),
        });
        this.pose.bubbles = this.pose.bubbles.slice(-7);
      }
    }
    (o.keys.length || o.buttons.length) && (this.lastAction = e);
  }
  sampleMouse(o, e) {
    const { cursor: n } = o;
    if (
      o.paused ||
      this.settings.paused ||
      o.systemPrivacy ||
      !Number.isFinite(n.x) ||
      !Number.isFinite(n.y) ||
      (n.x === -1e4 && n.y === -1e4)
    ) {
      this.mouseSample = null;
      this.gripUntil = 0;
      this.mouseTarget = {
        x:this.pose.mouse.x-(this.settings.station==='mouse'?92:0), y:this.pose.mouse.y,
      };
      return;
    }
    if (this.settings.station === 'keyboard') { this.mouseSample = n; return; }
    const s = this.mouseSample;
    this.mouseSample = n;
    if (!s) return;
    const a = n.x - s.x,
      i = n.y - s.y,
      r = !!(a || i),
      l = o.mouseDelta,
      h = !!(l && Number.isFinite(l.x) && Number.isFinite(l.y) && (l.x || l.y)),
      d = r ? a : h ? l.x : 0,
      c = r ? i : h ? l.y : 0;
    if (!(!d && !c)) {
      if (r) {
        const f = Un(n, this.settings.scale, this.settings.mirrorMode);
        if (Kn(f, this.pose) && o.buttons.length === 0) return;
      }
      this.mouseTarget.x = Math.max(St.left, Math.min(St.right, this.mouseTarget.x - d * 0.16));
      this.mouseTarget.y = Math.max(St.top, Math.min(St.bottom, this.mouseTarget.y - c * 0.16));
      this.gripUntil = e + na;
      !r && h && (this.lastAction = e);
    }
  }
  resetInput(o = false) {
    this.capsOn = false;
    this.lookUpUntil = 0;
    this.pose.capsAlpha = 0;
    this.scrollBubble = null;
    this.pose.pressed.clear();
    this.pose.buttons.clear();
    this.pose.flashes.clear();
    this.pose.bubbles = [];
    this.latestPress.clear();
    if (this.readyUntil || !o) {
      this.pose.keyboardReady = 0;
      this.pose.trunk = {
        x: 0,
        y: 0,
      };
      this.pose.headLean = {
        x: 0,
        y: 0,
      };
      this.pose.gaze = {
        x: 0,
        y: 0,
      };
      this.pose.turn = 0;
      this.pose.headYaw = this.pose.headPitch = 0;
      this.graspStart = null;
      for (const e of ["left", "right"])
        Object.assign(this.pose[e], xt[e], {
          vx: 0,
          vy: 0,
        });
    }
    this.readyUntil = 0;
    this.keyDirection = 0;
    o ||
      ((this.previousCursor = this.mouseSample = null),
      (this.gripUntil = 0),
      (this.mouseTarget = {
        x:this.pose.mouse.x-(this.settings.station==='mouse'?92:0), y:this.pose.mouse.y,
      }));
    this.frame &&
      (this.seenPulse = Math.max(this.seenPulse, ...this.frame.pulses.map((e) => e.id)));
  }
  update(o, e) {
    o = Math.min(Math.max(o, 0), 0.15);
    const n = this.pose;
    n.time += o;
    n.privacy = !!(this.frame?.privacy || this.frame?.systemPrivacy || this.settings.privacyMode);
    n.paused = !!(this.frame?.paused || this.settings.paused);
    (n.privacy || n.paused) && this.resetInput(true);
    if (n.privacy && this.settings.privacyMode && !n.paused && !this.frame?.systemPrivacy && this.settings.showKeyBubbles) {
      n.bubbles = this.frame?.maskedBubbles ?? [];
    }
    n.anonymousTyping = !!(
      this.settings.privacyMode &&
      this.frame?.typingActive &&
      !this.frame?.systemPrivacy &&
      !n.paused
    );
    const s = this.mouseSample
        ? Un(this.mouseSample, this.settings.scale, this.settings.mirrorMode)
        : {
            x: 230,
            y: 172,
          },
      a = this.previousCursor
        ? Math.hypot(s.x - this.previousCursor.x, s.y - this.previousCursor.y)
        : 0,
      i = this.mouseSample !== null && Kn(s, n);
    i &&
      a > 0.15 &&
      a < 110 &&
      !n.paused &&
      ((n.petting = Math.min(1, n.petting + a * 0.014)), (this.lastAction = e));
    this.previousCursor = s;
    n.petting = Math.max(0, n.petting - o * 0.6);
    (a > 0.2 || n.anonymousTyping) &&
      !n.paused &&
      !this.frame?.systemPrivacy &&
      (this.lastAction = e);
    n.sleeping = e - this.lastAction > 25e3 && !n.paused;
    const r = n.time - this.nextBlink,
      l = Math.max(0, Math.min(1, r / 0.09, (0.29 - r) / 0.16));
    r >= 0.29 && (this.nextBlink += [4.1, 5.7, 3.3][this.blinkIndex++ % 3]);
    const h = n.privacy || n.sleeping ? 1 : this.settings.reducedMotion ? 0 : l,
      d = i ? 0 : h;
    n.closed += (d - n.closed) * (1 - Math.exp(-32 * o));
    const c = this.activeLayout();
    n.layout = c;
    n.platform = this.platform;
    const f = {
      left: null,
      right: null,
    };
    for (const P of n.pressed) {
      const Q = Bo(P, c, this.platform, this.settings.showNumpad);
      if (!Q) continue;
      const G = this.latestPress.get(P) ?? 0;
      (!f[Q.side] || G >= f[Q.side].at) &&
        (f[Q.side] = {
          x: Q.x,
          y: Q.y - 2,
          at: G,
        });
    }
    const u = {
      left: !!f.left,
      right: !!f.right,
    };
    for (const [P, Q] of n.flashes) {
      if (e - Q > 120) {
        e - Q > 500 && n.flashes.delete(P);
        continue;
      }
      const G = Bo(P, c, this.platform, this.settings.showNumpad);
      G &&
        !u[G.side] &&
        Q >= (f[G.side]?.at ?? 0) &&
        (f[G.side] = {
          x: G.x,
          y: G.y - 2,
          at: Q,
        });
    }
    const y = [
        "MouseLeft",
        "MouseRight",
        "MouseMiddle",
        "MouseBack",
        "MouseForward",
        "WheelUp",
        "WheelDown",
      ].some((P) => e - (n.flashes.get(P) ?? 0) < 180),
      p = n.buttons.size > 0 || y || e < this.gripUntil,
      g = this.settings.reducedMotion ? 1 : 1 - Math.exp(-60 * o);
    const mouseOffset = this.settings.station === 'mouse' ? 92 : 0;
    n.mouse.x += (this.mouseTarget.x + mouseOffset - n.mouse.x) * g;
    n.mouse.y += (this.mouseTarget.y - n.mouse.y) * g;
    if(Math.abs(n.mouse.x-this.mouseTarget.x-mouseOffset)<.01)n.mouse.x=this.mouseTarget.x+mouseOffset;
    if(Math.abs(n.mouse.y-this.mouseTarget.y)<.01)n.mouse.y=this.mouseTarget.y;
    const m = n.paused || !!this.frame?.systemPrivacy,
      x = p && !m && !n.anonymousTyping,
      v = this.settings.reducedMotion ? 1 : 1 - Math.exp(-49 * o);
    n.mouseReach += (Number(x) - n.mouseReach) * v;
    if (f.left || f.right) {
      this.readyUntil = e + sa;
      const P = f.left && f.right ? (f.left.x + f.right.x) / 2 : (f.left ?? f.right).x;
      this.keyDirection = Math.max(-1, Math.min(1, (P - 235) / 115));
    }
    const b = e < this.readyUntil || n.anonymousTyping,
      w = e < this.lookUpUntil,
      M = n.capsAlpha ?? 0;
    n.capsAlpha = this.capsOn ? Math.min(1, M + o / 0.12) : Math.max(0, M - o / 0.12);
    this.updatePosture(o, b, s, m, w);
    const T = e < this.lookUpUntil + ia || (M > 0 && M < 1);
    n.active =
      w ||
      T ||
      b ||
      x ||
      n.pressed.size > 0 ||
      n.keyboardReady > 0.02 ||
      Math.abs(n.headLean.x) > 0.5 ||
      n.petting > 0.03 ||
      a > 0.2 || e - this.lastAction < 260;
    const oldLeft = n.earLeft, oldRight = n.earRight;
    this.updateIdleMotion(o);
    const C =
        l > 0 ||
        Math.abs(d - n.closed) > 0.008 ||
        (!n.sleeping &&
          !n.privacy &&
          !this.settings.reducedMotion &&
          this.nextBlink - n.time < 0.08),
      A = Math.abs(n.earLeft - oldLeft) > 0.025 || Math.abs(n.earRight - oldRight) > 0.025,
      L = n.mouseReach > 0.01 && n.mouseReach < 0.99;
    n.smoothFrame = n.active || C || A || L;
    const k = x && f.left && (!f.right || f.left.at > f.right.at) ? f.left : f.right;
    let z = f.left ? Hn(f.left, e, this.settings.reducedMotion) : Zn(n, "left"),
      I = k ? Hn(k, e, this.settings.reducedMotion) : Zn(n, "right");
    if (n.anonymousTyping) {
      const P = this.settings.reducedMotion ? 0 : Math.sin(n.time * 14) * 3;
      z = {
        x: 201,
        y: 348 + P,
      };
      I = {
        x: 272,
        y: 350 + P,
      };
    } else m && ((z = xt.left), (I = xt.right));
    x
      ? this.moveToGrip(o)
      : ((this.graspStart = null), fo(n.left, z, o, this.settings.reducedMotion || m, !!f.left));
    fo(n.right, I, o, this.settings.reducedMotion || m, !!k);
    n.bubbles = n.bubbles.filter((P) => e - P.atMs < Gs(P.code));
    return n;
  }
  moveToGrip(o) {
    const { left: e, mouse: n } = this.pose;
    this.graspStart ||
      ((this.graspStart = {
        x: e.x,
        y: e.y,
      }),
      (this.graspTime = 0));
    this.graspTime += o;
    e.vx = e.vy = 0;
    if (this.settings.reducedMotion || this.graspTime >= On) {
      e.x = n.x;
      e.y = n.y - 5;
      return;
    }
    const s = this.graspTime / On,
      a = s * s * (3 - 2 * s);
    e.x = this.graspStart.x + (n.x - this.graspStart.x) * a;
    e.y = this.graspStart.y + (n.y - 5 - this.graspStart.y) * a - 5 * Math.sin(Math.PI * s) ** 2;
  }
  updatePosture(o, e, n, s, a) {
    const i = this.pose;
    if (this.settings.reducedMotion || s) {
      i.keyboardReady = 0;
      i.trunk.x = i.trunk.y = i.headLean.x = i.headLean.y = 0;
      i.headYaw = i.headPitch = 0;
    } else {
      const c = 1 - Math.exp(-(e ? 14 : 5) * o);
      i.keyboardReady += (Number(e) - i.keyboardReady) * c;
      const f = i.keyboardReady,
        u = i.mouseReach,
        y =
          (i.mouse.x - 230) * 0.53 * u * (1 - 0.48 * f) +
          23 * this.keyDirection * f * (1 - 0.65 * u),
        p = 13 * u + 24 * f - 10 * u * f,
        g = 1 - Math.exp(-14 * o),
        m = 1 - Math.exp(-14 * o);
      i.trunk.x += (y - i.trunk.x) * g;
      i.trunk.y += (p - i.trunk.y) * g;
      i.headLean.x += (i.trunk.x - i.headLean.x) * m;
      i.headLean.y += (i.trunk.y - i.headLean.y) * m;
      const x = u * 0.32,
        v = (2 * (i.mouse.x - (this.settings.station === 'mouse' ? 92 : 0) - St.left)) / (St.right - St.left) - 1,
        b = (2 * (i.mouse.y - St.top)) / (St.bottom - St.top) - 1,
        w = Math.tanh((n.x - 231 - i.headLean.x) / 165),
        M = Math.tanh((n.y - 126 - i.headLean.y) / 165),
        T = this.mouseSample && !i.sleeping ? 1 - 0.82 * f * (1 - u) : 0,
        horizontal = T * (w * (1 - x) - v * x),
        vertical = T * (M * (1 - x) - b * x),
        // Ease out at the edges. Looking up shares the turn budget with yaw
        // so the projected eyes stay level without slowing small movements.
        up = Math.max(0, -vertical),
        liftScale = 1 / (1 + 0.6 * up * up),
        C = 0.44 * horizontal * liftScale / (1 + horizontal * horizontal / 3),
        A = 0.23 * vertical * liftScale,
        L = 1 - Math.exp(-17 * o);
      i.headYaw += (C - i.headYaw) * L;
      i.headPitch += (A - i.headPitch) * L;
    }
    // The eyes lead the head. Keep upward tracking even while the paw
    // is returning to the keyboard or the body is leaning over the mouse.
    const eyeY = 126 + i.headLean.y + i.breath;
    const dy = n.y - eyeY;
    const r = i.keyboardReady * (1 - i.mouseReach) * (dy < -32 ? 0.18 : 0.85),
      l = a ? 0 : Math.tanh((n.x - 231 - i.headLean.x) / 135) * 7 * (1 - r) + 6 * this.keyDirection * r,
      h = a ? -7 : Math.tanh(dy / 106) * (dy < 0 ? 6.8 : 5.2) * (1 - r) + 5 * r,
      // Limit total pupil travel, not each axis independently.
      gazeScale = 7 / Math.max(7, Math.hypot(l, h)),
      d = 1 - Math.exp(-50 * o);
    i.gaze.x += (l * gazeScale - i.gaze.x) * d;
    i.gaze.y += (h * gazeScale - i.gaze.y) * d;
    i.turn += (i.gaze.x * 0.7 - i.turn) * (1 - Math.exp(-6 * o));
    !e && i.keyboardReady < 0.002 && ((this.keyDirection = 0), (this.readyUntil = 0));
  }
  updateIdleMotion(o) {
    const e = this.pose;
    if (this.settings.reducedMotion) {
      e.breath = e.tail = e.tailTip = e.earLeft = e.earRight = 0;
      return;
    }
    this.breathPhase += o * (e.sleeping ? 1.25 : 2);
    this.tailPhase += o * (e.sleeping ? 0.72 : e.active ? 2.35 : 1.45);
    e.breath = Math.sin(this.breathPhase) * 1.35;
    const n = e.sleeping ? 2 : e.active ? 7 : 5;
    e.tail += (n * Math.sin(this.tailPhase) - e.tail) * (1 - Math.exp(-5 * o));
    e.tailTip += (e.tail * 1.85 - e.tailTip) * (1 - Math.exp(-3 * o));
    const s = (e.time + 4.3) % 7.6,
      a = !e.sleeping && s < 0.42 ? Math.sin((Math.PI * s) / 0.42) ** 2 * 9 : 0,
      i = e.sleeping ? 5 : 3 * e.petting,
      r = e.sleeping ? 0 : e.gaze.x * 0.65,
      l = 1 - Math.exp(-12 * o);
    e.earLeft += (r - i - a - e.earLeft) * l;
    e.earRight += (r + i - e.earRight) * l;
  }
}
const Do = ["#8cd4ff", "#b7a0ff", "#f7c2d0", "#f7ceb2", "#78c8ff", "#a892ff", "#f08ec0", "#ffad73"],
  Vn = ["#f5c7b8", "#f7dcd4", "#edf0f7", "#ffba80", "#88a6ff", "#c68eff", "#e68fd8", "#ffb078"],
  Jn = ["♪", "♫", "✦"],
  jn = ["#9b82ff", "#f08ec0", "#78c8ff", "#ffbe6b", "#6df0c2"],
  ts = {
    status: "idle",
    playing: false,
    energy: 0,
    bass: 0,
    mid: 0,
    high: 0,
    vuLeft: 0,
    vuRight: 0,
    beat: false,
    bpm: 0,
  };
function ot(t, o, e) {
  return t + (o - t) * e;
}
function ut(t, o, e) {
  return Math.max(o, Math.min(e, t));
}
function es(t) {
  const o = t >= 8,
    e = o ? t - 8 : t,
    n = Math.floor(e / 4),
    s = e % 4;
  return [o ? 0.35 + s * 0.104 + 0.044 : -0.76 + s * 0.104 + 0.044, n === 0 ? 0.118 : 0.218];
}
class DjController {
  constructor() {
    this.audio = {
      ...ts,
    };
    this.routine = "idle";
    this.accentAge=1;
    this.dancePhase=0;
    this.beatCount = 0;
    this.beatPulse = 0;
    this.leftAngle = -0.6;
    this.rightAngle = 0.8;
    this.crossfader = 0;
    this.ch1Fader = 0.58;
    this.ch2Fader = 0.58;
    this.vuLeft = 0;
    this.vuRight = 0;
    this.energy = 0;
    this.bass = 0;
    this.phase = 0;
    this.blinkTimer = 3.8;
    this.blinkTime = 0;
    this.activeLeftPad = 1;
    this.activeRightPad = 9;
    this.leftTapLift = 0;
    this.rightTapLift = 0;
    this.litPads = new Set();
    this.notes = [];
    this.noteCooldown = 0;
    this.bow = 0;
    this.trunkX = 0;
    this.trunkY = 0;
    this.headLeanX = 0;
    this.headLeanY = 0;
    this.turn = 0;
    this.headYaw = 0;
    this.headPitch = 0;
    this.gazeX = 0;
    this.gazeY = 0;
    this.leftPaw = {
      ...O(-0.46, 0.16, j.h + 4),
      vx: 0,
      vy: 0,
    };
    this.rightPaw = {
      ...O(0.46, 0.16, j.h + 4),
      vx: 0,
      vy: 0,
    };
    this.state = {
      leftAngle: -0.6,
      rightAngle: 0.8,
      crossfader: 0,
      ch1Fader: 0.58,
      ch2Fader: 0.58,
      vuLeft: 0,
      vuRight: 0,
      energy: 0,
      bass: 0,
      beatPulse: 0,
      bpm: 0,
      phase: 0,
      litPads: this.litPads,
      bow: 0,
      notes: [],
    };
  }
  receiveAudio(o) {
    this.audio = o;
    o.beat && o.playing && this.onBeat();
  }
  audioStatus() {
    return this.audio.status;
  }
  isPlaying() {
    return this.audio.playing;
  }
  reset() {
    this.audio = {
      ...ts,
    };
    this.routine = "idle";
    this.beatPulse = 0;
    this.litPads.clear();
    this.accentAge=1;
    this.energy=this.bass=this.dancePhase=this.beatCount=0;
    this.notes = [];
  }
  onBeat() {
    if(this.audio.energy>.72 && this.audio.bass>.53 && this.accentAge>.78)
      this.accentAge=0;
    this.beatCount++;
    this.beatPulse = 1;
    this.activeLeftPad = (this.beatCount * 3 + Math.floor(this.audio.mid * 7)) % 8;
    this.activeRightPad = 8 + ((this.beatCount * 5 + Math.floor(this.audio.high * 7)) % 8);
    this.leftTapLift = 1;
    this.rightTapLift = 1;
    if (this.routine === "idle" || this.beatCount % 4 === 0) {
      const o = Math.floor(this.beatCount / 4),
        e = [
          "dual-pads",
          "pads-crossfader",
          "fader-fx",
          "scratch-left",
          "dual-pads",
          "eq-bow",
          "play-cue-fader",
          "scratch-right",
        ],
        n = [
          "pads-crossfader",
          "dual-pads",
          "fader-fx",
          "eq-bow",
          "play-cue-fader",
          "scratch-left",
          "pads-crossfader",
          "scratch-right",
        ],
        s = this.audio.energy > 0.62 ? e : n;
      this.routine = s[o % s.length];
    }
    if (this.audio.energy > 0.25 && this.noteCooldown <= 0 && this.notes.length < 4) {
      const o = this.beatCount % 2 === 0,
        e = Jn[this.beatCount % Jn.length],
        n = jn[this.beatCount % jn.length];
      this.notes.push({
        x: o ? 316 + (this.beatCount % 3) * 14 : 114 + (this.beatCount % 3) * 12,
        y: 112 + (this.beatCount % 2) * 12,
        vx: (o ? 1 : -1) * (8 + (this.beatCount % 3) * 4),
        vy: -28 - this.audio.energy * 18,
        age: 0,
        life: 1.15,
        text: e,
        color: n,
      });
      this.noteCooldown = 0.42;
    }
  }
  applyToPose(o, e, n, s) {
    const a = ut(e, 0.001, 0.05),
      i = !n && this.audio.playing,
      r = s ? 0.35 : 1,
      l = i ? this.audio.energy : 0,
      h = i ? this.audio.bass : 0;
    this.energy = ot(this.energy, l, ut(a * 12, 0, 1));
    this.bass = ot(this.bass, h, ut(a * 20, 0, 1));
    this.vuLeft = ot(this.vuLeft, i ? this.audio.vuLeft : 0, ut(a * 14, 0, 1));
    this.vuRight = ot(this.vuRight, i ? this.audio.vuRight : 0, ut(a * 14, 0, 1));
    this.beatPulse = Math.max(0, this.beatPulse - a * 5.2);
    this.leftTapLift = Math.max(0, this.leftTapLift - a * 8.5);
    this.rightTapLift = Math.max(0, this.rightTapLift - a * 8.5);
    this.noteCooldown = Math.max(0, this.noteCooldown - a);
    this.blinkTimer -= a;
    this.blinkTimer <= 0 &&
      ((this.blinkTime += a),
      this.blinkTime >= 0.14 &&
        ((this.blinkTime = 0), (this.blinkTimer = 3.2 + ((this.beatCount * 7) % 5) * 0.45)));
    const d = this.blinkTimer <= 0 ? Math.sin((this.blinkTime / 0.14) * Math.PI) : 0;
    i ? this.routine === "idle" && (this.routine = "dual-pads") : (this.routine = "idle");
    const c = this.audio.bpm > 0 ? this.audio.bpm / 60 : 2;
    this.phase += a * (i ? c * 1.4 : 0.25);
    // Share a beat clock with the second cat. Strong bass hits trigger a
    // short anticipation, lift and landing, with a cooldown between lifts.
    this.accentAge+=a;
    if(i)this.dancePhase=(this.dancePhase+a*ut(c,1,3.5))%8;
    const power=s || n || this.energy<.005 ? 0 : this.energy;
    const lift=Math.sin(Math.PI*Math.min(1,this.accentAge/.46))**2*power;
    const nod=(this.beatPulse*9+3*Math.sin(this.dancePhase*2*Math.PI))*power;
    const sway=Math.sin(this.dancePhase*Math.PI)*power;
    this.state.nod=nod;
    this.state.sway=sway;
    this.state.accent=lift;
    this.state.alternate=this.dancePhase>=4;
    if (i) {
      const I = (1.6 + this.energy * 2.8) * a * r,
        P = this.routine === "scratch-left" ? Math.sin(this.phase * 5.2) * 0.18 * r : 0,
        Q = this.routine === "scratch-right" ? Math.cos(this.phase * 5.2) * 0.18 * r : 0;
      this.leftAngle += I + P;
      this.rightAngle -= I * 0.92 + Q;
    }
    const f = i
        ? this.routine === "pads-crossfader" || this.routine === "dual-pads"
          ? Math.sin(this.phase * 1.1) * 0.72
          : this.routine === "scratch-left"
            ? -0.35
            : this.routine === "scratch-right"
              ? 0.35
              : Math.sin(this.phase * 0.5) * 0.22
        : 0,
      u = i ? 0.58 + this.audio.bass * 0.36 : 0.52,
      y = i ? 0.58 + this.audio.mid * 0.36 : 0.52;
    this.crossfader = ot(this.crossfader, f, ut(a * 7, 0, 1));
    this.ch1Fader = ot(this.ch1Fader, u, ut(a * 8, 0, 1));
    this.ch2Fader = ot(this.ch2Fader, y, ut(a * 8, 0, 1));
    this.litPads.clear();
    if (i) {
      this.litPads.add(this.activeLeftPad);
      this.litPads.add(this.activeRightPad);
      const I = Math.floor(this.energy * 6),
        P = Math.floor(this.phase * 2) % 8;
      for (let Q = 0; Q < I; Q++) {
        this.litPads.add((P + Q * 2) % 8);
        this.litPads.add(8 + ((7 - P + Q * 2) % 8));
      }
      if (this.energy > 0.72 && this.beatPulse > 0.45)
        for (let Q = 0; Q < 16; Q++) this.litPads.add(Q);
    }
    let p = [-0.46, 0.16, 4],
      g = [0.46, 0.16, 4];
    this.pawGlowL = void 0;
    this.pawGlowR = void 0;
    if (i) {
      const I = Math.sin(this.leftTapLift * Math.PI) * 10 * r,
        P = Math.sin(this.rightTapLift * Math.PI) * 10 * r,
        [Q, G] = es(this.activeLeftPad),
        [Z, lt] = es(this.activeRightPad);
      switch (this.routine) {
        case "dual-pads":
          p = [Q, G, 3 + I];
          g = [Z, lt, 3 + P];
          this.pawGlowL = Do[this.activeLeftPad];
          this.pawGlowR = Vn[this.activeRightPad - 8];
          break;
        case "pads-crossfader":
          p = [Q, G, 3 + I];
          g = [this.crossfader * 0.105, 0.12, 5];
          this.pawGlowL = Do[this.activeLeftPad];
          break;
        case "fader-fx":
          p = [-0.15, 0.24 + this.ch1Fader * 0.18, 5];
          g = [0.02, 0.52 + (this.beatCount % 3) * 0.08, 3 + P * 0.6];
          this.pawGlowR = "#6df0c2";
          break;
        case "eq-bow":
          p = [-0.17, 0.56 + (this.beatCount % 2) * 0.12, 6];
          g = [0.17, 0.64 + ((this.beatCount + 1) % 2) * 0.12, 6];
          this.pawGlowL = "#7f98ff";
          this.pawGlowR = "#7ae4ff";
          break;
        case "play-cue-fader":
          p = [-0.85, 0.14, 4 + I * 0.5];
          g = [0.15, 0.24 + this.ch2Fader * 0.18, 5];
          this.pawGlowL = "#78f0b8";
          break;
        case "scratch-left":
          p = [
            -0.58 + Math.sin(this.phase * 5.2) * 0.07 * r,
            0.52 + Math.cos(this.phase * 5.2) * 0.05 * r,
            6,
          ];
          g = [Z, lt, 3 + P];
          this.pawGlowL = "#c892ff";
          this.pawGlowR = Vn[this.activeRightPad - 8];
          break;
        case "scratch-right":
          p = [Q, G, 3 + I];
          g = [
            0.58 + Math.cos(this.phase * 5.2) * 0.07 * r,
            0.52 + Math.sin(this.phase * 5.2) * 0.05 * r,
            6,
          ];
          this.pawGlowL = Do[this.activeLeftPad];
          this.pawGlowR = "#c892ff";
          break;
      }
    }
    const m = O(p[0], p[1], j.h + p[2]),
      x = O(g[0], g[1], j.h + g[2]);
    fo(this.leftPaw, m, a, s, i);
    fo(this.rightPaw, x, a, s, i);
    i ||
      (Math.hypot(m.x - this.leftPaw.x, m.y - this.leftPaw.y) < 0.25 &&
        Math.hypot(this.leftPaw.vx, this.leftPaw.vy) < 1 &&
        ((this.leftPaw.x = m.x),
        (this.leftPaw.y = m.y),
        (this.leftPaw.vx = 0),
        (this.leftPaw.vy = 0)),
      Math.hypot(x.x - this.rightPaw.x, x.y - this.rightPaw.y) < 0.25 &&
        Math.hypot(this.rightPaw.vx, this.rightPaw.vy) < 1 &&
        ((this.rightPaw.x = x.x),
        (this.rightPaw.y = x.y),
        (this.rightPaw.vx = 0),
        (this.rightPaw.vy = 0)));
    o.left.x = this.leftPaw.x;
    o.left.y = this.leftPaw.y;
    o.left.vx = this.leftPaw.vx;
    o.left.vy = this.leftPaw.vy;
    o.right.x = this.rightPaw.x;
    o.right.y = this.rightPaw.y;
    o.right.vx = this.rightPaw.vx;
    o.right.vy = this.rightPaw.vy;
    const v = Math.hypot(m.x - 200, m.y - 310),
      b = Math.hypot(x.x - 265, x.y - 310),
      w =
        v > b + 18
          ? m.x * 0.68 + x.x * 0.32
          : b > v + 18
            ? x.x * 0.68 + m.x * 0.32
            : (m.x + x.x) / 2,
      M = Math.max(m.y, x.y),
      T = w - 231,
      C = i ? ut((M - 356) / 60, 0, 1) : 0,
      A = i ? (Math.sin(this.phase * Math.PI) * 0.5 + 0.5) * this.energy * r : 0,
      L = this.beatPulse * this.energy * r,
      k = ut(a * 9, 0, 1);
    this.bow = ot(this.bow, C, k);
    this.trunkX = ot(this.trunkX, i ? ut(T * 0.42, -44, 44) : 0, k);
    this.trunkY = ot(this.trunkY, C * 44 + A * 4.5, k);
    this.headLeanX = ot(this.headLeanX, this.trunkX * 0.84, k);
    this.headLeanY = ot(this.headLeanY, C * 38 + L * 6 + A * 3.5, k);
    this.turn = ot(this.turn, i ? ut(T * 0.16, -18, 18) : 0, k);
    this.headYaw = ot(this.headYaw, i ? ut(T * 0.0024, -0.22, 0.22) : 0, k);
    this.headPitch = ot(this.headPitch, i ? 0.04 + C * 0.24 + L * 0.1 : 0.02, k);
    this.gazeX = ot(this.gazeX, i ? T * 0.075 : 0, k);
    this.gazeY = ot(this.gazeY, i ? 3 + C * 8 : 2, k);
    o.trunk = {
      x: this.trunkX,
      y: this.trunkY,
    };
    o.headLean = {
      x: this.headLeanX,
      y: this.headLeanY,
    };
    o.headLean.y+=nod-14*lift;
    o.headLean.x+=sway*8;
    o.trunk.y-=9*lift;
    o.turn = this.turn+sway*9;
    o.headYaw = this.headYaw;
    o.headPitch = this.headPitch;
    o.gaze = {
      x: this.gazeX,
      y: this.gazeY,
    };
    o.keyboardReady = 0;
    o.mouseReach = 0;
    o.sleeping = false;
    o.closed = n ? 0 : d;
    o.active = i || this.energy > 0.02 || this.notes.length > 0;
    o.smoothFrame = i || this.energy > 0.02;
    o.capsAlpha = 0;
    o.bubbles.length = 0;
    o.earLeft = i ? L * 0.45+7*lift : 0;
    o.earRight = i ? L * 0.38 : 0;
    o.tail = i
      ? Math.sin(this.phase * 1.8) * (14 + this.energy * 14) * r
      : Math.sin(o.time * 1.4) * 5;
    o.tailTip = i
      ? Math.cos(this.phase * 2.4) * (10 + this.energy * 10) * r
      : Math.cos(o.time * 1.1) * 4;
    const z = [];
    for (let I = this.notes.length - 1; I >= 0; I--) {
      const P = this.notes[I];
      P.age += a;
      if (P.age >= P.life) {
        this.notes.splice(I, 1);
        continue;
      }
      P.x += P.vx * a;
      P.y += P.vy * a;
      const Q = P.age / P.life,
        G = Math.min(1, Q * 5) * Math.min(1, (1 - Q) * 2.2);
      z.push({
        x: P.x,
        y: P.y,
        text: P.text,
        alpha: G,
        color: P.color,
      });
    }
    this.state.leftAngle = this.leftAngle;
    this.state.rightAngle = this.rightAngle;
    this.state.crossfader = this.crossfader;
    this.state.ch1Fader = this.ch1Fader;
    this.state.ch2Fader = this.ch2Fader;
    this.state.vuLeft = this.vuLeft;
    this.state.vuRight = this.vuRight;
    this.state.energy = this.energy;
    this.state.bass = this.bass;
    this.state.beatPulse = this.beatPulse;
    this.state.bpm = this.audio.bpm;
    this.state.phase = this.phase;
    this.state.pawGlowL = i ? this.pawGlowL : void 0;
    this.state.pawGlowR = i ? this.pawGlowR : void 0;
    this.state.bow = this.bow;
    this.state.notes = z;
    return this.state;
  }
}
const eo = 1870,
  _ = {
    windEnd: 220,
    swipeEnd: 650,
    pauseEnd: 850,
    reachEnd: 1130,
    carryEnd: 1690,
    end: eo,
  };
function Vo(t) {
  return Math.max(0, Math.min(1, t));
}
function Qt(t, o, e) {
  return Vo((t - o) / (e - o));
}
function re(t) {
  return 1 - Math.pow(1 - t, 3);
}
function Io(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
function R(t, o, e) {
  return t + (o - t) * e;
}
function Ke(t, o, e) {
  const n = Math.cos(e.rotate),
    s = Math.sin(e.rotate);
  return {
    x: e.pivotX + e.x + t * n - o * s,
    y: e.pivotY + e.y + t * s + o * n,
  };
}
function Go(t) {
  return t === "dj"
    ? {
        pivotX: 231,
        pivotY: 380,
        lx: -60,
        rx: 60,
        gy: -24,
      }
    : {
        pivotX: 256,
        pivotY: 368,
        lx: -56,
        rx: 56,
        gy: -14,
      };
}
class DeskTransition {
  constructor() {
    this.current = null;
    this.from = "desk";
    this.to = "desk";
    this.startMs = 0;
    this.active = false;
  }
  get playing() {
    return this.active;
  }
  select(o, e, n) {
    if (this.current === null) {
      this.current = o;
      this.from = o;
      this.to = o;
      this.active = false;
      return;
    }
    if (o === this.current) return;
    const s = this.current;
    this.current = o;
    if (!n) {
      this.from = o;
      this.to = o;
      this.active = false;
      return;
    }
    this.from = s;
    this.to = o;
    this.startMs = e;
    this.active = true;
  }
  finish() {
    this.active = false;
    this.current && ((this.from = this.current), (this.to = this.current));
  }
  frame(o, e) {
    if (!this.active) return null;
    const n = o - this.startMs;
    if (n >= eo) return (this.active = false), null;
    const s = n,
      a = Vo(s / eo),
      i = Math.max(
        -52,
        ce(
          {
            x: 4,
            y: 0,
          },
          e,
        ).x,
      ),
      r = Math.min(
        518,
        ce(
          {
            x: W.width - 6,
            y: 0,
          },
          e,
        ).x,
      ),
      l = Qt(s, _.windEnd + 40, _.swipeEnd),
      h = Qt(s, _.reachEnd, _.carryEnd),
      d = s < _.swipeEnd + 30,
      c = s >= _.reachEnd - 80,
      f = Go(this.from),
      u = Math.max(360, r - f.pivotX + 230),
      y = {
        x: l * u,
        y: -l * 36,
        rotate: -l * 0.26,
        alpha: 1,
        pivotX: f.pivotX,
        pivotY: f.pivotY,
      },
      p = Go(this.to),
      g = this.to === "dj" ? -104 : -124,
      m = Io(h),
      x = -Math.sin(h * Math.PI) * 42,
      v = {
        x: s < _.carryEnd ? R(g, 0, m) : 0,
        y: s < _.carryEnd ? x : 0,
        rotate: s < _.carryEnd ? R(0.11, 0, m) - Math.sin(h * Math.PI) * 0.04 : 0,
        alpha: s < _.reachEnd ? Qt(s, _.reachEnd - 80, _.reachEnd) : 1,
        pivotX: p.pivotX,
        pivotY: p.pivotY,
      };
    let b = 0;
    s < 190
      ? (b = re(s / 190))
      : s < _.swipeEnd
        ? (b = 1)
        : s < _.swipeEnd + 140 && (b = 1 - re((s - _.swipeEnd) / 140));
    const w = [];
    if (l > 0.03 && l < 0.98) {
      const M = l,
        T = this.from === "desk",
        C = [
          {
            x0: 278,
            y0: 360,
            vx: 250,
            vy: -150,
            g: 260,
            spin: 7.5,
            color: T ? "#f4ede0" : "#c892ff",
          },
          {
            x0: 312,
            y0: 354,
            vx: 300,
            vy: -185,
            g: 290,
            spin: -9,
            color: T ? "#f4b545" : "#8cd4ff",
          },
          {
            x0: 248,
            y0: 372,
            vx: 215,
            vy: -115,
            g: 240,
            spin: 5.5,
            color: T ? "#e6ded0" : "#f08ec0",
          },
        ];
      for (const A of C)
        w.push({
          x: A.x0 + A.vx * M,
          y: A.y0 + A.vy * M + 0.5 * A.g * M * M,
          rotate: A.spin * M,
          alpha: 1,
          kind: T ? "keycap" : "spark",
          color: A.color,
        });
    }
    return {
      from: this.from,
      to: this.to,
      t: a,
      leftEdge: i,
      rightEdge: r,
      showOld: d,
      showNew: c,
      oldProp: y,
      newProp: v,
      leftFold: 0,
      rightFold: b,
      debris: w,
    };
  }
  applyToPose(o, e) {
    const n = e.t,
      s = n * eo;
    let a = 0,
      i = 0,
      r = 0,
      l = 0,
      h = 0,
      d = 0,
      c = 0,
      f = 0,
      u = 2,
      y = 0,
      p = 0,
      g = 0,
      m = {
        x: 204,
        y: 336,
      },
      x = {
        x: 256,
        y: 336,
      };
    const v = (b, w) => ({
      x: 251 + b * 0.25,
      y: 260 + w * 0.25,
    });
    if (s < _.windEnd) {
      const b = re(Qt(s, 0, _.windEnd));
      a = R(0, -20, b);
      i = R(0, 12, b);
      r = R(0, -15, b);
      l = R(0, 10, b);
      h = R(0, -12, b);
      d = R(0, -0.16, b);
      c = R(0, 0.12, b);
      f = R(0, -5, b);
      u = R(2, 6, b);
      y = R(0, 0.5, b);
      p = R(0, 0.5, b);
      m = {
        x: R(204, 134, b),
        y: R(336, 320, b),
      };
      const w = v(a, i);
      x = {
        x: R(256, w.x, b),
        y: R(336, w.y, b),
      };
    } else if (s < _.swipeEnd) {
      const b = Qt(s, _.windEnd, _.swipeEnd),
        w = re(Vo(b * 1.45));
      a = R(-20, 22, w);
      i = R(12, 16, w);
      r = R(-15, 18, w);
      l = R(10, 12, w);
      h = R(-12, 14, w);
      d = R(-0.16, 0.2, w);
      c = R(0.12, 0.14, w);
      f = R(-5, 9, w);
      u = 5;
      y = 0.55 * (1 - b * 0.45);
      p = 0.55 * (1 - b * 0.45);
      m = {
        x: R(134, 282, w),
        y: 334 - Math.sin(w * Math.PI) * 20 - w * 8,
      };
      x = v(a, i);
    } else if (s < _.pauseEnd) {
      const b = re(Qt(s, _.swipeEnd, _.pauseEnd));
      a = R(22, 0, b);
      i = R(16, 0, b);
      r = R(18, 0, b);
      l = R(12, 0, b);
      h = R(14, 0, b);
      d = R(0.2, 0, b);
      c = R(0.14, 0.02, b);
      f = R(9, 0, b);
      u = R(5, 2, b);
      g = Math.sin(b * Math.PI) * 0.85;
      m = {
        x: R(282, 206, b),
        y: R(326, 332, b),
      };
      const w = v(22, 16);
      x = {
        x: R(w.x, 254, b),
        y: R(w.y, 332, b),
      };
    } else {
      const b = Go(e.to),
        w = {
          ...e.newProp,
          x: e.to === "dj" ? -104 : -124,
          y: 0,
          rotate: 0.11,
        },
        M = Ke(b.lx, b.gy, w),
        T = Ke(b.rx, b.gy, w),
        C = Ke(b.lx, b.gy, e.newProp),
        A = Ke(b.rx, b.gy, e.newProp);
      if (s < _.reachEnd) {
        const L = Io(Qt(s, _.pauseEnd, _.reachEnd));
        a = R(0, -44, L);
        i = R(0, 34, L);
        r = R(0, -36, L);
        l = R(0, 28, L);
        h = R(0, -22, L);
        d = R(0, -0.24, L);
        c = R(0.02, 0.24, L);
        f = R(0, -10, L);
        u = R(2, 8, L);
        m = {
          x: R(206, M.x, L),
          y: R(332, M.y, L),
        };
        x = {
          x: R(254, T.x, L),
          y: R(332, T.y, L),
        };
      } else if (s < _.carryEnd) {
        const L = Qt(s, _.reachEnd, _.carryEnd),
          k = Io(L),
          z = Math.sin(L * Math.PI);
        a = R(-44, 0, k);
        i = R(34, 0, k) - z * 12;
        r = R(-36, 0, k);
        l = R(28, 0, k) - z * 10;
        h = R(-22, 0, k);
        d = R(-0.24, 0, k);
        c = R(0.24, 0.04, k) - z * 0.08;
        f = R(-10, 0, k);
        u = R(8, 3, k);
        m = C;
        x = A;
      } else {
        const L = Qt(s, _.carryEnd, _.end),
          k = re(L),
          z = Math.sin(L * Math.PI) * 8,
          I =
            e.to === "dj"
              ? {
                  x: 152,
                  y: 334,
                }
              : {
                  x: 209,
                  y: 322,
                },
          P =
            e.to === "dj"
              ? {
                  x: 310,
                  y: 334,
                }
              : {
                  x: 250,
                  y: 323,
                };
        a = 0;
        i = 0;
        r = 0;
        l = 0;
        h = 0;
        d = 0;
        c = R(0.04, 0.02, k);
        f = 0;
        u = R(3, 2, k);
        m = {
          x: R(C.x, I.x, k),
          y: R(C.y, I.y, k) - z,
        };
        x = {
          x: R(A.x, P.x, k),
          y: R(A.y, P.y, k) - z,
        };
      }
    }
    o.trunk = {
      x: a,
      y: i,
    };
    o.headLean = {
      x: r,
      y: l,
    };
    o.turn = h;
    o.headYaw = d;
    o.headPitch = c;
    o.gaze = {
      x: f,
      y: u,
    };
    o.earLeft = y;
    o.earRight = p;
    o.closed = g;
    o.sleeping = false;
    o.keyboardReady = 0;
    o.mouseReach = 0;
    o.active = true;
    o.smoothFrame = true;
    o.capsAlpha = 0;
    o.bubbles.length = 0;
    o.left.x = m.x;
    o.left.y = m.y;
    o.left.vx = 0;
    o.left.vy = 0;
    o.right.x = x.x;
    o.right.y = x.y;
    o.right.vx = 0;
    o.right.vy = 0;
    o.tail = Math.sin(n * Math.PI * 3.5) * 16;
    o.tailTip = Math.cos(n * Math.PI * 3.5) * 12;
  }
}
function Be(t, o, e, n, s, a) {
  const i = Math.max(0, Math.min(a, Math.abs(n) / 2, Math.abs(s) / 2));
  t.moveTo(o + i, e);
  t.lineTo(o + n - i, e);
  t.arcTo(o + n, e, o + n, e + i, i);
  t.lineTo(o + n, e + s - i);
  t.arcTo(o + n, e + s, o + n - i, e + s, i);
  t.lineTo(o + i, e + s);
  t.arcTo(o, e + s, o, e + s - i, i);
  t.lineTo(o, e + i);
  t.arcTo(o, e, o + i, e, i);
  t.closePath();
}
function Bt(t, o) {
  const e = new Path2D(),
    n = (a, i) => ({
      x: (a.x + i.x) / 2,
      y: (a.y + i.y) / 2,
    }),
    s = n(t[t.length - 1], t[0]);
  e.moveTo(s.x, s.y);
  for (let a = 0; a < t.length; a++) {
    const i = t[a],
      r = n(i, t[(a + 1) % t.length]);
    e.arcTo(i.x, i.y, r.x, r.y, o);
    e.lineTo(r.x, r.y);
  }
  e.closePath();
  return e;
}
function zt(t, o, e) {
  t.fillStyle = e;
  t.fill(o);
}
function ya(t, o, e, n, s, a, i) {
  const r = xe(t, o, e, n, a),
    l = xe(t, o, e, n, s);
  return {
    edge: Bt([r[0], r[1], r[2], l[2], l[3], r[3]], i),
    top: Bt(r, i),
  };
}
function os(t, o) {
  const e = gn - (o ? 1.9 : 0),
    n = 1.15,
    s = Math.min(1.05, t.height * 0.12),
    a = xe(t.x, t.y, t.width, t.height, ro),
    i = xe(t.x + n, t.y + s, t.width - 2 * n, t.height - 2 * s, e),
    r = t.x + t.width / 2,
    l = t.y + t.height / 2,
    h = $t(r, l, e),
    d = $t(r + 1, l, e),
    c = $t(r, l + 1, e),
    f = {
      skirt: Bt([i[0], i[1], a[1], a[2], a[3], a[0]], 0.75),
      front: Bt([i[3], i[2], a[2], a[3]], 0.55),
      top: Bt(i, 0.85),
      center: h,
      xx: h.x - d.x,
      xy: h.y - d.y,
      yx: h.x - c.x,
      yy: h.y - c.y,
    };
  if (t.extension) {
    const { width: u, height: y } = t.extension,
      p = (x, v) => {
        const b = t.x + x,
          w = t.x + t.width - x,
          M = t.x + u - x,
          T = t.y + x,
          C = t.y + t.height + 1 + x,
          A = t.y + t.height + y - x;
        return [
          [b, T],
          [w, T],
          [w, C],
          [M, C],
          [M, A],
          [b, A],
        ].map(([L, k]) => $t(L, k, v));
      },
      g = p(1, e),
      m = p(0, ro);
    f.skirt = Bt(m, 0.75);
    f.front = Bt([g[5], g[4], m[4], m[5]], 0.55);
    f.top = Bt(g, 0.85);
  }
  return f;
}
function ga(t, o, e) {
  const n = ht,
    s = e ? n.x + Ds - lo - ho : n.x,
    a = e ? n.width + lo + ho : n.width;
  return {
    board: ya(s, n.y, a, n.height, 0, ro, 3.1),
    plate: Bt(xe(s + 5, n.y + 5, a - 10, n.height - 10, ro), 2),
    caps: [...Hi(t, o, e)]
      .sort((i, r) => i.y - r.y)
      .map((i) => ({
        key: i,
        up: os(i, false),
        down: os(i, true),
      })),
  };
}
const ns = new Map();
function drawKeyboard(t, o, e, n) {
  const s = ao(e.keyboardLayout, o.layout),
    a = o.platform ?? io(),
    i = !!e.showNumpad,
    r = `${s}:${a}:${i ? 1 : 0}`;
  let l = ns.get(r);
  l || ((l = ga(s, a, i)), ns.set(r, l));
  const { board: h, plate: d, caps: c } = l,
    f = e.streamBackground === "green";
  zt(t, h.edge, "#232226");
  zt(t, h.top, "#39373b");
  zt(t, d, "#aba69d");
  for (const { key: u, up: y, down: p } of c) {
    const g =
        !o.privacy &&
        !o.paused &&
        (o.pressed.has(u.code) || n - (o.flashes.get(u.code) ?? 0) < 135),
      m = g ? p : y,
      x = u.code === "Escape" || u.code === "Enter" || u.code === "NumpadEnter";
    zt(t, m.skirt, g ? (f ? "#d8a358" : "#b6c36b") : x ? "#d8a358" : "#d3cdbf");
    zt(t, m.front, g ? (f ? "#b88948" : "#98a454") : x ? "#b88948" : "#b7b0a4");
    zt(t, m.top, g ? (f ? "#ffe08a" : "#d8ea82") : x ? "#f6bf60" : "#faf8f1");
    if (e.showKeyLabels) {
      const v = Oi(u.code, s, a, i);
      if (v) {
        t.save();
        t.transform(m.xx, m.xy, m.yx, m.yy, m.center.x, m.center.y);
        e.mirrorMode && t.scale(1, -1);
        t.fillStyle = "#5c5752";
        t.textAlign = "center";
        t.textBaseline = "middle";
        const b = u.height < 6 ? 3.8 : v.length >= 3 && u.width < 18 ? 4.4 : 5.4;
        t.font = `${b}px -apple-system, "Segoe UI", sans-serif`;
        t.fillText(v, 0, 0);
        t.restore();
      }
    }
  }
}
function drawMouse(t, o, e, n = false) {
  const s = $i({
      x: o.mouse.x,
      y: o.mouse.y + 7,
    }),
    a = (v, b, w = 0) => $t(s.x + v, s.y + b, w),
    i = (v, b, w, M) => v.bezierCurveTo(b.x, b.y, w.x, w.y, M.x, M.y),
    r = new Path2D(),
    l = a(0, -23, 10),
    h = a(0, 27, 3);
  r.moveTo(l.x, l.y);
  i(r, a(12, -23, 11), a(21, -14, 11), a(21, -1, 8));
  i(r, a(21, 6, 7), a(19, 13, 5), a(17, 17, 4));
  i(r, a(14, 24, 3), a(7, 27, 3), h);
  i(r, a(-7, 27, 3), a(-14, 24, 3), a(-17, 17, 4));
  i(r, a(-19, 13, 5), a(-21, 6, 7), a(-21, -1, 8));
  i(r, a(-21, -14, 11), a(-12, -23, 11), l);
  r.closePath();
  t.save();
  t.translate(0, 2.7);
  zt(t, r, "#a69e96");
  t.lineWidth = 1.1;
  t.strokeStyle = "#625d5b";
  t.stroke(r);
  t.restore();
  const d = a(-8, -12, 12),
    c = t.createRadialGradient(d.x, d.y, 1, d.x, d.y, h.y - l.y);
  c.addColorStop(0, "#fffdf6");
  c.addColorStop(0.55, "#f5f1e8");
  c.addColorStop(1, "#dad4ca");
  t.fillStyle = c;
  t.fill(r);
  const f = (v) => o.buttons.has(v) || e - (o.flashes.get(v) ?? 0) < 135,
    u = n ? "#ffe08a" : "#d8e58e",
    y = a(0, 0, 10);
  t.save();
  t.clip(r);
  for (const [v, b] of [
    ["MouseLeft", 1],
    ["MouseRight", -1],
  ]) {
    const w = new Path2D();
    w.moveTo(y.x, y.y);
    i(w, a(b * 6, 0, 10), a(b * 13, 3, 8), a(b * 24, 4, 6));
    const M = new Path2D(w),
      T = a(b * 26, 32),
      C = a(0, 32);
    M.lineTo(T.x, T.y);
    M.lineTo(C.x, C.y);
    M.lineTo(h.x, h.y);
    i(M, a(0, 20, 5), a(0, 8, 10), y);
    M.closePath();
    zt(t, M, f(v) ? u : "rgba(255,253,247,0.38)");
    t.strokeStyle = "#cec7bb";
    t.lineWidth = 0.8;
    t.stroke(w);
  }
  const p = new Path2D();
  p.moveTo(y.x, y.y);
  i(p, a(0, 8, 10), a(0, 20, 5), h);
  t.strokeStyle = "#b6aea3";
  t.lineWidth = 1.05;
  t.stroke(p);
  for (const [v, b, w] of [
    ["MouseForward", 1, 7],
    ["MouseBack", -7, -1],
  ]) {
    const M = new Path2D(),
      T = a(16.6, b, 7.6),
      C = a(20.4, b, 7.4),
      A = a(20.4, w, 6.8),
      L = a(16.6, w, 7);
    M.moveTo(T.x, T.y);
    M.lineTo(C.x, C.y);
    M.lineTo(A.x, A.y);
    M.lineTo(L.x, L.y);
    M.closePath();
    zt(t, M, f(v) ? u : "#e9e3d8");
    t.strokeStyle = "#b6aea3";
    t.lineWidth = 0.7;
    t.stroke(M);
  }
  const g = a(0, 15, 7.5),
    m = a(0, 18, 6.5),
    x = a(1, 15, 7.5).x - g.x;
  t.translate(g.x, g.y);
  t.rotate(Math.atan2(g.x - m.x, m.y - g.y));
  t.scale(x, x);
  t.beginPath();
  Be(t, -3, -5.2, 6, 10.4, 3);
  t.fillStyle = "#756b60";
  t.fill();
  t.beginPath();
  Be(t, -2.05, -4.45, 4.1, 8.4, 2.05);
  t.fillStyle = ["MouseMiddle", "WheelUp", "WheelDown"].some(f) ? "#b58a3d" : "#e0b56b";
  t.fill();
  t.beginPath();
  t.moveTo(-1.2, -0.7);
  t.lineTo(1.2, -0.7);
  t.strokeStyle = "#a17e4f";
  t.lineWidth = 0.8;
  t.stroke();
  t.restore();
  t.strokeStyle = "#7d766e";
  t.lineWidth = 0.95;
  t.stroke(r);
}
export {
  __vite__mapDeps,
  $n,
  Uo,
  xn,
  Dt,
  Gs,
  xt,
  ce,
  ua,
  Be,
  PoseController,
  DjController,
  DeskTransition,
  projectHead,
  headRoll,
  torsoWeight,
  headOffset,
  shoulderPosition,
  drawKeyboard,
  drawMouse,
  drawDecks,
  drawNotes,
};
