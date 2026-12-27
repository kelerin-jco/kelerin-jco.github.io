/* Writes sitemap.xml, the list of every page that search engines read. Run it from the world-wars folder in every update:
     node tools/build-sitemap.js
   It stops with an error if a page of the site leaves out a data file, or if a person has no role. */
const fs = require("fs"), path = require("path"), vm = require("vm"), root = path.join(__dirname, "..");
const data = fs.readdirSync(path.join(root, "data")).filter(f => f.endsWith(".js"));
const WWH = vm.runInNewContext(["assets/core.js", ...data.map(f => "data/" + f)].map(f => fs.readFileSync(path.join(root, f), "utf8")).join("\n;") + "\n;WWH");
const SITE = "https://kelerin-jco.github.io/world-wars/", problems = [];
const pages = fs.readdirSync(root).filter(f => f.endsWith(".html"));
for (const p of pages) { const html = fs.readFileSync(path.join(root, p), "utf8"); for (const f of data) if (!["gilbert.js", "map-shapes.js"].includes(f) && !html.includes("data/" + f)) problems.push(`${p} does not load data/${f}`); }
for (const p of WWH.pe) if (!p.roles?.length || p.roles.some(r => !WWH.roles[r])) problems.push(`${p.id} in data/people.js needs "roles", with keys from assets/core.js`);
for (const m of WWH.mp) { if (!WWH.shapes[m.id]) problems.push(`the map ${m.id} has no coasts: run tools/build-map-shapes.js`); for (const e of m.places.flatMap(p => p.events || [])) if (!WWH.ev.some(x => x.id === e)) problems.push(`the map ${m.id} names an unknown event, ${e}`); }

const last = {}, newest = WWH.lg.map(l => l.at).sort((a, b) => new Date(a) - new Date(b)).at(-1);
for (const l of [...WWH.lg].sort((a, b) => new Date(a.at) - new Date(b.at))) for (const set of [l.added, l.changed]) for (const k in set) for (const id of set[k]) last[k + id] = l.at;
const urls = [["", newest], ...["timeline", "events", "backstories", "biographies", "maps", "about", "log"].map(p => [p + ".html", newest]),
  ...WWH.st.map(s => ["backstory.html?id=" + s.id, last["stories" + s.id]]), ...WWH.ev.map(e => ["event.html?id=" + e.id, last["events" + e.id]]), ...WWH.pe.map(p => ["person.html?id=" + p.id, last["people" + p.id]])];
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, d]) => `<url><loc>${SITE}${u}</loc>${d ? `<lastmod>${d.slice(0, 10)}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`);
console.log(`sitemap.xml: ${urls.length} pages`);
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
