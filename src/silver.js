// 银虎斑的带纹使用躯干局部坐标，随坐姿、行走、对峙变形。
export function silverBody(ctx, project, coat, profile = 0) {
  ctx.save();
  const path = (color, start, ...curves) => {
    ctx.beginPath();
    ctx.moveTo(...project(...start));
    for (const [x, y, u, v, a, b] of curves)
      ctx.bezierCurveTo(...project(x, y), ...project(u, v), ...project(a, b));
    ctx.fillStyle = color;
    ctx.fill();
  };
  const dark = coat.stripe;
  const offset = 68 * profile;
  const bib=ctx.createLinearGradient(...project(offset-40,-130),...project(offset+40,-130));
  bib.addColorStop(0, coat.muzzle.fill+"00");
  bib.addColorStop(.31, coat.muzzle.fill);
  bib.addColorStop(.69, coat.muzzle.fill);
  bib.addColorStop(1, coat.muzzle.fill+"00");
  path(bib, [offset-34,-181],
    [offset-45,-116,offset-18,-100,offset-14,-44],
    [offset-7,-25,offset+14,-36,offset+20,-60],
    [offset+21,-118,offset+48,-122,offset+34,-180]);
  // 侧面可见背上的宽带和经典虎斑的同心旋纹。
  if(profile>0){
    ctx.save();
    ctx.globalAlpha *= profile;
    path(dark, [-105,-195],[-49,-129,14,-199,96,-137],
      [37,-152,14,-145,-8,-141],[-51,-133,-77,-128,-105,-148]);
    path(dark,[-91,-116],[-56,-157,19,-141,11,-94],
      [4,-49,-72,-48,-69,-96],[-69,-125,-15,-131,-12,-99],
      [-11,-78,-42,-76,-45,-93],[-39,-85,-26,-94,-35,-101],
      [-51,-111,-62,-78,-30,-77],[6,-76,1,-135,-53,-124],
      [-69,-121,-80,-112,-91,-98]);
    path(dark,[81,-151],[25,-159,6,-109,25,-72],
      [32,-106,52,-135,82,-132]);
    path(dark,[87,-121],[49,-118,36,-88,47,-60],[52,-85,72,-104,85,-103]);
    ctx.restore();
  }
  if(profile>=1){ctx.restore();return;}
  ctx.globalAlpha *= 1-profile;
  for (const side of [-1,1]) {
    // 颈纹从肩背沿毛流向下收尖，靠近白胸时渐隐。两边略微错开。
    const neck = ctx.createLinearGradient(...project(side*53,-132), ...project(side*17,-132));
    neck.addColorStop(0, dark);
    neck.addColorStop(.58, "#887e75a8");
    neck.addColorStop(1, "#aa9f9200");
    const shift=side<0 ? 2 : -1;
    path(neck,[side*60,-155+shift],
      [side*43,-153+shift,side*38,-137,side*15,-133],
      [side*37,-132,side*47,-145+shift,side*60,-144+shift]);
    path(neck,[side*63,-132],
      [side*43,-137,side*39,-115+shift,side*19,-110+shift],
      [side*38,-110+shift,side*46,-126,side*65,-119]);
    const x=side*(62-20*profile)-profile*13;
    path(dark,[x+side*18,-104],
      [x-side*30,-129,x-side*35,-59,x+side*7,-54],
      [x-side*12,-69,x-side*18,-105,x+side*18,-88]);
    path(dark,[x+side*8,-86],
      [x-side*14,-99,x-side*11,-68,x+side*9,-66],
      [x+side*3,-74,x+side*1,-79,x+side*8,-86]);
    path(dark,[side*85,-56],[side*58,-51,side*52,-47,side*38,-53],
      [side*50,-34,side*70,-41,side*85,-40]);
  }
  ctx.restore();
}

export function silverFace(ctx, project, blend, coat, gaze, tension, openMouth) {
  const at = (x,y) => blend(project(x,y,12), 20+x*.77, y+6);
  ctx.save();
  ctx.fillStyle = coat.stripe;
  for (const side of [-1,1]) {
    const p=(x,y)=>at(side*x,y);
    ctx.beginPath();
    ctx.moveTo(...p(0,-18));
    ctx.quadraticCurveTo(...p(8,-24),...p(12,-39));
    ctx.lineTo(...p(18,-39));
    ctx.quadraticCurveTo(...p(12,-26),...p(13,-15));
    ctx.lineTo(...p(10,-11));
    ctx.lineTo(...p(9,-22));
    ctx.lineTo(...p(0,-12));
    ctx.fill();
    ctx.beginPath();ctx.moveTo(...p(1,-38));ctx.lineTo(...p(5,-38));
    ctx.quadraticCurveTo(...p(6,-29),...p(1,-22));ctx.fill();
    ctx.beginPath();ctx.moveTo(...p(24,-34));
    ctx.quadraticCurveTo(...p(19,-26),...p(19,-19));
    ctx.lineTo(...p(30,-35));ctx.fill();
    for(const y of [4,19]){
      ctx.beginPath();
      ctx.moveTo(...p(60,y-8));
      ctx.quadraticCurveTo(...p(48,y+6),...p(36,y+4));
      ctx.quadraticCurveTo(...p(51,y+12),...p(61,y+1));
      ctx.fill();
    }
  }
  ctx.globalAlpha *= 1 - tension;
  const [x,y]=blend(project(0,gaze+25,22),32,32);
  ctx.fillStyle=coat.muzzle.fill;
  ctx.beginPath();
  ctx.ellipse(x,y,24,14,0,0,Math.PI*2);
  ctx.fill();
  const [nx,ny]=blend(project(0,gaze+14,21),33.2,22.4);
  ctx.beginPath();
  ctx.moveTo(nx,ny+1);
  ctx.lineTo(nx,ny+7);
  if(!openMouth) for (const side of [-1,1]) {
    ctx.moveTo(nx,ny+7);
    ctx.quadraticCurveTo(nx+side*4,ny+12,nx+side*9,ny+9);
  }
  ctx.strokeStyle="#645652";
  ctx.lineWidth=1.55;
  ctx.stroke();
  ctx.fillStyle="#b4a39a";
  for(const side of [-1,1])for(const [dx,dy] of [[11,2],[15,4],[10,6]]){
    ctx.beginPath();ctx.arc(nx+side*dx,ny+dy,.9,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
}

export function silverLeg(ctx, coat, start, end, far=false) {
  // A radial field anchored at the shoulder bends each ring around the limb.
  const length=Math.max(1,Math.hypot(end[0]-start[0],end[1]-start[1]));
  const g=ctx.createRadialGradient(...start,0,...start,length);
  const base=far?"#aaa6a0":coat.fur;
  g.addColorStop(0,far?base:"#d9d5ce00");
  g.addColorStop(.23,base);
  for(const [stop,width,ink] of [[.32,.059,"#887e79"],[.49,.054,"#625956"],[.68,.048,"#776c67"]]){
    g.addColorStop(stop-width,base);
    g.addColorStop(stop-.012,ink);
    g.addColorStop(stop+.014,ink);
    g.addColorStop(stop+width,base);
  }
  g.addColorStop(.94,far?"#c7c2bc":coat.muzzle.fill);
  return g;
}
export function silverRings(coat) {
  return [[.02,.17],[.32,.46],[.61,.73],[.84,1]].map(([a,b])=>[a,b,coat.stripe]);
}
