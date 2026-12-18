process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');

(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
 for(const file of process.argv.slice(2).filter(f=>f!=='--duo')){
 const p=await b.newPage({locale:'zh-CN',viewport:{width:1000,height:800}});
 p.on('pageerror',e=>console.log(e.message));
 await p.goto(pathToFileURL(path.resolve(file)).href);
 await p.waitForFunction(()=>window.__mosslingDebug);
 const session=await p.context().newCDPSession(p);
 await session.send('Performance.enable');
 const read=async()=>Object.fromEntries((await session.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
 const start=await read();
 const result=await p.evaluate(async(duo)=>{
  const api=__mosslingDebug, wait=ms=>new Promise(r=>setTimeout(r,ms));
  await api.setSettings({handoverAnimation:false,breed:'american',duelVoice:false,duo,keyboardBreed:'devon'});
  const ctx=document.querySelector('#pet').getContext('2d'),clear=ctx.clearRect.bind(ctx);
  let frames=[],updates=[],last=0,at=0,reach=0,look=0,click=0,prior=0,key=0,keys=[];
  ctx.clearRect=(...args)=>{
   const t=performance.now(),pose=api.snapshot().pose;
   frames.push(t);
   if(at && !reach && (api.snapshot().partner??pose).mouseReach>.9) reach=Math.round(t-at);
   if(at && !look && pose.gaze.y< -5.8) look=Math.round(t-at);
   if(click && (api.snapshot().partner??pose).bubbles.some(k=>k.code==='MouseLeft' && k.id>prior)){updates.push(t-click);click=0}
   if(key && pose.bubbles.some(k=>k.code.startsWith('Key') && k.id>prior)){keys.push(t-key);key=0}
   clear(...args)
  };
  const emit=(action,more)=>api.desktopInput({action,...more});
  await wait(650);
  at=performance.now();emit('move',{x:-230,y:-450});await wait(400);
  frames=[];
  for(let i=0;i<65;i++){
   emit('move',{x:200+300*Math.sin(i*.24),y:-200+220*Math.cos(i*.3)});
   if(i%7===0){prior=api.snapshot().input.pulses.at(-1)?.id??0;click=performance.now();emit('mouse',{flags:1});emit('mouse',{flags:2})}
   await wait(40)
  }
  let gaps=frames.slice(1).map((t,i)=>t-frames[i]).sort((a,b)=>a-b);
  let active=Math.round(1000*gaps.length/(frames.at(-1)-frames[0]));
  await wait(1800); frames=[];let start=performance.now();await wait(2300);
  const idle=Math.round(frames.length*1000/(performance.now()-start));
  for(let i=0;i<30;i++){
   prior=api.snapshot().input.pulses.at(-1)?.id??0;
   key=performance.now();
   emit('keycaps',{held:[i%2?'KeyJ':'KeyF']});
   await wait(24);emit('keycaps',{held:[]});await wait(60);
  }
  return {keySamples:keys.length,keyToDraw:Math.round(keys.reduce((a,b)=>a+b,0)/keys.length),clickSamples:updates.length,active,p95FrameMs:gaps[Math.floor(.95*gaps.length)],idle,reach90:reach,look,clickToDraw:Math.round(updates.reduce((a,b)=>a+b,0)/updates.length)}
 },process.argv.includes('--duo'));
 const end=await read();
 console.log(file,process.argv.includes('--duo')?'pair':'single',result,{mainThreadMs:Math.round((end.TaskDuration-start.TaskDuration)*1000)});
 await p.close();
 }
 }finally{await b.close()}
})();
