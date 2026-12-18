// 场景合成与浏览器入口。SceneRenderer.draw 控制图层顺序。
import {
  __vite__mapDeps,
  $n,
  xn,
  Dt,
  Gs,
  ua,
  Be,
  PoseController,
  DjController,
  DeskTransition,
  headRoll,
  headOffset,
  shoulderPosition,
  drawKeyboard,
  drawMouse,
  drawDecks,
  drawNotes,
} from "./motion.js";
import {
  S as W,
  D as Ws,
  a as Zo,
  l as _i,
  p as Ao,
  t as wo,
  _ as qi,
  f as qn,
  s as Ni,
  r as Xi,
} from "./event.js";
import {
  K as gn,
  d as io,
  r as ao,
  a as ht,
  g as $t,
  N as lo,
  h as ho,
  i as Ds,
  j as Zi,
  I as it,
  l as Ui,
  m as pt,
  n as Ki,
  o as Vi,
  p as Ji,
  q as ji,
  s as ta,
} from "./settings-panel.js";
import {
  kr,
  armPose,
  handoverTimes,
  Handover,
  drawWalkingCat,
  blendSeatedPose,
} from "./handover.js";
import { drawTail, drawBody, drawSleepingBody, drawChest, drawHead, drawPaw } from "./cat.js";
import { getCoat } from "./breeds.js";
import { Partner, keyboardX, mouseX, pairScale, centerShift } from "./duo.js";
import { Life } from "./life.js";
class SceneRenderer {
  constructor(o) {
    this.cpuMode = false;
    this.dirtyRect = null;
    this.canvas = o;
    this.surfaceCanvas = o;
    const e = o.getContext("2d");
    if (!e) throw new Error("当前系统无法创建 Canvas 2D 画布。");
    this.ctx = e;
    this.resize();
  }
  setCpuSurface(o) {
    if (this.cpuMode !== o) {
      this.cpuMode = o;
      if (o) {
        const e = document.createElement("canvas"),
          n = e.getContext("2d", {
            willReadFrequently: true,
          });
        if (!n) {
          this.cpuMode = false;
          return;
        }
        this.surfaceCanvas = e;
        this.ctx = n;
        this.canvas.hidden = true;
      } else {
        const e = this.canvas.getContext("2d");
        if (!e) return;
        this.surfaceCanvas = this.canvas;
        this.ctx = e;
        this.canvas.hidden = false;
      }
      this.keyboardLayer = void 0;
      this.resize();
    }
  }
  drawTargetContext() {
    return this.ctx;
  }
  resize() {
    const o = Math.min(window.devicePixelRatio || 1, 2.5),
      e = Math.round(W.width * o),
      n = Math.round(W.height * o);
    this.canvas.width = e;
    this.canvas.height = n;
    this.canvas.style.width = `${W.width}px`;
    this.canvas.style.height = `${W.height}px`;
    this.surfaceCanvas !== this.canvas &&
      ((this.surfaceCanvas.width = e), (this.surfaceCanvas.height = n));
    this.keyboardLayer = void 0;
    this.dirtyRect = null;
  }
  readPixels() {
    const { width: o, height: e } = this.surfaceCanvas;
    if (o <= 0 || e <= 0) return null;
    const n = this.dirtyRect ?? {
        x: 0,
        y: 0,
        width: o,
        height: e,
      },
      s = Math.max(0, Math.min(o - 1, n.x)),
      a = Math.max(0, Math.min(e - 1, n.y)),
      i = Math.max(1, Math.min(o - s, n.width)),
      r = Math.max(1, Math.min(e - a, n.height));
    return {
      data: this.ctx.getImageData(s, a, i, r).data,
      canvasWidth: o,
      canvasHeight: e,
      x: s,
      y: a,
      width: i,
      height: r,
    };
  }
  updateDirtyRect(o, e, n, s, a) {
    const i = this.surfaceCanvas.width,
      r = this.surfaceCanvas.height;
    if (a) {
      this.dirtyRect = {
        x: 0,
        y: 0,
        width: i,
        height: r,
      };
      return;
    }
    const l = e.workMode === "dj";
    let h = l ? 16 : 32,
      d = l ? 446 : 416,
      c = 38;
    const f = l ? 458 : 420;
    n &&
      ((h = Math.min(h, n.leftEdge - 20)),
      (d = Math.max(d, n.rightEdge + 20)),
      (c = Math.min(c, 24)));
    const u =
      !n &&
      !l &&
      ((o.capsAlpha ?? 0) > 0 ||
        (e.showKeyBubbles && !o.paused && o.bubbles.length > 0));
    u && ((h = Math.min(h, 16)), (d = Math.max(d, 432)));
    const y = Math.max(0.4, Math.min(1.4, e.scale)) * Dt,
      [p, g] = e.mirrorMode ? [2 * W.anchorX - d, 2 * W.anchorX - h] : [h, d],
      m = (C) => (C - W.anchorX) * y + W.anchorX,
      x = (C) => (C - W.anchorY) * y + W.anchorY,
      v = Math.ceil(8 * s),
      b = Math.max(0, Math.floor(m(p) * s) - v),
      w = Math.min(i, Math.ceil(m(g) * s) + v),
      M = u ? 0 : Math.max(0, Math.floor(x(c) * s) - v),
      T = Math.min(r, Math.ceil(x(f) * s) + v);
    this.dirtyRect = {
      x: b,
      y: M,
      width: Math.max(1, w - b),
      height: Math.max(1, T - M),
    };
  }
  drawBase(pose,coat,green){
    const ctx=this.ctx;
    if(pose.shift){ctx.save();ctx.translate(pose.shift,0);}
    if(pose.walk){
      ctx.save();
      ctx.globalAlpha*=pose.walk.alpha;
      drawWalkingCat(ctx,pose.walk,green);
      ctx.restore();
    } else if(pose.lie){
      const k=pose.lie;
      const project=(x,y)=>{
        const back=Math.max(0,1-Math.abs(x-259)/112);
        const lift=Math.max(0,(315-y)/167);
        return [231+(x-231)*(1+.29*k)+k*lift*26,330+(y-330)*(1-.57*k)-12*back*lift*k-(pose.chestLift??0)*lift*back];
      };
      drawSleepingBody(ctx,pose,coat,project);
    } else {
      if(pose.tailReach){
        ctx.save();ctx.translate(282,288);ctx.scale(1+.55*pose.tailReach,1);ctx.translate(-282,-288);
        drawTail(ctx,pose,coat);ctx.restore();
      }else drawTail(ctx,pose,coat);
      drawBody(ctx,pose,coat);
    }
    if(pose.shift)ctx.restore();
  }
  drawFront(pose,coat){
    if(pose.walk)return;
    if(pose.shift){this.ctx.save();this.ctx.translate(pose.shift,0);}
    if(!pose.wash)this.drawArm(pose,"left",coat);
    this.drawArm(pose,"right",coat);
    if(!pose.lie)drawChest(this.ctx,pose,coat,undefined,coat.tuxedo ? [armPose(pose,"left"),armPose(pose,"right")] : undefined);
    drawHead(this.ctx,pose,coat);
    if(pose.wash)this.drawArm(pose,"left",coat);
    if(pose.shift)this.ctx.restore();
  }
  drawPartner(pose, settings, now, dj, green) {
    const ctx=this.ctx, coat=getCoat(settings.mouseBreed, green);
    ctx.save();
    ctx.translate(mouseX-keyboardX,0);
    this.shadow(pose.walk?.x??229+(pose.shift||0),330,75,6,.23*(pose.walk?.alpha??1));
    this.drawBase(pose,coat,green);
    if(!dj){
      this.shadow(pose.mouse.x-4,pose.mouse.y+20,19,4.3,.2);
      this.mouse(pose,now,green);
    }
    this.drawFront(pose,coat);
    if(!dj && settings.showKeyBubbles && !pose.paused) this.drawBubbles(pose,now,settings);
    if(!dj && pose.sleeping) this.drawSleep(pose,settings,-1);
    ctx.restore();
  }
  draw(pose, settings, layout, handover = null, dj = null, transition = null, second = null) {
    const ctx = this.ctx,
      scale = this.surfaceCanvas.width / W.width,
      greenScreen = settings.streamBackground === "green",
      isDj = settings.workMode === "dj" && dj !== null;
    if(Se) this.updateDirtyRect(pose, settings, handover, scale, greenScreen || transition !== null);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    greenScreen
      ? ((ctx.fillStyle = Zo.green), ctx.fillRect(0, 0, W.width, W.height))
      : ctx.clearRect(0, 0, W.width, W.height);
    ctx.save();
    if(second) settings={...settings,scale:pairScale(settings.scale)};
    ctx.translate(second ? W.width/2 : W.anchorX, W.anchorY);
    ctx.scale((settings.mirrorMode ? -1 : 1) * settings.scale * Dt, settings.scale * Dt);
    ctx.translate(second ? keyboardX+centerShift(settings)-230 : -230, -405);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    if(second) this.drawPartner(second,settings,layout,isDj,greenScreen);
    const c = handover ? new Path2D() : null;
    if (handover && c) {
      c.rect(handover.leftEdge, -480, handover.rightEdge - handover.leftEdge, 3 * W.height);
      ctx.save();
      ctx.clip(c);
      for (const p of [handover.resident, handover.visitor])
        p && this.shadow(p.x, p.y, 75, 6, 0.23);
      ctx.restore();
    } else this.shadow(pose.walk?.x??229+(pose.shift||0),330,75,6,.23*(pose.walk?.alpha??1));
    !isDj &&
      !transition &&
      (this.shadow(257, 382, 140, 7, 0.1),
      !second && this.shadow(pose.mouse.x - 4, pose.mouse.y + 20, 19, 4.3, 0.2));
    let seated = handover ? null : pose,
      coat = getCoat(settings.breed, greenScreen);
    if (handover && c) {
      const { resident: p, visitor: g } = handover;
      ctx.save();
      ctx.clip(c);
      const m = p && p.y > g.y ? [g, p] : [p, g];
      for (const x of m)
        x &&
          (x.stand > 0
            ? drawWalkingCat(ctx, x, greenScreen)
            : ((seated = blendSeatedPose(x, pose)), (coat = getCoat(x.breed, greenScreen))));
      ctx.restore();
    }
    if(seated)this.drawBase(seated,coat,greenScreen);
    const drawConsole = (p, g) => {
      ctx.save();
      g &&
        ((ctx.globalAlpha = g.alpha),
        ctx.translate(g.pivotX + g.x, g.pivotY + g.y),
        ctx.rotate(g.rotate),
        ctx.translate(-g.pivotX, -g.pivotY));
      p === "dj" && dj
        ? drawDecks(ctx, dj, greenScreen)
        : g
          ? (drawKeyboard(ctx, pose, settings, layout), drawMouse(ctx, pose, layout, greenScreen))
          : (this.keyboard(pose, settings, layout, scale),
            drawMouse(ctx, pose, layout, greenScreen));
      ctx.restore();
    };
    if (transition) {
      const p = new Path2D();
      p.rect(transition.leftEdge, -480, transition.rightEdge - transition.leftEdge, 3 * W.height);
      ctx.save();
      ctx.clip(p);
      transition.showOld && drawConsole(transition.from, transition.oldProp);
      transition.showNew && drawConsole(transition.to, transition.newProp);
      if (transition.debris.length > 0) {
        ctx.save();
        for (const g of transition.debris) {
          ctx.save();
          ctx.globalAlpha = g.alpha;
          ctx.translate(g.x, g.y);
          ctx.rotate(g.rotate);
          g.kind === "keycap"
            ? ((ctx.fillStyle = "#5f5850"),
              ctx.beginPath(),
              Be(ctx, -6, -4, 12, 10, 2.5),
              ctx.fill(),
              (ctx.fillStyle = g.color),
              (ctx.strokeStyle = "#47413c"),
              (ctx.lineWidth = 1.1),
              ctx.beginPath(),
              Be(ctx, -6, -6, 12, 9, 2.5),
              ctx.fill(),
              ctx.stroke())
            : ((ctx.fillStyle = g.color),
              (ctx.shadowColor = g.color),
              (ctx.shadowBlur = 6),
              ctx.beginPath(),
              ctx.arc(0, 0, 3.8, 0, Math.PI * 2),
              ctx.fill());
          ctx.restore();
        }
        ctx.restore();
      }
      ctx.restore();
    } else
      isDj && dj
        ? drawDecks(ctx, dj, greenScreen)
        : (this.keyboard(pose, settings, layout, scale), !second && this.mouse(pose, layout, greenScreen));
    if (seated)
      if ((isDj && dj) || transition) {
        const p = isDj && dj && !transition ? dj.bow : 0,
          g = 14 + p * 10,
          m = transition ? transition.leftFold : 0,
          x = transition ? transition.rightFold : 0,
          v = shoulderPosition(seated, "left"),
          b = shoulderPosition(seated, "right"),
          w =
            m > 0
              ? {
                  x: (v.x + seated.left.x) / 2 - (4 + 20 * m),
                  y: (v.y + seated.left.y) / 2 + 9 + 27 * m,
                }
              : {
                  x: (v.x + seated.left.x) / 2 - g,
                  y: (v.y + seated.left.y) / 2 + 10,
                },
          M =
            x > 0
              ? {
                  x: (b.x + seated.right.x) / 2 + (4 + 20 * x),
                  y: (b.y + seated.right.y) / 2 + 9 + 27 * x,
                }
              : {
                  x: (b.x + seated.right.x) / 2 + g,
                  y: (b.y + seated.right.y) / 2 + 10,
                };
        drawPaw(ctx, v, w, seated.left, m > 0 ? 0 : 0.35, coat, 0, false, m);
        drawPaw(ctx, b, M, seated.right, x > 0 ? 0 : 0.35, coat, 0, true, x);
        !handover && !transition && dj?.pawGlowL && $n(ctx, seated.left, dj.pawGlowL);
        !handover && !transition && dj?.pawGlowR && $n(ctx, seated.right, dj.pawGlowR);
        drawChest(
          ctx,
          seated,
          coat,
          void 0,
          coat.tuxedo
            ? [
                {
                  start: v,
                  control: w,
                  paw: seated.left,
                  grip: m > 0 ? 0 : 0.35,
                  fold: m,
                },
                {
                  start: b,
                  control: M,
                  paw: seated.right,
                  grip: x > 0 ? 0 : 0.35,
                  fold: x,
                },
              ]
            : void 0,
        );
        if (p > 0.05) {
          const T = headOffset(seated),
            C = 231 + T.x,
            A = 136 + T.y,
            L = 1 + p * 0.04;
          ctx.save();
          ctx.translate(C, A);
          ctx.scale(L, L);
          ctx.translate(-C, -A);
          drawHead(ctx, seated, coat);
          ctx.restore();
        } else drawHead(ctx, seated, coat);
      } else {
        this.drawFront(seated,coat);
      }
    !handover &&
      isDj &&
      dj &&
      dj.notes.length > 0 &&
      drawNotes(ctx, dj.notes, !!settings.mirrorMode);
    if (!handover && !isDj && pose.capsAlpha) {
      const p = headOffset(pose);
      ctx.save();
      const g = W.anchorY - W.anchorY / (settings.scale * Dt) + 18;
      ctx.translate(231 + p.x, Math.max(50 + p.y, g));
      ctx.globalAlpha = pose.capsAlpha;
      ctx.fillStyle = "#edaf40";
      ctx.shadowColor = "#ffc35c";
      ctx.shadowBlur = 5;
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(14, 2);
      ctx.lineTo(6, 2);
      ctx.lineTo(6, 13);
      ctx.lineTo(-6, 13);
      ctx.lineTo(-6, 2);
      ctx.lineTo(-14, 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    !handover &&
      !isDj &&
      settings.showKeyBubbles &&
      !pose.paused &&
      this.drawBubbles(pose, layout, settings);
    !handover &&
      !isDj &&
      pose.sleeping &&
      this.drawSleep(pose,settings);
    ctx.restore();
  }
  markFullDirty() {
    this.dirtyRect = {
      x: 0,
      y: 0,
      width: this.surfaceCanvas.width,
      height: this.surfaceCanvas.height,
    };
  }
  mouse(pose,now,green){
    // Draw moving or pressed mice directly. Reuse one small bitmap only after
    // the mouse settles, at native resolution and the exact subpixel offset.
    const ctx=this.ctx, {x,y}=pose.mouse;
    const moved=x!==this.lastMouseX || y!==this.lastMouseY;
    this.lastMouseX=x;
    this.lastMouseY=y;
    if(moved || pose.buttons.size)return drawMouse(ctx,pose,now,green);
    for(const [code,time] of pose.flashes)
      if(now-time<135 && (code.startsWith("Mouse") || code.startsWith("Wheel")))
        return drawMouse(ctx,pose,now,green);
    const m=ctx.getTransform();
    let layer=this.mouseLayer;
    if(!layer || layer.x!==x || layer.y!==y || layer.green!==green ||
       layer.a!==m.a || layer.d!==m.d || layer.e!==m.e || layer.f!==m.f){
      const r=Math.ceil(40*m.d)+2;
      const left=Math.floor(x*m.a+m.e)-r, top=Math.floor(y*m.d+m.f)-r;
      const image=layer?.image ?? document.createElement("canvas");
      image.width=image.height=2*r;
      const c=image.getContext("2d");
      if(!c)return drawMouse(ctx,pose,now,green);
      c.setTransform(m.a,0,0,m.d,m.e-left,m.f-top);
      c.lineJoin=c.lineCap="round";
      drawMouse(c,pose,now,green);
      layer=this.mouseLayer={image,left,top,x,y,green,a:m.a,d:m.d,e:m.e,f:m.f};
    }
    ctx.save();
    ctx.resetTransform();
    ctx.drawImage(layer.image,layer.left,layer.top);
    ctx.restore();
  }
  keyboard(o, e, n, s) {
    const a = this.ctx;
    // Cache the displayed key state too. Holding a key or fading its bubble
    // should not rasterize every label on the board on every frame.
    let lights="";
    if(!o.privacy && !o.paused){
      for(const code of o.pressed) lights+=":"+code;
      for(const [code,time] of o.flashes)
        if(n-time<135 && !o.pressed.has(code) && !code.startsWith("Mouse") && !code.startsWith("Wheel"))
          lights+=":"+code;
    }
    let i = this.keyboardLayer;
    const r = !!e.mirrorMode,
      l = ao(e.keyboardLayout, o.layout),
      h = o.platform ?? io(),
      d = _i(),
      c = !!e.showNumpad;
    if (
      !i ||
      i.dpr !== s ||
      i.scale !== e.scale ||
      i.layout !== l ||
      i.platform !== h ||
      i.lang !== d ||
      i.labels !== e.showKeyLabels ||
      i.numpad !== c ||
      i.mirror !== r ||
      i.cpu !== this.cpuMode
    ) {
      const f = a.getTransform(),
        u = ht.y + ht.height,
        y = c ? ht.x + Ds - lo - ho : ht.x,
        p = c ? ht.width + lo + ho : ht.width,
        g = $t(y, u),
        m = $t(y + p, u),
        x = $t(y, ht.y, gn),
        v = g.x * f.a + f.e,
        b = m.x * f.a + f.e,
        w = Math.floor(Math.min(v, b)) - 1,
        M = Math.floor(x.y * f.d + f.f) - 1,
        T = document.createElement("canvas");
      T.width = Math.ceil(Math.max(v, b)) - w + 1;
      T.height = Math.ceil(m.y * f.d + f.f) - M + 1;
      const C = T.getContext(
        "2d",
        this.cpuMode
          ? {
              willReadFrequently: true,
            }
          : void 0,
      );
      if (!C) {
        drawKeyboard(a, o, e, n);
        return;
      }
      C.setTransform(f.a, 0, 0, f.d, f.e - w, f.f - M);
      C.lineJoin = C.lineCap = "round";
      i = this.keyboardLayer = {
        context:C,
        image: T,
        x: w,
        y: M,
        dpr: s,
        scale: e.scale,
        labels: e.showKeyLabels,
        numpad: c,
        layout: l,
        platform: h,
        lang: d,
        mirror: r,
        cpu: this.cpuMode,
      };
    }
    if(i.lights!==lights || i.background!==e.streamBackground){
      const c=i.context;
      c.save();
      c.resetTransform();
      c.clearRect(0,0,i.image.width,i.image.height);
      c.restore();
      if(!lights && i.unlit){
        c.save();c.resetTransform();c.drawImage(i.unlit,0,0);c.restore();
      }else{
        drawKeyboard(c,o,e,n);
        // One immutable unlit board, shared by all releases. Never cache a
        // history of typed combinations or allocate per-key images.
        if(!lights){
          const base=document.createElement("canvas");
          base.width=i.image.width;base.height=i.image.height;
          const target=base.getContext("2d");
          if(target){target.drawImage(i.image,0,0);i.unlit=base;}
        }
      }
      i.lights=lights;
      i.background=e.streamBackground;
    }
    a.save();
    a.resetTransform();
    a.drawImage(i.image, i.x, i.y);
    a.restore();
  }
  ellipse(o, e, n, s, a, i, r = 0) {
    const l = this.ctx;
    l.beginPath();
    l.ellipse(o, e, n, s, r, 0, Math.PI * 2);
    l.fillStyle = a;
    l.fill();
    i && ((l.strokeStyle = i), (l.lineWidth = 2), l.stroke());
  }
  roundRect(o, e, n, s, a, i, r) {
    const l = this.ctx;
    l.beginPath();
    Be(l, o, e, n, s, a);
    l.fillStyle = i;
    l.fill();
    r && ((l.strokeStyle = r), (l.lineWidth = 1.5), l.stroke());
  }
  shadow(o, e, n, s, a) {
    const i = this.ctx;
    i.save();
    i.translate(o, e);
    i.scale(n, s);
    const r = i.createRadialGradient(0, 0, 0, 0, 0, 1);
    r.addColorStop(0, `rgba(25,23,27,${a})`);
    r.addColorStop(1, "rgba(25,23,27,0)");
    this.ellipse(0, 0, 1, 1, r);
    i.restore();
  }
  drawArm(o, e, n) {
    const { start: s, control: a, paw: i, grip: r, fold: l } = armPose(o, e);
    drawPaw(this.ctx, s, a, i, r, n, 0, e === "right", l);
  }
  drawBubbles(o, e, n) {
    const s = this.ctx,
      a = ao(n.keyboardLayout, o.layout),
      i = o.platform ?? io();
    o.bubbles.forEach((r) => {
      const l = Math.max(0, (e - r.atMs) / 1e3),
        h = Math.min(1, l * 10) * Math.min(1, (Gs(r.code) / 1e3 - l) * 3);
      if (h <= 0) return;
      const masked = o.privacy || n.privacyMode;
      if (masked !== (r.code === "Masked")) return;
      const d = masked ? r.mask : Zi(r.code, a, i);
      s.save();
      s.globalAlpha = h;
      s.font = "600 14px -apple-system, sans-serif";
      const c = Math.max(28, s.measureText(d).width + 18),
        side = r.code === "MouseLeft" ? -1 : r.code === "MouseRight" ? 1 : 0,
        f = r.x + side * (c / 2 + 4) + Math.sin(r.id * 2.4) * l * 6,
        u = r.y - l * 65,
        { x: y, y: p } = Er(f, u, c, 28, n.scale, n.mirrorMode);
      s.translate(y, p);
      n.mirrorMode && s.scale(-1, 1);
      this.roundRect(-c / 2, 3, c, 25, 8, "#595459");
      this.roundRect(-c / 2, 0, c, 25, 8, "#fffdf6", "#b0aaab");
      s.fillStyle = "#302d32";
      s.textAlign = "center";
      s.textBaseline = "middle";
      s.fillText(d, 0, 12);
      s.restore();
    });
  }
  drawSleep(pose,settings,side=1) {
    const ctx=this.ctx;
    const t=settings.reducedMotion ? 0 : (pose.napTime??pose.time);
    const green=settings.streamBackground==="green";
    ctx.save();
    const anchor=side===1 ? 276 : (pose.lie ? 121 : 170);
    // Keep the entire trail inside the backing canvas, including mirrored
    // layouts with a numpad. Apply one correction so the Zs can still drift.
    const {a,e}=ctx.getTransform();
    const start=anchor+(pose.shift||0);
    const edge=e+a*(start+side*25);
    const pad=17*Math.abs(a);
    const offset=(Math.max(pad,Math.min(ctx.canvas.width-pad,edge))-edge)/a;
    ctx.translate(start+offset,135+78*(pose.lie||0));
    ctx.fillStyle=green?"#ffe3ae":"#d8e5ff";
    ctx.strokeStyle="#424660";
    ctx.lineWidth=2.6;
    ctx.textAlign="center";
    ctx.textBaseline="middle";
    ctx.font="bold 20px Georgia, serif";
    // Three overlapping glyphs share the existing render clock. Each reset
    // happens while transparent, including when the canvas is mirrored.
    for(let i=0;i<3;i++){
      const u=(t/3.6+i/3)%1;
      const size=.66+.57*u;
      ctx.save();
      ctx.globalAlpha*=Math.min(1,u*5,(1-u)*3.4)*Math.min(1,(pose.napTime??1)*2);
      ctx.translate(side*(24*u+5*Math.sin(u*6.28)),-65*u);
      ctx.scale(settings.mirrorMode?-size:size,size);
      ctx.rotate(.16*Math.sin(u*6.28));
      const glyph=i===0?"Z":"z";
      ctx.strokeText(glyph,0,0);
      ctx.fillText(glyph,0,0);
      ctx.restore();
    }
    ctx.restore();
  }
}
function Er(t, o, e, n, s, a = false) {
  const i = s * Dt,
    r = 4 / i,
    l = a ? W.width - W.anchorX : W.anchorX,
    h = a ? W.anchorX : W.width - W.anchorX,
    d = W.anchorX - l / i + e / 2 + r,
    c = W.anchorX + h / i - e / 2 - r,
    f = W.anchorY - W.anchorY / i + r,
    u = W.anchorY + (W.height - W.anchorY) / i - n - r;
  return {
    x: d <= c ? Math.min(c, Math.max(d, t)) : (d + c) / 2,
    y: f <= u ? Math.min(u, Math.max(f, o)) : (f + u) / 2,
  };
}
const Qr = "/assets/duel-X4pZSTD1.wav",
  Ls = (handoverTimes.duelEnd - handoverTimes.braceEnd) / 1e3;
class Ar {
  constructor() {
    this.cue = null;
    this.revision = 0;
  }
  sync(o, e) {
    const n = o !== null && e < o + Ls * 1e3 ? o : null;
    if (n === this.cue) return;
    this.cue = n;
    const s = ++this.revision;
    this.source && (this.source.stop(), this.source.disconnect(), (this.source = void 0));
    n !== null && this.play(n, s).catch((a) => console.warn("对峙配音播放失败", a));
  }
  async play(o, e) {
    const n = (this.context ??= new AudioContext());
    this.recording ??= fetch(Qr)
      .then((h) => {
        if (!h.ok) throw new Error("无法读取猫叫录音");
        return h.arrayBuffer();
      })
      .then((h) => n.decodeAudioData(h))
      .catch((h) => {
        throw ((this.recording = void 0), h);
      });
    const [s] = await Promise.all([this.recording, n.state === "running" ? void 0 : n.resume()]);
    if (e !== this.revision) return;
    const a = (o - performance.now()) / 1e3,
      i = Math.max(0, -a),
      r = Math.min(Ls, s.duration) - i;
    if (r <= 0) return;
    const l = n.createBufferSource();
    l.buffer = s;
    l.connect(n.destination);
    l.start(n.currentTime + Math.max(0, a), i, r);
    this.source = l;
  }
  dispose() {
    this.sync(null, performance.now());
    this.context && this.context.close();
  }
}
document.body.classList.toggle("preview", !it);
const wi = document.querySelector("#app");
wi.style.setProperty("--stage-width", W.width + "px");
const _t = wo();
wi.innerHTML = `
  <div class="preview-heading"><span class="brand-mark">${Ui}</span><div><h1>${Ao}</h1><p>${_t.about.tagline}</p></div></div>
  <div class="stage-shell">
    <section class="pet-stage" aria-label="${Ao}">
      <canvas id="pet" role="img" aria-label="${Ao}"></canvas>
      <div class="preview-tag"><span></span>${_t.status.preview}</div>
      <div class="pet-controls">
        <span class="status-pill" id="status" hidden><span class="status-dot"></span><span id="status-text"></span><button id="dismiss-notice" type="button" class="icon-button" hidden>×</button></span>
      </div>
      <div class="toast" id="toast" role="status" hidden></div>
    </section>
  </div>
  <section class="preview-footer"><div class="demo-buttons"><button data-demo="typing">${_t.preview.typing}</button><button data-demo="hold">${_t.preview.hold}</button><button data-demo="mouse">${_t.preview.mouse}</button><button data-demo="petting">${_t.preview.petting}</button><button id="preview-prefs">${_t.preview.settings}</button></div><p>${_t.preview.note}</p></section>
`;
const Lt = (t) => document.querySelector(t),
  bo = Lt("#pet"),
  we = new SceneRenderer(bo);
let D = {
  ...Ws,
};
const st = new PoseController(D),
  Ht = new DjController(),
  _e = new DeskTransition(),
  Me = new Handover(),
  Xe = new Ki(),
  Mi = new Ar();
let partner = null;
const life=new Life();
let rendered, companion;
let Wt = null,
  Rs = 0,
  bt = null,
  ue,
  qt,
  Es,
  Qs = "",
  be = performance.now(),
  un = be,
  cn = "",
  Si = [],
  je = null,
  $o = false,
  Ti = [];
const Nt = (t) => Math.round(t / 3) * 3;
function Ci(t) {
  const o = headOffset(t);
  return [
    Math.round(t.mouse.x),
    Math.round(t.mouse.y),
    Nt(t.tail),
    Nt(t.tailTip),
    Nt(o.x),
    Nt(o.y),
    Nt(t.trunk.x),
    Nt(t.trunk.y),
    Math.round(t.headYaw * 16),
    Math.round(t.headPitch * 20),
    Math.round(headRoll(t) * 45),
    Nt(t.earLeft),
    Nt(t.earRight),
    Math.round(t.breath),
  ];
}
let $e = false,
  so = false,
  pn = "",
  qe = true,
  yn = true,
  Se = false,
  Oo = false,
  to = null,
  Pi = false;
let suspended = false;
const Gt = () => !suspended && (it ? qe && yn : !document.hidden);
window.addEventListener("pet-suspend", ({detail}) => {
  if(suspended===detail)return;
  suspended=detail;
  An();
  if (suspended) {
    // Keep the same idle timestamps as the pose controllers while hidden.
    we.keyboardLayer=we.mouseLayer=undefined;
    partner?.controller.resetInput(true);
    st.resetInput(true);
    Ht.reset();
  }
  else { un = performance.now(); Ce(); }
});
let As = 0;
function Br(t) {
  const o = Lt("#toast");
  o.textContent = t;
  o.hidden = false;
  clearTimeout(Es);
  Es = setTimeout(() => {
    o.hidden = true;
  }, 4500);
}
function Oe(t) {
  console.error(t);
  Br(typeof t == "string" ? Vi(t) : wo().toast.failed);
}
function En(t) {
  Wt = Me.frame(t, D.scale);
  Mi.sync(D.duelVoice ? Me.duelStart : null, t);
}
function vo(t) {
  const o = D.workMode === "dj",
    e = t.workMode === "dj";
  o !== e && (st.resetInput(), e || Ht.reset(), (cn = ""));
  if (e && t.paused) Ht.reset();
  life.configure(D,t);
  Xe.configure(D, t);
  t.clickThrough && Co();
  D = {
    ...t,
  };
  const switched = !!partner !== !!D.duo;
  if(switched){
    st.resetInput();
    st.gripUntil = 0;
    st.pose.mouseReach = 0;
    we.keyboardLayer = undefined;
    _e.finish();
    partner = D.duo ? new Partner(D,st.platform) : null;
  }
  if(partner) {
    if(o!==e) partner.controller.resetInput();
    partner.configure(D,st);
  } else st.configure(D);
  window.dispatchEvent(new CustomEvent("pet-config", { detail: D }));
  Ni(Xi(D.language, D.systemLanguage));
  const n = performance.now();
  _e.select(D.workMode, n, !partner && !D.reducedMotion && Gt() && !D.paused);
  Me.select(D.breed, n, !partner && !switched && D.handoverAnimation && Gt() && !D.paused);
  En(n);
  Qn();
  ue?.setSettings(t);
  document.body.classList.toggle("is-private", D.privacyMode);
  document.body.classList.toggle("is-paused", D.paused);
  document.documentElement.style.background =
    !Se && D.streamBackground === "green" ? Zo.green : Zo.transparent;
  He();
  Ze();
  Ce();
}
function Qn() {
  const t = ta(D, D.breed),
    o = wo();
  bo.setAttribute(
    "aria-label",
    Wt
      ? qn(o.status.switching, {
          breed: t,
        })
      : qn(o.status.petHere, {
          breed: t,
        }),
  );
}
async function zr(t) {
  const o = ++As;
  try {
    const e = await pt.updateSettings(t);
    o === As && vo(e);
  } catch (e) {
    Oe(e);
    vo(D);
  }
}
let Qe = false,
  Ne = false;
const ve = Lt("#dismiss-notice");
ve.addEventListener("click", () => {
  Qe = true;
  Ne = false;
  He();
});
function He() {
  const t = bt?.permissions,
    o = wo().status;
  let e = o.preview;
  if (it) {
    e = "";
    if (Ne && !Qe) e = o.connectFailed;
    else if (D.workMode === "dj")
      !Qe && Ht.audioStatus() === "permission_required"
        ? (e = o.djAudioPermission)
        : !Qe && Ht.audioStatus() === "unsupported" && (e = o.djAudioUnsupported);
    else if (!Qe && t && !t.listenerRunning) {
      let n = o.guideSettings;
      t.supported ? t.inputMonitoring && (n = o.guideReopen) : (n = o.guideUnsupported);
      e = `${o.disconnected}
${n}`;
    }
  } else
    D.privacyMode
      ? (e = bt?.typingActive ? o.privacyTyping : o.privacyIdle)
      : D.paused && (e = o.paused);
  ve.hidden = !it || !e;
  ve.setAttribute("aria-label", o.dismissNotice);
  ve.title = o.dismissNotice;
  e !== Qs && ((Qs = e), (Lt("#status-text").textContent = e), (Lt("#status").hidden = !e), Ze());
  Lt("#status").classList.toggle("needs-permission", it && !!e);
  Lt("#status").classList.toggle("private-status", !it && D.privacyMode);
}
async function Ze() {
  const t = [],
    o = Lt(".pet-stage").getBoundingClientRect();
  if (!ve.hidden) {
    const e = ve.getBoundingClientRect();
    e.width >= 1 &&
      e.height >= 1 &&
      t.push({
        kind: "control",
        x: e.left - o.left,
        y: e.top - o.top,
        width: e.width,
        height: e.height,
      });
  }
  Si = t;
  await ki();
}
async function ki(t = Ci(st.pose)) {
  Ti = t;
  const [o, e, n, s, a, i, r, l] = t,
    h = xn(st.pose),
    d = Wt ? kr(Wt, st.pose) : void 0;
  je = [
    ...ua(
      D.scale,
      {
        x: o,
        y: e,
      },
      n,
      s,
      {
        x: a,
        y: i,
      },
      {
        x: r,
        y: l,
      },
      h,
      d,
      D.mirrorMode,
      D.workMode,
    ),
    ...Si,
  ];
  if (!$o) {
    $o = true;
    try {
      for (; je; ) {
        const c = je;
        je = null;
        const f = JSON.stringify(c);
        f !== cn && (await pt.hitRegions(c), (cn = f));
      }
    } catch (c) {
      Oe(c);
    } finally {
      $o = false;
    }
  }
}
function Li() {
  qt ||
    ((qt = document.createElement("div")),
    (qt.className = "preview-settings"),
    document.body.append(qt),
    (ue = Ji(qt, () => {
      qt?.remove();
      qt = void 0;
      ue = void 0;
    })),
    ue.setSettings(D),
    bt && ue.setStatus(bt),
    qt.querySelector("#close-settings")?.focus());
}
function Bs(t) {
  const o = bt,
    e = Gt();
  Ne && (Ne = false);
  bt = t;
  if(e && !D.paused && D.workMode==="desk") life.receive(t,o,!!partner);
  D.workMode !== "dj" && (Xe.receive(t, D, it ? qe : e), e && (partner ? partner.receive(t,st) : st.receive(t)));
  if (!o || t.paused!==o.paused || t.privacy!==o.privacy || t.typingActive!==o.typingActive || it) He();
  ue?.setStatus(t);
  D.workMode !== "dj" &&
    (!o ||
      t.cursor.x !== o.cursor.x ||
      t.cursor.y !== o.cursor.y ||
      t.pulses[t.pulses.length - 1]?.id !== o.pulses[o.pulses.length - 1]?.id ||
      t.maskedBubbles?.at(-1)?.id !== o.maskedBubbles?.at(-1)?.id ||
      t.typingActive !== o.typingActive ||
      t.keys.length !== o.keys.length ||
      t.buttons.length !== o.buttons.length ||
      t.inputLayout !== o.inputLayout ||
      t.capsLock !== o.capsLock ||
      t.paused !== o.paused ||
      t.privacy !== o.privacy ||
      t.systemPrivacy !== o.systemPrivacy) &&
    Ce(!!o && (t.keys.length!==o.keys.length || t.buttons.length!==o.buttons.length ||
      t.pulses.at(-1)?.id!==o.pulses.at(-1)?.id ||
      t.maskedBubbles?.at(-1)?.id!==o.maskedBubbles?.at(-1)?.id));
}
async function Ri() {
  if (!it) return;
  const t = () =>
    Math.abs(window.innerWidth - W.width) <= 3 && Math.abs(window.innerHeight - W.height) <= 3;
  if (t()) {
    so = false;
    return;
  }
  for (let o = 0; o < 2 && !t(); o++)
    try {
      pn = await pt.resetWindowBounds(
        Math.round(W.width * devicePixelRatio),
        Math.round(W.height * devicePixelRatio),
      );
      await new Promise((e) => setTimeout(e, 300));
    } catch (e) {
      console.warn("窗口尺寸校准失败", e);
    }
  t()
    ? (so = false)
    : ((so = true),
      console.warn(
        "视口与场景不一致",
        window.innerWidth,
        window.innerHeight,
        window.devicePixelRatio,
      ));
}
function Wr() {
  const t = we.drawTargetContext();
  t.save();
  t.setTransform(1, 0, 0, 1, 0, 0);
  t.fillStyle = "#b3261e";
  t.font = `600 ${Math.round(13 * devicePixelRatio)}px sans-serif`;
  const o = `视口 ${window.innerWidth}×${window.innerHeight} @${devicePixelRatio.toFixed(2)}x${pn ? ` · ${pn}` : ""}`;
  t.fillText(o, 8 * devicePixelRatio, 18 * devicePixelRatio);
  t.restore();
  we.markFullDirty();
}
let Ho = 0;
function Dr(t) {
  const o = Math.min(0.08, (t - un) / 1e3),
    e = st.update(o, Date.now()),
    n = D.workMode === "dj",
    s = _e.frame(t, D.scale),
    a = n || s ? Ht.applyToPose(e, o, D.paused, D.reducedMotion) : null;
  s && _e.applyToPose(e, s);
  const i = Wt !== null;
  En(t);
  (i || Wt) && (e.bubbles.length = 0);
  i && !Wt && Qn();
  const now = Date.now();
  life.moving=false;
  rendered=e;
  companion=partner?.update(o,now,a,D);
  if(Wt){life.key.last=now;life.key.napStart=null;life.key.depth=0;}
  if(!D.paused && !D.reducedMotion && !n && !s && !Wt){
    rendered=life.frame(e,1,now,!!partner);
    if(companion){
      companion=life.frame(companion,-1,now,true);
      [rendered,companion]=life.pair(rendered,companion,now);
    }
  }
  we.draw(rendered,D,now,Wt,a,s,companion);
  un = t;
  be = t;
  it && (Ho === 0 || t - Ho >= 5e3) && ((Ho = t), pt.rendererHeartbeat().catch(() => {}));
  so && Wr();
  Se && Ir();
  if (!it) return; // Native Tauri hit regions are unused by the browser and WPF.
  const r = Ci(e);
  (Wt ? t - Rs >= 33 : i || r.some((l, h) => l !== Ti[h])) && ((Rs = t), ki(r));
}
function Ir() {
  const t = we.readPixels();
  t &&
    ((to = t),
    !Oo &&
      ((Oo = true),
      (async () => {
        try {
          for (; to && !$e && Gt(); ) {
            const o = to;
            to = null;
            await pt.presentWin7Frame(
              o.data,
              o.canvasWidth,
              o.canvasHeight,
              o.x,
              o.y,
              o.width,
              o.height,
            );
          }
        } catch (o) {
          console.warn("原生表面刷新失败", o);
        } finally {
          Oo = false;
        }
      })()));
}
// Keep one outstanding frame request. Input wakes an idle or sleeping cat
// without waiting for the background timer, even while the window is unfocused.
const xo = 1000 / 60;
let wakeUntil = 0;
function scheduleActive() {
  if (Jt !== undefined) return;
  clearTimeout(mo);
  Jt = requestAnimationFrame(() => Ie(performance.now()));
  // WebView can delay animation callbacks when its host loses focus.
  mo = setTimeout(() => Ie(performance.now()), 27);
}
let zs = 0,
  Jt,
  mo,
  ee;
if (it && typeof Worker < "u")
  try {
    ee = new Worker(new URL("/assets/frame-clock.worker.js", import.meta.url), {
      type: "module",
    });
    ee.onmessage = () => Ie(performance.now());
  } catch {
    ee = void 0;
  }
function An() {
  Jt !== void 0 && cancelAnimationFrame(Jt);
  window.clearTimeout(mo);
  ee?.postMessage(-1);
  Jt = mo = void 0;
}
function Ei(t, o) {
  window.clearTimeout(mo);
  if (ee) {
    ee.postMessage(t);
    o && !Se && Jt === void 0 && (Jt = requestAnimationFrame(Ie));
    return;
  }
  o && !Se && Jt === void 0 && (Jt = requestAnimationFrame(Ie));
  mo = window.setTimeout(() => Ie(performance.now()), t);
}
function Qi(t) {
  Ei(t, true);
}
function Ce(discrete=false) {
  if (!Pi || $e || !Gt()) return;
  const t = performance.now() - be;
  if (!it) {
    wakeUntil = performance.now() + 220;
    if ((discrete && t >= 5) || (t >= xo - 1 && Jt === undefined)) Ie(performance.now(),discrete);
    else scheduleActive();
    return;
  }
  if (t >= xo - 1) {
    Ie(performance.now());
    return;
  }
  Qi(Math.max(4, Math.ceil(xo - t)));
}
function Ie(t,urgent=false) {
  An();
  if (!($e || !Gt())) {
    if (t - be >= (it ? xo - 1 : 7.5) || urgent)
      try {
        Dr(t);
        zs = 0;
      } catch (o) {
        ++zs === 1 &&
          (console.error("绘制失败", o), pt.diagNote(`render ${o?.message ?? o}`).catch(() => {}));
        be = t;
      }
    if (!it) {
      if (D.paused && !Me.playing && !_e.playing && be===t) return;
      const buddy=partner?.controller.pose;
      const idleFor = Date.now() - Math.max(st.lastAction,partner?.controller.lastAction ?? 0);
      const decorOnly = !Me.playing && !_e.playing && idleFor > 1200 && D.workMode === 'desk' &&
        !st.pose.active && !buddy?.active && !buddy?.bubbles.length && !st.pose.bubbles.length && t >= wakeUntil;
      if((rendered?.walk || companion?.walk) && !D.paused){
        scheduleActive();
      } else if(life.moving && t>=wakeUntil && !st.pose.active && !buddy?.active){
        mo=setTimeout(()=>Ie(performance.now()),30);
      } else if (decorOnly) {
        // Keep idle ear twitches and blinks from doubling the pair's redraw rate.
        const delay = rendered.sleeping && (!buddy || companion?.sleeping) ? (D.reducedMotion ? 200 : 100) : buddy?.smoothFrame || st.pose.smoothFrame ? 42 : 90;
        mo = setTimeout(() => Ie(performance.now()), delay);
      } else if (buddy?.smoothFrame || buddy?.bubbles.length || st.pose.smoothFrame || st.pose.active || Me.playing || _e.playing ||
          st.pose.bubbles.length || t < wakeUntil || (D.workMode==="dj" && Ht.isPlaying())) {
        scheduleActive();
      } else {
        mo=setTimeout(() => Ie(performance.now()),st.pose.sleeping && (!buddy || buddy.sleeping) ? 125 : idleFor > 1500 ? 75 : 52);
      }
      return;
    }
    if (
      ((st.pose.active || st.pose.smoothFrame || (D.workMode === "dj" && Ht.isPlaying())) &&
        !D.paused) ||
      Me.playing ||
      _e.playing ||
      st.pose.bubbles.length
    ) {
      const o = performance.now() - be;
      Qi(Math.max(4, Math.ceil(xo - o)));
    } else Ei(33, false);
  }
}
function Ai() {
  An();
  Co();
  st.resetInput();
  partner?.controller.resetInput();
  un = performance.now();
  Gt() ? Ce() : (bt && (!it || !qe) && Xe.receive(bt, D, false), _e.finish(), Gr());
}
Lt(".pet-stage").addEventListener("contextmenu", (t) => {
  t.preventDefault();
  it && pt.showPetMenu().catch(Oe);
});
let Co = () => {};
if (it && !navigator.platform.startsWith("Mac")) {
  let t = null;
  bo.addEventListener("pointerdown", (o) => {
    o.button === 0 &&
      !o.ctrlKey &&
      (t = {
        x: o.clientX,
        y: o.clientY,
      });
  });
  bo.addEventListener("pointermove", (o) => {
    t && Math.hypot(o.clientX - t.x, o.clientY - t.y) > 5 && ((t = null), pt.drag().catch(Oe));
  });
  window.addEventListener("pointerup", () => {
    t = null;
  });
  Co = () => {
    t = null;
  };
}
window.addEventListener("blur", () => {
  Co();
  st.resetInput();
  partner?.controller.resetInput();
});
function Gr() {
  if (!Me.playing) return;
  const t = performance.now();
  Me.select(D.breed, t, false);
  En(t);
  Qn();
  Ze();
}
document.addEventListener("visibilitychange", () => {
  it || Ai();
});
function Bn() {
  we.resize();
  Ze().catch(() => {});
  Ri().catch(() => {});
  Ce();
}
window.addEventListener("resize", Bn);
let Ae = null;
function Bi() {
  Ae?.();
  Ae = null;
  if (typeof window.matchMedia != "function") return;
  const t = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`),
    o = () => {
      Bi();
      Bn();
    };
  typeof t.addEventListener == "function"
    ? (t.addEventListener("change", o), (Ae = () => t.removeEventListener("change", o)))
    : typeof t.addListener == "function" && (t.addListener(o), (Ae = () => t.removeListener(o)));
}
Bi();
let zi = null,
  Wi = null;
it &&
  qi(
    async () => {
      const { listen: t } = await import("./event.js").then((o) => o.j);
      return {
        listen: t,
      };
    },
    __vite__mapDeps([0, 1]),
  )
    .then(({ listen: t }) =>
      Promise.all([
        t("pet-dpi-changed", () => Bn()),
        t("dj-audio", (o) => {
          const e = Ht.audioStatus();
          Ht.receiveAudio(o.payload);
          Ht.audioStatus() !== e && He();
          D.workMode === "dj" && Ce();
        }),
      ]),
    )
    .then(([t, o]) => {
      $e ? (t(), o()) : ((zi = t), (Wi = o));
    })
    .catch(() => {});
for (const t of document.querySelectorAll("[data-demo]"))
  t.addEventListener("click", () => {
    pt.demo(t.dataset.demo);
    t.classList.add("playing");
    setTimeout(() => t.classList.remove("playing"), 1400);
  });
it || Lt("#preview-prefs").addEventListener("click", Li);
async function Yr() {
  try {
    let t = false,
      o = false,
      e = false;
    const n = await pt.start(
      Bs,
      (a) => {
        t = true;
        vo(a);
      },
      (a) => {
        const i = Gt();
        (a === "hide" || a === "show") && ((o = true), (qe = a === "show"));
        (a === "exposed" || a === "occluded") && ((e = true), (yn = a === "exposed"));
        i !== Gt() ? Ai() : a === "hide" && bt && Xe.receive(bt, D, false);
      },
    );
    Se = !!n.win7Layered;
    n.platform && st.setPlatform(n.platform);
    we.setCpuSurface(Se);
    o || (qe = !n.hidden);
    e || (yn = n.exposed ?? true);
    t || vo(n.settings);
    Bs(n.input);
    Ze().catch(() => {});
    Ri().catch(() => {});
    if (ji && "locks" in navigator && navigator.locks?.request)
      try {
        navigator.locks
          .request("clack-clack-keepalive", () => new Promise(() => {}))
          .catch(() => {});
      } catch {}
    const s = new URLSearchParams(location.search).get("demo");
    !it && s && setTimeout(() => pt.demo(s), 600);
    it ||
      Object.assign(window, {
        __mosslingDebug: {
          musicPlaying: () => Ht.isPlaying(),
          desktopInput: (data) => {
            if (data.action === "resetInput") {st.resetInput(true);partner?.controller.resetInput(true);}
            pt.desktopInput(data);
          },
          demo: (a) => pt.demo(a),
          openSettings: Li,
          setSettings: (a) => zr(a),
          snapshot: () => ({
            settings: D,
            input: bt,
            actions:[rendered?.action,companion?.action],
            headphones:companion?.headphones!==undefined,
            pairShift:rendered?.shift??0, light:companion?.headphones??0, accent:companion?.accent??0,
            partner: partner?.controller.pose ?? null,
            pose: {
              ...st.pose,
              pressed: [...st.pose.pressed],
              buttons: [...st.pose.buttons],
              flashes: [...st.pose.flashes],
            },
          }),
        },
      });
  } catch (t) {
    Oe(t);
    bt || ((Ne = true), He());
  }
  Pi = true;
  Ce();
}
window.addEventListener("beforeunload", () => {
  $e = true;
  Ae?.();
  zi?.();
  Wi?.();
  An();
  ee?.terminate();
  Xe.dispose();
  Mi.dispose();
  pt.dispose();
});
Yr();
export {};
export function pulse(frame) {
  if(suspended || D.paused || D.workMode!=="dj")return;
  Ht.receiveAudio(frame);
  Ce();
}
