process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
// node perf-smoke.cjs [html ...]   Compare builds in the same Chromium session.
const {chromium}=require('playwright'), path=require('node:path'), {pathToFileURL}=require('node:url');

async function test(browser,file){
  const page=await browser.newPage({viewport:{width:1050,height:840}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const cdp=await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  const metrics=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
  await page.addInitScript(()=>{
    Math.random=()=>.5;
    const proto=CanvasRenderingContext2D.prototype, clear=proto.clearRect;
    proto.clearRect=function(...args){
      if(this.canvas.id==='pet' && window.sample){
        const s=window.sample;
        s.frames++;
        if(s.start!=null){s.latency.push(performance.now()-s.start);s.start=null}
      }
      return clear.apply(this,args);
    };
  });
  await page.goto(pathToFileURL(path.resolve(file)).href);
  await page.waitForFunction(()=>window.__mosslingDebug);
  for(const mode of ['solo','duo','pointer','typing']){
    await page.evaluate(async mode=>{
      const api=__mosslingDebug;
      await api.setSettings({duo:mode!=='solo',breed:'devon',keyboardBreed:'devon',mouseBreed:'american',workMode:'desk',handoverAnimation:false,autoSwap:false});
      api.desktopInput({action:'move',x:540,y:420});
    },mode);
    await page.waitForTimeout(mode==='solo'||mode==='duo'?1700:400);
    await cdp.send('HeapProfiler.collectGarbage');
    const a=await metrics();
    const s=await page.evaluate(async mode=>{
      const s=window.sample={frames:0,latency:[]};
      let i=0;
      const id=['typing','pointer'].includes(mode)?setInterval(()=>{
        i++;s.start??=performance.now();
        __mosslingDebug.desktopInput(mode==='typing'?{action:'keycaps',held:i%2?[i%4===1?'KeyD':'KeyJ']:[]}:{action:'move',x:540+300*Math.sin(i/9),y:435+200*Math.cos(i/9)});
      },mode==='typing'?66:16):null;
      await new Promise(r=>setTimeout(r,2200));
      clearInterval(id);window.sample=null;
      return s;
    },mode);
    const z=await metrics(), seconds=z.Timestamp-a.Timestamp;
    await cdp.send('HeapProfiler.collectGarbage');
    const mem=await metrics();
    s.latency.sort((a,b)=>a-b);
    if(!s.frames || errors.length)throw Error(errors.join(',')||'no frames');
    console.log(file,mode,JSON.stringify({fps:+(s.frames/seconds).toFixed(1),taskMsPerSec:Math.round(1000*(z.TaskDuration-a.TaskDuration)/seconds),liveHeapMiB:+(mem.JSHeapUsedSize/1048576).toFixed(2),samples:s.latency.length,p50:s.latency[Math.floor(s.latency.length*.5)],p95:s.latency[Math.floor(s.latency.length*.95)]}));
  }
  await page.close();
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{for(const f of process.argv.length>2?process.argv.slice(2):['Clack-Clack.html'])await test(browser,f)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
