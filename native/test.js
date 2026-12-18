(async () => {
  const api=window.__mosslingDebug;
  const send=data=>window.petHost.postMessage(data);
  const snap=()=>api.snapshot();
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const done=[];
  function check(label,result) {
    if (!result) throw new Error(label);
    done.push(label);
  }
  const exercise=async (id,ms=220)=>{
    await send({action:"exercise",id});
    await wait(ms);
  };
  const input=input=>send({action:"exercise",input});
  async function click(selector) {
    const item=document.querySelector(selector);
    if (!item) throw new Error(selector);
    item.click();
    await wait(300);
  }
  try {
    await wait(300);
    if(window.testMode==="--test-menu"){
      await api.setSettings({duo:true,clickThrough:false});
      await wait(400);
      await send({action:"menu"});
      await send({action:"finished",ok:true,done});
      return;
    }
    if(window.testMode!=="--test"){
      if(window.testMode==="--test-save") await api.setSettings({
        duo:true,keyboardBreed:"devon",mouseBreed:"american",mouseVolume:37,
        privacyMode:true,clickThrough:true,workMode:"dj",paused:false,
        hideInFullscreen:true,fullscreenTargets:[{id:"sample.exe",name:"Sample",dir:"test"}]
      });
      await wait(650);
      const s=snap().settings;
      check("persist", s.duo&&s.mouseVolume===37&&s.breed==="devon"&&s.mouseBreed==="american"&&s.privacyMode&&s.clickThrough&&s.workMode==="dj"&&s.hideInFullscreen&&s.fullscreenTargets[0]?.id==="sample.exe");
    }else{
      await api.setSettings({duo:false,breed:"devon",keyboardBreed:"devon",mouseBreed:"american",paused:false,showKeyBubbles:true,workMode:"desk",privacyMode:false,clickThrough:false,handoverAnimation:false,reducedMotion:false,hideInFullscreen:false,fullscreenTargets:[]});
      await wait(500);
      check("canvas",document.querySelector("#pet").toDataURL().length>3000);
      check("breeds",document.querySelector("#cats").options.length===13);
      const times=[];
      let received;
      window.petHost.addEventListener("message",({data})=>{
        if(data.action==="move"&&data.sample) received?.();
      });
      for(let i=1;i<=40;++i){
        const before=performance.now();
        await new Promise(resolve=>{
          received=resolve;
          input({action:"move",x:-10+i,y:-400,sample:i});
        });
        times.push(performance.now()-before);
        await wait(12);
      }
      times.sort((a,b)=>a-b);
      done.push({roundTripP50:times[19],roundTripP95:times[37]});
      await exercise(112);
      check("american",snap().settings.breed==="american");
      await exercise(111,1100);
      check("devon",snap().settings.breed==="devon");
      await input({action:"move",x:293,y:-700});
      await input({action:"keycaps",held:["ControlLeft"]});
      await input({action:"keycaps",held:[]});
      for(const flags of [1,2,4,8]) await input({action:"mouse",flags,delta:0});
      await wait(100);
      check("bubbles",["ControlLeft","MouseLeft","MouseRight"].every(k=>snap().pose.bubbles.some(b=>b.code===k)));
      check("release",!snap().input.buttons.length);
      await exercise(7);check("pause",snap().settings.paused);await exercise(7);
      await exercise(8);
      await input({action:"activity"});await input({action:"mouse",flags:1,delta:0});await wait(100);
      check("privacy",snap().pose.bubbles.length===2&&snap().pose.bubbles.every(b=>b.code==="Masked"));
      await exercise(8);await exercise(9);check("pass",snap().settings.clickThrough);await exercise(9);
      await exercise(3);check("duo",!!snap().partner);
      await api.setSettings({handoverAnimation:true});
      await exercise(200+Array.from(document.querySelector("#cats").options).findIndex(o=>o.value==="black"));
      check("mouse handover",snap().actions[1]==="handover"&&snap().actions[0]!=="handover");
      await api.setSettings({handoverAnimation:false,mouseBreed:"american"});
      await wait(350);
      await input({action:"keycaps",held:["KeyJ"]});await input({action:"mouse",flags:1,delta:0});await wait(100);
      check("roles",snap().pose.bubbles.some(b=>b.code==="KeyJ")&&snap().partner.bubbles.some(b=>b.code==="MouseLeft"));
      await input({action:"resetInput"});
      await exercise(4);check("swap",snap().settings.breed==="american"&&snap().settings.mouseBreed==="devon");
      await exercise(5,700);check("dj",snap().headphones);await exercise(5,500);check("desk",!snap().headphones);
      await exercise(2);check("solo",!snap().partner);
      await exercise(1);await exercise(1);
      await exercise(6,600);
      await click("#autostart-switch");check("startup",document.querySelector("#autostart-switch").ariaChecked==="true");await click("#autostart-switch");
      await click("[data-setting=hideInFullscreen]");check("fullscreen",snap().settings.hideInFullscreen);
      await click("#add-fullscreen-app");await click("[data-running-app]");
      check("targets",snap().settings.fullscreenTargets.length===1);
      await click("[data-fullscreen-remove]");await click("#close-settings");
      check("panel",!document.querySelector(".preview-settings"));
    }
    await send({action:"finished",ok:true,done});
  }catch(e){await send({action:"finished",ok:false,error:String(e),bubbles:snap().pose.bubbles.map(b=>b.code),pulses:snap().input.pulses.map(b=>b.code),done})}
})();