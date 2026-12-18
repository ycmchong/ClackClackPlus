process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
// node tail-smoke.cjs [optional contact sheet.png] after node build.cjs
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

(async () => {
  const browser = await chromium.launch({channel:"chrome"});
  try {
    const page = await browser.newPage({deviceScaleFactor:1});
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.addInitScript(() => {
      window.now = 100000;
      Date.now = () => window.now;
      Math.random = () => .5;
    });
    await page.goto(pathToFileURL(path.resolve("Clack-Clack.html")).href);
    await page.waitForFunction(() => window.__mosslingDebug);
    const result = await page.evaluate(async () => {
      const api = window.__mosslingDebug, canvas = document.querySelector("#pet");
      const sheet = document.createElement("canvas"), ctx = sheet.getContext("2d");
      const breeds = [...document.querySelector("#cats").options].map(o => o.value);
      sheet.width = 440;
      sheet.height = Math.ceil(breeds.length / 2) * 148;
      ctx.fillStyle = "#383838";
      ctx.fillRect(0,0,sheet.width,sheet.height);
      await api.setSettings({duo:false, scale:1, mirrorMode:true, handoverAnimation:false});
      window.now += 30000;
      for (const [i, breed] of breeds.entries()) {
        await api.setSettings({breed});
        await new Promise(resolve => setTimeout(resolve,160));
        if (api.snapshot().actions[0] !== "nap") throw Error(`not sleeping: ${breed}`);
        ctx.drawImage(canvas,112,215,220,148,(i%2)*220,Math.floor(i/2)*148,220,148);
      }
      // Sample the underside of the mirrored rump, beyond the paws and below the flank patch.
      const index = breeds.indexOf("calico");
      const x = (index%2)*220, y = Math.floor(index/2)*148;
      const rgba = ctx.getImageData(x+24, y+111, 78, 19).data;
      let orange = 0, black = 0;
      for (let i=0; i<rgba.length; i+=4) {
        if (rgba[i]>205 && rgba[i+1]<165 && rgba[i+2]<100) orange++;
        if (rgba[i]<50 && rgba[i+1]<50 && rgba[i+2]<50) black++;
      }
      // The white tip needs its own visible outline before the white foreleg.
      const tip = ctx.getImageData(x+74, y+101, 8, 10).data;
      let outlinedRows = 0;
      for (let row=0; row<10; row++) {
        const pixels = tip.subarray(row*32, (row+1)*32);
        if (pixels.some((v, i) => i%4 === 0 && v < 230)) outlinedRows++;
      }
      return {orange, black, outlinedRows, image:sheet.toDataURL()};
    });
    if (process.argv[2]) require("node:fs").writeFileSync(process.argv[2], Buffer.from(result.image.split(",")[1],"base64"));
    assert.deepEqual(errors, []);
    assert.ok(result.orange > 100 && result.black > 100,
      `missing calico tail bands: orange=${result.orange}, black=${result.black}`);
    assert.ok(result.outlinedRows >= 6, `tail tip hidden: ${result.outlinedRows} outlined rows`);
    console.log("Sleeping breeds OK; calico tail pixels:",result.orange,result.black);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode=1; });
