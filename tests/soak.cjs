process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
const {chromium}=require("playwright"),assert=require("node:assert/strict");

(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
  const p=await b.newPage(), errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.goto(require('url').pathToFileURL(require('path').resolve('Clack-Clack.html')).href);
  await p.waitForFunction(()=>window.__mosslingDebug);
  const cdp=await p.context().newCDPSession(p);
  const rounds=Number(process.argv[2]||10);
  for(let i=0;i<rounds;i++){
   await p.evaluate(async i=>{
    const api=__mosslingDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));
    await api.setSettings({duo:true,workMode:'desk',keyboardBreed:'devon',mouseBreed:'american',handoverAnimation:false,mirrorMode:i%2===1});
    for(let j=0;j<48;j++){
     api.desktopInput({action:'move',x:300*Math.sin(j/5),y:240*Math.cos(j/4)});
     api.desktopInput({action:'keycaps',held:j%2?[]:['KeyF']});
     api.desktopInput({action:'mouse',flags:j%2?2:1});await wait(47);
    }
    await wait(6000);
    await api.setSettings({workMode:'dj'});await wait(2800);
    window.dispatchEvent(new CustomEvent('pet-suspend',{detail:true}));await wait(550);
    window.dispatchEvent(new CustomEvent('pet-suspend',{detail:false}));
    await api.setSettings({workMode:'desk',duo:false});await wait(1300);
   },i);
   await cdp.send("HeapProfiler.collectGarbage");
   const stats=await cdp.send("Memory.getDOMCounters");
   console.log(i+1,((await cdp.send("Runtime.getHeapUsage")).usedSize/1048576).toFixed(2),stats.nodes,stats.jsEventListeners);
   assert.deepEqual(errors,[]);
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
