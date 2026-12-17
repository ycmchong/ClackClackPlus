import { PoseController, Dt } from "./motion.js";

// Two local coordinate systems share one stage, input stream and frame clock.
export const keyboardX = 94, mouseX = -135;
export const centerShift = settings => settings.showNumpad && settings.workMode !== 'dj' ? -54 : -22;
export function pairScale(scale) {
  return scale <= 1 ? scale : 1 + (scale - 1) * .36;
}
const mousePulse = p => p.code.startsWith("Mouse") || p.code.startsWith("Wheel");
export class Partner {
  constructor(settings, platform) {
    this.controller = new PoseController(settings, platform);
    this.controller.pose.mouse.x += 92;
    this.controller.nextBlink = 3.75;
    this.controller.breathPhase = 1.4;
    this.controller.tailPhase = 2;
  }
  configure(settings, keyboard) {
    const scale = pairScale(settings.scale);
    keyboard.configure({...settings, scale, station:"keyboard"});
    this.controller.configure({...settings, scale, station:"mouse", breed:settings.mouseBreed});
    const factor = scale * Dt * (settings.mirrorMode ? -1 : 1);
    this.keyboardOrigin = 52 + (keyboardX + centerShift(settings)) * factor;
    this.mouseOrigin = 52 + (mouseX + centerShift(settings)) * factor;
  }
  receive(frame, keyboard) {
    const now = Date.now(), {cursor, pulses, maskedBubbles=[]} = frame;
    // Route each pulse once. Both controllers only read their own lists.
    const keys=[], buttons=[], privateKeys=[], privateButtons=[];
    for(const p of pulses)(mousePulse(p)?buttons:keys).push(p);
    for(const p of maskedBubbles){
      if(p.mouse)privateButtons.push({...p,x:182});
      else privateKeys.push(p);
    }
    keyboard.receive({...frame, cursor:{x:cursor.x-this.keyboardOrigin,y:cursor.y},
      buttons:[], pulses:keys,
      maskedBubbles:privateKeys}, now);
    this.controller.receive({...frame,cursor:{x:cursor.x-this.mouseOrigin,y:cursor.y},
      keys:[],capsLock:false,typingActive:false,pulses:buttons,
      maskedBubbles:privateButtons}, now);
  }
  update(dt, now, dj, settings) {
    if (dj && now-this.controller.lastAction>24000) this.controller.lastAction=now-2000;
    let pose = this.controller.update(dt, now);
    if (dj) {
      pose = {...pose, headLean:{...pose.headLean}, gaze:{...pose.gaze}};
      pose.sleeping = false;
      const beat = settings.paused || settings.reducedMotion ? 0 : dj.energy;
      pose.headphones=beat<.005 ? 0 : Math.min(1,beat*(.32+dj.beatPulse)+.38*dj.bass);
      const sway=dj.alternate ? -dj.sway : dj.sway;
      pose.accent=dj.accent;
      pose.headLean.y += dj.nod-14*dj.accent;
      pose.headLean.x += sway*12;
      pose.turn += sway*17;
      pose.trunk={x:sway*10,y:dj.nod*.5-9*dj.accent};
      pose.earRight+=6*dj.beatPulse*beat;
      const lift=Math.min(1,beat*1.6);
      pose.right={x:250+60*lift+17*sway,y:323-104*lift-32*dj.beatPulse*beat-32*dj.accent};
      pose.left={x:209-18*lift-24*dj.accent,y:322-12*lift-13*sway-112*dj.accent};
      pose.closed = settings.privacyMode ? 1 : Math.min(1,pose.closed + beat*.42);
      pose.gaze.x = 4;
      pose.gaze.y = 2;
      pose.bubbles = [];
    }
    return pose;
  }
}
