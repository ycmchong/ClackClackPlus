process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
const { chromium } = require("playwright"),
  assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    // 以固定时钟驱动动画，不依赖本机帧率。
    async function run(file) {
      const page = await browser.newPage({
        locale: "zh-CN",
        viewport: { width: 1050, height: 820 },
      });
      const errors = [];
      page.on("pageerror", (e) => {
        console.log(e.stack.slice(0, 350));
        errors.push(e.message);
      });
      page.on("console", (m) => {
        if (m.type() === "error") console.log(m.text());
      });
      await page.addInitScript(() => {
        let seed = 42;
        Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      });
      await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
      await page.clock.pauseAt(new Date("2026-01-01T00:00:01Z"));
      await page.addInitScript(() => {
        const now = performance.now.bind(performance),
          zero = now(),
          raf = requestAnimationFrame;
        performance.now = () => now() - zero;
        window.requestAnimationFrame = (fn) =>
          setTimeout(() => fn(performance.now()), 16);
        window.cancelAnimationFrame = clearTimeout;
      });
      await page.goto(
        require("url").pathToFileURL(require("path").resolve(file)).href,
      );
      await page.waitForFunction(
        () =>
          window.__mosslingDebug &&
          document.querySelector("#cats").length >= 13,
        null,
        { polling: 50, timeout: 4000 },
      );
      await page.clock.runFor(250);
      let ids = await page
        .locator("#cats option")
        .evaluateAll((a) => a.map((o) => o.value));
      console.log(file, ids.length, await page.locator("#help").textContent());
      assert.equal(ids[11], "devon");
      assert.equal(ids[12], "american");
      const buttons = await page.evaluate(() => {
        const api = window.__mosslingDebug;
        const mouse = (flags, delta = 0) => api.desktopInput({action:"mouse", flags, delta});
        for (let i=0;i<5;i++) {
          mouse(1 << (2*i));
          if(api.snapshot().input.buttons.length !== 1) throw Error("missing mouse down");
          mouse(2 << (2*i));
          if(api.snapshot().input.buttons.length) throw Error("missing mouse up");
        }
        mouse(1024,120);
        mouse(1024,-120);
        return api.snapshot().input.pulses.map(p=>p.code);
      });
      assert.deepEqual(buttons, ["MouseLeft","MouseRight","MouseMiddle","MouseBack","MouseForward","WheelUp","WheelDown"]);
      await page.clock.runFor(110);
      const pose = await page.evaluate(()=>window.__mosslingDebug.snapshot().pose);
      assert.ok(pose.mouseReach > 0.35 && pose.keyboardReady === 0);
      for (const [x,y,sign] of [[230,-280,-1],[230,600,1],[230,33,-1]]) {
        await page.evaluate(([x,y])=>__mosslingDebug.desktopInput({action:"move",x,y}),[x,y]);
        await page.clock.runFor(160);
        const gaze=await page.evaluate(()=>__mosslingDebug.snapshot().pose.gaze);
        console.log("cursor",x,y,"gaze",gaze);
        assert.ok(sign*gaze.y>4);
      }
      const frames = {};
      async function frame(tag, ms = 96) {
        await page.clock.runFor(ms);
        frames[tag] = await page.evaluate(() => {
          let h = 0;
          for (let n of new Uint32Array(
            document
              .querySelector("#pet")
              .getContext("2d")
              .getImageData(0, 0, 600, 480).data.buffer,
          ))
            h = Math.imul(h ^ n, 16777619);
          return h;
        });
      }
      const set = (cfg) =>
        page.evaluate((cfg) => __mosslingDebug.setSettings(cfg), cfg);
      await set({ handoverAnimation: false, duelVoice: false });
      const keycaps = held => page.evaluate(held=>__mosslingDebug.desktopInput({action:"keycaps",held}),held);
      const bubbles = () => page.evaluate(()=>__mosslingDebug.snapshot().pose.bubbles.map(p=>p.code));
      await keycaps(["ControlLeft","KeyD"]);
      await keycaps(["ControlLeft","KeyD"]);
      await keycaps([]);
      assert.deepEqual((await bubbles()).slice(-2),["ControlLeft","KeyD"]);
      await set({privacyMode:true});
      await keycaps(["KeyB"]);
      await page.clock.runFor(80);
      assert.deepEqual(await bubbles(),[]);
      await page.evaluate(()=>{
        const api=__mosslingDebug;
        api.desktopInput({action:"activity"});
        api.desktopInput({action:"mouse",flags:1});
        api.desktopInput({action:"mouse",flags:2});
      });
      await page.keyboard.press("b");
      await page.clock.runFor(160);
      assert.deepEqual(await bubbles(),["Masked","Masked","Masked"]);
      const masked = await page.evaluate(()=>__mosslingDebug.snapshot().pose.bubbles);
      for(const item of masked) assert.match(item.mask,/^[@#$%&?!*+=~^]{2}$/);
      await set({showKeyBubbles:false});
      await page.keyboard.press("b");
      await page.clock.runFor(100);
      assert.deepEqual(await bubbles(),[]);
      await set({privacyMode:false,showKeyBubbles:false});
      await keycaps(["KeyX"]);
      assert.deepEqual(await bubbles(),[]);
      await set({showKeyBubbles:true});
      for (const breed of ids) {
        await set({ breed });
        await frame(breed);
      }
      assert.equal(new Set(ids).size, ids.length);
      assert.notEqual(frames.black, frames.devon);
      assert.notEqual(frames.american, frames.lihua);
      await set({ handoverAnimation: true, breed: "devon" });
      for (const ms of [900, 2300, 3300, 2100, 1200, 1000])
        await frame("swap" + ms, ms);
      await set({breed: "american"});
      for (const ms of [900, 2300, 3300, 2100, 1200, 1000])
        await frame("arrival" + ms, ms);
      assert.equal(await page.locator("#cats").inputValue(), "american");
      for (const demo of ["typing", "hold", "mouse", "petting"]) {
        await page.evaluate((d) => __mosslingDebug.demo(d), demo);
        await frame(demo, 320);
      }
      await set({ workMode: "dj" });
      await frame("desk", 550);
      await frame("dj", 3200);
      await frame("beat", 500);
      await set({ workMode: "desk" });
      await frame("return", 3200);
      await set({mirrorMode:true,streamBackground:"green"});
      await frame("mirror");
      await page.evaluate(() => __mosslingDebug.openSettings());
      await page.clock.runFor(200);
      assert.deepEqual(
        await page
          .locator("#breed option")
          .evaluateAll((opts) => opts.map((o) => o.value)),
        ids,
      );
      const pages = await page.locator("[data-page]").evaluateAll(items=>items.map(item=>item.dataset.page));
      assert.deepEqual(pages, ["general","input","privacy","about"]);
      for(const id of pages){
        await page.locator("[data-page="+id+"]").evaluate(button=>button.click());
        assert.equal(await page.locator("#page-"+id).isVisible(),true);
      }
      const {version} = require("../native/tauri.conf.json");
      assert.ok((await page.locator("#page-about .about-brand span").textContent()).endsWith(version));
      assert.equal(await page.locator("#update-card").count(),0);
      assert.equal(await page.locator(".preview-settings img").count(),0);
      assert.deepEqual(errors, []);
      await page.close();
      return frames;
    }
    const current = await run("Clack-Clack.html");
    assert.notEqual(current.arrival900, current.arrival3300);
    assert.notEqual(current.dj, current.beat);
    assert.notEqual(current.swap900, current.swap3300);
    console.log("通过品种切换、设置菜单和动画检查");
  } finally {
    await browser.close();
  }
})();
