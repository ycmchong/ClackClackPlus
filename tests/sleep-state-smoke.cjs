const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ viewport: { width: 1050, height: 840 } });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.addInitScript(() => {
      window.now = 100000;
      Date.now = () => now;
      Math.random = () => .5;
      const proto = CanvasRenderingContext2D.prototype;
      const clear = proto.clearRect, text = proto.fillText;
      window.glyphs = [];
      proto.clearRect = function (...args) {
        if (this.canvas.id === "pet") window.glyphs = [];
        return clear.apply(this, args);
      };
      proto.fillText = function (glyph, ...args) {
        if (this.canvas.id === "pet" && /^[Zz]$/.test(glyph)) {
          const matrix = this.getTransform();
          glyphs.push([Math.round(matrix.e), Math.round(matrix.f)]);
        }
        return text.call(this, glyph, ...args);
      };
    });
    await page.goto(pathToFileURL(path.resolve(__dirname, "../Clack-Clack.html")).href);
    await page.waitForFunction(() => window.__mosslingDebug);
    const result = await page.evaluate(async () => {
      const api = __mosslingDebug;
      const wait = () => new Promise(resolve => setTimeout(resolve, 380));
      const key = held => api.desktopInput({action:"keycaps", held});
      const hide = detail => window.dispatchEvent(new CustomEvent("pet-suspend", {detail}));
      await api.setSettings({duo:true, handoverAnimation:false, pairInteractions:true});
      now += 1900;
      key(["KeyJ"]); await wait(); key([]);
      now += 31000; await wait();
      const before = glyphs.slice(0, 3);
      key(["KeyJ"]); await wait();
      const after = glyphs;
      key([]);
      await api.setSettings({pairInteractions:false, scale:1.4, showNumpad:true});
      now += 33000; await wait();
      const normal = glyphs;
      await api.setSettings({mirrorMode:true}); await wait();
      const mirrored = glyphs;
      hide(true); now += 500; hide(false); await wait();
      const resumed = api.snapshot().actions;
      now += 4800; await wait();
      return {before,after,normal,mirrored,resumed,later:api.snapshot().actions,
        width:document.querySelector("#pet").width};
    });
    assert.equal(result.before.length, 3);
    assert.deepEqual(result.after,result.before);
    for (const group of [result.normal,result.mirrored]) {
      assert.equal(group.length,6);
      assert.ok(group.every(([x]) => x > 12 && x < result.width-12));
    }
    assert.deepEqual(result.resumed,["nap","nap"]);
    assert.deepEqual(result.later,["nap","nap"]);
    assert.deepEqual(errors,[]);
    console.log("Independent naps, canvas bounds and resume OK");
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
