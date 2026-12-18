process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');

(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
 const p=await b.newPage({viewport:{width:1050,height:840},locale:'zh-CN'}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.addInitScript(()=>{window.now=100000;Date.now=()=>window.now;window.seed=.1;Math.random=()=>seed});
 await p.goto(require('url').pathToFileURL(require('path').resolve('Clack-Clack.html')).href);
 await p.waitForFunction(()=>window.__mosslingDebug);
 const result=await p.evaluate(async()=>{
   const api=__mosslingDebug,set=x=>api.setSettings(x),emit=x=>api.desktopInput(x);
   const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d');
   sheet.width=960;sheet.height=4*360;
   ctx.fillStyle='#303033';ctx.fillRect(0,0,960,1440);
   const shot=i=>ctx.drawImage(document.querySelector('#pet'),34,48,480,360,(i%2)*480,(i>>1)*360,480,360);
   const wait=ms=>new Promise(r=>setTimeout(r,ms));
   let start=now;
   const frame=async ms=>{window.now=start+ms;await wait(230);return api.snapshot()};
   const list=[];
   for(const [i,seed] of [.1,.3,.7,.9,.5].entries()){
     window.seed=seed;
     await set({duo:false,handoverAnimation:false});
     await set({duo:true,keyboardBreed:'devon',mouseBreed:'american',pairInteractions:true});
     start=now;
     await frame(5000);
     const s=await frame(i===4?8900:i===1?7890:8200);
     list.push(s.actions[0]);shot(i);
     emit({action:'keycaps',held:['KeyJ']});
     const response=await frame(9200);
     if(!response.pose.pressed.includes('KeyJ') || response.actions[0]===s.actions[0])throw Error('input');
     emit({action:'keycaps',held:[]});
   }
   await set({duo:false});await set({duo:true});start=now;
   await frame(5100);emit({action:'keycaps',held:['KeyJ']});await wait(120);
   list.push((await frame(6000)).actions[1]);shot(5);
   emit({action:'keycaps',held:[]});
   await set({duo:false});await set({duo:true});start=now;
   await frame(5000);await frame(22200);list.push((await frame(24100)).actions[1]);
   const rest=await frame(30400);shot(6);if(rest.pairShift>=-25)throw Error('sleep');
   await set({pairInteractions:false});start=now;
   if((await frame(5000)).actions.includes('glance') || (await frame(8900)).actions.includes('highFive'))throw Error('toggle');
   await set({workMode:'dj'});await wait(1500);shot(7);
   return {list,img:sheet.toDataURL().split(',')[1]};
 });
 fs.writeFileSync('artifacts/social.png',Buffer.from(result.img,'base64'));
 console.log(result.list);
 assert.deepEqual(result.list,['nuzzle','groom','tail','poke','highFive','peek','yawn']);
 await p.reload();await p.waitForFunction(()=>window.__mosslingDebug);
 assert.equal(await p.evaluate(()=>__mosslingDebug.snapshot().settings.pairInteractions),false);
 await p.evaluate(()=>__mosslingDebug.openSettings());
 await p.locator('[data-setting=pairInteractions]').click({timeout:3000});
 await p.waitForFunction(()=>__mosslingDebug.snapshot().settings.pairInteractions,null,{timeout:2200});
 assert.deepEqual(errors,[]); console.log('social OK');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
