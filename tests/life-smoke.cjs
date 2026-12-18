process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs');

(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const p=await browser.newPage({viewport:{width:1050,height:850},locale:'zh-CN'});
  const errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
  p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error(m.text())}});
  await p.addInitScript(()=>{window.tick=100000;Date.now=()=>window.tick;Math.random=()=>.5;});
  await p.goto(require('url').pathToFileURL(require('path').resolve('Clack-Clack.html')).href);
  await p.waitForFunction(()=>window.__mosslingDebug,null,{timeout:5000});
  const set=data=>p.evaluate(d=>__mosslingDebug.setSettings(d),data);
  const emit=data=>p.evaluate(d=>__mosslingDebug.desktopInput(d),data);
  const frame=async(ms,name,expected)=>{
    await p.evaluate(t=>window.tick=100000+t,ms);
    await p.waitForTimeout(175);
    const snapshot=await p.evaluate(()=>__mosslingDebug.snapshot());
    if(name)await p.locator('#pet').screenshot({path:'artifacts/'+name+'.png'});
    console.log(name,snapshot.actions,snapshot.headphones);
    if(expected)assert.deepEqual(snapshot.actions.map(a=>a??null),expected);
    return snapshot;
  };
  await set({duo:true,keyboardBreed:'devon',mouseBreed:'american',duelVoice:false});
  await frame(5000,'glance',['glance','glance']);
  await frame(8900,'highfive',['highFive','highFive']);
  await frame(13500,'lick');await frame(14900,'wash');await frame(18600,'stretch');
  await frame(22500,'yawn');await frame(24100,'silver-yawn',[null,'yawn']);await frame(28000,'sleep',['nap','nap']);
  await emit({action:'keycaps',held:['KeyF']});
  await frame(28300,'wake',['stretch','nap']);
  await emit({action:'keycaps',held:[]});
  await emit({action:'move',x:23,y:12});
  await frame(28600,'wake2',['stretch','stretch']);
  await set({mouseBreed:'black'});await frame(28600,null);
  await emit({action:'move',x:450,y:300});
  assert.equal((await frame(29100,'leave')).actions[1],'handover');await frame(30600,'arrive',[null,'handover']);
  await frame(33000,null,['glance','glance']);
  await set({mouseBreed:'american',workMode:'dj'});
  await p.waitForTimeout(700);
  assert.ok((await frame(34500,'phones')).headphones);
  await set({swapRoles:true});assert.ok((await frame(35000,'phones2')).headphones);
  await set({workMode:'desk',handoverAnimation:false});
  assert.equal((await frame(36500,null)).headphones,false);
  await set({duo:false});await frame(65000,'soloNap',['nap',null]);
  await set({reducedMotion:true});await frame(96000,null,[null,null]);
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
