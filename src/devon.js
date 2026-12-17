// 用几道低对比度的波纹表现短卷毛，坐姿和换班共用同一组局部坐标。
export function drawDevonWaves(ctx, project, color, rows) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineWidth = 1.45;
  ctx.beginPath();
  for (const [x, y, span, tilt] of rows) {
    const at = (u, v) => project(x + u * span, y + u * tilt + v * span);
    const depth=span>20?1:.77;
    ctx.moveTo(...at(0, 0));
    ctx.bezierCurveTo(...at(.17, -.16*depth), ...at(.29, .12*depth), ...at(.48, 0));
    ctx.bezierCurveTo(...at(.69, -.14), ...at(.81, .14), ...at(1, -.04));
  }
  ctx.stroke();
  ctx.restore();
}

export function drawDevonCoat(ctx, project, coat) {
  drawDevonWaves(ctx, project, coat.curl, [
    [-43,-103,22,6], [20,-103,20,-4],
    [-52,-51,21,6], [34,-55,18,-5],
    [-54, -76, 23, 5], [-59, -66, 19, 5],
    [32, -85, 17, -5], [30, -76, 23, -6],
    [-13, -130, 26, 1], [-9, -122, 17, 0],
  ]);
}

// 侧身时耳尖向后收，给对峙时的额头留出空间。
export function profileEars(near, far, amount) {
  function move(ear, key, dx, dy) {
    ear[key][0] += dx * amount;
    ear[key][1] += dy * amount;
  }
  move(near, "outer", -4, 5);
  move(near, "outerBase", -19, 5);
  move(near, "outerTip", -27, -10);
  move(near, "tip", -22, -9);
  move(near, "innerTip", -16, -9);
  move(near, "innerBase", -2, 2);
  move(far, "tip", -8, -11);
  move(far, "outerTip", -5, -11);
  move(far, "innerTip", -10, -10);
}
