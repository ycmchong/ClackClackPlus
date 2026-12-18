process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
const {chromium}=require('playwright'), sharp=require('sharp'), assert=require('node:assert/strict');

(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1050,height:840}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{window.now=100000;Date.now=()=>now;Math.random=()=>.5});
  await page.goto(require('node:url').pathToFileURL(require('node:path').resolve('Clack-Clack.html')).href);
  await page.waitForFunction(()=>window.__mosslingDebug);
  const frames=await page.evaluate(async()=>{
    const api=__mosslingDebug,c=document.querySelector('#pet'),out=document.createElement('canvas');
    out.width=480;out.height=260;
    const ctx=out.getContext('2d'),list=[],wait=ms=>new Promise(r=>setTimeout(r,ms));
    await api.setSettings({duo:true,keyboardBreed:'devon',mouseBreed:'american',handoverAnimation:false});
    for(let i=0;i<36;i++){
      window.now=130000+i*100;await wait(140);
      if(api.snapshot().actions.some(a=>a!=='nap'))throw Error('unexpected wake');
      ctx.fillStyle='#303033';ctx.fillRect(0,0,480,260);
      ctx.drawImage(c,38,150,480,260,0,0,480,260);
      list.push(out.toDataURL().split(',')[1]);
    }
    return list;
  });
  const buffers=await Promise.all(frames.map(src=>sharp(Buffer.from(src,'base64')).removeAlpha().raw().toBuffer()));
  const pixels=(buffer,x,y,w,h)=>sharp(buffer,{raw:{width:480,height:260,channels:3}}).extract({left:x,top:y,width:w,height:h}).raw().toBuffer();
  for(const [x,y,w,h] of [[308,99,54,33],[309,0,63,96],[119,95,53,34]]){
    const regions=await Promise.all(buffers.map(b=>pixels(b,x,y,w,h)));
    assert.ok(new Set(regions.map(b=>b.toString('base64'))).size>5);
  }
  await sharp(Buffer.concat(buffers),{raw:{width:480,height:260*36,channels:3,pageHeight:260}})
    .gif({delay:100,loop:0}).toFile('artifacts/sleep-preview.gif');
  assert.equal((await sharp('artifacts/sleep-preview.gif',{animated:true}).metadata()).pages,36);
  assert.deepEqual(errors,[]);console.log('36 frames, back and glyph motion OK');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
