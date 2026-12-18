process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
const {chromium}=require("playwright"),path=require("node:path"),assert=require("node:assert/strict");

(async()=>{
 const browser=await chromium.launch({channel:"chrome",headless:true});
 try{
 for(const file of process.argv.slice(2)){
  const page=await browser.newPage({viewport:{width:1050,height:840},locale:"zh-CN"});
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  if(file==="original"){
   await page.route("**/*",route=>{
    const url=new URL(route.request().url());
    return url.origin==="http://localhost" && /^\/(assets\/[\w.-]+|index\.html)$/.test(url.pathname)
      ?route.fulfill({path:path.join("original",url.pathname)}):route.abort();
   });
   await page.goto("http://localhost/index.html");
  }else await page.goto(require("node:url").pathToFileURL(path.resolve(file)).href);
  await page.waitForFunction(()=>window.__mosslingDebug,null,{timeout:7000});
  const session=await page.context().newCDPSession(page);
  await session.send('Performance.enable');
  const metrics=async()=>Object.fromEntries((await session.send("Performance.getMetrics")).metrics.map(m=>[m.name,m.value]));
  await page.evaluate(async()=>{
    const api=window.__mosslingDebug;
    await api.setSettings({breed:"black",handoverAnimation:false,workMode:"desk",showKeyBubbles:true,scale:1});
    const c=document.querySelector("#pet").getContext("2d"),clear=c.clearRect.bind(c);
    window.count=0;window.delays=[];window.pending=0;
    c.clearRect=(...args)=>{
      count++;
      if(pending && api.snapshot().pose.pressed.includes("KeyD")){delays.push(performance.now()-pending);pending=0;}
      return clear(...args);
    };
  });
  await page.waitForTimeout(1800);
  const a=await metrics();
  const result=await page.evaluate(async()=>{
    const wait=ms=>new Promise(r=>setTimeout(r,ms));
    count=0; const start=performance.now();
    for(let i=0;i<32;i++){
      document.body.dispatchEvent(new PointerEvent("pointermove",{bubbles:true,clientX:250+i*14,clientY:240+i*4}));
      pending=performance.now();
      document.body.dispatchEvent(new KeyboardEvent("keydown",{bubbles:true,code:"KeyD",key:"d"}));
      await wait(68);
      document.body.dispatchEvent(new KeyboardEvent("keyup",{bubbles:true,code:"KeyD",key:"d"}));await wait(57);
    }
    return {breed:__mosslingDebug.snapshot().settings.breed,fps:Math.round(1000*count/(performance.now()-start)),keys:delays.length,keyMs:Math.round(delays.reduce((a,b)=>a+b,0)/delays.length)};
  });
  const b=await metrics();assert.deepEqual(errors,[]);
  console.log(file,result,"main ms/s",Math.round(1000*(b.TaskDuration-a.TaskDuration)/(b.Timestamp-a.Timestamp)));
  await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
