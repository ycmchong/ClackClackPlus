process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
const {chromium}=require("playwright"),fs=require("node:fs"),assert=require("node:assert/strict");

(async()=>{
 const browser=await chromium.launch({channel:"chrome",headless:true});
 try{
 const page=await browser.newPage({viewport:{width:1000,height:810}});
 // Expose only the test page's in-memory modules for deterministic frame sampling.
 const html=fs.readFileSync("Clack-Clack.html","utf8").replace("start().catch",`
    for(const [name,symbol] of [["life.js","walk"],["handover.js","handoverFrame"]])
      assets[name]=btoa(atob(assets[name])+"\\nexport {"+symbol+"};");
    window.loadModule=name=>import(load(name));
    start().catch`);
 await page.route("https://preview.invalid/",r=>r.fulfill({contentType:"text/html",body:html}));
 await page.goto("https://preview.invalid/");
 await page.waitForFunction(()=>window.__mosslingDebug,null,{timeout:5000});
 await page.evaluate(async()=>{
  const api=window.__mosslingDebug;
  Date.now=()=>100000;
  await api.setSettings({duo:true,keyboardBreed:"ragdoll",mouseBreed:"ragdoll",handoverAnimation:true,mirrorMode:true});
  await new Promise(r=>setTimeout(r,200));
  await api.setSettings({breed:"devon"});
 });
 await page.waitForFunction(()=>window.__mosslingDebug.snapshot().actions[0]==="handover",null,{timeout:2000});
 await page.evaluate(()=>{Date.now=()=>100060});
 await page.waitForTimeout(110);
 await page.locator("#pet").screenshot({path:"artifacts/dual-ragdoll.png"});
 const result=await page.evaluate(async()=>{
  const {Life,walk}=await loadModule("life.js"),{handoverFrame,drawWalkingCat}=await loadModule("handover.js");
  const clock=Date.now;
  try {
   for(const side of [1,-1])for(const delay of [800,1300,1600,2460]){
    let now=100000;
    Date.now=()=>now;
    const life=new Life(), field=side===1?"breed":"mouseBreed";
    let cfg={duo:true,workMode:"desk",handoverAnimation:true,[field]:"american"};
    function pick(id){
      const next={...cfg,[field]:id};
      life.configure(cfg,next);cfg=next;
    }
    const pose=()=>life.frame({pressed:new Set(),buttons:new Set()},side,now,true).walk;
    pick("black");pose();
    now+=delay;
    const before=pose();
    pick("ragdoll");pick("devon");
    const after=pose();
    if(JSON.stringify(before)!==JSON.stringify(after))throw Error("jump at "+delay+" side "+side);
    now=102470;
    const next=pose();
    if(delay>=1120){
      if(next?.breed!=="black" || next.x!==231)throw Error("arrival interrupted");
      now+=1800;
      if(pose()?.breed!=="devon")throw Error("wrong final selection");
      now+=670;
    }else if(next)throw Error("departure restarted");
    if(pose())throw Error("extra handover");
   }
  }finally{Date.now=clock}
  const {breedIds}=await loadModule("breeds.js");
  const tile=document.createElement("canvas"),sheet=document.createElement("canvas");
  tile.width=300;tile.height=310;sheet.width=1080;sheet.height=744;
  const c=tile.getContext("2d",{willReadFrequently:true}),g=sheet.getContext("2d");
  g.fillStyle="#1b1b1d";g.fillRect(0,0,sheet.width,sheet.height);
  const failures={},frames=[0,25,60,100,170,270,390,2050,2180,2290,2370,2460];
  let count=0;
  function check(actor,label,index=-1){
   c.resetTransform();c.clearRect(0,0,300,310);c.lineCap=c.lineJoin="round";
   drawWalkingCat(c,{...actor,x:150,y:294});
   if(index>=0)g.drawImage(tile,index%6*180,Math.floor(index/6)*186,180,186);
   // An opaque connection must run from inside the skull to the chest.
   const pixels=c.getImageData(0,0,300,310).data;
   const x=Math.round(150+actor.stand*actor.heading*(69+actor.lean));
   const headY=Math.round(294-204+actor.stand*(57+36*actor.tension));
   const stack=[headY*300+x];let connected=false;
   while(stack.length){
    const k=stack.pop(),idx=k*4+3;
    if(pixels[idx]<100 || idx<0 || idx>=pixels.length)continue;
    pixels[idx]=0;
    if(k>=300*214 && Math.abs(k%300-150)<55){connected=true;break}
    stack.push(k-1,k+1,k-300,k+300);
   }
   if(!connected)(failures[actor.breed]??=[]).push(label);
   count++;
  }
  for(const breed of breedIds){
   const change={from:breed,to:breed};
   for(const side of [-1,1]){
    for(let t=0;t<2470;t+=16)check(walk(change,t/1000,side),side+":"+t);
    if(breed==="ragdoll")frames.forEach((t,i)=>check(walk(change,t/1000,side),"sample",i+(side===1?12:0)));
   }
   for(let t=0;t<10580;t+=40){
    const f=handoverFrame(breed,breed,t,1);
    for(const actor of [f.resident,f.visitor])if(actor?.stand>0)check(actor,"solo:"+t);
   }
  }
  return {count,failures,sheet:sheet.toDataURL().split(",")[1]};
 });
 fs.writeFileSync("artifacts/handover.png",Buffer.from(result.sheet,"base64"));
 console.log(result.count,Object.entries(result.failures).map(([id,a])=>[id,a.length,a[0],a.at(-1)]));
 assert.equal(Object.keys(result.failures).length,0);
 }finally{await browser.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
