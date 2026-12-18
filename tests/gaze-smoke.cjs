process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
// Run after node build.cjs. Optional argument: PNG of the mirrored pair looking up-right.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ deviceScaleFactor: 1 });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
    await page.clock.pauseAt(new Date("2026-01-01T00:00:01Z"));
    await page.addInitScript(() => {
      // Read the actual iris ellipses after the head and canvas transforms.
      const proto = CanvasRenderingContext2D.prototype;
      const ellipse = proto.ellipse, clear = proto.clearRect;
      window.eyes = [];
      proto.clearRect = function (...args) {
        if (this.canvas.id === "pet") window.eyes.length = 0;
        return clear.apply(this, args);
      };
      proto.ellipse = function (x, y, rx, ry, ...args) {
        if (this.canvas.id === "pet" && rx === 16.4 && ry === 14.7) {
          const m = this.getTransform();
          window.eyes.push({ x: m.e, y: m.f, width: 2 * Math.hypot(m.a * rx, m.c * ry) });
        }
        return ellipse.call(this, x, y, rx, ry, ...args);
      };
    });
    await page.goto(pathToFileURL(path.resolve("Clack-Clack.html")).href);
    await page.waitForFunction(() => window.__mosslingDebug, null, { polling: 50, timeout: 4000 });
    await page.evaluate(() => window.__mosslingDebug.setSettings({
      duo: true, keyboardBreed: "american", mouseBreed: "devon", scale: 1,
      mirrorMode: true, handoverAnimation: false, pairInteractions: false,
    }));
    async function look(x, y, settleMs = 1050) {
      await page.evaluate(({x,y}) => window.__mosslingDebug.desktopInput({ action: "move", x, y }), {x,y});
      await page.clock.runFor(settleMs);
      return page.evaluate(() => {
        const { partner, pose } = window.__mosslingDebug.snapshot();
        return (partner ? [partner, pose] : [pose]).map((p, i) => {
          const [a, b] = window.eyes.slice(i * 2, i * 2 + 2);
          return { ratio: Math.min(a.width, b.width) / Math.max(a.width, b.width),
            gap: Math.abs(a.y - b.y), distance: Math.abs(a.x - b.x), gaze: p.gaze };
        });
      });
    }
    const right = await look(1200, -550);
    if (process.argv[2]) {
      const url = await page.evaluate(() => document.querySelector("#pet").toDataURL());
      require("node:fs").writeFileSync(process.argv[2], Buffer.from(url.split(",")[1], "base64"));
    }
    const left = await look(-800, -550);
    console.log("Mirrored pair (Devon, American):", right, left);
    for (const [i, group] of [right, left].entries()) {
      for (const eye of group) {
        assert.ok(eye.ratio >= .85, "far eye compressed");
        assert.ok(eye.gap < 4 && eye.distance > 35, "eyes skewed or crowded");
        assert.ok(eye.gaze.y < -4 && eye.gaze.x * (i ? 1 : -1) > 4, "lost cursor direction");
        assert.ok(Math.hypot(eye.gaze.x, eye.gaze.y) <= 7.01, "pupils too close to edge");
      }
    }
    await page.evaluate(() => window.__mosslingDebug.setSettings({ duo: false, mirrorMode: false }));
    // A solo cat reaches for the mouse for 700 ms, then eases back to center.
    const [up] = await look(231, -550, 1500);
    const [side] = await look(1200, 171, 1500);
    assert.ok(up.gap < .2 && up.ratio > .99 && up.gaze.y < -6, "straight up");
    assert.ok(side.gaze.x > 6 && Math.abs(side.gaze.y) < .5, "horizontal tracking");
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
