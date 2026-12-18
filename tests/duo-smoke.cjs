process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const file=require('node:url').pathToFileURL(require('node:path').resolve('Clack-Clack.html')).href;
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try {
  const p=await b.newPage({viewport:{width:1050,height:850},locale:'zh-CN'});
  const errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
  p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log(m.text())}});
  const wait=ms=>p.waitForTimeout(ms),snap=()=>p.evaluate(()=>__mosslingDebug.snapshot());
  const set=cfg=>p.evaluate(c=>__mosslingDebug.setSettings(c),cfg);
  const emit=data=>p.evaluate(d=>__mosslingDebug.desktopInput(d),data);
  const shot=name=>p.locator('#pet').screenshot({path:'artifacts/'+name+'.png'});
  await p.goto(file);await p.waitForFunction(()=>window.__mosslingDebug,null,{timeout:5000});
  assert.equal((await snap()).partner,null);
  await set({breed:'black',handoverAnimation:false,duelVoice:false});
  await p.click('#pair');await wait(420);
  assert.equal((await snap()).settings.breed,'devon');
  await shot('duo-pair');
  await emit({action:'move',x:72,y:-450});
  await emit({action:'keycaps',held:['KeyD','KeyJ']});
  await emit({action:'mouse',flags:1});await wait(120);
  let s=await snap();
  console.log(s.pose.gaze,s.partner.gaze,s.pose.bubbles,s.partner.bubbles);
  assert.ok(s.pose.mouseReach<.01 && s.partner.mouseReach>.9);
  assert.deepEqual(s.pose.bubbles.map(k=>k.code),['KeyD','KeyJ']);
  assert.deepEqual(s.partner.bubbles.map(k=>k.code),['MouseLeft']);
  await shot('duo-input');
  await emit({action:'resetInput'});await set({privacyMode:true});
  await emit({action:'activity'});await emit({action:'mouse',flags:4});await wait(130);
  s=await snap();assert.equal(s.partner.bubbles[0].code,'Masked');assert.equal(s.pose.bubbles[0].code,'Masked');
  await set({privacyMode:false,workMode:'dj'});await wait(900);await shot('duo-music');
  await set({workMode:'desk',mirrorMode:false,scale:1.4,showNumpad:true});await wait(600);await shot('duo-large');
  await p.click('#swap');await wait(240);
  await p.reload();await p.waitForFunction(()=>window.__mosslingDebug?.snapshot().settings.duo,null,{timeout:3000});
  s=await snap();assert.equal(s.settings.breed,'american');assert.equal(s.settings.mouseBreed,'devon');
  await set({duo:false});await wait(100);s=await snap();
  assert.equal(s.partner,null);assert.equal(s.settings.breed,'black');
  for (const id of await p.locator('#cats option').evaluateAll(a=>a.map(o=>o.value))){
    await set({duo:true,mouseBreed:id});await wait(80);
  }
  assert.deepEqual(errors,[]);console.log('duo OK');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
