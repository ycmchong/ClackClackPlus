process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
const {chromium}=require('playwright');
const assert=require('node:assert/strict');

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    const page=await browser.newPage({viewport:{width:1050,height:840}});
    await page.addInitScript(()=>{
      const proto=CanvasRenderingContext2D.prototype, draw=proto.drawImage;
      window.layers={};
      proto.drawImage=function(image,...rest){
        if(this.canvas.id==='pet' && image instanceof HTMLCanvasElement)
          layers[image.width===image.height?'mouse':'keyboard']=image;
        return draw.call(this,image,...rest);
      };
    });
    await page.goto(require('node:url').pathToFileURL(require('node:path').resolve('Clack-Clack.html')).href);
    await page.waitForFunction(()=>window.__mosslingDebug);
    const result=await page.evaluate(async()=>{
      const api=__mosslingDebug, wait=ms=>new Promise(r=>setTimeout(r,ms));
      const keys=held=>api.desktopInput({action:'keycaps',held});
      await api.setSettings({duo:true,showKeyLabels:true,showKeyBubbles:true,privacyMode:false,handoverAnimation:false});
      await wait(400);
      const {mouse,keyboard}=layers;
      const up=keyboard.toDataURL(), idle=mouse.toDataURL();
      keys(['KeyA']);await wait(100);
      const down=keyboard.toDataURL();
      await wait(180);
      const held=keyboard.toDataURL();
      keys([]);await wait(180);
      const released=keyboard.toDataURL();
      await api.setSettings({workMode:'dj'});await wait(240);
      await api.setSettings({workMode:'desk'});await wait(540);
      const x=api.snapshot().partner.mouse.x;
      const stable=idle===layers.mouse.toDataURL();
      await api.setSettings({mirrorMode:true,showNumpad:true});await wait(220);
      return [up!==down,held===down,up===released,stable,x>=165 && x<=198,layers.keyboard.width>keyboard.width];
    });
    console.log('press/hold/release/mouse/position/numpad',result);
    assert.ok(result.every(Boolean));
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
