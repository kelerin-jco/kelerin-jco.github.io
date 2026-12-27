/* Draws the coasts, lakes and rivers of the maps in data/maps.js into data/map-shapes.js.
   Run it from the world-wars folder after adding a map or changing a box:
     node tools/build-map-shapes.js <folder with the Natural Earth files>
   The files are public domain. Get them from https://github.com/nvkelso/natural-earth-vector (folder geojson):
   ne_10m_land, ne_10m_lakes, ne_10m_rivers_lake_centerlines, ne_10m_rivers_europe, ne_50m_land and ne_50m_lakes, each as .json or .geojson. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = process.argv[2], root = path.join(__dirname, "..");
if (!dir) { console.error("Give the folder with the Natural Earth files."); process.exit(1); }
const WWH = vm.runInNewContext(["assets/core.js", "data/maps.js"].map(f => fs.readFileSync(path.join(root, f), "utf8")).join("\n;") + "\n;WWH");
const cache = {}, load = n => cache[n] ??= JSON.parse(fs.readFileSync([".json", ".geojson"].map(x => path.join(dir, n + x)).find(fs.existsSync), "utf8")).features;
const PAD = 8;

/* Cuts a ring to a rectangle, one side at a time. */
const clip = (ring, [x0, y0, x1, y1]) => {
  const sides = [[0, x0, 1], [0, x1, -1], [1, y0, 1], [1, y1, -1]];
  for (const [a, v, s] of sides) {
    const out = [], inside = p => (p[a] - v) * s >= 0;
    ring.forEach((p, i) => {
      const o = ring[(i + ring.length - 1) % ring.length];
      if (inside(p) !== inside(o)) { const t = (v - o[a]) / (p[a] - o[a]); out.push([o[0] + (p[0] - o[0]) * t, o[1] + (p[1] - o[1]) * t]); }
      if (inside(p)) out.push(p);
    });
    ring = out; if (!ring.length) break;
  }
  return ring;
};
/* Drops points that hardly change the shape (Douglas-Peucker). */
const thin = (pts, tol) => {
  if (pts.length < 3) return pts;
  const keep = new Set([0, pts.length - 1]), todo = [[0, pts.length - 1]];
  while (todo.length) {
    const [a, b] = todo.pop(), [ax, ay] = pts[a], dx = pts[b][0] - ax, dy = pts[b][1] - ay, len = dx * dx + dy * dy; let best = 0, at = 0;
    for (let i = a + 1; i < b; i++) {
      const t = len ? Math.max(0, Math.min(1, ((pts[i][0] - ax) * dx + (pts[i][1] - ay) * dy) / len)) : 0, d = Math.hypot(pts[i][0] - ax - t * dx, pts[i][1] - ay - t * dy);
      if (d > best) { best = d; at = i; }
    }
    if (best > tol) { keep.add(at); todo.push([a, at], [at, b]); }
  }
  return pts.filter((_, i) => keep.has(i));
};
const size = r => Math.abs(r.reduce((s, p, i) => { const n = r[(i + 1) % r.length]; return s + p[0] * n[1] - n[0] * p[1]; }, 0) / 2);
const draw = (pts, end = "") => pts.length < 2 ? "" : "M" + pts.map(p => p.map(n => +n.toFixed(1)).join(" ")).join("L") + end;

const shapes = {};
for (const m of WWH.mp) {
  const pr = WWH.project(m), wide = m.box[2] - m.box[0] > 60, res = wide ? "50m" : "10m", frame = [-PAD, -PAD, pr.w + PAD, pr.h + PAD];
  /* On maps that cross the date line, whatever lies east of it is counted on past 180, a whole outline at a time. */
  const place = line => { const over = m.box[2] > 180 && line.every(p => p[0] <= 0); return line.map(p => pr(p[0] + (over ? 360 : 0), p[1])); };
  const areas = (list, min) => list.flatMap(f => f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates)
    .flatMap(poly => poly.map(r => thin(clip(place(r.slice(0, -1)), frame), .8))).filter(r => r.length > 2 && size(r) > min).map(r => draw(r, "Z")).join("");
  const rivers = [...load("ne_10m_rivers_lake_centerlines"), ...(wide ? [] : load("ne_10m_rivers_europe"))].filter(f => f.geometry && f.properties.scalerank <= m.rivers).flatMap(f => f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.coordinates).flatMap(line => {
    const runs = [[]];
    place(line).forEach(p => p[0] >= frame[0] && p[0] <= frame[2] && p[1] >= frame[1] && p[1] <= frame[3] ? runs.at(-1).push(p) : runs.at(-1).length && runs.push([]));
    return runs.filter(r => r.length > 1).map(r => draw(thin(r, .7)));
  }).join("");
  shapes[m.id] = { land: areas(load(`ne_${res}_land`), 4), lakes: areas(load(`ne_${res}_lakes`).filter(f => f.properties.scalerank <= m.rivers + 1), 6), rivers };
  console.log(m.id, Math.round(pr.h), Object.values(shapes[m.id]).map(s => s.length).join(" "));
}
fs.writeFileSync(path.join(root, "data/map-shapes.js"), "/* Made by tools/build-map-shapes.js from Natural Earth, which is in the public domain. Do not edit by hand. */\nWWH.shapes = " + JSON.stringify(shapes, null, 1) + ";\n");
