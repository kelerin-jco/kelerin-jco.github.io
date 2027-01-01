/* Writes the plain version of the home page, the one that a visitor sees when JavaScript is turned off: the sections, the backstories,
   the timeline and the biographies as lists of links. It stands in index.html between the "plain" comments, inside <noscript>,
   so nobody else sees it. tools/build-sitemap.js runs this in every update. Don't edit that part of index.html by hand. */
const fs = require("fs"), path = require("path");
const M = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const esc = v => String(v ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Dates are written as in assets/app.js.
const parts = d => String(d).split("-").map(Number), key = e => { const p = parts(e.date); return p[0] * 10000 + (p[1] || 0) * 100 + (p[2] || 0); };
const fmt = d => { const [y, m, day] = parts(d); return (day ? day + " " : "") + (m ? M[m - 1] + " " : "") + y; };
const range = e => {
  if (!e.end) return fmt(e.date);
  const a = parts(e.date), b = parts(e.end);
  if (a[0] === b[0] && a.length === 3 && b.length === 3) return a[1] === b[1] ? `${a[2]} to ${fmt(e.end)}` : `${a[2]} ${M[a[1] - 1]} to ${fmt(e.end)}`;
  if (a[0] === b[0] && a.length === 2 && b.length === 2) return `${M[a[1] - 1]} to ${fmt(e.end)}`;
  return `${fmt(e.date)} to ${fmt(e.end)}`;
};
const link = (page, x, text) => `<a href="${page}.html?id=${encodeURIComponent(x.id)}">${esc(text)}</a>`;

module.exports = (WWH, root) => {
  const events = [...WWH.ev].sort((a, b) => key(a) - key(b)), people = [...WWH.pe].sort((a, b) => a.sort.localeCompare(b.sort, "en")), letters = {};
  for (const p of people) (letters[p.sort.normalize("NFD").replace(/[\u0300-\u036f]/g, "")[0].toUpperCase()] ??= []).push(p);
  const years = p => p.died ? `${parts(p.born)[0]}–${parts(p.died)[0]}` : `born ${parts(p.born)[0]}`;
  const newest = WWH.lg.map(l => l.at).sort((a, b) => new Date(a) - new Date(b)).at(-1);
  const sections = [["timeline", "Timeline", `${events.length} events in date order`], ["events", "Index", "the same events from A to Z"], ["backstories", "Backstories", `${WWH.st.length} longer accounts that connect the events`], ["biographies", "Biographies", `${people.length} people, by country and role`], ["weapons", "Weapons", "tanks, aircraft and warships"], ["maps", "Maps", `${WWH.mp.length} campaign maps`], ["about", "About", "what the index covers, how it works, and its sources"], ["log", "Log of additions", "what was added, and when"]];
  const html = `<noscript>
<div class="band nojs"><div class="wrap">
<p><b>JavaScript is turned off in your browser, so this is the plain version of the home page.</b> It lists every backstory, event and biography in the index. The full pages behind the links, and the search, need JavaScript turned on.</p>
<h2>Sections</h2>
<ul>
${sections.map(([u, n, t]) => `<li><a href="${u}.html">${n}</a>: ${t}</li>`).join("\n")}
</ul>
<p>On this page: <a href="#plain-backstories">backstories</a>, <a href="#plain-timeline">timeline</a>, <a href="#plain-biographies">biographies</a></p>
<h2 id="plain-backstories">Backstories</h2>
${WWH.eras.map(r => `<h3>${esc(r.name)}, ${esc(r.years)}</h3>\n<ul>\n${WWH.st.filter(s => s.era === r.id).map(s => `<li>${link("backstory", s, s.title)}<br>${esc(s.intro)}</li>`).join("\n")}\n</ul>`).join("\n")}
<h2 id="plain-timeline">Timeline</h2>
${WWH.eras.map(r => `<h3>${esc(r.name)}, ${esc(r.years)}</h3>\n<ul>\n${events.filter(e => e.era === r.id).map(e => `<li>${range(e)}: ${link("event", e, e.title)}</li>`).join("\n")}\n</ul>`).join("\n")}
<h2 id="plain-biographies">Biographies</h2>
${Object.entries(letters).map(([k, l]) => `<h3>${k}</h3>\n<ul class="cols">\n${l.map(p => `<li>${link("person", p, p.name)}, ${years(p)}</li>`).join("\n")}\n</ul>`).join("\n")}
<p>Last revised ${fmt(newest.slice(0, 10))}. © 2026 Joseph O'Malley. All rights reserved.</p>
</div></div>
</noscript>`;
  const file = path.join(root, "index.html"), old = fs.readFileSync(file, "utf8"), area = /(<!-- plain: [^\n]*-->\n)[\s\S]*?(\n<!-- \/plain -->)/;
  if (!area.test(old)) return ["index.html has lost the \"plain\" comments that tools/build-plain.js writes between"];
  fs.writeFileSync(file, old.replace(area, (_, a, b) => a + html + b));
  console.log(`plain home page: ${events.length} events, ${WWH.st.length} backstories, ${people.length} biographies`);
  const lost = [...WWH.ev, ...WWH.st].filter(x => !WWH.eras.some(r => r.id === x.era));
  return lost.map(x => `${x.id} has an era that is not in assets/core.js, so the plain home page leaves it out`);
};
