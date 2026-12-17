// Only loaded inside the desktop host. Keep the original web preview intact.
const host = window.chrome.webview;
const style = document.createElement("style");
style.textContent = `
  html, body.preview {background:transparent!important;overflow:hidden!important}
  body.preview #app {padding:0;display:block}
  body.preview .stage-shell {margin:0;zoom:1;transform:none}
  .preview-heading,.preview-footer,#tools,#help,.preview-tag,.pet-controls {display:none!important}
  body:has(.preview-settings) #app {visibility:hidden}
`;
document.head.append(style);
let panel = false;
const send = (action, data={}) => host.postMessage({action,...data});
const pending = new Map();
let sequence = 0;
window.petDesktop = (method, enabled) => new Promise((resolve,reject)=>{
  const request = ++sequence;
  pending.set(request,{resolve,reject});
  // Let the settings panel observer notify the window before the first query.
  setTimeout(()=>send("desktopRequest",{request,method,enabled}),0);
});
const init = setInterval(()=>{
  const api = window.__mosslingDebug;
  const select = document.querySelector("#cats");
  if (!api || !select?.length) return;
  clearInterval(init);
  const canvas = document.querySelector("#pet");
  const breeds = Array.from(select.options, o=>[o.value,o.text]);

  const sync = cfg => send("state", {
    duo:!!cfg.duo, breed:cfg.breed, mouseBreed:cfg.mouseBreed,
    fullscreen:cfg.hideInFullscreen, targets:(cfg.fullscreenTargets || []).map(app=>app.id),
    privacy:cfg.privacyMode, paused:cfg.paused, pass:cfg.clickThrough,
    labels:cfg.showKeyBubbles, top:cfg.alwaysOnTop, mode:cfg.workMode, names:cfg.breedNames
  });
  window.addEventListener("pet-config", event=>sync(event.detail));
  host.addEventListener("message",async ({data})=>{

    switch(data.action){
      case "reply": {
        const call=pending.get(data.request);
        pending.delete(data.request);
        if(call) data.error ? call.reject(new Error(data.error)) : call.resolve(data.value);
        break;
      }
      case "suspend": window.dispatchEvent(new CustomEvent("pet-suspend",{detail:true}));break;
      case "resume": window.dispatchEvent(new CustomEvent("pet-suspend",{detail:false}));break;
      case "pairMode": await api.setSettings({duo:data.id==="duo"});break;
      case "mouseBreed": await api.setSettings({mouseBreed:data.id});break;
      case "swapRoles": await api.setSettings({swapRoles:true});break;
      case "breed": await api.setSettings({breed:data.id});break;
      case "dj": await api.setSettings({workMode:api.snapshot().settings.workMode==="desk"?"dj":"desk"});break;
      case "toggle": {
        const current = api.snapshot().settings;
        await api.setSettings({[data.id]:!current[data.id]});
        break;
      }
      case "settings": api.openSettings();break;
      case "keycaps":
      case "move":
      case "mouse":
      case "activity":
      case "resetInput":
        if(!panel || data.action==="resetInput") api.desktopInput(data);
        break;
      case "prepareTest": await api.setSettings({duo:false,keyboardBreed:"devon",mouseBreed:"american",handoverAnimation:false,privacyMode:false,showKeyBubbles:true,paused:false,workMode:"desk",clickThrough:false});break;
      case "test":

        send("result",{id:api.snapshot().settings.breed,count:select.length,mouse:api.snapshot().input.pulses.some(p=>p.code==="MouseLeft") && !api.snapshot().input.buttons.length,tap:api.snapshot().pose.bubbles.some(p=>p.code==="ControlLeft"),both: ["MouseLeft","MouseRight"].every(code=>api.snapshot().pose.bubbles.some(p=>p.code===code)),pixels:canvas.toDataURL().length});
    }
  });
  canvas.addEventListener("contextmenu",e=>{e.preventDefault();send("menu")});
  canvas.addEventListener("pointerdown",e=>{if(e.button===0)send("drag")});
  new MutationObserver(()=>{
    const open=!!document.querySelector(".preview-settings");
    if(open!==panel){panel=open;window.dispatchEvent(new CustomEvent("pet-suspend",{detail:open}));api.desktopInput({action:"resetInput"});send("panel",{open})}
  }).observe(document.body,{childList:true});
  send("ready",{breeds});
  sync(api.snapshot().settings);
},50);


