// 坐姿绘制与换班共用的头部、尾巴、身体及四肢。
import { expression, headphones } from "./details.js";
import { silverBody, silverFace, silverLeg, silverRings } from "./silver.js";
import { drawDevonCoat, drawDevonWaves, profileEars } from "./devon.js";
import { Uo, projectHead, headRoll, torsoWeight, headOffset } from "./motion.js";
import {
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
  vs,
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
} from "./patterns.js";
function fillEllipse(t, o, e, n, s, a, i = 0) {
  t.beginPath();
  t.ellipse(o, e, n, s, i, 0, Math.PI * 2);
  t.fillStyle = a;
  t.fill();
}
function drawTail(ctx, pose, coat) {
  if (coat.ragdoll) {
    drawRagdollTail(ctx, pose);
    return;
  }
  const n = pose.tail * 0.28,
    s = pose.tailTip * 0.38;
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(282, 288);
  ctx.bezierCurveTo(304, 289, 314, 297, 325, 279 + n);
  ctx.bezierCurveTo(335, 262 + n, 343, 252 + s, 363, 252 + s);
  ctx.strokeStyle = coat.bluewhite ? Os : coat.edge;
  ctx.lineWidth = 18.5;
  ctx.stroke();
  ctx.strokeStyle = coat.bluewhite ? Ot : (coat.point ?? coat.fur);
  ctx.lineWidth = 17;
  ctx.stroke();
  if (coat.silver) co(ctx,[282,288],[304,289],[314,297],[325,279+n],17,[[.18,.42,coat.stripe],[.7,.86,coat.stripe]]);
  drawTailBands(ctx, coat, [325,279+n], [335,262+n], [343,252+s], [363,252+s]);
  ctx.restore();
}
function drawTailBands(ctx, coat, start, a, b, tip) {
  if (coat.calico) $s(ctx, start, a, b, tip, 17);
  else if (coat.tuxedo) js(ctx, start, a, b, tip, 17);
  else if (coat.silver) co(ctx, start, a, b, tip, 17, silverRings(coat));
  else if (coat.tabby) co(ctx, start, a, b, tip, 17);
  else if (coat.bengal || coat.lihua) co(ctx, start, a, b, tip, 17, coat.lihua ? qs : ii);
}

// Sweep around the outside of the haunch, then tuck the tip beside the paws.
// Both halves share a tangent at the bend, which stays outside the body.
export function drawSleepingBody(ctx, pose, coat, project) {
  const k = pose.lie, sweep = 4 * k * (1 - k);
  const n = pose.tail * .28 * (1 - k), s = pose.tailTip * .38;
  const bend = [325 + 6*k + 16*sweep, 279 + n + 25*k + 6*sweep];
  const a = [335 - 15*k + 22*sweep, 262 + n + 68*k + 18*sweep];
  const b = [343 - 48*k + 37*sweep, 252 + s + 78*k + 20*sweep];
  const tip = [363 - 77*k + 26*sweep, 252 + s + 53*k + 37*sweep];
  const width = coat.ragdoll ? 26 : 17;
  const edge = coat.bluewhite ? Os : coat.edge;
  let fur = coat.bluewhite ? Ot : (coat.point ?? coat.fur);
  if (coat.ragdoll) {
    fur = ctx.createLinearGradient(...bend, ...tip);
    fur.addColorStop(0, "#b5a390");
    fur.addColorStop(1, "#615040");
  }
  ctx.save();
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(282, 288);
  ctx.bezierCurveTo(304 + 8*k, 289 - 26*k, 2*bend[0]-a[0], 2*bend[1]-a[1], ...bend);
  ctx.strokeStyle = edge; ctx.lineWidth = width + 1.5; ctx.stroke();
  ctx.strokeStyle = fur; ctx.lineWidth = width; ctx.stroke();

  drawBody(ctx, {...pose, headLean:{x:0,y:0}}, coat, project);

  // A flat join avoids drawing a second round cap across the exposed root.
  ctx.lineCap = "butt";
  for (const [color, size] of [[edge, width + 1.5], [fur, width]]) {
    ctx.beginPath();
    ctx.moveTo(...bend);
    ctx.bezierCurveTo(...a, ...b, ...tip);
    ctx.strokeStyle = color; ctx.lineWidth = size; ctx.stroke();
    fillEllipse(ctx, ...tip, size/2, size/2, color);
  }
  drawTailBands(ctx, coat, bend, a, b, tip);
  ctx.restore();
}
function Ms(t, o, e, n, s, a, i) {
  const r = [
    ...splitCubic(t, o, e, n),
    q(n, s, 0.6666666666666666),
    q(a, s, 0.6666666666666666),
    a,
  ];
  return {
    start: t,
    toe: n,
    end: a,
    curves: r,
    marking: i,
  };
}
const hindLegs = {
  left: Ms([175, 314], [169, 325], [178, 333], [188, 330], [195, 329], [194, 322], [183, 325]),
  right: Ms([265, 322], [264, 332], [276, 334], [283, 327], [288, 323], [284, 315], [277, 325]),
};
function Ss(t, o, e) {
  for (let n = 0; n < o.length; n += 3)
    t.bezierCurveTo(...e(...o[n]), ...e(...o[n + 1]), ...e(...o[n + 2]));
}
function drawLegMarking(ctx, coat, x, y) {
  if (coat.bengal || coat.lihua) {
    fillEllipse(ctx, x, y + 2, 15, 10, coat.lihua ? mn : Tn);
    return;
  }
  if (coat.tabby) {
    fillEllipse(ctx, x, y, 14, 14, Te);
    return;
  }
  if (coat.tuxedo) {
    fillEllipse(ctx, x, y - 2, 16, 17, Rt);
    return;
  }
  if (!coat.point) return;
  const s = ctx.createLinearGradient(0, y - 12, 0, y + 2);
  s.addColorStop(0, coat.fur);
  s.addColorStop(0.6, "#765e4c");
  s.addColorStop(1, coat.point);
  fillEllipse(ctx, x, y, 12, 10, s);
}
function bodyBasePoints(t) {
  return [
    t(...hindLegs.left.end),
    t(209, 326, true),
    t(249, 326, true),
    t(...hindLegs.right.start),
  ];
}
function traceBody(ctx, pose, project, n = false) {
  const s = (u, y) => {
      const p = torsoWeight(y);
      return project(u + p * pose.trunk.x, y + p * (pose.trunk.y + pose.breath));
    },
    a = headOffset(pose),
    i = project(190 + a.x, 148 + a.y + pose.breath),
    r = project(271 + a.x, 148 + a.y + pose.breath),
    l = hindLegs,
    h = project(...l.left.start),
    [, d, c, f] = bodyBasePoints(project);
  ctx.beginPath();
  ctx.moveTo(...i);
  n
    ? vs(ctx, "left", i, s, h)
    : (ctx.bezierCurveTo(...s(185, 183), ...s(169, 216), ...s(163, 254)),
      ctx.bezierCurveTo(...s(158, 277), ...s(161, 302), ...h));
  Ss(ctx, l.left.curves, project);
  ctx.bezierCurveTo(...d, ...c, ...f);
  Ss(ctx, l.right.curves, project);
  n
    ? vs(ctx, "right", r, s, project(...l.right.end))
    : (ctx.bezierCurveTo(...s(304, 295), ...s(304, 260), ...s(294, 229)),
      ctx.bezierCurveTo(...s(288, 209), ...s(277, 176), ...r));
  if (pose.lie) ctx.quadraticCurveTo(...project(224,148 - 48*pose.lie),...i);
  ctx.closePath();
  return s;
}
function drawBody(ctx, pose, coat, project = (x, y) => [x, y]) {
  const warp = traceBody(ctx, pose, project, !!coat.ragdoll);
  if(coat.silver || coat.devon){
    const g=ctx.createLinearGradient(...warp(162,250),...warp(299,250));
    g.addColorStop(0,coat.silver?"#b5ada7":"#282122");
    g.addColorStop(.32,coat.silver?"#e9e5dd":"#2d2427");
    g.addColorStop(.7,coat.fur);
    g.addColorStop(1,coat.silver?"#c1b9b4":"#191618");
    ctx.fillStyle=g;
  }else ctx.fillStyle=coat.fur;
  ctx.fill();
  if (coat.ragdoll) {
    const border = ctx.createLinearGradient(0, 175, 0, 232);
    border.addColorStop(0, "rgba(125, 98, 80, 0)");
    border.addColorStop(0.55, "rgba(125, 98, 80, 0.50)");
    border.addColorStop(1, coat.edge);
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.15;
  } else {
    ctx.strokeStyle = coat.edge;
    ctx.lineWidth = 1;
  }
  ctx.stroke();
  // 花纹坐标以身体底部为原点，随呼吸和躯干移动，并裁剪到身体轮廓中。
  if (
    !(
      coat.point ||
      coat.tabby ||
      coat.tuxedo ||
      coat.ragdoll ||
      coat.bengal ||
      coat.lihua ||
      coat.calico ||
      coat.bluewhite || coat.devon || coat.silver
    )
  )
    return;
  const local = (x, y) => warp(231 + x, 330 + y);
  ctx.save();
  ctx.clip();
  if (coat.silver) silverBody(ctx, local, coat);
  if (coat.devon) drawDevonCoat(ctx, local, coat);
  if (coat.lihua) drawLihuaCoat(ctx, 0, local);
  else if (coat.bengal) drawBengalCoat(ctx, 0, local);
  if (coat.tabby) drawTabbyCoat(ctx, 0, local);
  if (coat.tuxedo) drawTuxedoCoat(ctx, 0, local);
  if (coat.ragdoll) drawRagdollCoat(ctx, 0, local);
  if (coat.calico) drawCalicoCoat(ctx, 0, local, true);
  if (coat.bluewhite) drawBlueWhiteCoat(ctx, 0, local);
  drawLegMarking(ctx, coat, ...hindLegs.left.marking);
  drawLegMarking(ctx, coat, ...hindLegs.right.marking);
  ctx.restore();
}
function drawChest(ctx, pose, coat, project = (a, i) => [a, i], s) {
  if (!coat.tabby && !coat.tuxedo && !coat.ragdoll) return;
  const a = traceBody(ctx, pose, project);
  if (coat.ragdoll) {
    const i = headOffset(pose),
      r = torsoWeight(168),
      l = (i.x - r * pose.trunk.x) * 0.62,
      h = (i.y - r * pose.trunk.y) * 0.62;
    drawRagdollCollar(ctx, 0, (d, c) => {
      const [f, u] = a(231 + d, 330 + c);
      return [f + l, u + h];
    });
    return;
  }
  ctx.save();
  ctx.clip();
  coat.tabby && Js(ctx, 0, (i, r) => a(231 + i, 330 + r));
  if (coat.tuxedo && s) {
    ctx.clip(ti((u, y) => a(231 + u, 330 + y), 1));
    const i = ln(s[0].start, s[0].control, s[0].paw, s[0].fold, s[0].grip).right,
      r = ln(s[1].start, s[1].control, s[1].paw, s[1].fold, s[1].grip).left,
      l = 6,
      h = 14,
      d = a(183, 140),
      c = a(279, 140),
      f = (u) => [u[l][0] - (u[l + 1][0] - u[l][0]) * 6, u[l][1] - (u[l + 1][1] - u[l][1]) * 6];
    ctx.beginPath();
    ctx.moveTo(...d);
    ctx.bezierCurveTo(...a(197, 174), ...f(i), ...i[l]);
    for (let u = l + 1; u <= h; u++) ctx.lineTo(...i[u]);
    ctx.lineTo(...r[h]);
    for (let u = h - 1; u >= l; u--) ctx.lineTo(...r[u]);
    ctx.bezierCurveTo(...f(r), ...a(266, 174), ...c);
    ctx.closePath();
    ctx.fillStyle = Rt;
    ctx.fill();
  } else coat.tuxedo && oi(ctx, 0, (i, r) => a(231 + i, 330 + r));
  ctx.restore();
}
function ir(t, o = 0, e = 0, n = 0) {
  const { project: s, cp: a } = projectHead(t.headYaw, t.headPitch),
    i = (f, u, y) => (o === 0 ? f : [f[0] + (u - f[0]) * o, f[1] + (y - f[1]) * o]),
    r = t.gaze.y * 0.55 + 6 * t.keyboardReady,
    l = Math.sin(t.headYaw),
    h = 4.8 + 11.2 * e,
    d = 32 + 7.5 * e,
    c = 8 + 10 * e;
  return [-1, 1].map((f) => {
    const u = Math.max(0, f * l),
      y = f < 0,
      p = i(s(f * 23 + t.turn * 0.35, r, 16 - 24 * u), y ? h : d, y ? c : c - n),
      g = (Math.cos(t.headYaw + f * 0.29) / Math.cos(0.29)) * (1 - 0.16 * u),
      m = a * (1 - 0.16 * u),
      x = y ? 0.96 + 0.05 * e : 0.34 + 0.02 * e,
      v = a * (y ? 1 : 0.78 + 0.22 * e),
      b = g + (x - g) * o,
      w = m + (v - m) * o;
    return {
      side: f,
      center: p,
      width: b,
      height: w,
      rx: 16.4 * b,
      ry: 14.7 * w,
    };
  });
}
function drawEye(ctx, pose, e, n, s, a, i, r, l, coat) {
  const {bengal:h, lihua:d, devon, silver}=coat;
  ctx.save();
  ctx.translate(...n);
  ctx.scale(devon ? s * (1.12 - .12 * l) : s, devon ? a * (1.08 - .08 * l) : a);
  ctx.rotate((e < 0 ? 0.12 : -0.1) * (1 - l));
  const shut = Math.min(1, Math.max(0, pose.closed));
  const bend = pose.yawn ? -10 : pose.lie ? 6 : 8;
  const seam = pose.yawn ? 3 : 1;
  const upper = seam - (1-shut)*19;
  const lower = seam + (1-shut)*19;
  // The lids slide over a round iris. Keep the pupil round throughout a blink.
  if (shut < .94) {
    ctx.save();
    if(shut>.04){
      ctx.beginPath();
      ctx.moveTo(-17,upper);
      ctx.quadraticCurveTo(0,upper+bend*shut,17,upper);
      ctx.lineTo(17,lower);
      ctx.quadraticCurveTo(0,lower+bend*shut,-17,lower);
      ctx.closePath();ctx.clip();
    }
    const f = -23 + 20 * r,
      u = e * (11 + 4 * l) * r;
    r > 0 &&
      (ctx.beginPath(),
      ctx.moveTo(-21, f + u),
      ctx.lineTo(21, f - u),
      ctx.lineTo(21, 20),
      ctx.lineTo(-21, 20),
      ctx.closePath(),
      ctx.clip());
    let y = i;
    (h || d) &&
      ((y = ctx.createRadialGradient(0, 2, 2, 0, 0, 16.4)),
      y.addColorStop(0, i === (d ? Jo : en) ? (d ? ma : qa) : "#ffdc91"),
      y.addColorStop(0.75, i),
      y.addColorStop(1, i === (d ? Jo : en) ? "#3d7d5b" : "#aa733a"));
    if (devon || silver) {
      y = ctx.createLinearGradient(0, -15, 0, 15);
      y.addColorStop(0, silver ? "#736535" : "#86ac91");
      y.addColorStop(0.54, i);
      y.addColorStop(1, silver ? "#f3de94" : "#f1f6d4");
    }
    fillEllipse(ctx, 0, 0, 16.4, 14.7, y);
    if (silver) {
      ctx.strokeStyle = "#362e2a";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.save();
    ctx.clip();
    const pupil = (devon ? 8.1 : silver ? 6.5 : 5.3) * (1 + .12*(pose.petting || 0) + .07*(pose.mouseReach || 0) - .08*(pose.keyboardReady || 0));
    fillEllipse(ctx, pose.gaze.x * 1.05, pose.gaze.y * 1.05, pupil, 10.1, "#151518");
    if (devon || silver) {
      fillEllipse(ctx,pose.gaze.x-3.2,pose.gaze.y-5.1,devon?2.35:2,1.95,"#f8fff5");
      fillEllipse(ctx,pose.gaze.x+3.4,pose.gaze.y+3.8,1,.85,"#c5ded9bc");
    }
    (h || d) &&
      (fillEllipse(ctx, pose.gaze.x * 1.05 - 1.8, pose.gaze.y * 1.05 - 5.8, 1.5, 1.5, "#faf5e9"),
      ctx.beginPath(),
      ctx.ellipse(0, 0, 16.4, 14.7, 0, Math.PI * 1.08, Math.PI * 1.92),
      (ctx.strokeStyle = d ? Pt : K),
      (ctx.lineWidth = 1.6),
      ctx.stroke());
    r > 0 &&
      (ctx.beginPath(),
      ctx.moveTo(-21, f + u),
      ctx.lineTo(21, f - u),
      (ctx.strokeStyle = "#2e2422"),
      (ctx.lineWidth = 3 * r),
      ctx.stroke());
    ctx.restore();
    ctx.restore();
  }
  if(shut>.46){
    const alpha=Math.min(1,(shut-.46)/.44);
    const y=shut>=.94 ? seam : upper;
    ctx.globalAlpha*=alpha;
    ctx.beginPath();ctx.moveTo(-13.5,y);
    ctx.quadraticCurveTo(0,y+bend*shut,13.5,y);
    ctx.lineCap="round";
    ctx.strokeStyle=coat.lid;
    ctx.lineWidth=pose.yawn ? 3.65 : pose.lie ? 2.95 : 3.2;
    if(coat.tuxedo || coat.calico || coat.ragdoll || coat.bluewhite || coat.bengal || coat.lihua){
      ctx.strokeStyle=coat.bluewhite || coat.tuxedo ? "#403943" : "#fff7ef";
      ctx.lineWidth+=1.6;ctx.stroke();ctx.lineWidth-=1.6;
      ctx.strokeStyle=coat.lid;
    }
    ctx.stroke();
  }
  ctx.restore();
}
function At(t, o, e) {
  const { outerBase: n, outerTip: s, outer: a, innerBase: i, innerTip: r, inner: l, tip: h } = o;
  e
    ? (t.bezierCurveTo(...n, ...s, ...h), t.bezierCurveTo(...r, ...i, ...l))
    : (t.bezierCurveTo(...i, ...r, ...h), t.bezierCurveTo(...s, ...n, ...a));
}
function drawHead(ctx, pose, coat, n = 0, s = 0, a, i = true) {
  ctx.save();
  const r = headOffset(pose);
  ctx.translate(231 + r.x, 126 + r.y + pose.breath);
  ctx.rotate(headRoll(pose));
  if (coat.silver) ctx.scale(1 + .065*(1-s),1 + .018*(1-s));
  else if ((coat.farFur || coat.bluewhite) && s===0) ctx.scale(1.05,.97);
  const {
      project: l,
      contour: h,
      crownControl: d,
      cy: c,
      cp: f,
    } = projectHead(pose.headYaw, pose.headPitch),
    u = (S, E, F) => (s === 0 ? S : [S[0] + (E - S[0]) * s, S[1] + (F - S[1]) * s]),
    y = Uo(l, -1, pose.earLeft, coat.devon, coat.silver),
    p = Uo(l, 1, pose.earRight, coat.devon, coat.silver);
  if (s > 0) {
    const S = 8 * n,
      E = 3.5 * n,
      F = 8.5 * n,
      N = 1.5 * n;
    y.temple = u(y.temple, -44 + S * 0.4, 10);
    y.outer = u(y.outer, -36 + S, -8 + E * 0.6);
    y.outerBase = u(y.outerBase, -38 + S, -20 + E * 0.8);
    y.outerTip = u(y.outerTip, -39 + S, -53 + E);
    y.tip = u(y.tip, -33.5 + S, -58.5 + E);
    y.innerTip = u(y.innerTip, -27 + S, -61 + E);
    y.innerBase = u(y.innerBase, -11.5 + S, -44.5 + E * 0.8);
    y.inner = u(y.inner, -4.5 + S, -33 + E * 0.6);
    p.inner = u(p.inner, 0.5 + F, -32 + N);
    p.innerBase = u(p.innerBase, 3.5 + F, -42 + N);
    p.innerTip = u(p.innerTip, 6.5 + F, -55 + N);
    p.tip = u(p.tip, 12.5 + F, -53 + N);
    p.outerTip = u(p.outerTip, 17.5 + F, -50 + N);
    p.outerBase = u(p.outerBase, 23.5 + F, -34 + N);
    p.outer = u(p.outer, 24.5 + F, -24.5 + N);
    p.temple = u(p.temple, 34 + 6 * n, -19 + 1 * n);
  }
  if (coat.devon) profileEars(y, p, s);
  const g = (S, E) => {
      if (!coat.innerEar || E <= 0.01) return;
      const F = coat.innerEar.replace("#", ""),
        N = `rgba(${parseInt(F.slice(0, 2), 16)},${parseInt(F.slice(2, 4), 16)},${parseInt(F.slice(4, 6), 16)},0)`,
        tt = q(S.outer, S.inner, 0.5),
        V = q(tt, S.tip, coat.point ? 0.1 : 0.06),
        at = (Mt) => q(Mt, V, coat.devon ? .175 : .24),
        ft = at(S.outer),
        X = at(S.tip),
        Zt = at(S.inner);
      ctx.save();
      ctx.globalAlpha *= E;
      ctx.beginPath();
      ctx.moveTo(...ft);
      ctx.bezierCurveTo(...at(S.outerBase), ...at(S.outerTip), ...X);
      ctx.bezierCurveTo(...at(S.innerTip), ...at(S.innerBase), ...Zt);
      ctx.quadraticCurveTo(...q(V, S.tip, 0.02), ...ft);
      ctx.closePath();
      const wt = ctx.createLinearGradient(X[0], X[1], V[0], V[1]);
      wt.addColorStop(0, coat.devon ? "#c09488" : coat.innerEar);
      if(coat.devon)wt.addColorStop(.34,"#b8847a");
      wt.addColorStop(coat.point ? 0.48 : 0.58, coat.innerEar);
      wt.addColorStop(coat.point ? 0.92 : 1, N);
      ctx.fillStyle = wt;
      ctx.fill();
      ctx.restore();
    },
    m = (S, E) => {
      if (!coat.point) return;
      const F = q(S.outer, S.inner, 0.5),
        N = S.inner[0] - S.outer[0],
        tt = S.inner[1] - S.outer[1],
        V = Math.hypot(N, tt) || 1;
      let at = -tt / V,
        ft = N / V,
        X = (F[0] - S.tip[0]) * at + (F[1] - S.tip[1]) * ft;
      X < 0 && ((at = -at), (ft = -ft), (X = -X));
      const Zt = V * 0.5,
        wt = s > 0 ? 0 : Math.max(0, S.side * E) * (0.12 - 0.08 * pose.headPitch),
        Mt = X * (s > 0 ? 0.65 : 1.05),
        ke = S.tip[0] - at * Mt,
        Le = S.tip[1] - ft * Mt,
        Eo = Math.hypot(Mt + X * ((s > 0 ? 0.94 : 0.92) - wt), Zt),
        Qo = Math.max(0.01, Mt + X * (0.38 - wt * 0.5)),
        se = Eo * (s > 0 ? 1.08 : 1.04),
        ie = Math.max(0, se - Mt - X) * 2.4 + X * 0.35,
        Ft = new Path2D();
      Ft.moveTo(...S.outer);
      At(Ft, S, true);
      Ft.quadraticCurveTo(F[0] + at * ie, F[1] + ft * ie, ...S.outer);
      Ft.closePath();
      const Et = ctx.createRadialGradient(ke, Le, Qo, ke, Le, se);
      Et.addColorStop(0, coat.point);
      Et.addColorStop(0.28, "#473327");
      Et.addColorStop(0.55, "#735a49");
      Et.addColorStop(0.8, "#b8a08c");
      Et.addColorStop(1, "rgba(238,226,207,0)");
      ctx.fillStyle = Et;
      ctx.fill(Ft);
    },
    x = Math.sin(pose.headYaw),
    v =
      (coat.ragdoll ? 1.15 : 0.9) + ((coat.ragdoll ? 1.55 : 1.9) - (coat.ragdoll ? 1.15 : 0.9)) * s;
  if (s > 0.02) {
    const S = new Path2D();
    S.moveTo(...p.inner);
    At(S, p, false);
    S.lineTo(p.outer[0] - 8 * s, p.outer[1] + 10 * s);
    S.lineTo(p.inner[0] - 4 * s, p.inner[1] + 10 * s);
    S.closePath();
    ctx.fillStyle = coat.bengal || coat.lihua ? (coat.lihua ? rs : gs)(ctx) : coat.fur;
    ctx.fill(S);
    ctx.save();
    ctx.clip(S);
    if (coat.ragdoll) nn(ctx, p, s, true);
    else if (coat.calico) {
      ctx.fillStyle = Ns(i).far;
      ctx.fill(S);
    } else if (coat.bluewhite) {
      ctx.fillStyle = Ot;
      ctx.fill(S);
    } else if (coat.point) m(p, x);
    else if (coat.bengal || coat.lihua) {
      const F = new Path2D();
      F.moveTo(...p.outer);
      At(F, p, true);
      const N = q(p.outer, p.inner, 0.5),
        tt = ctx.createLinearGradient(...p.tip, ...N);
      tt.addColorStop(0, coat.lihua ? Pt : K);
      tt.addColorStop(0.85, "#80533300");
      ctx.fillStyle = tt;
      ctx.fill(F);
    } else {
      ctx.fillStyle = coat.light
        ? `rgba(218, 210, 200, ${(0.38 * s).toFixed(2)})`
        : `rgba(10, 9, 12, ${(0.35 * s).toFixed(2)})`;
      ctx.fill(S);
    }
    g(p, Math.max(0, 1 - s * 1.45));
    ctx.restore();
    const E = new Path2D();
    E.moveTo(...p.inner);
    At(E, p, false);
    ctx.strokeStyle = coat.edge;
    ctx.lineWidth = v;
    ctx.stroke(E);
  }
  const b = u(d, 10 + 8 * n, -31.8 + 1.8 * n),
    w = q(p.inner, p.outer, s),
    M = new Path2D(),
    T = u(
      h(coat.devon ? -37 : -49, coat.devon ? 39 : 42, 5),
      coat.bengal || coat.lihua ? -22 : -34,
      coat.bengal || coat.lihua ? 40 : 47,
    );
  M.moveTo(...T);
  coat.ragdoll
    ? ws(M, u, h, y.outer)
    : M.bezierCurveTo(
        ...u(
          h(coat.devon ? -66 : -62, coat.devon ? 19 : 26, 0),
          coat.bengal || coat.lihua ? -40 : -52,
          coat.bengal || coat.lihua ? 28 : 37,
        ),
        ...y.temple,
        ...y.outer,
      );
  ctx.strokeStyle = coat.edge;
  const C = new Path2D();
  coat.ragdoll && s > 0 ? (C.moveTo(...T), ws(C, u, h, y.outer)) : C.moveTo(...y.outer);
  At(C, y, true);
  s <= 0.02
    ? (coat.ragdoll
        ? ms(C, u, d, y.inner, p.inner, s)
        : C.quadraticCurveTo(...u(d, 4, -34.5), ...p.inner),
      At(C, p, false))
    : (C.quadraticCurveTo(...b, ...w), s < 0.99 && C.lineTo(...p.outer));
  const [A, L, k, z, I, P] = splitCubic(p.outer, p.temple, h(coat.devon ? 66 : 61, coat.devon ? 19 : 23, 0), h(coat.devon ? 37 : 49, coat.devon ? 38 : 40, 5)),
    Q = u(A, 34 + 6 * n, -19 + 1 * n),
    G = u(L, 37.6 + 8.4 * n, 1.5 + 0.5 * n),
    Z = u(k, 38.2 + 6.8 * n, 11.5 + 4.5 * n),
    lt = u(z, 38.9 + 4.6 * n, 20 + 4 * n),
    dt = u(I, 47.6 - 8.6 * n, 24.5 + 9 * n),
    Yt = u(P, 41.2 - 7.7 * n, 38.5 + 1 * n),
    zn = (S) => {
      coat.ragdoll
        ? or(S, s, h, Q, G, Z, lt, dt, Yt)
        : (S.bezierCurveTo(...Q, ...G, ...Z), S.bezierCurveTo(...lt, ...dt, ...Yt));
    };
  zn(C);
  At(M, y, true);
  s <= 0.02
    ? (coat.ragdoll
        ? ms(M, u, d, y.inner, p.inner, s)
        : M.quadraticCurveTo(...u(d, 4, -34.5), ...p.inner),
      At(M, p, false))
    : (M.quadraticCurveTo(...b, ...w), s < 0.99 && M.lineTo(...p.outer));
  zn(M);
  if (s <= 0.02) {
    ctx.save();
    ctx.globalAlpha *= 1 - s;
    ctx.lineWidth = coat.ragdoll ? 1.15 : 0.85;
    if (coat.ragdoll) {
      const S = ctx.createLinearGradient(0, 24, 0, 43);
      S.addColorStop(0, coat.edge);
      S.addColorStop(1, "rgba(125, 98, 80, 0)");
      ctx.strokeStyle = S;
    }
    ctx.stroke(M);
    ctx.restore();
  }
  const Wn = u(h(36, 56, 12), 36.2 - 13.2 * n, 48 - 3.5 * n),
    Dn = u(h(-34, 58, 12), coat.bengal || coat.lihua ? -5 : -12, 50);
  M.bezierCurveTo(...Wn, ...Dn, ...T);
  M.closePath();
  ctx.fillStyle = coat.bengal || coat.lihua ? (coat.lihua ? rs : gs)(ctx) : coat.fur;
  if(coat.silver || coat.devon){
    const sheen=ctx.createLinearGradient(-14,-38,8,46);
    sheen.addColorStop(0,coat.devon?"#352a2b":"#c6c1b9");
    sheen.addColorStop(.54,coat.fur);
    sheen.addColorStop(1,coat.devon?"#211c20":"#f5f0e8");
    ctx.fillStyle=sheen;
  }
  ctx.fill(M);
  if (coat.devon && s < 1) {
    // 用一条轻薄的下颌线区分短脸和深色胸口，转到侧面后由侧脸轮廓接替。
    ctx.save();
    ctx.globalAlpha *= (1 - s) * .82;
    ctx.beginPath();
    ctx.moveTo(...Yt);
    ctx.bezierCurveTo(...Wn, ...Dn, ...T);
    ctx.strokeStyle = coat.edge;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }
  if (s > 0.02) {
    ctx.save();
    ctx.globalAlpha *= s;
    if (a && !coat.ragdoll) {
      const E = new Path2D();
      E.rect(-350, -350, 700, 700);
      E.addPath(a.path, ctx.getTransform().inverse().multiply(a.transform));
      ctx.clip(E, "evenodd");
    }
    const S = new Path2D();
    S.moveTo(...Yt);
    S.bezierCurveTo(...Wn, ...Dn, ...T);
    if (coat.ragdoll) {
      const E = ctx.createLinearGradient(42, 38, 12, 48);
      n > 0.05
        ? (E.addColorStop(0, coat.edge),
          E.addColorStop(0.55, `rgba(125, 98, 80, ${(0.42 + 0.24 * n).toFixed(2)})`),
          E.addColorStop(1, `rgba(125, 98, 80, ${(0.28 * n).toFixed(2)})`))
        : (E.addColorStop(0, coat.edge),
          E.addColorStop(0.55, "rgba(125, 98, 80, 0.42)"),
          E.addColorStop(1, "rgba(125, 98, 80, 0)"));
      ctx.strokeStyle = E;
      ctx.lineWidth = 1.45;
    } else {
      ctx.strokeStyle = coat.edge;
      ctx.lineWidth = v;
    }
    ctx.stroke(S);
    ctx.restore();
  }
  if (s > 0.02) {
    ctx.save();
    ctx.lineWidth = v;
    if (coat.ragdoll) {
      const S = ctx.createLinearGradient(-44, 45, -24, 18);
      S.addColorStop(0, "rgba(125, 98, 80, 0)");
      S.addColorStop(0.5, "rgba(125, 98, 80, 0.65)");
      S.addColorStop(1, coat.edge);
      ctx.strokeStyle = S;
    } else ctx.strokeStyle = coat.edge;
    ctx.stroke(C);
    ctx.restore();
  }
  if (coat.devon) {
    ctx.save();
    ctx.clip(M);
    drawDevonWaves(ctx, (px, py) => u(l(px, py, 9), 12 + px * .73, py + 3),
      "#514044", [[-23,-26,21,2],[2,-25,19,-3],[-12,-20,19,-1],[-44,14,12,5],[32,19,12,-5]]);
    ctx.restore();
  }
  const Pe = pose.gaze.y * 0.55 + 6 * pose.keyboardReady;
  if (coat.silver) {
    ctx.save();
    ctx.clip(M);
    silverFace(ctx, l, u, coat, Pe, n, pose.yawn || pose.tongue);
    ctx.restore();
  }
  if (coat.bengal || coat.lihua) {
    ctx.save();
    ctx.clip(M);
    (coat.lihua ? Ca : Ha)(ctx, s, l, Pe);
    for (const S of s <= 0.02 ? [y, p] : [y]) {
      const E = new Path2D();
      E.moveTo(...S.outer);
      At(E, S, true);
      const F = q(S.outer, S.inner, 0.5),
        N = ctx.createLinearGradient(...S.tip, ...F);
      N.addColorStop(0, coat.lihua ? Pt : K);
      N.addColorStop(0.85, "#80533300");
      ctx.fillStyle = N;
      ctx.fill(E);
    }
    ctx.restore();
  }
  if (coat.point) {
    ctx.save();
    ctx.clip(M);
    ctx.save();
    ctx.translate(...u(l(0, Pe + 6, 17), 31, 18));
    ctx.scale(54 * c + (47 - 54 * c) * s, 38 * f);
    const S = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    S.addColorStop(0, coat.point);
    S.addColorStop(0.48, "#453126");
    S.addColorStop(0.72, "#846b58");
    S.addColorStop(1, "rgba(238,226,207,0)");
    fillEllipse(ctx, 0, 0, 1, 1, S);
    const [E, F] = u(l(0, Pe + 14, 21), 33.2, 22.4);
    ctx.restore();
    const N = Math.max(0, Math.min(1, n / 0.65)),
      tt = 1 - N * N * (3 - 2 * N);
    tt > 0.01 &&
      (ctx.save(),
      (ctx.globalAlpha *= tt),
      ctx.beginPath(),
      ctx.moveTo(E - 3.1 * c, F),
      ctx.quadraticCurveTo(E, F - 2, E + 3.1 * c, F),
      ctx.quadraticCurveTo(E, F + 5, E - 3.1 * c, F),
      (ctx.fillStyle = "#f6e9d8"),
      ctx.fill(),
      ctx.restore());
    for (const V of s <= 0.02 ? [y, p] : [y]) m(V, x);
    ctx.restore();
  }
  if (coat.tabby) {
    ctx.save();
    ctx.clip(M);
    const S = s * s * s * s;
    Ya(
      ctx,
      (F, N, tt) => {
        const V =
          N > 30 && F < 0 ? 17 + F * (0.65 - 0.21 * S) + tt * 0.45 : 17 + F * 0.65 + tt * 0.45;
        return u(l(F, N, tt), V, N * 0.91 + 7);
      },
      n,
    );
    ctx.restore();
  }
  coat.tuxedo && (ctx.save(), ctx.clip(M), Zs(ctx, s, l, n, Rt, 1.5, 11), ctx.restore());
  coat.ragdoll && (ctx.save(), ctx.clip(M), tr(ctx, s, l, [y, p]), ctx.restore());
  coat.calico && (ctx.save(), ctx.clip(M), Aa(ctx, s, l, i), ctx.restore());
  coat.bluewhite && (ctx.save(), ctx.clip(M), Ga(ctx, s, l, n), ctx.restore());
  coat.innerEar &&
    (ctx.save(),
    ctx.clip(M),
    g(y, 1),
    s <= 0.02 && g(p, 1),
    ctx.restore(),
    coat.ragdoll && er(ctx, s, [y, p]));
  const In = new Path2D(),
    Gn = new Path2D(),
    Po = u(l(0, Pe + 20, 26), 29.5 - 1.5 * n, 36.5 + 2 * n),
    Yn = c + (1.12 - c) * s,
    Fn = f,
    Di = n * Yn,
    Ii = n * Fn,
    yt = (S, E) => [
      S * (1 + (S < 0 ? 0.07 : -0.46) * s),
      E * (S > 0 ? 1 - 0.18 * s : 1) - 0.14 * S * s,
    ],
    ko = n * n * (3 - 2 * n),
    Gi = 4.8 + 11.2 * n,
    Yi = 32 + 7.5 * n,
    Lo = n > 0 && s > 0 ? ctx.getTransform() : void 0,
    Fi = Lo ? (n * (Yi - Gi) * Lo.b) / Lo.d : 0;
  for (const S of ir(pose, s, n, Fi)) {
    const { side: E, center: F, width: N, height: tt } = S,
      V = E < 0,
      at = E > 0 ? (coat.irisRight ?? coat.iris) : coat.iris;
    drawEye(ctx, pose, E, F, N, tt, at, n, s, coat);
    if (!V && s === 1) continue;
    const ft = V ? In : Gn;
    for (let X = 0; X < (coat.devon ? 2 : 3); X++) {
      const Zt = 25 + X * 5 + 6 * pose.keyboardReady,
        wt = -0.6 + X * 3.4,
        Mt = u(l(E * (29 + X * 0.5), Zt, 31), V ? -2 : 41, 26 + X * 5),
        ke = u(l(E * 38, Zt + wt * 0.5 - 0.45, 40), V ? -13 : 41, 26 + X * 5),
        Le = u(
          l(E * (X === 1 ? 48 : 46.5), Zt + wt, 50),
          V ? -26 : 41,
          V ? 22 + X * 8 : 26 + X * 5,
        );
      if (n > 0) {
        const [Eo, Qo] = yt(E * (X === 1 ? 9 : 7), X * 2.3 - 2),
          se = Po[0] + Eo * Yn,
          ie = Po[1] + Qo * Fn,
          Ft = (X === 1 ? 34 : 31) * (V ? 1 - 0.15 * s : 1 - 0.78 * s),
          Et = (X - 1) * 7;
        ft.moveTo(...q(Mt, [se, ie], ko));
        ft.quadraticCurveTo(
          ...q(ke, [se + E * Ft * 0.5, ie + Et * 0.35 - 1], ko),
          ...q(Le, [se + E * Ft, ie + Et], ko),
        );
      } else {
        ft.moveTo(...Mt);
        if (coat.devon) {
          const tip = q(Mt, Le, .76);
          ft.bezierCurveTo(ke[0], ke[1] - 3, tip[0] - E * 3, tip[1] + 4, ...tip);
        } else ft.quadraticCurveTo(...ke, ...Le);
      }
    }
  }
  if (n > 0) {
    ctx.save();
    ctx.translate(...Po);
    ctx.scale(Di, Ii);
    ctx.beginPath();
    ctx.moveTo(...yt(-14, -2));
    ctx.quadraticCurveTo(...yt(-10, -9), ...yt(0, -4));
    ctx.quadraticCurveTo(...yt(11, -9), ...yt(14, -1));
    ctx.bezierCurveTo(...yt(15, 8), ...yt(6, 11), ...yt(0, 4));
    ctx.bezierCurveTo(...yt(-7, 12), ...yt(-17, 8), ...yt(-14, -2));
    if (coat.bengal || coat.lihua) {
      const S = ctx.createLinearGradient(0, -8, 0, 8);
      S.addColorStop(0, coat.fur);
      S.addColorStop(0.45, coat.fur);
      S.addColorStop(1, coat.muzzle.fill);
      ctx.fillStyle = S;
    } else ctx.fillStyle = coat.muzzle.fill;
    ctx.fill();
    ctx.strokeStyle = coat.muzzle.stroke;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.restore();
  }
  const Ro = Math.max(0, Math.min(1, n / 0.65)),
    _n = 1 - Ro * Ro * (3 - 2 * Ro);
  if (coat.nose && _n > 0.01) {
    const [S, E] = u(l(0, Pe + 14, 21), 33.2, 22.4);
    ctx.save();
    ctx.clip(M);
    ctx.globalAlpha *= _n;
    (coat.bengal || coat.lihua || coat.silver) &&
      (ctx.translate(S, E), ctx.scale(1.9 - s * 0.65, 1.45), ctx.translate(-S, -E));
    const F = 3.1 * c + (2.5 - 3.1 * c) * s,
      N = 3.1 * c + (1.85 - 3.1 * c) * s;
    ctx.beginPath();
    ctx.moveTo(S - F, E + 0.3 * s);
    ctx.quadraticCurveTo(S, E - 2, S + N, E - 0.3 * s);
    ctx.quadraticCurveTo(S + 0.2 * s, E + 4.6, S - F, E + 0.3 * s);
    ctx.fillStyle = coat.nose;
    ctx.fill();
    if(coat.silver){ctx.strokeStyle="#68483c";ctx.lineWidth=.68;ctx.stroke();}
    (coat.bengal || coat.lihua) &&
      ((ctx.strokeStyle = coat.lihua ? Ma : Xa), (ctx.lineWidth = 1), ctx.stroke());
    ctx.restore();
  }
  if(pose.yawn || pose.tongue) expression(ctx,pose,...l(0,Pe+14,21));
  ctx.lineWidth = 1.35;
  for (const [S, E] of [
    [Gn, 1 - s * s],
    [In, 1],
  ])
    E !== 0 &&
      (ctx.save(),
      (ctx.globalAlpha *= E),
      (ctx.strokeStyle = coat.tabby ? "#f2e4cd" : "#676269"),
      ctx.stroke(S),
      ctx.clip(M),
      (ctx.strokeStyle = coat.whisker),
      ctx.stroke(S),
      ctx.restore());
  if(pose.headphones !== undefined) headphones(ctx,pose,coat);
  ctx.restore();
}
function q(t, o, e) {
  return [t[0] + (o[0] - t[0]) * e, t[1] + (o[1] - t[1]) * e];
}
function splitCubic(t, o, e, n) {
  const s = q(t, o, 0.5),
    a = q(o, e, 0.5),
    i = q(e, n, 0.5),
    r = q(s, a, 0.5),
    l = q(a, i, 0.5);
  return [s, r, q(r, l, 0.5), l, i, n];
}
function pawGeometry(t, o, e, n = 0, s = 0) {
  const a = Math.hypot(o.x - t.x, o.y - t.y) || 1,
    i = Math.hypot(e.x - o.x, e.y - o.y) || 1,
    r = {
      x: (o.x - t.x) / a,
      y: (o.y - t.y) / a,
    },
    l = {
      x: (e.x - o.x) / i,
      y: (e.y - o.y) / i,
    },
    h = 10.2 - 2.4 * s,
    d = 15 + 7 * n,
    c = 6.5 + 1.2 * n,
    f = [t.x - r.y * d, t.y + r.x * d],
    u = [t.x + r.y * d, t.y - r.x * d],
    y = [o.x - (r.y + l.y) * c, o.y + (r.x + l.x) * c],
    p = [2 * o.x - y[0], 2 * o.y - y[1]],
    g = [e.x - l.y * h, e.y + l.x * h],
    m = [e.x + l.y * h, e.y - l.x * h],
    x = [g[0] + l.x * 14, g[1] + l.y * 14],
    v = [m[0] + l.x * 14, m[1] + l.y * 14];
  return {
    left: f,
    curveLeft: y,
    wristLeft: g,
    tipLeft: x,
    tipRight: v,
    wristRight: m,
    curveRight: p,
    right: u,
    width: h,
    direction: l,
  };
}
function limbOutline(t, o, e) {
  const {
    left: n,
    curveLeft: s,
    wristLeft: a,
    tipLeft: i,
    tipRight: r,
    wristRight: l,
    curveRight: h,
    right: d,
    width: c,
  } = pawGeometry(t, o, e);
  return {
    contour: [
      n,
      q(n, s, 2 / 3),
      q(a, s, 2 / 3),
      a,
      ...splitCubic(a, i, r, l),
      q(l, h, 2 / 3),
      q(d, h, 2 / 3),
      d,
    ],
    width: c,
  };
}
function ln(t, o, e, n, s = 0) {
  const a = pawGeometry(t, o, e, s),
    i = Math.max(0, Math.min(1, n * 2)),
    r = i * i * (3 - 2 * i),
    l = [],
    h = [],
    d = (c, f, u, y) => [
      (1 - y) ** 2 * c[0] + 2 * (1 - y) * y * f[0] + y * y * u[0],
      (1 - y) ** 2 * c[1] + 2 * (1 - y) * y * f[1] + y * y * u[1],
    ];
  for (let c = 0; c <= 32; c++) {
    const f = c / 32,
      u = d([t.x, t.y], [o.x, o.y], [e.x, e.y], f),
      y = (o.x - t.x) * (1 - f) + (e.x - o.x) * f,
      p = (o.y - t.y) * (1 - f) + (e.y - o.y) * f,
      g = Math.hypot(y, p),
      m = g > 1e-4 ? [-p / g, y / g] : [-a.direction.y, a.direction.x];
    l.push(q(d(a.left, a.curveLeft, a.wristLeft, f), [u[0] + m[0] * 11, u[1] + m[1] * 11], r));
    h.push(q(d(a.right, a.curveRight, a.wristRight, f), [u[0] - m[0] * 11, u[1] - m[1] * 11], r));
  }
  return {
    left: l,
    right: h,
  };
}
function drawPaw(ctx, start, control, paw, grip, coat, i = 0, r = false, l = 0) {
  const {
      left: h,
      curveLeft: d,
      wristLeft: c,
      tipLeft: f,
      tipRight: u,
      wristRight: y,
      curveRight: p,
      right: g,
      width: m,
      direction: x,
    } = pawGeometry(start, control, paw, grip, i),
    v = new Path2D();
  if (l > 0 && i === 0) {
    const b = ln(start, control, paw, l, grip);
    v.moveTo(...b.left[0]);
    for (let C = 1; C < b.left.length; C++) v.lineTo(...b.left[C]);
    const w = b.left.length - 1,
      M = b.left[w],
      T = b.right[w];
    v.bezierCurveTo(M[0] + x.x * 14, M[1] + x.y * 14, T[0] + x.x * 14, T[1] + x.y * 14, ...T);
    for (let C = w - 1; C >= 0; C--) v.lineTo(...b.right[C]);
  } else {
    v.moveTo(...h);
    v.quadraticCurveTo(...d, ...c);
    v.bezierCurveTo(...f, ...u, ...y);
    v.quadraticCurveTo(...p, ...g);
  }
  if (grip > 0) {
    const b = m + 2 * grip,
      w = new Path2D();
    w.moveTo(-31, 8);
    w.bezierCurveTo(-18, 8, -13, b, -5, b);
    w.lineTo(0, b);
    w.bezierCurveTo(14, b, 14, -b, 0, -b);
    w.lineTo(-5, -b);
    w.bezierCurveTo(-13, -b, -18, -8, -31, -8);
    w.closePath();
    v.addPath(w, {
      a: x.x,
      b: x.y,
      c: -x.y,
      d: x.x,
      e: paw.x,
      f: paw.y,
    });
  }
  paintLimb(ctx, v, start, control, paw, m, coat, i, void 0, r);
}
function limbFill(t, o, e, n, s) {
  const a = s?.amount ?? 0;
  if (o.ragdoll && s && !s.far && a > 0.02) {
    const h = t.createLinearGradient(e.x, e.y, n.x, n.y);
    h.addColorStop(0, "rgba(250, 248, 244, 0)");
    h.addColorStop(0.18, "rgba(250, 248, 244, 0.08)");
    h.addColorStop(0.38, "rgba(250, 248, 244, 0.82)");
    h.addColorStop(0.56, o.fur);
    h.addColorStop(1, o.fur);
    return h;
  }
  if ((o.calico || o.bluewhite) && s?.far && a > 0.02) {
    const h = t.createLinearGradient(e.x, e.y, n.x, n.y);
    h.addColorStop(0, o.fur);
    h.addColorStop(0.28, o.fur);
    h.addColorStop(0.62, mixColor(o.fur, "#eee9e1", a));
    h.addColorStop(1, mixColor(o.fur, "#e4ded5", a));
    return h;
  }
  if(o.devon && !s?.far){
    const shade=t.createLinearGradient(e.x,e.y,n.x,n.y);
    shade.addColorStop(0,"#271f2300");shade.addColorStop(.27,"#251f21");shade.addColorStop(1,o.fur);
    return shade;
  }
  if (!o.point && (!s?.far || a === 0)) return o.fur;
  const i = s?.far,
    r = (h, d) => h + (d - h) * a,
    l = t.createLinearGradient(r(e.x, n.x), r(e.y, s?.top ?? e.y), n.x, r(n.y, s?.bottom ?? n.y));
  if (o.point) {
    const h = i ? Math.max(0, (a - 0.9) * 10) : 0;
    l.addColorStop(0, mixColor(o.fur, "#b49a81", h));
    l.addColorStop(r(0.22, 0.2), mixColor(o.fur, "#b1987e", h));
    l.addColorStop(r(0.49, 0.57), mixColor("#d4c2ac", i ? "#ac9178" : o.fur, a));
    l.addColorStop(r(0.76, 0.85), mixColor("#856a55", i ? "#705945" : "#b8a18a", a));
    l.addColorStop(r(0.98, 1), mixColor(o.point, i ? "#584333" : "#79614c", a));
  } else if (o.farFur) {
    const h = i ? a : 0;
    l.addColorStop(0, o.fur);
    l.addColorStop(0.28, mixColor(o.fur, o.farFur[0], h));
    l.addColorStop(1, mixColor(o.fur, o.farFur[1], h));
  } else
    o.light
      ? (l.addColorStop(0, mixColor(o.fur, "#e3ded6", a)),
        l.addColorStop(1, mixColor(o.fur, "#dad4cb", a)))
      : (l.addColorStop(0, mixColor(o.fur, "#211f22", a)),
        l.addColorStop(1, mixColor(o.fur, "#171619", a)));
  return l;
}
function paintLimb(ctx, path, start, control, end, width, coat, r = 0, l, h = false) {
  const d = l?.amount ?? 0,
    c = 1 - d,
    f = q([start.x, start.y], [control.x, control.y], 0.48),
    u = q([control.x, control.y], [end.x, end.y], 0.48),
    y = q(f, u, 0.48),
    p = new Path2D();
  p.moveTo(...y);
  p.quadraticCurveTo(...u, end.x, end.y);
  const g = ctx.createLinearGradient(start.x, start.y, end.x, end.y),
    m = coat.devon ? "115,95,102" : coat.lihua
      ? "86,82,71"
      : coat.bengal
        ? "84,54,32"
        : coat.tabby
          ? "142,96,62"
          : coat.point
            ? "104,84,68"
            : coat.farFur
              ? "50,57,69"
              : coat.light
                ? "158,152,144"
                : coat.tuxedo
                  ? "140,136,144"
                  : "234,232,227";
  g.addColorStop(0.24, `rgba(${m},0)`);
  g.addColorStop(0.4, `rgba(${m},${coat.tabby ? 0.16 : 0.1})`);
  g.addColorStop(0.56, `rgba(${m},${coat.tabby ? 0.56 : 0.4})`);
  g.addColorStop(0.74, `rgba(${m},${coat.tabby ? 0.88 : 0.76})`);
  g.addColorStop(
    1,
    coat.devon ? "#857078" : coat.point || coat.tabby || coat.bengal || coat.lihua || coat.light
      ? coat.edge
      : coat.tuxedo
        ? "#8c8890"
        : "#eeece6",
  );
  ctx.save();
  ctx.globalAlpha *= c * (1 - 0.83 * r);
  ctx.strokeStyle = g;
  ctx.lineWidth = 3.6;
  ctx.stroke(path);
  c > 0 && ((ctx.lineWidth = (width * 2 + 3.6) * c), ctx.stroke(p));
  ctx.restore();
  const x = l?.bottom ?? end.y,
    v = l?.far ? Math.max(0, (d - 0.68) / 0.32) : 0,
    b = (start.x + end.x) * 0.5,
    w = (start.y + end.y) * 0.5,
    M = (control.x - b) * 0.42 * c,
    T = (control.y - w) * 0.42 * c,
    C = q([start.x + M, start.y + T], [end.x, x - 66], d),
    A = [end.x + M * 0.35, end.y + T * 0.35 + (x - end.y) * d],
    L = coat.silver ? silverLeg(ctx, coat, C, A, v > 0) :
      coat.bengal || coat.lihua
        ? (coat.lihua ? wn : Cn)(ctx, C, A, v, c)
        : coat.tabby
          ? Mn(
              ctx,
              q([start.x, start.y], [end.x, x - 66], d),
              [end.x, end.y + (x - end.y) * d],
              !!h,
              v,
              true,
            )
          : coat.tuxedo
            ? Sn(
                ctx,
                q([start.x, start.y], [end.x, x - 66], d),
                [end.x, end.y + (x - end.y) * d],
                h,
                v,
                true,
              )
            : limbFill(ctx, coat, start, end, l);
  ctx.fillStyle = L;
  ctx.fill(path);
  c > 0 && ((ctx.strokeStyle = L), (ctx.lineWidth = width * 2 * c), ctx.stroke(p));
  if (l && d > 0) {
    const k = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
    if (coat.tabby || coat.tuxedo || coat.bengal || coat.lihua) {
      k.addColorStop(0.36 * c + 0.34 * d, coat.edge + "00");
      k.addColorStop(0.58 * c + 0.6 * d, coat.edge);
    } else {
      const z = Math.max(0, (d - 0.88) / 0.12);
      k.addColorStop(
        0,
        coat.edge +
          Math.round(255 * z)
            .toString(16)
            .padStart(2, "0"),
      );
      k.addColorStop(0.24 + 0.42 * c, coat.edge);
    }
    ctx.save();
    ctx.globalAlpha *= d;
    ctx.strokeStyle = k;
    ctx.lineWidth = l.far ? 1.7 : 1.9;
    ctx.stroke(path);
    ctx.restore();
  }
  if (r > 0)
    for (const k of [-1, 0, 1])
      fillEllipse(
        ctx,
        end.x + k * 5.4 * r,
        end.y + (k === 0 ? 5.5 : 4) * r,
        r * 4.8,
        r * 5.1,
        coat.bengal || coat.lihua
          ? coat.lihua
            ? mn
            : Tn
          : coat.tabby
            ? Te
            : coat.tuxedo
              ? Rt
              : (coat.point ?? coat.fur),
      );
}
export {
  hindLegs,
  drawLegMarking,
  bodyBasePoints,
  splitCubic,
  drawTail,
  drawBody,
  drawChest,
  drawHead,
  drawPaw,
  paintLimb,
  limbOutline,
};
