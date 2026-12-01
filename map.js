"use strict";

function sizeCanvas(canvas, unitsX, unitsY) {
  const context = canvas.getContext("2d");
  if (!context) return null;
  const scale = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
  canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
  context.setTransform(canvas.width / unitsX, 0, 0, canvas.height / unitsY, 0, 0);
  return context;
}

function drawStoryArtwork(canvas, point) {
  const ctx = sizeCanvas(canvas, 540, 250);
  if (!ctx) return;
  const theme = themes[point.theme];
  const [light, accent] = [theme.light, theme.color];
  const poly = (vertices, fill) => {
    ctx.beginPath();
    for (const [x, y] of vertices) ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  };
  const circle = (x, y, radius, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  };
  const tree = (x, y, size) => {
    ctx.fillStyle = "#8b725a";
    ctx.fillRect(x - 3, y - size / 2, 6, size / 2 + 8);
    circle(x, y - size, size * .74, "#47875d");
    circle(x - size * .23, y - size * 1.17, size * .40, "#72a975");
  };

  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 540, 250);
  circle(471, 22, 99, accent + "16");
  circle(64, 236, 91, accent + "0d");
  poly([[86, 157], [271, 79], [455, 157], [270, 239]], "#55776924");
  poly([[90, 144], [270, 219], [450, 144], [450, 157], [270, 233], [90, 157]], accent);
  poly([[90, 144], [270, 66], [450, 144], [270, 223]], "#f7f3df");
  poly([[111, 144], [270, 76], [428, 144], [270, 213]], "#e5ead9");
  poly([[129, 128], [151, 119], [362, 179], [340, 188]], "#b2d6d5");
  poly([[129, 128], [151, 121], [356, 180], [340, 185]], "#8abcc5");
  tree(371, 147, 17);
  tree(161, 144, 14);

  if (point.theme === "ecology" || point.id === 1) {
    poly([[205, 129], [272, 101], [341, 130], [271, 161]], "#dad0a8");
    poly([[205, 129], [271, 161], [271, 172], [205, 140]], "#a78f63");
    poly([[271, 161], [341, 130], [341, 140], [271, 172]], "#897653");
    tree(265, 131, 35);
    tree(302, 148, 15);
    return;
  }

  const shelter = point.theme === "care" || point.theme === "drills";
  const tall = point.theme === "alerts";
  const roof = shelter ? "#c4854e" : tall ? "#96375a" : "#366783";
  const wall = shelter ? "#e3ca9e" : tall ? "#bcd0d9" : "#c7dbe0";
  const top = tall ? 69 : 102;
  poly([[211, top], [273, top + 25], [273, 164], [211, 138]], wall);
  poly([[273, top + 25], [330, top], [330, 140], [273, 164]], "#9ab8bf");
  poly([[211, top], [268, top - 24], [330, top], [273, top + 25]], roof);
  for (let y = top + 23; y < 131; y += 15) {
    poly([[223, y], [239, y + 6], [239, y + 15], [223, y + 9]], "#729ba9");
    poly([[250, y + 11], [264, y + 16], [264, y + 25], [250, y + 19]], "#729ba9");
    poly([[287, y + 13], [303, y + 6], [303, y + 15], [287, y + 22]], "#668a98");
  }
  poly([[183, 154], [199, 147], [229, 159], [212, 166]], "#fcfbef");
  poly([[189, 166], [206, 159], [236, 171], [219, 178]], "#fcfbef");
  poly([[196, 177], [214, 169], [243, 181], [225, 189]], "#fcfbef");
  circle(213, 151, 4, "#c28d65");
  ctx.fillStyle = accent;
  ctx.fillRect(210, 155, 6, 13);
}
