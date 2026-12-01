"use strict";

// Stylised island map: each district is a hexagon tile (see tools/build-map.mjs, which draws the art with the same constants).
// Pins are laid out on a tidy grid inside their district tile, so positions are schematic, not geographic.
const mapLayout = { width: 1000, height: 860, radius: 118, x0: 142, y0: 164 };
const mapTiles = {
  dayuan: [1, 0], luzhu: [2, 0],
  guanyin: [0.5, 1], zhongli: [1.5, 1], taoyuan: [2.5, 1], guishan: [3.5, 1],
  xinwu: [0, 2], yangmei: [1, 2], pingzhen: [2, 2], bade: [3, 2],
  longtan: [1.5, 3], daxi: [2.5, 3]
};

(function placeOnMap() {
  const { width, height, radius, x0, y0 } = mapLayout;
  const hexWidth = radius * Math.sqrt(3);
  // Pin tips on a 3-column grid below the district name, kept narrow so the landmarks at the tile sides stay visible.
  const slots = [];
  for (const y of [-12, 30, 72]) for (const x of [-42, 0, 42]) slots.push([x, y]);
  slots.push([-84, 30], [84, 30], [-84, -12], [84, -12]);
  slots.sort((a, b) => Math.hypot(a[0], a[1] - 30) - Math.hypot(b[0], b[1] - 30));
  for (const [id, region] of Object.entries(regions)) {
    const [col, row] = mapTiles[id];
    const cx = x0 + col * hexWidth, cy = y0 + row * radius * 1.5;
    region.x = Math.round(cx / width * 1000) / 10;
    region.y = Math.round((cy - radius * .86) / height * 1000) / 10;
    // The Changxing star keeps the right-hand slot of its row so its name tag has room beside it.
    const free = slots.filter(([sx, sy]) => !(sx === 42 && sy === 30));
    points.filter(point => point.district === id).sort((x, y) => (y.id === 13) - (x.id === 13) || x.id - y.id).forEach((point, index) => {
      const [sx, sy] = point.id === 13 ? [42, 30] : free[index - (points.some(p => p.id === 13 && p.district === id) ? 1 : 0)];
      point.x = Math.round((cx + sx) / width * 1000) / 10;
      point.y = Math.round((cy + sy) / height * 1000) / 10;
    });
  }
})();
