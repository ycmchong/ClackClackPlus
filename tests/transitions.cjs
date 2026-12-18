// Real animation frames, fixed scene selection. Time jumps only between samples.
const {chromium}=require("playwright");
const fs=require("node:fs"), path=require("node:path");
const assert=require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({channel:"chrome"});
 try {
 const page=await browser.newPage({viewport:{width:1000,height:840}});
 const errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 await page.addInitScript(()=>{
   Math.random=()=>.5;
   window.offset=0;
   Date.now=()=>Math.round(100000+performance.now()+offset);
   window.configs=0;
   addEventListener("pet-config",()=>configs++);
 });
 const html=fs.readFileSync(path.resolve(__dirname,"../Clack-Clack.html"),"utf8").replace("start().catch",`
   assets["index.js"]=btoa(atob(assets["index.js"]).replace("we.draw(rendered,", "window.sample?.(rendered,companion,Wt);we.draw(rendered,"));
   start().catch`);
 await page.route("https://pet.invalid/",r=>r.fulfill({contentType:"text/html",body:html}));
 await page.goto("https://pet.invalid/");
 await page.waitForFunction(()=>window.__mosslingDebug);
 const result=await page.evaluate(async()=>{
  const api=__mosslingDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));
  const report={};
  async function sample(name,ms,change,action){
    const frames=[];configs=0;
    window.sample=(a,b,solo)=>frames.push({solo:!!solo,time:performance.now(),action:a.action,alpha:b?.walk?.alpha});
    await change();
    await wait(ms);
    window.sample=null;
    const gaps=frames.slice(1).map((f,i)=>f.time-frames[i].time).filter((_,i)=>!action||(frames[i].action===action&&frames[i+1].action===action)).sort((a,b)=>a-b);
    const walking=frames.filter(f=>f.alpha!==undefined);
    const blank=frames.filter(f=>f.alpha===0);
    const first=frames.find(f=>f.solo);
    const end=first && frames.find(f=>!f.solo && f.time>first.time);
    const soloMs=end ? Math.round(end.time-first.time) : undefined;
    report[name]={soloMs,configs,walking:walking.length,frames:gaps.length,p50:Math.round(gaps[Math.floor(gaps.length*.5)]),p95:Math.round(gaps[Math.floor(gaps.length*.95)]),max:Math.round(gaps.at(-1)),blankMs:blank.length?Math.round(blank.at(-1).time-blank[0].time):0};
  }
  await api.setSettings({duo:true,keyboardBreed:"devon",mouseBreed:"american",duelVoice:false,workMode:"desk",handoverAnimation:true,reducedMotion:false,pairInteractions:false});
  await wait(600);
  await sample("duo",2600,()=>api.setSettings({mouseBreed:"ragdoll"}));
  await sample("wash",2000,()=>offset+=9800,"wash");
  await sample("stretch",1900,()=>offset+=2800,"stretch");
  await api.setSettings({duo:false});
  await wait(450);
  await sample("solo",10700,()=>api.setSettings({breed:api.snapshot().settings.breed==="devon"?"american":"devon"}));
  await api.setSettings({duo:true,keyboardBreed:"devon",mouseBreed:"american",handoverAnimation:false});
  offset+=33000;
  await wait(400);
  report.before=api.snapshot().actions;
  await api.setSettings({mouseBreed:"black",handoverAnimation:true});
  await wait(200);
  offset+=2500;
  await wait(350);
  report.after=api.snapshot().actions;
  return report;
 });
 console.log(JSON.stringify(result,null,2));
 assert.deepEqual(errors,[]);
 if(process.argv.includes("--check")){
   assert.deepEqual(result.before,["nap","nap"]);
   assert.equal(result.after[0],"nap");
   assert.notEqual(result.after[1],"nap");
   for(const name of ["duo","solo"])assert.equal(result[name].configs,1,name+" duplicate configuration");
   assert.ok(result.duo.walking>0 && result.duo.blankMs<160,"long invisible gap");
   // Require a real handover and the first seated frame after the 10.58 s sequence.
   assert.ok(result.solo.soloMs>=10500,"incomplete solo handover");
   for(const name of ["duo","solo","wash","stretch"]){
     const {frames,p50,p95,max}=result[name];
     assert.ok(frames>30 && p50<25,name+" slow animation cadence");
     assert.ok(p95<=34,name+" p95 exceeds 34 ms");
     assert.ok(max<=67,name+" frame gap exceeds 67 ms");
   }
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
