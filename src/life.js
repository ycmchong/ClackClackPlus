// Local animation clock. All offsets are applied to render copies, never to the
// spring simulation. A real input can take the paw back on the next frame.
const mix = (a,b,k) => a+(b-a)*k;
function ease(v) {
  const u=Math.max(0,Math.min(1,v));
  return u*u*(3-2*u);
}
const envelope=(t,a,b,c,d)=>ease((t-a)/(b-a))*(1-ease((t-c)/(d-c)));
const point=(p,x,y,k)=>({x:mix(p.x,x,k),y:mix(p.y,y,k)});
const mouseCode=code=>code.startsWith("Mouse") || code.startsWith("Wheel");

function station(now) {
  return {last:now, wake:0, change:null, tilt:Math.random()<.5?-1:1, jitter:Math.random()*.7, glanceOffset:Math.random()*1.4};
}
function wake(s,now) {
  if(now-s.last>24000 && s.depth>0) s.wake=now;
  if(now-s.last>3500) {
    s.jitter=Math.random()*.7;
    s.tilt=Math.random()<.5?-1:1;
  }
  s.last=now;
  s.napStart=null;
}
function walk(change,elapsed,side) {
  const entering=elapsed>=1.12;
  const progress=entering?(elapsed-1.12)/1.35:elapsed/1.12;
  const u=entering?1-progress:progress;
  const stand=ease(u/.32), direction=entering?-side:side;
  // Accelerate away from the seat. The two actors meet at zero opacity
  // instead of spending part of both walks stationary beyond the fade.
  const travel=Math.max(0,(u-.08)/.92);
  const distance=282*travel*travel*(2-travel);
  return {
    breed:entering?change.to:change.from,x:231+distance*side,y:330-6*stand,
    heading:direction*stand,stand,look:direction*.56*stand,pitch:0,
    stride:Math.min(1,stand*1.3),step:(entering?-1:1)*distance*.062,
    lean:0,tension:0,crouch:Math.sin(stand*Math.PI)*.45,working:1-stand,
    // Rising is the reverse of sitting. turningToExit is only for a fully
    // standing cat pivoting during the single-cat handover.
    settlingAtKeys:stand<1,
    alpha:1-ease((distance-132)/150)
  };
}
export class Life {
  constructor(){
    this.reset();
    this.seen=0;
  }
  reset(){
    const now=Date.now();
    this.key=station(now);
    this.mouse=station(now);
    this.moving=false;
    this.scene=null;
    this.nextScene=now;
    this.peekAfter=now+4500;
    this.sleepTogether=Math.random()<.7;
    this.lastPoseTime=now;
    this.slide=0;
    this.yawnDelay=1.2+Math.random()*.9;
  }
  configure(old,cfg){
    this.social=cfg.pairInteractions!==false;
    if(!!old.duo!==!!cfg.duo || old.workMode!==cfg.workMode ||
       old.paused!==cfg.paused || old.reducedMotion!==cfg.reducedMotion ||
       old.privacyMode!==cfg.privacyMode || old.pairInteractions!==cfg.pairInteractions) this.reset();
    const animate=old.duo && cfg.duo && cfg.workMode==="desk" &&
      !cfg.paused && !cfg.reducedMotion && cfg.handoverAnimation;
    if (!animate) {
      this.key.change=this.mouse.change=null;
      return; // An instant coat change preserves the current pose, even asleep.
    }
    for(const [s,field] of [[this.key,"breed"],[this.mouse,"mouseBreed"]]){
      if(old[field] && old[field]!==cfg[field]){
        s.last=Date.now();
        s.napStart=null;
        s.depth=0;
        s.wake=0;
        const change=s.change;
        if(change && (change.start===null || s.last-change.start<1120)){
          // A second selection during departure only replaces the incoming cat.
          change.to=cfg[field];
        }else if(change){
          // Let the visible cat finish arriving. Keep only the latest request.
          change.next=cfg[field]===change.to ? null : cfg[field];
        }else{
          s.change={from:old[field],to:cfg[field],start:null};
        }
      }
    }
  }
  receive(frame,prev,duo){
    const now=Date.now();
    let key=frame.keys.length || frame.typingActive;
    let mouse=frame.buttons.length || (prev && (frame.cursor.x!==prev.cursor.x || frame.cursor.y!==prev.cursor.y));
    for(const list of [frame.pulses,frame.maskedBubbles??[]]){
      for(const pulse of list){
        if(pulse.id<=this.seen)continue;
        this.seen=pulse.id;
        if(pulse.mouse || mouseCode(pulse.code))mouse=true;
        else key=true;
      }
    }
    if(key || mouse){
      if(this.scene && this.scene!=="peek")this.scene=null;
      if(this.scene==="peek" && (this.watcher===1?key:mouse))this.scene=null;
    }
    if(key || (!duo && mouse)){
      wake(this.key,now);
      this.key.change=null;
    }
    // Movement after menu selection updates activity without interrupting the walk.
    if(duo && mouse)wake(this.mouse,now);
  }
  // Choose once per idle period. All motion is applied to render copies so
  // either controller can reclaim its paw without resetting its simulation.
  pair(key,mouse,now){
    const dt=Math.min(.1,(now-this.lastPoseTime)/1000);
    this.lastPoseTime=now;
    if(!this.social || key.walk || mouse.walk || key.privacy || mouse.privacy){
      this.scene=null;this.slide=0;return [key,mouse];
    }
    const idleK=(now-this.key.last)/1000, idleM=(now-this.mouse.last)/1000;
    const idle=Math.min(idleK,idleM), older=Math.max(idleK,idleM);
    if(this.scene==="peek" && (now-this.started>1800 || idle>=4))this.scene=null;
    if(!this.scene && idle<.45 && older>4 && older<10 && now>=this.peekAfter){
      this.watcher=idleK>idleM?1:-1;
      this.started=now;this.scene="peek";
      this.peekAfter=now+15000+Math.random()*12000;
    }
    if(!this.scene && idle>=4 && idle<10.3 && older<11.5 && now>=this.nextScene){
      const choices=["nuzzle","groom","highFive","tail","poke"];
      const index=Math.floor(Math.random()*choices.length);
      this.scene=choices[index]===this.previous?choices[(index+1)%choices.length]:choices[index];
      this.previous=this.scene;
      this.nextScene=now+15000+Math.random()*9000;
      this.sleepTogether=Math.random()<.7;
    }
    if(idle>10.3 && this.scene!=="peek")this.scene=null;
    const scene=this.scene;
    const q=scene==="nuzzle" || scene==="groom" ? envelope(idle,6.35,7.75,9,10.25):0;
    const rest=this.sleepTogether && key.lie && mouse.lie && idle>24 ? ease((idle-26.7)/2.4):0;
    const goal=(scene==='groom'?47:39)*q+28*rest;
    this.slide=goal>=this.slide ? goal : Math.max(goal,this.slide-dt*235);
    if(!this.slide && !scene)return [key,mouse];
    if(q || this.slide!==goal || (rest>0 && rest<1))this.moving=true;
    const pose=(base,side)=>{
      const p={...base,shift:-side*this.slide};
      if(scene==="peek" && this.watcher===side){
        const k=envelope((now-this.started)/1000,0,.5,1.23,1.8);
        p.action="peek";p.headYaw=mix(p.headYaw,-side*.48,k);
        p.gaze=point(p.gaze,-side*6,2,k);
        p.turn-=side*8*k;p.earLeft+=7*k;
        this.moving=true;
      }
      if(q){
        const groom=scene==="groom", leader=groom && side===1;
        const lick=(1+Math.sin((idle-7.75)*11))*.5;
        const rub=Math.sin((idle-7.75)*5);
        p.action=scene;
        p.turn=mix(p.turn,-side*(leader?14:8),q);
        p.trunk=point(p.trunk,-side*14,0,q);
        p.headLean=point(p.headLean,-side*(leader?30:15),groom?(leader?-38+6*lick:21):side*6*rub,q);
        p.headYaw=mix(p.headYaw,-side*(leader ? .78 : .27),q);
        p.headPitch=mix(p.headPitch,leader ? .26 : -.07,q);
        p.gaze=point(p.gaze,-side*6,1,q);
        p.closed=mix(p.closed,1,ease((q-.55)/.45));
        if(leader)p.tongue=lick*envelope(idle,7.58,7.85,8.96,9.2);
      }
      if(scene==="poke" || scene==="tail"){
        const tail=scene==="tail", reach=envelope(idle,7.25,8.12,8.55,9.4);
        const flinch=envelope(idle,8.06,8.26,8.42,9.52);
        if(reach || flinch){
          this.moving=true;p.action=scene;
          if(side===(tail?-1:1)){
            if(tail){p.tailReach=reach;p.tailTip+=22*Math.sin(idle*8)*reach;}
            else {
              p.left=point(p.left,65,226+5*Math.sin(idle*12),reach);
              p.left.y-=Math.sin(reach*Math.PI)*24;
              p.trunk=point(p.trunk,-31,4,reach);
            }
            p.headLean=point(p.headLean,-side*23,8,reach);
            p.gaze=point(p.gaze,-side*6,5,reach);
          }else{
            p.earLeft+=13*flinch;p.earRight-=9*flinch;
            p.headLean=point(p.headLean,side*12,-9,flinch);
            p.gaze=point(p.gaze,-side*6,5,flinch);
            p.closed=mix(p.closed,1,envelope(idle,8.08,8.17,8.24,8.39));
          }
        }
      }
      return p;
    };
    return [pose(key,1),pose(mouse,-1)];
  }
  frame(base,side,now,duo){
    const slot=side===1?this.key:this.mouse;
    if(slot.change){
      slot.change.start??=now;
      let elapsed=(now-slot.change.start)/1000;
      if(elapsed>=2.47 && slot.change.next){
        const {to,next}=slot.change;
        slot.change={from:to,to:next,start:now};
        slot.last=now;
        elapsed=0;
      }
      if(elapsed<2.47){
        this.moving=true;
        return {...base,action:"handover",walk:walk(slot.change,elapsed,side),sleeping:false};
      }
      slot.change=null;
    }
    if(base.pressed.size || base.buttons.size || base.anonymousTyping) wake(slot,now);
    const t=(now-slot.last)/1000;
    const together=(now-Math.max(this.key.last,this.mouse.last))/1000;
    const bothIdle=duo && this.social && !base.privacy && !this.key.change && !this.mouse.change &&
      (this.scene || now>=this.nextScene) && Math.min(this.key.last,this.mouse.last)>now-11500;
    const sinceWake=slot.wake ? (now-slot.wake)/1000 : Infinity;
    const rise=(slot.depth??0)*(1-ease(sinceWake/.20));
    const stretch=envelope(sinceWake,.12,.32,.46,.84);
    if(t<3 && !stretch && !rise)return base;
    const p={...base};
    p.sleeping=false;
    if(rise){
      p.action="wake";p.lie=rise;
      p.chestLift=7*slot.inhale*rise;
      p.breath=mix(p.breath,-2.6*slot.inhale,rise);
      p.headLean=point(p.headLean,-18,130,rise);
      p.turn=mix(p.turn,-18,rise);
      // Reverse the nap pose gradually while returning control to the live paws.
      p.closed=mix(p.closed,1,rise);
      p.headYaw=mix(p.headYaw,-.11,rise);
      p.headPitch=mix(p.headPitch,.1,rise);
      p.earLeft-=6*rise;p.earRight+=6*rise;
      const release=ease(rise);
      p.left=point(p.left,195,321,release*(1-base.mouseReach));
      p.right=point(p.right,229,324,release*(1-base.keyboardReady));
      this.moving=true;
      return p;
    }
    if(stretch){
      // Keep both paw targets and the gaze live even during the wake-up stretch.
      p.action="stretch";
      p.headLean={...p.headLean,y:p.headLean.y-11*stretch};
      p.trunk={...p.trunk,y:p.trunk.y-14*stretch};
      p.earLeft-=5*stretch;p.earRight+=5*stretch;
      p.tail+=10*stretch;
      this.moving=true;
      return p;
    }
    const glance=bothIdle?envelope(together,4,4.65,6.45,7.15):0;
    const tap=bothIdle && this.scene==='highFive'?envelope(together,8.15,8.78,9.08,9.76):0;
    const look=glance || (bothIdle && this.scene==='highFive'?envelope(together,7.65,8.15,9.72,10.2):0);
    if(look){
      p.action=tap?"highFive":"glance";
      p.headYaw=mix(p.headYaw,-side*.52,look);
      p.headPitch=mix(p.headPitch,.04,look);
      p.gaze=point(p.gaze,-side*6.4,1.4,look);
      p.headLean=point(p.headLean,-side*(9+tap*18),tap*8,look);
      p.trunk=point(p.trunk,-side*(6+tap*25),0,look);
      p.turn=-side*look*6;
      const blink=together-(side===1?4.96:5.58);
      p.closed=mix(p.closed,envelope(blink,0,.13,.25,.44),look);
      if(tap){
        const arm=side===1?"left":"right";
        const rebound=envelope(together,8.79,8.91,8.95,9.13);
        p[arm]=point(p[arm],231-side*(106-5*rebound),211-4*Math.sin(tap*Math.PI)-5*rebound,tap);
        p[arm].y-=Math.sin(tap*Math.PI)*17;
      }
      this.moving=true;
      return p;
    }
    const local=t-slot.jitter-(side===1?0:1.65);
    const wash=envelope(local,12,12.65,15.65,16.2);
    // An answering yawn follows the first cat even when the two went idle at different times.
    const yawnTime=duo && this.social && side===-1 && Math.abs(this.key.last-this.mouse.last)<2400
      ? (now-this.key.last)/1000-this.key.jitter-this.yawnDelay : local;
    const yawn=envelope(yawnTime,21,21.8,22.4,23.25);
    // Once asleep, another cat's input must not move our breath or glyph clock.
    const pending=Math.min(local,yawnTime)-24;
    if(slot.napStart==null && pending>0)slot.napStart=now-pending*1000;
    const napTime=slot.napStart==null ? pending : (now-slot.napStart)/1000;
    const lie=ease(napTime/1.45);
    const reach=envelope(local,17.3,18.0,18.5,19.45);
    slot.depth=lie;
    if(lie){
      p.action="nap";
      p.lie=lie;p.sleeping=lie>.94;
      // Use elapsed nap time, independent of the capped simulation step.
      // Each cat falls asleep at a different time. Exhale a little more slowly.
      p.napTime=Math.max(0,napTime-1.2);
      const phase=(p.napTime%3.6)/3.6;
      const inhale=phase<.42 ? ease(phase/.42) : ease((1-phase)/.58);
      p.chestLift=7*inhale*lie;
      p.breath=mix(p.breath,-2.6*inhale,lie);
      slot.inhale=inhale;
      p.closed=mix(p.closed,1,ease(lie*2));
      p.gaze=point(p.gaze,0,0,lie);
      p.headLean=point(p.headLean,-18,130,lie);
      p.trunk=point(p.trunk,0,0,lie);
      p.headYaw=mix(p.headYaw,-.11,lie);p.headPitch=mix(p.headPitch,.1,lie);
      p.turn=mix(p.turn,-18,lie);
      p.left=point(p.left,195,321,lie);p.right=point(p.right,229,324,lie);
      p.earLeft-=6*lie;p.earRight+=6*lie;
      if(lie<1)this.moving=true;
    }else if(yawn){
      p.action="yawn";p.yawn=yawn;
      p.closed=mix(p.closed,1,ease(yawn*2));
      p.headPitch=mix(p.headPitch,-.22,yawn);
      p.headYaw*=1-yawn;
      p.headLean={x:0,y:-8*yawn};
      p.earLeft-=9*yawn;p.earRight+=9*yawn;
      this.moving=true;
    }else if(reach){
      p.action="stretch";
      p.trunk=point(p.trunk,0,32,reach);
      p.headLean=point(p.headLean,0,34,reach);
      p.left=point(p.left,198,358,reach);
      p.right=point(p.right,267,358,reach);
      p.closed=mix(p.closed,1,reach);p.tail-=18*reach;
      this.moving=true;
    }else if(wash){
      p.action="wash";
      const lick=(Math.sin((local-12.65)*10)+1)*.5;
      const wipe=envelope(local,13.9,14.32,15.12,15.61);
      p.tongue=wash*(1-wipe)*lick;
      p.closed=mix(p.closed,.95,wash);
      p.headYaw=mix(p.headYaw,-.12,wash);
      p.headPitch=mix(p.headPitch,.17,wash);
      p.headLean=point(p.headLean,-5,13+lick*4,wash);
      p.turn=-10*wash;
      const sweep=Math.sin(local*8);
      const cheekX=182+9*sweep*sweep;
      p.gaze=point(p.gaze,-1,1,wash);
      p.left=point(p.left,mix(222,cheekX,wipe),mix(184-lick*3,151+22*sweep,wipe),wash);
      p.wash=wash;
      this.moving=true;
    }else{
      const glanceTime=local-slot.glanceOffset;
      const shift=envelope(glanceTime,3,3.22,3.61,3.85)+envelope(glanceTime,19,19.2,19.54,19.85);
      if(shift && !p.privacy){
        p.gaze=point(p.gaze,slot.tilt*3,-1,shift*.44);
        this.moving=true;
      }
      const flick=envelope(local,3,3.19,3.26,3.55)+envelope(local,19.8,20,20.1,20.4);
      const tilt=envelope(local,10.25,10.85,11.2,11.95)+envelope(local,6,6.6,7,7.5);
      if(flick || tilt){
        p.action="curious";p.earLeft+=flick*13;p.earRight-=flick*5;
        p.turn+=slot.tilt*tilt*21;p.tail+=slot.tilt*Math.sin(local*7)*tilt*12;
        this.moving=true;
      }
    }
    return p;
  }
}
