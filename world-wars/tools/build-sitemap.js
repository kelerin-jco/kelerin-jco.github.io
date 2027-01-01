/* Writes sitemap.xml, the list of every page that search engines read. Run it from the world-wars folder in every update:
     node tools/build-sitemap.js
   It stops with an error if a page of the site leaves out a data file, or if a person has no role. */
const fs = require("fs"), path = require("path"), vm = require("vm"), root = path.join(__dirname, "..");
const data = fs.readdirSync(path.join(root, "data")).filter(f => f.endsWith(".js"));
const WWH = vm.runInNewContext(["assets/core.js", ...data.map(f => "data/" + f)].map(f => fs.readFileSync(path.join(root, f), "utf8")).join("\n;") + "\n;WWH");
const SITE = "https://kelerin-jco.github.io/world-wars/", problems = [];
const SHIP_PAGES = ["ships.html", "ship.html", "fleet-timeline.html", "submarine-timeline.html", "search.html", "log.html"];
const WEAPON_PAGES = ["weapons.html", "weapon.html", "search.html", "log.html"];
const pages = fs.readdirSync(root).filter(f => f.endsWith(".html") && !/^google[0-9a-f]+\.html$/.test(f)); // not the Search Console verification file
for (const p of pages) { const html = fs.readFileSync(path.join(root, p), "utf8"); for (const f of data) if (!["gilbert.js", "map-shapes.js", "fleet-timeline.js"].includes(f) && (!f.startsWith("ships-") || SHIP_PAGES.includes(p)) && (!f.startsWith("weapons-") || WEAPON_PAGES.includes(p)) && !html.includes("data/" + f)) problems.push(`${p} does not load data/${f}`); }
for (const f of data.filter(f => f.startsWith("ships-"))) if (!WWH.shipFiles.some(x => x.startsWith(f + "?v="))) problems.push(`shipFiles in assets/core.js does not name ${f}`);
for (const f of data.filter(f => f.startsWith("weapons-"))) if (!WWH.weaponFiles.some(x => x.startsWith(f + "?v="))) problems.push(`weaponFiles in assets/core.js does not name ${f}`);
const arms = new Set(); for (const w of WWH.we) {
  if (arms.has(w.id)) problems.push(`two weapons have the id ${w.id}`); arms.add(w.id);
  const c = WWH.weaponCats[w.cat]; if (!c?.kinds?.[w.kind] || !WWH.weaponNations[w.nation] || !w.war?.length || w.war.some(k => !["ww1", "ww2"].includes(k))) problems.push(`${w.id} has a category, kind, nation or war that is not in assets/core.js`);
  if (!w.photo || !fs.existsSync(path.join(root, "assets/photos", w.photo.src))) problems.push(`${w.id} has no photo file`); if (!w.sources?.length) problems.push(`${w.id} has no sources`);
  for (const e of w.events || []) if (!WWH.ev.some(x => x.id === e)) problems.push(`${w.id} names an unknown event, ${e}`); for (const p of w.people || []) if (!WWH.pe.some(x => x.id === p)) problems.push(`${w.id} names an unknown person, ${p}`);
}
const ids = new Set(); for (const s of WWH.sh) { if (ids.has(s.id)) problems.push(`two ships have the id ${s.id}`); ids.add(s.id); if (!WWH.navies[s.navy] || !WWH.shipTypes[s.type] || (s.fate && !WWH.fates[s.fate])) problems.push(`${s.id} has a navy, type or fate that is not in assets/core.js`); if (s.photo && !fs.existsSync(path.join(root, "assets/photos", s.photo.src))) problems.push(`${s.id} has no photo file`); for (const c of s.captains || []) if (c.person && !WWH.pe.some(p => p.id === c.person)) problems.push(`${s.id} names an unknown person, ${c.person}`); }
/* The words in "ships" must stand exactly once in the texts of their event, backstory or person. */
const partTexts = x => typeof x === "string" ? [x] : x.list || (x.table || []).slice(1).flat();
const checkShips = (x, texts) => { for (const [id, l] of Object.entries(x.ships || {})) { if (!ids.has(id)) problems.push(`${x.id} links to an unknown ship, ${id}`); for (const w of l) { const n = texts.join("\n").split(w.replace(/[[\]]/g, "")).length - 1; if (!/^[^[\]]*\[[^[\]]+\][^[\]]*$/.test(w) || n !== 1) problems.push(`${x.id}: the ship words "${w}" are found ${n} times`); } } };
for (const e of WWH.ev) checkShips(e, [e.who, e.summary, e.why, e.result, e.uncertain, ...(e.more || []).flatMap(partTexts)]);
for (const s of WWH.st) checkShips(s, [s.intro, ...Object.values(s.five || {}), s.uncertain, s.note, ...s.body.flatMap(partTexts)]);
for (const p of WWH.pe) checkShips(p, [p.diedAt, ...p.bio, p.uncertain]);
for (const f of WWH.fl) for (const i of f.ships || []) if (!ids.has(i)) problems.push(`the fleet timeline names an unknown ship, ${i}`);
for (const e of WWH.ev) for (const k of ["who", "summary", "why", "result"]) if (!e[k]) console.log(`Not yet researched: ${k} of the event ${e.id}`);
for (const s of WWH.st) for (const k of ["who", "when", "what", "why", "after"]) if (!s.five?.[k]) console.log(`Not yet researched: ${k} of the backstory ${s.id}`);
for (const p of WWH.pe) if (!p.roles?.length || p.roles.some(r => !WWH.roles[r])) problems.push(`${p.id} in data/people.js needs "roles", with keys from assets/core.js`);
for (const m of WWH.mp) { if (!WWH.shapes[m.id]) problems.push(`the map ${m.id} has no coasts: run tools/build-map-shapes.js`); for (const e of m.places.flatMap(p => p.events || [])) if (!WWH.ev.some(x => x.id === e)) problems.push(`the map ${m.id} names an unknown event, ${e}`); }

const last = {}, newest = WWH.lg.map(l => l.at).sort((a, b) => new Date(a) - new Date(b)).at(-1);
for (const l of [...WWH.lg].sort((a, b) => new Date(a.at) - new Date(b.at))) for (const set of [l.added, l.changed]) for (const k in set) for (const id of set[k]) last[k + id] = l.at;
const urls = [["", newest], ...["timeline", "events", "backstories", "biographies", "weapons", "ships", "fleet-timeline", "submarine-timeline", "maps", "about", "log"].map(p => [p + ".html", newest]), ...Object.entries(WWH.weaponCats).filter(([, c]) => !c.url).map(([k]) => ["weapons.html?cat=" + k, newest]),
  ...WWH.st.map(s => ["backstory.html?id=" + s.id, last["stories" + s.id]]), ...WWH.ev.map(e => ["event.html?id=" + e.id, last["events" + e.id]]), ...WWH.pe.map(p => ["person.html?id=" + p.id, last["people" + p.id]]), ...WWH.we.map(w => ["weapon.html?id=" + w.id, last["weapons" + w.id]]), ...WWH.sh.map(s => ["ship.html?id=" + s.id, last["ships" + s.id]])];
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, d]) => `<url><loc>${SITE}${u}</loc>${d ? `<lastmod>${d.slice(0, 10)}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`);
console.log(`sitemap.xml: ${urls.length} pages`);
problems.push(...require("./build-plain.js")(WWH, root));
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
