process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
const {chromium}=require('playwright');
const fs=require('node:fs'), assert=require('node:assert/strict');

(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try {
  const p=await b.newPage({viewport:{width:1050,height:840},locale:'zh-CN'});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>{window.now=100000;Date.now=()=>window.now;Math.random=()=>.5});
  await p.goto(require('url').pathToFileURL(require('path').resolve('Clack-Clack.html')).href);
  await p.waitForFunction(()=>window.__mosslingDebug);
  const sheet=await p.evaluate(async()=>{
   const api=__mosslingDebug, canvas=document.querySelector('#pet'), ids=Array.from(document.querySelector('#cats').options,o=>o.value);
   const sheet=document.createElement('canvas');
   sheet.width=13*152;sheet.height=4*160;
   const ctx=sheet.getContext('2d');
   ctx.fillStyle='#353434';ctx.fillRect(0,0,sheet.width,sheet.height);
   const wait=ms=>new Promise(r=>setTimeout(r,ms));
   await api.setSettings({handoverAnimation:false,duo:false,autoSwap:false});
   for(const [row,time] of [100000,122500,129000,140000].entries()){
    window.now=time;
    for(const [col,breed] of ids.entries()){
     await api.setSettings({breed,workMode:row===3?'dj':'desk',duo:row===3,mouseBreed:breed,reducedMotion:row===3});
     await wait(86);
     const s=api.snapshot();
     if(row===1 && s.actions[0]!=='yawn' || row===2 && s.actions[0]!=='nap' || row===3 && !s.headphones) throw Error(breed+' '+row);
     const x=row===3?150:row===2?190:231, y=row===2?281:165;
     ctx.drawImage(canvas,x-75,y-80,150,159,col*152,row*160,150,159);
    }
   }
   return sheet.toDataURL().split(',')[1];
  });
  fs.writeFileSync('artifacts/expressions.png',Buffer.from(sheet,'base64'));
  assert.deepEqual(errors,[]);console.log("13 breeds × 4 states OK");
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
