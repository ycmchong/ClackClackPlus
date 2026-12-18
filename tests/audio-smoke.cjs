process.chdir(require("node:path").resolve(__dirname,".."));
require("node:fs").mkdirSync("artifacts",{recursive:true});
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 const page=await browser.newPage();
 await page.addInitScript(()=>{
   window.chrome ??= {}; const host=window.chrome.webview=new EventTarget();
   host.postMessage=msg=>window.last=msg;
 });
 page.on("pageerror",e=>console.log(e.message)); await page.goto(require('url').pathToFileURL(require('path').resolve('Clack-Clack.html')).href);
 await page.waitForFunction(()=>window.__mosslingDebug);
 for(const duo of [false,true]){
 const samples=await page.evaluate(async(duo)=>{
  const api=__mosslingDebug,wait=ms=>new Promise(r=>setTimeout(r,ms));
  const audio=playing=>chrome.webview.dispatchEvent(new MessageEvent("message",{data:{action:"audio",frame:{playing,beat:playing,energy:.9,bass:.8,mid:.5,high:.4,vuLeft:.4,vuRight:.5,bpm:110}}}));
  await api.setSettings({duo,workMode:"dj"});await wait(3050);
  const state=()=>[api.musicPlaying(),api.snapshot().pose.active,api.snapshot().headphones];
  const result=[window.last.enabled,state()];
  if(api.snapshot().light!==0)throw Error('light during silence');
  audio(true);await wait(210);
  if(duo && !(api.snapshot().accent>.25 && api.snapshot().light>.2))throw Error('missing bass lift');
  await wait(150);result.push(state());
  audio(false);await wait(1950);result.push(state());
  if(api.snapshot().light!==0 || api.snapshot().accent!==0)throw Error('no fade out');
  await api.setSettings({workMode:"desk"});await wait(300);result.push(window.last.enabled,api.snapshot().headphones);
  return result;
 },duo);
 console.log(samples);
 assert.deepEqual(samples,[true,[false,false,duo],[true,true,duo],[false,false,duo],false,false]);
 }
 }finally{await browser.close()}
})()
