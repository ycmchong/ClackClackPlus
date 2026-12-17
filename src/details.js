// Head-local coordinates keep the band and earcups attached through rolls and nods.
export function headphones(ctx,pose,coat){
  const energy=pose.headphones;
  const tint=energy>0 ? 'hsl('+Math.round(263-92*energy)+' 92% '+Math.round(65+17*energy)+'%)' : "#9186af";
  ctx.save();
  ctx.lineCap="round";
  ctx.lineJoin="round";
  ctx.beginPath();
  const span=coat.devon ? 56 : coat.ragdoll ? 57 : 54;
  const arch=coat.devon ? -75 : coat.silver ? -82 : -85;
  ctx.moveTo(-span,2);
  ctx.bezierCurveTo(-span-12,arch,span+12,arch,span,2);
  for(const [width,color] of [[10,"#242438"],[6,"#55516f"],[1.8,"#bab5db"]]){
    ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();
  }
  for(const side of [-1,1]){
    ctx.save();
    ctx.translate(side*(span-1)+pose.headYaw*5,coat.devon?7:4);
    ctx.rotate(-side*.16);
    ctx.scale(side,1);
    ctx.fillStyle="#242435";
    ctx.beginPath();ctx.roundRect(-10,-20,20,41,8);ctx.fill();
    ctx.fillStyle="#514b69";
    ctx.beginPath();ctx.roundRect(-6,-17,19,34,8);ctx.fill();
    ctx.fillStyle="#28283b";
    ctx.beginPath();ctx.ellipse(4,0,7.4,12,0,0,2*Math.PI);ctx.fill();
    if(energy>.06){
      ctx.shadowColor=tint;ctx.shadowBlur=energy*8;
      ctx.strokeStyle=tint;ctx.lineWidth=1.6+energy;ctx.stroke();
      ctx.shadowBlur=0;
    }
    ctx.lineWidth=1.6;ctx.strokeStyle=tint;ctx.stroke();
    ctx.lineWidth=1.5;
    for(let i=-1;i<=1;i++){
      const h=(i===0?3.5:1.6)+energy*3;
      ctx.beginPath();ctx.moveTo(4+3*i,-h);ctx.lineTo(4+3*i,h);ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}
export function expression(ctx,pose,x,y){
  ctx.save();
  ctx.translate(x,y+7);
  if(pose.yawn){
    const k=pose.yawn;
    ctx.beginPath();ctx.ellipse(0,6*k,8.2*k,10.6*k,0,0,Math.PI*2);
    ctx.fillStyle="#572d3d";ctx.fill();ctx.clip();
    ctx.beginPath();ctx.ellipse(0,13.6*k,6.8*k,5.4*k,0,0,Math.PI*2);
    ctx.fillStyle="#ed8b98";ctx.fill();
    ctx.strokeStyle="#bd5b71";ctx.lineWidth=.9*k;
    ctx.beginPath();ctx.moveTo(0,8.7*k);ctx.lineTo(0,11.8*k);ctx.stroke();
    ctx.fillStyle="#fff4df";
    for(const i of [-1,1]){
      ctx.beginPath();ctx.moveTo(i*3*k,-3*k);ctx.lineTo(i*4.4*k,3.6*k);ctx.lineTo(i*7*k,-2*k);ctx.fill();
    }
  }else{
    ctx.strokeStyle="#ee8a98";ctx.lineCap="round";ctx.lineWidth=6;
    ctx.beginPath();ctx.moveTo(0,0);
    if(pose.action==='groom')ctx.quadraticCurveTo(-7*pose.tongue,11*pose.tongue,-18*pose.tongue,11*pose.tongue);
    else ctx.lineTo(-pose.tongue,13*pose.tongue);
    ctx.stroke();
  }
  ctx.restore();
}
