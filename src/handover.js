// 换班时间轴、行走姿势、落座与离场。
import { S as W, D as Ws } from "./event.js";
import { xt, ce, PoseController, shoulderPosition } from "./motion.js";
import {
  wn,
  qs,
  Qa,
  $s,
  Ot,
  Os,
  Mn,
  co,
  Js,
  Sn,
  js,
  oi,
  Cn,
  ii,
  kt,
  Ja,
  drawLihuaCoat,
  drawCalicoCoat,
  drawBlueWhiteCoat,
  drawTabbyCoat,
  drawTuxedoCoat,
  drawBengalCoat,
  drawRagdollCoat,
  drawRagdollCollar,
} from "./patterns.js";
import { silverBody, silverLeg, silverRings } from "./silver.js";
import { drawDevonCoat } from "./devon.js";
import { getCoat } from "./breeds.js";
import {
  hindLegs,
  drawLegMarking,
  bodyBasePoints,
  splitCubic,
  drawBody,
  drawChest,
  drawHead,
  paintLimb,
  limbOutline,
} from "./cat.js";
const handoverTimes = {
  approachEnd: 1550,
  braceEnd: 2420,
  duelEnd: 5420,
  turnEnd: 6e3,
  exitEnd: 7920,
  watchEnd: 8150,
  walkEnd: 9250,
  sitEnd: 10200,
  end: 10580,
};
function B(t, o, e) {
  return t + (o - t) * e;
}
function rt(t) {
  return t * t * (3 - 2 * t);
}
function nt(t, o, e) {
  return Math.max(0, Math.min(1, (t - o) / (e - o)));
}
function handoverFrame(fromBreed, toBreed, elapsed, scale) {
  const s = handoverTimes,
    a = rt(nt(elapsed, 0, s.approachEnd)),
    i = rt(nt(elapsed, s.approachEnd, s.braceEnd)),
    r = rt(nt(elapsed, s.approachEnd + 190, s.braceEnd)),
    l = rt(nt(elapsed, s.duelEnd + 40, s.duelEnd + 365)),
    h = rt(nt(elapsed, s.duelEnd + 140, s.turnEnd)),
    d = nt(elapsed, s.turnEnd, s.exitEnd),
    c = rt(nt(elapsed, s.duelEnd + 100, s.duelEnd + 680)),
    f = rt(nt(elapsed, s.watchEnd, s.walkEnd)),
    u = rt(nt(elapsed, s.walkEnd + 280, s.sitEnd)),
    y = Math.max(
      -52,
      ce(
        {
          x: 4,
          y: 0,
        },
        scale,
      ).x,
    ),
    p = Math.min(
      518,
      ce(
        {
          x: W.width - 6,
          y: 0,
        },
        scale,
      ).x,
    ),
    g = y - 140,
    m = rt(nt(elapsed, s.walkEnd - 80, s.walkEnd + 420)),
    x = Math.max(
      0,
      ce(
        {
          x: 5,
          y: 0,
        },
        scale,
      ).x - 4,
    ),
    v = B(B(B(g, 54, a), 115 + x, i), 231, f),
    b = nt(elapsed, s.braceEnd, s.duelEnd),
    w = 1.55 * rt(nt(b, 0, 0.16)) + 0.3 * Math.sin(b * Math.PI * 4),
    M = Math.sin(Math.PI * a) + 0.5 * Math.sin(Math.PI * i) + Math.sin(Math.PI * f),
    T = {
      breed: toBreed,
      x: v,
      y: B(324, 330, f),
      settlingAtKeys: m > 0,
      stand: 1 - u,
      heading: 1 - m,
      look: (0.53 + r * 0.12 + c * 0.09 - f * 0.21) * (1 - m) * (1 - u),
      pitch: -0.035 * c * (1 - f),
      tension: r * (1 - c),
      lean: w * r * (1 - c),
      stride: M,
      step: ((v - g) / 86) * 2 * Math.PI,
      crouch: rt(nt(elapsed, s.walkEnd + 130, s.walkEnd + 350)) * (1 - u),
      working: rt(nt(elapsed, s.sitEnd, s.end)),
    },
    C = 344 + x,
    A = d < 0.16 ? (d * d) / 0.32 : d - 0.08,
    L = ((p + 136 - C) * A) / 0.92,
    k = {
      breed: fromBreed,
      x: B(231, C, i) + L,
      y: B(330, 324, i),
      stand: i,
      turningToExit: h > 0 && h < 1,
      heading: B(-1, 1, h),
      look: B(-0.53 - 0.12 * r, 0.6, l) * rt(nt(elapsed, 470, s.approachEnd)),
      pitch: 0,
      tension: r * (1 - l),
      lean: w * r * (1 - l),
      stride: 0.75 * Math.sin(Math.PI * i) + 0.38 * Math.sin(Math.PI * h) + rt(nt(d, 0, 0.16)),
      step: i * Math.PI * 2.5 + h * Math.PI + (L / 118) * 2 * Math.PI,
      crouch: Math.sin(Math.PI * i) + 0.22 * Math.sin(Math.PI * h),
      working: 1 - rt(nt(elapsed, 540, s.approachEnd)),
    };
  return {
    resident: elapsed < s.exitEnd ? k : null,
    visitor: T,
    leftEdge: y,
    rightEdge: p,
  };
}
class Handover {
  get playing() {
    return this.play !== void 0;
  }
  get duelStart() {
    return this.play ? this.play.start + handoverTimes.braceEnd : null;
  }
  select(o, e, n) {
    const s = this.chosen;
    this.chosen = o;
    n
      ? s &&
        s !== o &&
        !this.play &&
        (this.play = {
          from: s,
          to: o,
          start: e,
        })
      : (this.play = void 0);
  }
  frame(o, e) {
    const n = this.play;
    return n
      ? o - n.start < handoverTimes.end
        ? handoverFrame(n.from, n.to, o - n.start, e)
        : ((this.play = void 0),
          this.chosen && this.chosen !== n.to
            ? ((this.play = {
                from: n.to,
                to: this.chosen,
                start: o,
              }),
              handoverFrame(n.to, this.chosen, 0, e))
            : null)
      : null;
  }
}
const ne = new PoseController(Ws).pose;
function blendSeatedPose(t, o) {
  const e = t.working;
  if (e === 1) return o;
  const n = (s, a) => ({
    x: B(s.x, a.x, e),
    y: B(s.y, a.y, e),
  });
  return {
    ...o,
    headYaw: B(t.look, o.headYaw, e),
    headPitch: B(t.pitch, o.headPitch, e),
    gaze: n(
      {
        x: t.look * 9,
        y: t.pitch * 12,
      },
      o.gaze,
    ),
    turn: o.turn * e,
    headLean: n(ne.headLean, o.headLean),
    trunk: n(ne.trunk, o.trunk),
    left: {
      ...o.left,
      ...n(xt.left, o.left),
    },
    right: {
      ...o.right,
      ...n(xt.right, o.right),
    },
    closed: o.closed * e,
    breath: o.breath * e,
    tail: o.tail * e,
    tailTip: o.tailTip * e,
    earLeft: o.earLeft * e,
    earRight: o.earRight * e,
    keyboardReady: o.keyboardReady * e,
    mouseReach: o.mouseReach * e,
  };
}
function Je(t, o, e) {
  const n = t.step + (e ? 0 : Math.PI) + (o ? 0 : Math.PI);
  return {
    x: t.stride * 24 * Math.sin(n),
    y: -t.stride * 19 * Math.max(0, Math.cos(n)),
  };
}
function walkingPose(actor, coat) {
  const e = actor.stand,
    n = -2.4 * actor.stride * Math.sin(actor.step) ** 2,
    s = 12 * actor.crouch + n,
    a = e * actor.heading * (69 + actor.lean),
    i = B(-147, -111, actor.tension),
    r = actor.settlingAtKeys ? -211 : -134,
    l = B(-204, B(r, i, Math.abs(actor.heading)), e) + s,
    h = e * Math.min(1, Math.abs(actor.look) / 0.49),
    d = coat ?? getCoat(actor.breed),
    c = !!(
      d.tabby ||
      d.tuxedo ||
      d.ragdoll ||
      d.bengal ||
      d.lihua ||
      d.silver || d.devon ||
      d.calico ||
      d.bluewhite ||
      d.farFur
    ),
    f = actor.settlingAtKeys || actor.turningToExit || (e < 1 && c),
    u = !actor.settlingAtKeys && !actor.turningToExit && actor.heading < 0,
    y = 0.08 * actor.tension + 0.56 * actor.pitch;
  return {
    bob: s,
    headX: a,
    headY: l,
    profile: h,
    nod: y,
    landingArms: f ? (u ? mr : xr).map((p) => wr(actor, p)) : void 0,
    landingBelly: f ? vr(actor) : void 0,
    fore: Je(actor, true, true),
    hind: Je(actor, false, true),
    farFore: Je(actor, true, false),
    farHind: Je(actor, false, false),
  };
}
const yo = {
    seated: [
      [40, -182],
      [34, -207, -34, -193, -43, -166],
      [-52, -139, -61, -115, -68, -76],
      [-72, -57, -70, -36, -56, -16],
      [-61, -11, -60, -4, -55, -1],
      [-52, 3, -47, 3, -43, 0],
      [-40, 0, -37, -3, -37, -8],
      [-36, -8, -34, -7, -33, -7],
      [-32, -7, -30, -7, -29, -8],
      [-29, -8, -29, -8, -29, -7],
      [-29, -1, -25, 3, -19, 3],
      [-13, 3, -9, 0, -9, -7],
      [26, -15, 73, -62, 63, -101],
      [54, -127, 46, -157, 40, -182],
    ],
    walking: [
      [51, -159],
      [21, -143, -1, -170, -39, -161],
      [-69, -156, -84, -128, -83, -100],
      [-82, -71, -92, -54, -90, -18],
      [-91, -12, -95, -2, -85, 0],
      [-80, 1, -73, 1, -68, 0],
      [-62, -1, -63, -11, -69, -15],
      [-69, -34, -48, -50, -29, -67],
      [-12, -62, 6, -61, 19, -64],
      [16, -46, 22, -28, 25, -13],
      [21, 0, 29, 2, 40, 1],
      [50, 2, 55, -7, 46, -15],
      [48, -34, 65, -65, 75, -84],
      [106, -96, 89, -139, 51, -159],
    ],
    braced: [
      [55, -148],
      [27, -182, 6, -197, -22, -190],
      [-57, -189, -82, -160, -90, -120],
      [-94, -95, -90, -59, -96, -16],
      [-99, -11, -101, -2, -91, 0],
      [-84, 1, -78, 1, -73, 0],
      [-66, -2, -69, -13, -76, -16],
      [-74, -36, -56, -54, -37, -69],
      [-18, -68, 0, -63, 14, -60],
      [22, -43, 32, -25, 36, -14],
      [34, -2, 42, 2, 52, 0],
      [64, 2, 70, -10, 58, -17],
      [53, -32, 44, -51, 46, -67],
      [100, -49, 96, -115, 55, -148],
    ],
  },
  Cs = {
    walking: [
      [45, -154],
      [16, -152, -14, -166, -45, -162],
      [-74, -156, -90, -127, -89, -98],
      [-88, -69, -96, -50, -93, -18],
      [-94, -12, -98, -2, -88, 0],
      [-82, 1, -75, 1, -70, 0],
      [-64, -1, -65, -11, -72, -15],
      [-69, -34, -50, -50, -31, -66],
      [-14, -61, 4, -60, 19, -64],
      [18, -46, 22, -28, 24, -13],
      [20, 0, 28, 2, 39, 1],
      [49, 2, 53, -7, 45, -15],
      [47, -32, 58, -54, 67, -73],
      [75, -94, 71, -134, 45, -154],
    ],
    braced: [
      [52, -146],
      [24, -178, 2, -193, -28, -188],
      [-62, -186, -88, -158, -94, -118],
      [-97, -92, -94, -56, -99, -16],
      [-102, -11, -104, -2, -94, 0],
      [-87, 1, -80, 1, -75, 0],
      [-68, -2, -71, -13, -78, -16],
      [-74, -36, -56, -54, -37, -69],
      [-18, -68, 0, -63, 14, -60],
      [22, -43, 30, -25, 34, -14],
      [32, -2, 40, 2, 50, 0],
      [62, 2, 68, -10, 56, -17],
      [52, -31, 46, -49, 50, -65],
      [94, -52, 90, -114, 52, -146],
    ],
  },
  fr = [
    [26, -135],
    [9, -148, -9, -146, -28, -136],
    [-47, -126, -57, -90, -52, -61],
    [-50, -44, -45, -23, -44, -13],
    [-48, -6, -46, 0, -39, 1],
    [-34, 2, -29, 2, -24, 0],
    [-17, -3, -19, -10, -24, -13],
    [-25, -25, -27, -33, -25, -39],
    [-23, -43, -17, -46, -19, -51],
    [-21, -37, -23, -20, -25, -13],
    [-29, -5, -27, 1, -18, 1],
    [-11, 2, -6, 0, -7, -10],
    [16, -18, 44, -58, 46, -83],
    [45, -108, 41, -124, 26, -135],
  ],
  ur = [
    [-67, -156, -64, -142, -64, -122],
    [-62, -91, -59, -48, -59, -15],
    [-62, -10, -62, -1, -55, 0],
    [-50, 1, -42, 1, -38, 0],
    [-32, -2, -34, -12, -40, -15],
    [-41, -47, -39, -88, -34, -119],
  ],
  cr = [
    [22, -116, 25, -110, 26, -101],
    [30, -79, 34, -30, 34, -9],
    [32, -3, 35, 2, 41, 2],
    [48, 3, 54, 1, 55, -4],
    [56, -9, 55, -13, 53, -15],
    [68, -36, 73, -70, 63, -101],
  ],
  pr = [
    [20, -117, 20, -119, 19, -119],
    [15, -84, 9, -36, 9, -7],
    [9, -1, 13, 3, 19, 3],
    [25, 3, 29, 0, 29, -7],
    [29, -39, 46, -85, 49, -119],
  ],
  So = ([t, o]) => [t - 231, o - 330];
function bi(t) {
  return [0, 3, 6].map((o) => t.slice(o, o + 3).flatMap(So));
}
const yr = [
    [40, -182],
    [28, -200, -36, -208, -41, -182],
    [-46, -147, -62, -114, -68, -76],
    [-73, -53, -70, -28, ...So(hindLegs.left.start)],
    ...bi(hindLegs.left.curves),
  ],
  hn = [73, -35, 73, -70, 63, -101],
  gr = [57, -121, 46, -154, 40, -182],
  br = [
    [28, -89, 28, -82, 26, -76],
    [31, -56, 35, -24, ...So(hindLegs.right.start)],
    ...bi(hindLegs.right.curves),
    [57, -31, 56, -56, 48, -77],
  ];
function jt(t, o, e, n = false) {
  const s = t.stand,
    a = n ? 12 * Math.max(0, 1 - (o / 37) ** 2) : 0;
  if (t.turningToExit) {
    const l = n ? 32 * Math.max(0, 1 - (o / 45) ** 2) : 0;
    return [o * 0.9, e * 0.67 - l];
  }
  const i = Math.max(0, Math.min(1, (-e - 16) / 60)),
    r = Math.min(1, Math.max(0, (Math.abs(o) - 30) / 30)) * Math.max(0, 1 - Math.abs(e + 65) / 65);
  return [
    o * (1 - 0.09 * s * i),
    e + s * (Math.max(0, Math.min(1, (-e - 16) / 166)) * (12 * t.crouch - 7) - 15 * r * i - a),
  ];
}
function te([t, o]) {
  return {
    x: t,
    y: o,
  };
}
function vr(t) {
  const o = bodyBasePoints((e, n, s) => jt(t, e - 231, n - 330, s));
  return splitCubic(...o);
}
const xr = ["left", "right"].map((t) => {
    const o = shoulderPosition(ne, t),
      e = xt[t],
      n = [o.x - 231, o.y - 330],
      s = [e.x - 231, e.y - 330],
      a = [(n[0] + s[0]) / 2 + (t === "left" ? -4 : 4), (n[1] + s[1]) / 2 + 9],
      i = limbOutline(te(n), te(a), te(s)).contour[6];
    return {
      start: n,
      control: a,
      end: s,
      toe: i,
    };
  }),
  mr = ["right", "left"].map((t) => {
    const o = shoulderPosition(ne, t),
      e = xt[t],
      n = [231 - o.x, o.y - 330],
      s = [231 - e.x, e.y - 330],
      a = [(n[0] + s[0]) / 2 + (t === "right" ? -4 : 4), (n[1] + s[1]) / 2 + 9],
      i = limbOutline(te(n), te(a), te(s)).contour[6];
    return {
      start: n,
      control: a,
      end: s,
      toe: i,
    };
  });
function To(t) {
  return t.settlingAtKeys ? Math.abs(t.heading) : t.stand * Math.abs(t.heading);
}
function wr(t, o) {
  const e = (i) => te(jt(t, ...i)),
    n = limbOutline(e(o.start), e(o.control), e(o.end)),
    s = o.toe[0] - n.contour[6][0],
    a = o.toe[1] - n.contour[6][1];
  for (const i of n.contour) {
    i[0] += s;
    i[1] += a;
  }
  return n;
}
function dn(t, o, e, n, s = false) {
  const a = getCoat(t.breed).ragdoll,
    i = (a ? Cs.walking : yo.walking)[e],
    r = (a ? Cs.braced : yo.braced)[e],
    l = s && e >= 2 && e <= 7,
    h = l ? ur[e - 2] : r;
  let d = B(i[n], h[n], t.tension),
    c = B(i[n + 1], h[n + 1], t.tension);
  const f = c,
    u = e >= 8,
    y = s ? (u ? o.farFore : o.farHind) : u ? o.fore : o.hind,
    p = Math.max(0, Math.min(1, (f + (a ? 68 : 82)) / (a ? 55 : 69)));
  d += y.x * p;
  c += y.y * p;
  s &&
    ((d += (u ? (a ? 12 : 17) : a ? 32 : 35) * (0.2 + 0.8 * p) * (l ? 1 - t.tension : 1)),
    (c -= 8 * p));
  c += (1 - p) * o.bob;
  return {
    x: d,
    y: c,
    alongLeg: p,
  };
}
function H(t, o, e, n, s = false, a = false) {
  const i = t.stand,
    r = o.landingArms ? To(t) : Math.abs(t.heading),
    l = yo.seated[e],
    h = fr[e],
    { x: d, y: c, alongLeg: f } = dn(t, o, e, n, s),
    u = e >= 8;
  if (o.landingArms) {
    const x = u && (s || a || (e >= 9 && e <= 11));
    let v;
    if (x) {
      const b = e === 8 ? 0 : 1 + (e - 9) * 3 + n / 2;
      v = o.landingArms[s ? 1 : 0].contour[b];
    } else if (!s && (e === 7 || e === 8)) v = o.landingBelly[(e - 7) * 3 + n / 2];
    else {
      const b = s ? br[e - 2] : e === 12 ? hn : e === 13 ? gr : yr[e];
      v = jt(t, b[n], b[n + 1]);
      if (!s && (e === 13 || (e === 12 && n === 4))) return [B(v[0], d, r * r), B(v[1], c, r)];
    }
    return [B(v[0], d, r), B(v[1], c, r)];
  }
  let y = l[n],
    p = l[n + 1],
    g = h[n],
    m = h[n + 1];
  if (s && !u) {
    const x = cr[e - 2];
    y = x[n];
    p = x[n + 1];
    g += 64 + 16 * f;
    m -= 6 * f;
  } else if (u && (s || a)) {
    const x = pr[e - 8];
    p = x[n + 1];
    const v = Math.max(0, Math.min(1, (-p - 16) / 100));
    y = x[n] - (s ? 0 : 38 + 26 * v);
    g += y - l[n];
    m += p - l[n + 1];
    s && (m -= 4 * f);
  }
  return [B(y, B(g, d, r), i), B(p, B(m + (1 - f) * o.bob, c, r), i)];
}
function De(t, o, e = false) {
  return {
    fore: H(t, o, 10, 4, e),
    hind: H(t, o, 5, 4, e),
  };
}
function Rn(t, o, e, n, s, a, i) {
  if (o === 1)
    kt(t, e, n, s, a, {
      tStart: 0.46,
      tEnd: 0.82,
      flowDir: 1,
      amount: i,
      tips: [
        {
          out: 2.6,
          sweep: 4,
          span: 0.52,
        },
        {
          out: 3.1,
          sweep: 4.6,
          span: 0.48,
        },
      ],
    });
  else if (o === 2)
    kt(t, e, n, s, a, {
      tStart: 0.28,
      tEnd: 0.78,
      flowDir: 1,
      tips: [
        {
          out: 3.3,
          sweep: 4.7,
          span: 0.52,
        },
        {
          out: 3.7,
          sweep: 5.1,
          span: 0.48,
        },
      ],
    });
  else if (o === 3)
    kt(t, e, n, s, a, {
      tStart: 0.14,
      tEnd: 0.52,
      flowDir: 1,
      tips: [
        {
          out: 3,
          sweep: 4.2,
          span: 0.55,
        },
        {
          out: 2.4,
          sweep: 3.4,
          span: 0.45,
        },
      ],
    });
  else if (o === 8) {
    const r = Math.max(0, (i - 0.35) / 0.65);
    kt(t, e, n, s, a, {
      tStart: 0.26,
      tEnd: 0.74,
      flowDir: -1,
      amount: r,
      tips: [
        {
          out: 2.6,
          sweep: 3.9,
          span: 0.52,
        },
        {
          out: 3,
          sweep: 4.4,
          span: 0.48,
        },
      ],
    });
  } else t.bezierCurveTo(...n, ...s, ...a);
}
function Ps(t, o, e = false, n = false) {
  const s = new Path2D(),
    a = t.stand * Math.abs(t.heading);
  let i = H(t, o, 0, 0);
  s.moveTo(...i);
  for (let r = 1; r < yo.seated.length; r++) {
    if (e && r === 3) {
      const c = H(t, o, 2, 4),
        f = H(t, o, 7, 4);
      s.quadraticCurveTo(c[0], f[1], ...f);
      i = f;
      r = 7;
      continue;
    }
    if (e && r === 9) {
      const c = H(t, o, 8, 4),
        f = H(t, o, 12, 4),
        u = 18 * t.stand * Math.abs(t.heading);
      s.bezierCurveTo(c[0], c[1] - u, f[0], f[1] - u, ...f);
      i = f;
      r = 12;
      continue;
    }
    const l = H(t, o, r, 0),
      h = H(t, o, r, 2),
      d = H(t, o, r, 4);
    n ? Rn(s, r, i, l, h, d, a) : s.bezierCurveTo(...l, ...h, ...d);
    i = d;
  }
  s.closePath();
  return s;
}
function fn(t, o) {
  const e = t.heading < 0 && !t.settlingAtKeys ? (t.turningToExit ? Math.abs(t.heading) : 1) : 0;
  return o ? 1 - e : e;
}
function go(t, o, e, n, s, a = false, i = 1, r = s) {
  if (o.silver) return silverLeg(t, o, [0, n - 75], [0, n], s);
  if (o.lihua) return wn(t, [0, n - 66], [0, n], s ? i : 0, 0, a);
  if (o.bengal) return Cn(t, [0, n - 66], [0, n], s ? i : 0);
  if (o.tabby) return Mn(t, [0, n - 66], [0, n], s, s ? 1 : 0);
  if (o.tuxedo) {
    const h = s ? Math.max(0, (i - 0.68) / 0.32) : 0;
    return Sn(t, [0, n - 66], [0, n], r, h, false, a, i);
  }
  const l = t.createLinearGradient(0, e, 0, Math.max(e + 1, n));
  o.point
    ? (l.addColorStop(0, s ? "#b49a81" : o.fur),
      l.addColorStop(0.57, s ? "#ac9178" : o.fur),
      l.addColorStop(0.85, s ? "#705945" : "#b8a18a"),
      l.addColorStop(1, s ? "#584333" : "#79614c"))
    : o.farFur
      ? (l.addColorStop(0, s ? o.farFur[0] : o.fur), l.addColorStop(1, s ? o.farFur[1] : o.fur))
      : o.calico || o.bluewhite
        ? (l.addColorStop(0, o.fur),
          l.addColorStop(0.32, s ? "#eee9e1" : o.fur),
          l.addColorStop(1, s ? "#e5dfd6" : o.fur))
        : o.light
          ? (l.addColorStop(0, s ? "#e3ded6" : o.fur), l.addColorStop(1, s ? "#dad4cb" : o.fur))
          : (l.addColorStop(0, s ? "#211f22" : o.fur), l.addColorStop(1, s ? "#171619" : o.fur));
  return l;
}
function Vt(t, o, e, n) {
  const s = e ? 9 : 3,
    a = e ? 12 : 7,
    i = (h, d) => H(t, o, h, d, n, e),
    r = new Path2D(),
    l = i(s - 1, 4);
  r.moveTo(...l);
  for (let h = s; h <= a; h++) r.bezierCurveTo(...i(h, 0), ...i(h, 2), ...i(h, 4));
  r.quadraticCurveTo(l[0], Math.min(l[1] - 5, -98), ...l);
  r.closePath();
  return r;
}
function ks(t, o, e, n, s = false, a = true) {
  t.fillStyle = go(t, e, -137, n, true, s, 1, a);
  t.fill(o);
  t.strokeStyle = e.edge;
  t.lineWidth = 1.7;
  t.stroke(o);
}
function vi(t, o, e) {
  const n = new Path2D();
  n.rect(-350, -350, 700, 700);
  n.addPath(o, new DOMMatrix().translate(0, -240 * e));
  t.clip(n, "evenodd");
}
function Mr(t, o, e, n) {
  const s = Sr(o, n);
  if (e.ragdoll) {
    Ja(t, s, o.stand, o.heading, n.bob, o.tension, o.step, o.stride);
    return;
  }
  t.save();
  t.lineCap = "round";
  t.lineJoin = "round";
  t.beginPath();
  t.moveTo(...s[0]);
  t.bezierCurveTo(...s[1], ...s[2], ...s[3]);
  t.bezierCurveTo(...s[4], ...s[5], ...s[6]);
  t.strokeStyle = e.bluewhite ? Os : e.edge;
  t.lineWidth = B(18.5, 22, o.stand);
  t.stroke();
  t.strokeStyle = e.bluewhite ? Ot : (e.point ?? e.fur);
  t.lineWidth = B(17, 20, o.stand);
  t.stroke();
  (e.bengal || e.lihua) && co(t, s[3], s[4], s[5], s[6], t.lineWidth, e.lihua ? qs : ii);
  if (e.silver) co(t, s[3], s[4], s[5], s[6], t.lineWidth, silverRings(e));
  e.tabby && co(t, s[3], s[4], s[5], s[6], t.lineWidth);
  e.tuxedo && js(t, s[3], s[4], s[5], s[6], t.lineWidth);
  e.calico && $s(t, s[3], s[4], s[5], s[6], t.lineWidth);
  t.restore();
}
function Sr(t, o) {
  const e = [
    [-67, -112],
    [-91, -131],
    [-102, -162],
    [-99, -193],
    [-98, -215],
    [-86, -234],
    [-70, -239],
  ];
  return [
    [51, -42],
    [73, -41],
    [83, -33],
    [94, -51],
    [104, -68],
    [112, -78],
    [132, -78],
  ].map(([s, a], i) => {
    const r = i / 6,
      l = Math.abs(t.heading),
      h = t.heading < 0 ? -1 : 1,
      d = e[i][1] + (1 - t.tension) * 21 * r,
      c = r * 4 * t.stride * Math.sin(t.step - r),
      f = B(s * h, e[i][0], l);
    return [B(s * h, f, t.stand), B(a, B(a, d, l) + c + o.bob, t.stand)];
  });
}
function xi(t, o, e, n = false) {
  const s = (r, l) => H(t, o, r, l, e, true),
    a = new Path2D(),
    i = s(8, 4);
  a.moveTo(...i);
  for (let r = 9; r <= 12; r++) a.bezierCurveTo(...s(r, 0), ...s(r, 2), ...s(r, 4));
  n && a.closePath();
  return a;
}
function Re(t, o, e, n, s) {
  const a = To(o),
    i = e.landingArms[s ? 1 : 0],
    r = (x, v) => H(o, e, x, v, s, true),
    l = xi(o, e, s),
    h = r(8, 4),
    d = (x, v) => ({
      x: (x[0] + v[0]) / 2,
      y: (x[1] + v[1]) / 2,
    }),
    c = d(h, r(12, 4)),
    f = d(r(9, 4), r(11, 4)),
    u = d(r(9, 0), r(12, 2)),
    y = {
      x: 1.5 * u.x - 0.5 * c.x,
      y: 1.5 * u.y - 0.5 * c.y,
    },
    p = Math.round(a * 255) / 255,
    g =
      p > 0
        ? {
            amount: p,
            far: s,
            top: s ? -137 : -148 + e.bob,
            bottom: r(10, 4)[1],
          }
        : void 0,
    m = !o.settlingAtKeys && !o.turningToExit && o.heading < 0;
  paintLimb(t, l, c, y, f, i.width, n, 0, g, n.tuxedo ? fn(o, s) : m && a < 0.5 ? !s : s);
}
function ge(t, o, e) {
  return (n, s) => {
    const a = o.landingArms ? jt(t, n, s) : [n, s],
      i = Math.min(1, Math.max(0, -s / 120));
    return [B(a[0], n, e), B(a[1], s + o.bob * i + (1 - t.tension) * 18 * i, e)];
  };
}
function Ee(t, o, e, n, s) {
  const a = n.landingArms ? To(e) : e.stand * Math.abs(e.heading),
    i = H(e, n, 2, 4),
    r = H(e, n, 12, 4),
    l = H(e, n, 1, 4),
    h = H(e, n, 8, 2),
    d = Math.max(40, r[0] - i[0]) / 158,
    c = (i[0] + r[0]) * 0.5 - -4 * d,
    f = Math.max(30, h[1] - l[1]) / 100,
    u = h[1] - -61 * f,
    y = ge(e, n, 0),
    p = (x, v) => {
      const [b, w] = y(x, v);
      return [B(b, c + x * d, a), B(w, u + v * f, a)];
    },
    g = e.heading >= 0,
    m = (x, v) => {
      const [b, w] = y(x, v);
      return [B(b, x, a), B(w, v * (1 + (29 / 161) * e.tension) + n.bob, a)];
    };
  t.save();
  t.clip(o);
  (s.bengal || s.lihua) && (s.lihua ? drawLihuaCoat : drawBengalCoat)(t, a, m, g);
  s.tabby && drawTabbyCoat(t, a, ge(e, n, a));
  s.tuxedo && drawTuxedoCoat(t, a, ge(e, n, a));
  s.ragdoll && drawRagdollCoat(t, a, p);
  s.calico && drawCalicoCoat(t, a, p, g);
  if (s.silver) silverBody(t, p, s, a);
  if (s.devon) drawDevonCoat(t, p, s);
  s.bluewhite && drawBlueWhiteCoat(t, a, p, g);
  t.restore();
}
function he(t, o, e, n, s) {
  const a = e.stand * Math.abs(e.heading);
  if (s.ragdoll) {
    const i = e.heading < 0 ? -1 : 1;
    drawRagdollCollar(t, a, ge(e, n, a), {
      hx: i * n.headX,
      hy: n.headY,
      tension: e.tension,
    });
    return;
  }
  t.save();
  t.clip(o);
  s.tabby && Js(t, a, ge(e, n, a));
  s.tuxedo && oi(t, a, ge(e, n, a));
  t.restore();
}
function mi(t, o, e, n) {
  if (n.ragdoll || o.tension * o.stand <= 0.03) return;
  const s = H(o, e, 1, 4),
    a = o.tension * o.stand;
  t.save();
  t.translate(...s);
  t.scale(a, a);
  const i = new Path2D();
  i.moveTo(-14, 4);
  i.quadraticCurveTo(-8, 0, -3, 0);
  i.lineTo(-8, -3);
  i.quadraticCurveTo(0, -3, 5, 0);
  i.lineTo(1, -4);
  i.quadraticCurveTo(10, -2, 17, 4);
  const r = new Path2D(i);
  r.lineTo(16, 7);
  r.lineTo(-14, 7);
  t.fillStyle = n.calico ? Qa(o.heading >= 0) : n.bluewhite ? Ot : n.fur;
  t.fill(r);
  t.strokeStyle = n.edge;
  t.lineWidth = 1.4;
  t.stroke(i);
  t.restore();
}
function Tr(t, o, e, n) {
  const s = To(o),
    a = 1 - s;
  if (s === 0) {
    const P = (G, Z, lt = false) => {
        const [dt, Yt] = jt(o, G - 231, Z - 330, lt);
        return [231 + dt, 330 + Yt];
      },
      Q = o.heading < 0 ? -1 : 1;
    t.save();
    t.scale(Q, 1);
    t.translate(-231, -330);
    drawBody(t, ne, n, P);
    t.restore();
    Re(t, o, e, n, true);
    Re(t, o, e, n, false);
    (n.tabby || n.tuxedo || n.ragdoll) &&
      (t.save(), t.scale(Q, 1), t.translate(-231, -330), drawChest(t, ne, n, P), t.restore());
    return;
  }
  const i = (P, Q) => H(o, e, P, Q),
    r = new Path2D();
  let l = i(0, 0);
  r.moveTo(...l);
  for (let P = 1; P <= 8; P++) {
    const Q = i(P, 0),
      G = i(P, 2),
      Z = i(P, 4);
    n.ragdoll ? Rn(r, P, l, Q, G, Z, s) : r.bezierCurveTo(...Q, ...G, ...Z);
    l = Z;
  }
  const h = new Path2D(r),
    d = jt(o, ...So(hindLegs.right.end)),
    c = dn(o, e, 8, 4),
    f = dn(o, e, 12, 4),
    u = [B(d[0], c.x, s), B(d[1], c.y, s)];
  r.lineTo(...u);
  const y = 1 - (1 - s) * (1 - s),
    p = (P, Q) => {
      const G = jt(o, hn[P], hn[P + 1]);
      return [B(G[0], B(c.x, f.x, Q), y), B(G[1], B(c.y, f.y, Q), s)];
    },
    g = p(0, 1 / 3),
    m = p(2, 2 / 3),
    x = 3 * s,
    v = i(12, 4),
    b = new Path2D();
  b.moveTo(...u);
  if (n.ragdoll && a > 0.04) {
    const P = {
      tStart: 0.28,
      tEnd: 0.78,
      flowDir: -1,
      amount: a,
      tips: [
        {
          out: 2.8,
          sweep: 4,
          span: 0.48,
        },
        {
          out: 3.4,
          sweep: 4.8,
          span: 0.52,
        },
      ],
    };
    kt(b, u, g, m, v, P);
    kt(r, u, [g[0], g[1] + x], [m[0], m[1] + x], v, P);
  } else {
    b.bezierCurveTo(...g, ...m, ...v);
    r.bezierCurveTo(g[0], g[1] + x, m[0], m[1] + x, ...v);
  }
  h.moveTo(...v);
  r.bezierCurveTo(...i(13, 0), ...i(13, 2), ...i(13, 4));
  n.ragdoll || h.bezierCurveTo(...i(13, 0), ...i(13, 2), ...i(13, 4));
  r.closePath();
  const w = Vt(o, e, false, true),
    M = De(o, e),
    T = De(o, e, true),
    C = !!(
      n.tabby ||
      n.tuxedo ||
      n.ragdoll ||
      n.bengal ||
      n.lihua ||
      n.silver || n.devon || n.calico ||
      n.bluewhite ||
      n.farFur
    ),
    A = Math.max(0, (s - 0.38) / 0.62),
    L = C ? A : s,
    k = C ? Math.min(1, a / 0.62) : a;
  t.strokeStyle = n.edge;
  t.lineWidth = B(1, 1.9, s);
  t.fillStyle = n.fur;
  t.fill(w);
  L > 0 &&
    (t.save(),
    (t.globalAlpha *= L),
    (t.fillStyle = go(t, n, -137, T.hind[1], true, true, A)),
    t.fill(w),
    t.restore());
  t.stroke(w);
  const z = Math.min(1, a / 0.5);
  !C && z < 1 && (t.save(), Re(t, o, e, n, true), t.restore());
  t.fillStyle = n.fur;
  t.fill(r);
  L > 0 &&
    (t.save(),
    (t.globalAlpha *= L),
    C && t.clip(Vt(o, e, false, false)),
    (t.fillStyle = go(t, n, -148 + e.bob, M.hind[1], false, true, A)),
    t.fill(r),
    t.restore());
  C && Ee(t, r, o, e, n);
  if (n.ragdoll && a > 0.25) {
    const P = t.createLinearGradient(0, e.headY + 26, 0, e.headY + 86);
    P.addColorStop(0, "rgba(125, 98, 80, 0)");
    P.addColorStop(0.55, "rgba(125, 98, 80, 0.55)");
    P.addColorStop(1, n.edge);
    t.save();
    t.strokeStyle = P;
    t.stroke(h);
    t.restore();
  } else t.stroke(h);
  t.save();
  t.globalAlpha *= a;
  t.stroke(b);
  t.restore();
  mi(t, o, e, n);
  if ((n.point || n.tabby || n.tuxedo || n.bengal || n.lihua) && k > 0) {
    const P = new Path2D(r);
    P.addPath(w);
    t.save();
    t.clip(P);
    t.globalAlpha *= k;
    for (const [Q, G] of [
      [hindLegs.left, M.hind],
      [hindLegs.right, T.hind],
    ]) {
      const Z = Q.toe;
      drawLegMarking(t, n, G[0] + (Q.marking[0] - Z[0]), G[1] + (Q.marking[1] - Z[1]));
    }
    t.restore();
  }
  t.save();
  C ? vi(t, r, z) : z < 1 && (t.clip(r), (t.globalAlpha *= z * z * (3 - 2 * z)));
  const I = new Path2D();
  I.rect(-350, -350, 700, 700);
  I.addPath(xi(o, e, false, true));
  t.clip(I, "evenodd");
  Re(t, o, e, n, true);
  t.restore();
  Re(t, o, e, n, false);
  if (C && (he(t, r, o, e, n), !n.ragdoll)) {
    const P = new Path2D();
    P.moveTo(...i(12, 4));
    P.bezierCurveTo(...i(13, 0), ...i(13, 2), ...i(13, 4));
    t.save();
    t.globalAlpha *= s;
    t.strokeStyle = n.edge;
    t.lineWidth = B(1, 1.9, s);
    t.stroke(P);
    t.restore();
  }
  return r;
}
function drawWalkingCat(ctx, actor, greenScreen = false, n) {
  const s = getCoat(actor.breed, greenScreen),
    a = walkingPose(actor, s),
    i = actor.heading < 0 ? -1 : 1;
  ctx.save();
  ctx.translate(actor.x, actor.y);
  ctx.scale(i, 1);
  Mr(ctx, actor, s, a);
  const r = a.landingArms ? Tr(ctx, actor, a, s) : Pr(ctx, actor, a, s),
    l = r && {
      path: r,
      transform: ctx.getTransform(),
    };
  ctx.translate(i * a.headX, a.headY);
  const h = (actor.look < 0 ? -1 : 1) * i;
  ctx.scale(h, 1);
  ctx.rotate(a.nod);
  ctx.translate(-231, -126);
  drawHead(
    ctx,
    {
      ...ne,
      headYaw: Math.abs(actor.look),
      headPitch: actor.pitch,
      gaze: {
        x: Math.abs(actor.look) * 10,
        y: actor.pitch * 10,
      },
    },
    s,
    actor.tension,
    a.profile,
    l,
    actor.look >= 0,
  );
  ctx.restore();
}
function Pr(t, o, e, n) {
  const s = Vt(o, e, true, true),
    a = De(o, e, true);
  ks(t, Vt(o, e, false, true), n, a.hind[1], true);
  ks(t, s, n, a.fore[1], false, fn(o, true));
  const i = Ps(o, e, false, !!n.ragdoll),
    r = o.stand * Math.abs(o.heading),
    l = Math.max(0, 1 - r / 0.7);
  if (n.tabby || n.tuxedo || n.bengal || n.lihua) {
    const h = Ps(o, e, true),
      d = De(o, e),
      c = Vt(o, e, false, false),
      f = Vt(o, e, true, false),
      u = (y, p, g, m = false) => {
        const x = [p[0], n.tuxedo ? p[1] - 66 : B(p[1] - 66, -118, l)];
        t.fillStyle = n.lihua
          ? wn(t, x, p, g ? r : 0, 0, m)
          : n.bengal
            ? Cn(t, x, p, g ? r : 0)
            : n.tabby
              ? Mn(t, x, p, g)
              : Sn(t, x, p, fn(o, g), 0, false, m);
        t.fill(y);
        const v = t.createLinearGradient(...x, ...p);
        v.addColorStop(0, "transparent");
        v.addColorStop(n.tuxedo ? 0.45 : 0.65, n.edge);
        t.strokeStyle = v;
        t.lineWidth = 1.7;
        t.stroke(y);
      };
    t.fillStyle = n.fur;
    t.fill(i);
    n.tuxedo
      ? (t.save(),
        t.clip(i),
        Ee(t, i, o, e, n),
        u(c, d.hind, false, true),
        u(f, d.fore, false, false),
        l === 0 && he(t, i, o, e, n),
        t.restore(),
        (t.strokeStyle = n.edge),
        (t.lineWidth = B(1, 1.9, o.stand)),
        t.stroke(i),
        l > 0 &&
          (t.save(),
          t.beginPath(),
          t.rect(-350, B(-130, -56, r), 700, 300),
          t.clip(),
          u(s, a.fore, true, false),
          t.restore(),
          t.save(),
          t.clip(i),
          u(f, d.fore, false, false),
          he(t, i, o, e, n),
          t.restore()))
      : (t.save(),
        t.clip(i),
        u(c, d.hind, false, true),
        u(f, d.fore, false, false),
        t.restore(),
        (t.fillStyle = n.fur),
        t.fill(h),
        t.save(),
        t.clip(i),
        Ee(t, h, o, e, n),
        l === 0 && he(t, h, o, e, n),
        t.restore(),
        (t.strokeStyle = n.edge),
        (t.lineWidth = B(1, 1.9, o.stand)),
        t.stroke(i),
        l > 0 &&
          (t.save(),
          t.clip(i),
          vi(t, i, l),
          u(s, a.fore, true, false),
          u(f, d.fore, false, false),
          t.restore(),
          t.save(),
          t.clip(i),
          he(t, h, o, e, n),
          t.restore()));
  } else {
    t.fillStyle = n.fur;
    t.fill(i);
    if (o.stand > 0) {
      t.save();
      t.clip(i);
      const h = H(o, e, 8, 2)[0];
      for (const d of [false, true]) {
        const c = H(o, e, d ? 10 : 5, 4);
        t.fillStyle = go(t, n, B(-17, -148 + e.bob, o.stand), c[1], false);
        d ? t.fillRect(h, -300, 320, 410) : t.fillRect(-300, -300, h + 300, 410);
      }
      t.restore();
    }
    (n.silver || n.devon || n.calico || n.bluewhite) && Ee(t, i, o, e, n);
    if (n.ragdoll) {
      Ee(t, i, o, e, n);
      const h = new Path2D();
      let d = H(o, e, 0, 0);
      h.moveTo(...d);
      for (let c = 1; c <= 12; c++) {
        const f = H(o, e, c, 0),
          u = H(o, e, c, 2),
          y = H(o, e, c, 4);
        Rn(h, c, d, f, u, y, r);
        d = y;
      }
      t.strokeStyle = n.edge;
      t.lineWidth = B(1, 1.75, o.stand);
      t.stroke(h);
    } else {
      t.strokeStyle = n.edge;
      t.lineWidth = B(1, 1.9, o.stand);
      t.stroke(i);
    }
  }
  mi(t, o, e, n);
  if (!n.tabby && !n.tuxedo && !(n.bengal || n.lihua) && l > 0) {
    const h = Vt(o, e, true, false),
      d = l * l * (3 - 2 * l);
    for (const c of [true, false]) {
      t.save();
      t.globalAlpha *= d;
      if (c) {
        const g = new Path2D();
        g.rect(-350, -350, 700, 700);
        g.addPath(h);
        t.clip(g, "evenodd");
      } else t.clip(i);
      const f = c ? s : h,
        u = De(o, e, c).fore,
        y = t.createLinearGradient(0, -118, 0, u[1]);
      y.addColorStop(0.22, n.fur);
      y.addColorStop(0.76, n.point ? "#856a55" : n.fur);
      y.addColorStop(1, n.point ?? n.fur);
      t.fillStyle = y;
      t.fill(f);
      const p = t.createLinearGradient(0, -118, 0, u[1]);
      p.addColorStop(0.28, "transparent");
      p.addColorStop(1, n.point || n.tabby || n.light ? n.edge : "#eeece6");
      t.strokeStyle = p;
      t.lineWidth = 1.7;
      t.stroke(f);
      t.restore();
    }
  }
  n.ragdoll && he(t, i, o, e, n);
  return i;
}
function kr(t, o) {
  const e = t.rightEdge - t.leftEdge;
  return e > 0
    ? [
        {
          kind: "rect",
          x: t.leftEdge,
          y: 76,
          width: e,
          height: 266,
        },
      ]
    : [];
}
function Lr(t, o, e) {
  return {
    x: t.x + (o.x - t.x) * e,
    y: t.y + (o.y - t.y) * e,
  };
}
function armPose(t, o) {
  const e = shoulderPosition(t, o),
    n = t[o],
    s = t.keyboardReady * Math.max(0, Math.min(1, (xt[o].y - n.y) / 48)),
    a = {
      x: (e.x + n.x) / 2 + (o === "left" ? -1 : 1) * (4 + 20 * s),
      y: (e.y + n.y) / 2 + 9 + 27 * s,
    },
    i = Math.min(1, t.mouseReach / 0.85) * Math.max(0, Math.min(1, (e.x - n.x - 8) / 42));
  if (o === "right" || i === 0)
    return {
      start: e,
      control: a,
      paw: n,
      grip: 0,
      fold: s,
    };
  const r = e.x - n.x,
    l = e.y - n.y,
    h = Math.hypot(r, l),
    d = 0.13 * Math.sqrt(Math.max(0, 98 ** 2 - (h / 2) ** 2)),
    c = {
      x: (e.x + n.x) / 2 + ((2 * l) / h) * d,
      y: (e.y + n.y) / 2 - ((2 * r) / h) * d,
    };
  return {
    start: e,
    control: Lr(a, c, i),
    paw: n,
    grip: i,
    fold: s * (1 - i),
  };
}
export { kr, armPose, handoverTimes, Handover, drawWalkingCat, blendSeatedPose };
