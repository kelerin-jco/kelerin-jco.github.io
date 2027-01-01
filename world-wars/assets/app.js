{
const $ = s => document.querySelector(s), page = document.body.dataset.page, main = $("main");
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const M = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const parts = d => String(d).split("-").map(Number);
const fmt = d => { const [y, m, day] = parts(d); return (day ? day + " " : "") + (m ? M[m - 1] + " " : "") + y; };
const range = e => {
  if (!e.end) return fmt(e.date);
  const a = parts(e.date), b = parts(e.end);
  if (a[0] === b[0] && a.length === 3 && b.length === 3) return a[1] === b[1] ? `${a[2]} to ${fmt(e.end)}` : `${a[2]} ${M[a[1] - 1]} to ${fmt(e.end)}`;
  if (a[0] === b[0] && a.length === 2 && b.length === 2) return `${M[a[1] - 1]} to ${fmt(e.end)}`;
  return `${fmt(e.date)} to ${fmt(e.end)}`;
};
/* A year or month without a day sorts to the start of that year or month. */
const key = e => { const p = parts(e.date); return p[0] * 10000 + (p[1] || 0) * 100 + (p[2] || 0); };
WWH.ev.sort((a, b) => key(a) - key(b));
const byId = Object.fromEntries(WWH.ev.map(e => [e.id, e]));
const era = id => WWH.eras.find(x => x.id === id) || { name: id, years: "" };
const q = new URLSearchParams(location.search);
const evUrl = e => "event.html?id=" + encodeURIComponent(e.id), stUrl = s => "backstory.html?id=" + encodeURIComponent(s.id);
const peUrl = p => "person.html?id=" + encodeURIComponent(p.id);
const wpUrl = w => `weapon.html?id=${w.id}`;
const shUrl = s => "ship.html?id=" + encodeURIComponent(s.id);
const evLink = e => `<a href="${evUrl(e)}">${esc(e.title)}</a>`;
const evList = ids => { const l = (ids || []).map(i => byId[i]).filter(Boolean); return l.length ? `<ul class="evl">${l.map(e => `<li><span class="date">${range(e)}</span><span>${evLink(e)}</span></li>`).join("")}</ul>` : ""; };
const srcList = a => `<ul class="src">${(a || []).map(s => typeof s === "string" ? WWH.src[s] || { title: s } : s).map(s => {
  const ok = /^https?:\/\//.test(s.url || ""); return `<li>${ok ? `<a href="${esc(s.url)}" rel="noopener">${esc(s.title)}</a>` : esc(s.title)}<small>${esc(s.publisher)}</small></li>`; }).join("") || "<li>No source listed yet.</li>"}</ul>`;
const check = e => WWH.checks[e.check] ? e.check : "open";
const tag = e => `<span class="ui tag ${check(e) === "checked" ? "" : "no"}">${WWH.checks[check(e)]}</span>`;
/* Page title, description and link previews for search engines. "file" is the page's own address, "image" a file in assets/. */
const SITE = "https://kelerin-jco.github.io/world-wars/";
const short = (t, n = 158) => { t = String(t ?? "").replace(/\s+/g, " ").trim(); return t.length <= n ? t : t.slice(0, t.lastIndexOf(" ", n - 1)).replace(/[,;:.]$/, "") + "…"; };
const describe = ({ title, text, file, image, type = "article", data }) => {
  const put = (sel, tagName, attrs) => { const el = document.head.querySelector(sel) || document.head.appendChild(document.createElement(tagName)); for (const k in attrs) el.setAttribute(k, attrs[k]); };
  const full = title + " | World War History Index", about = short(text), url = SITE + file, pic = SITE + "assets/" + (image || "photos/warsaw-1939.jpg");
  document.title = full;
  put('meta[name="description"]', "meta", { name: "description", content: about });
  put('link[rel="canonical"]', "link", { rel: "canonical", href: url });
  for (const [k, v] of [["og:title", full], ["og:description", about], ["og:url", url], ["og:type", type], ["og:image", pic]]) put(`meta[property="${k}"]`, "meta", { property: k, content: v });
  if (data) { const el = document.head.appendChild(document.createElement("script")); el.type = "application/ld+json"; el.textContent = JSON.stringify({ "@context": "https://schema.org", ...data, description: about, url }); }
};
const missing = what => { main.innerHTML = `<div class="band"><div class="wrap"><h1>That ${what} was not found</h1><p>It may have been renamed. Try the search box at the top, the <a href="timeline.html">timeline</a> or the <a href="events.html">index of events</a>.</p></div></div>`; };

/* Lower case without accents, so that "Itō" and "ito" match. */
const norm = s => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ł/g, "l").replace(/ø/g, "o").replace(/ß/g, "ss");

/* People. The first mention of a person on a page links to their biography. */
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const byName = Object.fromEntries(WWH.pe.flatMap(p => p.names.map(n => [n, p])));
/* Near Ley, and Ley and Moncourt: the village in Lorraine, not Robert Ley. Anne Frank is not Hans Frank. */
const nameRe = new RegExp("(?<![\\p{L}\\p{N}-]|Graf |Anne (?=Frank\\b)|[Nn]ear (?=Ley\\b))(" + Object.keys(byName).sort((a, b) => b.length - a.length).map(reEsc).join("|") + ")(?![\\p{L}\\p{N}-]| (?:naval dockyard|Line|Offensive|Plan|Telegram|Islands|Sea|and Marshall|and Moncourt)\\b)", "gu");
const linked = new Set();
/* On the ship pages these names mean ships (Bismarck, Hindenburg, Armando Diaz) or another man (the U-boat captain Helmut Patzig), so they are not linked to the person. */
if (["ship", "fleet", "subs"].includes(page)) for (const i of ["bismarck", "hindenburg", "george-v", "makarov", "wilhelm-ii", "diaz", "patzig", "frank", "schiff", "raskova"]) linked.add(i);
if (page === "weapon") for (const i of ["bismarck", "richthofen-wolfram"]) linked.add(i); // here the battleship and Manfred von Richthofen, the pilot of the First World War
if (["ru-orfey", "ru-leytenant-ilin", "ru-shkval-amur"].includes(q.get("id"))) for (const i of ["stalin", "lenin"]) linked.add(i); // ships named after them
if (/^gb-hired-trawlers/.test(q.get("id"))) for (const i of ["wilson", "nogi"]) linked.add(i); // fishing boats of these names
if (page === "subs" || q.get("id") === "jp-type-b1") linked.add("fujita"); // Nobuo Fujita of I-25 is not Iyozo Fujita
/* Escapes text and links names. "again" links a name even if the page has linked it before, for tables. */
const names = (t, again) => t.split(nameRe).map((x, i) => {
  const p = i % 2 && byName[x];
  if (!p || (linked.has(p.id) && !again)) return esc(x);
  linked.add(p.id); return `<a href="${peUrl(p)}">${esc(x)}</a>`;
}).join("");
/* Ships that men died on. The "ships" of an event, backstory or person gives, for each ship id, the words that name her, with the name in [brackets]: { "gb-hood": ["lost with HMS [Hood]"] }.
   Only those words become a link to the ship's page. "plain" is what is done with the text around them. */
const shipWords = Object.entries(({ event: WWH.ev, story: WWH.st, person: WWH.pe }[page] || []).find(x => x.id === q.get("id"))?.ships || {}).flatMap(([id, l]) => l.map(w => { const [a, name, b] = w.split(/[[\]]/); return { id, name, all: a + name + b, skip: a.length }; }));
for (const w of shipWords) if (byName[w.name]) linked.add(byName[w.name].id); // here the name means the ship, such as Bismarck, and not the person
const withShips = (t, plain) => {
  let out = "", from = 0;
  for (const [at, w] of shipWords.map(w => [t.indexOf(w.all), w]).filter(x => x[0] >= 0).map(([i, w]) => [i + w.skip, w]).sort((a, b) => a[0] - b[0])) { out += `${plain(t.slice(from, at))}<a href="${shUrl(w)}">${esc(w.name)}</a>`; from = at + w.name.length; }
  return out + plain(t.slice(from));
};
const rich = (t, again) => withShips(String(t ?? ""), x => names(x, again));
const mentions = (p, texts) => texts.some(t => [...String(t ?? "").matchAll(nameRe)].some(m => byName[m[0]] === p));
/* The texts in one part of a backstory's "body" or an event's "more". */
const partTexts = x => typeof x === "string" ? [x] : x.h ? [x.h] : x.list || x.gallery?.map(p => p.caption) || (x.table || []).flat();
const evTexts = e => [e.title, e.who, e.summary, e.why, e.result, e.uncertain, ...(e.more || []).flatMap(partTexts)];
const stTexts = s => [s.title, s.intro, ...Object.values(s.five || {}), s.uncertain, s.note, ...s.body.flatMap(partTexts)];

/* Small portraits beside the paragraphs of a backstory: everyone named there who has a photo, each a link to the biography.
   The story's "faces" adds names that count in that story only, such as { "Nicholas": "nicholas-ii" }. "" means no portrait for those words. */
const surname = p => { const n = p.sort.split(",")[0]; return WWH.pe.some(x => x !== p && x.sort.split(",")[0] === n) ? p.name : n; };
const facesIn = (t, extra = {}) => {
  const re = Object.keys(extra).length ? new RegExp(`(?<![\\p{L}\\p{N}-])(?:${Object.keys(extra).sort((a, b) => b.length - a.length).map(reEsc).join("|")})(?![\\p{L}\\p{N}-])`, "gu") : /(?!)/g;
  const own = [...t.matchAll(re)], inside = m => own.some(o => o[0].length >= m[0].length && m.index < o.index + o[0].length && o.index < m.index + m[0].length);
  const found = [...own.map(m => [m.index, WWH.pe.find(p => p.id === extra[m[0]])]), ...[...t.matchAll(nameRe)].filter(m => !inside(m)).map(m => [m.index, byName[m[0]]])];
  return [...new Set(found.sort((a, b) => a[0] - b[0]).map(x => x[1]))].filter(p => p?.photo);
};
/* Each person is shown once per section, and not again under a new heading when the portrait stood beside one of the eight paragraphs before it.
   On a phone each person is shown once in the whole backstory: "again" marks the later ones, which style.css hides there. */
const shown = new Set(), lastPara = {};
let paraNo = 0, sectionFrom = 0;
const newSection = () => { sectionFrom = paraNo + 1; };
const withFaces = (t, extra, first) => {
  paraNo++;
  const l = facesIn(t, extra).filter(p => !(lastPara[p.id] >= Math.min(sectionFrom, paraNo - 8))), fresh = l.filter(p => !shown.has(p.id));
  l.forEach(p => { shown.add(p.id); lastPara[p.id] = paraNo; });
  return `<div class="para${first ? " first" : ""}">${l.length ? `<ul class="who ui${l.length > 2 ? " many" : ""}${!fresh.length ? " again" : fresh.length < 3 ? " few" : ""}" aria-label="People in this paragraph">${l.map(p => `<li${fresh.includes(p) ? "" : ' class="again"'}><a href="${peUrl(p)}" title="${esc(p.name)}"><img src="assets/photos/${esc(p.photo.src)}" alt="" loading="lazy" width="72" height="90"><span>${esc(surname(p))}</span></a></li>`).join("")}</ul>` : ""}<p>${rich(t)}</p></div>`;
};

const nav = [["timeline.html", "Timeline", "timeline"], ["events.html", "Index", "events"], ["backstories.html", "Backstories", "stories"], ["biographies.html", "Biographies", "people"], ["weapons.html", "Weapons", "weapons"], ["maps.html", "Maps", "maps"], ["about.html", "About", "about"]];
// The date and time shown under the menu on every page. Change it whenever the site is updated.
// -06:00 is US Central time in winter; use -05:00 in summer.
const REVISED = "2027-01-01T16:43-06:00";
const central = (at, o) => new Date(at).toLocaleString("en-US", { timeZone: "America/Chicago", ...o });
const dayOf = at => `${central(at, { day: "numeric" })} ${central(at, { month: "long" })} ${central(at, { year: "numeric" })}`;
const timeOf = at => central(at, { hour: "numeric", minute: "2-digit", timeZoneName: "short" });
const stamp = at => `<time datetime="${esc(at)}">${dayOf(at)}, ${timeOf(at)}</time>`;
/* Working time, in minutes, added up from data/log.js. Each entry counts from the one before it, or from its own "from".
   A gap of more than 30 minutes with no "from" is a pause and counts for nothing. "off" minutes are taken away. Work done side by side counts once. */
const worked = (() => {
  const days = new Map(); let last = 0;
  for (const x of [...WWH.lg].sort((a, b) => new Date(a.at) - new Date(b.at))) {
    const at = +new Date(x.at), from = x.from ? Math.max(+new Date(x.from), last) : at - last <= 18e5 ? last : at;
    days.set(dayOf(x.at), (days.get(dayOf(x.at)) || 0) + Math.max(0, (at - from) / 6e4 - (x.off || 0))); last = at;
  }
  return { days, all: [...days.values()].reduce((a, b) => a + b, 0) };
})();
const span = m => { const h = Math.floor(m / 60), r = Math.round(m % 60), s = (n, w) => n ? `${n} ${w}${n === 1 ? "" : "s"}` : ""; return [s(h, "hour"), s(r, "minute")].filter(Boolean).join(" ") || "0 minutes"; };
$("header.top").innerHTML = `<div class="wrap"><a class="brand" href="index.html">World War History Index</a><nav aria-label="Main">${nav.map(n => `<a href="${n[0]}"${(document.body.dataset.nav || page) === n[2] ? ' aria-current="page"' : ""}>${n[1]}</a>`).join("")}</nav><form class="find" action="search.html" role="search"><input type="search" name="q" id="find" placeholder="Search the index" aria-label="Search events, backstories, biographies, weapons, ships and maps" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="hits" aria-autocomplete="list"><button aria-label="Search"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M8.5 2.5a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM13 13l5 5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg></button><ul id="hits" role="listbox" aria-label="Suggestions" hidden></ul></form><p class="revised ui">Revised Date: ${stamp(REVISED)}<br><a href="log.html#working-time">Working time so far</a>:&nbsp; about ${span(worked.all)}</p></div>`;
$("footer").innerHTML = `<div class="wrap"><p>${WWH.ev.length} events, ${WWH.st.length} backstories, ${WWH.pe.length} biographies and ${WWH.mp.length} maps so far. Every event shows its sources and how far it has been checked. <a href="about.html">How this index works</a> · <a href="log.html">Log of additions</a></p><p class="credit ui">Conceived and produced by Joseph O'Malley<br>© 2026 Joseph O'Malley. All rights reserved.</p></div>`;

const photoImg = (p, alt) => `<img${p.color || p.small ? ` class="${p.color ? "color" : ""}${p.small ? " small" : ""}"` : ""} src="assets/photos/${esc(p.src)}" alt="${esc(alt)}" loading="lazy">`;
/* Stands in where a person has no portrait. The two drawings are this site's own and show nobody in particular. */
const silhouette = (kind, alt = "") => `<img src="assets/silhouette-${kind || "man"}.svg" alt="${esc(alt)}" loading="lazy">`;
const portraitAlt = p => p.photo ? p.photo.alt || "Portrait of " + p.name : "Silhouette in place of a photo of " + p.name;
const LICENSES = { "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/", "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/", "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/", "CC BY-SA 3.0 NL": "https://creativecommons.org/licenses/by-sa/3.0/nl/deed.en", "CC BY-SA 3.0 PL": "https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en", "CC BY-SA 3.0 DE": "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/", "CC BY-SA 2.5": "https://creativecommons.org/licenses/by-sa/2.5/", "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/", "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/", "OGL 3.0": "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" };
const rights = p => !p.url ? esc(p.rights) : p.license ? `<a href="${esc(p.url)}" rel="noopener">Source</a>, license <a href="${esc(LICENSES[p.license])}" rel="noopener">${esc(p.license)}</a>` : `<a href="${esc(p.url)}" rel="noopener">${p.rights ? "Source" : "Public domain"}</a>${p.rights ? ". " + esc(p.rights) : ""}`;
/* A photo with "zoom" opens the full picture when it is selected. "byline" is a credit line in the photographer's own words. */
const photoFig = p => `<figure>${p.zoom ? `<a href="assets/photos/${esc(p.src)}">${photoImg(p, p.alt)}</a>` : photoImg(p, p.alt)}<figcaption class="ui">${p.caption ? esc(p.caption) + " " : ""}<span>${p.byline ? esc(p.byline) : `${esc(p.label || "Photo")}: ${esc(p.credit)}. ${rights(p)}`}</span></figcaption></figure>`;

if ($("#totals")) $("#totals").innerHTML = [[WWH.ev.length, "events", "timeline.html"], [WWH.st.length, "backstories", "backstories.html"], [WWH.pe.length, "biographies", "biographies.html"], [WWH.mp.length, "maps", "maps.html"]].map(([n, t, u]) => `<li><a class="ui" href="${u}"><b>${n}</b>${t}</a></li>`).join("");

if (page === "home") {
  const lo = 1870, hi = Math.max(1949, ...WWH.ev.map(e => parts(e.date)[0])), n = {};
  WWH.ev.forEach(e => { const y = parts(e.date)[0]; n[y] = (n[y] || 0) + 1; });
  const max = Math.max(...Object.values(n)), war = y => (y >= 1914 && y <= 1918) || (y >= 1939 && y <= 1945);
  let h = ""; for (let y = lo; y <= hi; y++) h += n[y] ? `<a href="timeline.html#y${y}" class="${war(y) ? "w" : ""}" data-y="${y}" aria-label="${y}: ${n[y]} event${n[y] > 1 ? "s" : ""}"><i style="height:${Math.max(3, n[y] / max * 100)}%"></i></a>` : "<a></a>";
  $("#bars").innerHTML = h;
  const at = y => (y - lo + .5) / (hi - lo + 1) * 100;
  $("#axis").innerHTML = [lo, 1890, 1914, 1929, 1939, hi].map((y, i, a) => `<span style="left:${i === 0 ? 0 : i === a.length - 1 ? 100 : at(y)}%">${y}</span>`).join("");
  const show = ev => { const a = ev.target.closest("[data-y]"); if (!a) return; const y = +a.dataset.y, l = WWH.ev.filter(e => parts(e.date)[0] === y); $("#read").textContent = `${y}: ${l.slice(0, 2).map(e => e.title).join("; ")}${l.length > 2 ? `; and ${l.length - 2} more` : ""}`; };
  $("#bars").addEventListener("mouseover", show); $("#bars").addEventListener("focusin", show);
  /* Subjects by period. Rows of at most four cards, sized so that each row fills the width. */
  const widths = n => n < 5 ? Array(n).fill(n) : n === 5 ? [2, 2, 3, 3, 3] : [...(n % 3 === 1 ? [2, 2, 2, 2] : n % 3 === 2 ? [2, 2] : []), ...Array(n % 3 === 1 ? n - 4 : n % 3 === 2 ? n - 2 : n).fill(3)];
  const subjects = r => { const l = WWH.st.filter(s => s.topic && s.photo && s.era === r.id), w = widths(l.length); return l.map((s, i) => `<li class="w${w[i]}"><a href="${stUrl(s)}"><span class="pic">${photoImg(s.photo, "")}</span><div><h3>${esc(s.topic)}</h3><p>${esc(s.intro)}</p></div></a></li>`).join(""); };
  $("#eras").innerHTML = WWH.eras.map(r => `<section class="period"><header><h2>${r.name}</h2><span class="date">${r.years}</span><p class="ui"><a href="timeline.html?era=${r.id}">${WWH.ev.filter(e => e.era === r.id).length} events on the timeline</a></p></header><ul class="shelf">${subjects(r)}</ul></section>`).join("");
  $("#faces").innerHTML = ["franz-ferdinand", "wilson", "nicholas-ii", "churchill", "zhukov", "savicheva", "wallenberg", "jackson"].map(id => WWH.pe.find(p => p.id === id)).filter(p => p?.photo).map(p => `<li><a href="${peUrl(p)}">${photoImg(p.photo, "")}<b>${esc(p.name)}</b></a></li>`).join("");
  $("#news").innerHTML = [...WWH.lg].sort((a, b) => new Date(b.at) - new Date(a.at)).filter(x => x.added).slice(0, 4).map(x => `<li><b>${esc(x.title)}</b><time class="ui" datetime="${esc(x.at)}">${dayOf(x.at)}</time></li>`).join("");
}

if (page === "timeline") {
  const F = { q: $("#q"), era: $("#era"), topic: $("#topic"), check: $("#check") };
  F.era.innerHTML += WWH.eras.map(r => `<option value="${r.id}">${r.name}</option>`).join("");
  F.topic.innerHTML += [...new Set([...WWH.topics, ...WWH.ev.flatMap(e => e.topics || [])])].filter(t => WWH.ev.some(e => (e.topics || []).includes(t))).map(t => `<option>${esc(t)}</option>`).join("");
  F.check.innerHTML += Object.entries(WWH.checks).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");
  for (const k in F) if (q.get(k)) F[k].value = q.get(k);
  /* One-press buttons for the main subjects. They set the topic list, which holds every topic.
     Each one is [topic, label, picture in assets/photos/topics/, the photo it was cut from]. The credits come from that photo on its own page. */
  const QUICK = [["", "All", "all", "leningrad-1941"], ["Flashpoint", "Flashpoints", "flashpoints", "sarajevo-1914"], ["Battle", "Battles", "battles", "cambrai-tank-1917"], ["Naval", "War at sea", "sea", "scapa-flow-1919"], ["Diplomacy", "Diplomacy", "diplomacy", "council-of-four-1919"], ["Economy", "Economy", "economy", "ration-book-1943"], ["Intelligence", "Intelligence", "intelligence", "colossus-1943"], ["Home front and society", "Home front", "home-front", "women-chippers-1942"]];
  $("#quick").innerHTML = QUICK.map(([v, n, f]) => `<button type="button" data-topic="${esc(v)}"><img src="assets/photos/topics/${f}.jpg" alt="" width="320" height="213"><span>${n}</span></button>`).join("");
  const photos = [...WWH.st.map(s => s.photo), ...WWH.ev.flatMap(e => (e.more || []).flatMap(m => m.gallery || [])), ...WWH.ev.flatMap(e => e.gallery || [])].filter(Boolean);
  $("#quick-credits").innerHTML = "<summary>Photo credits</summary><ul>" + QUICK.map(([, n, , src]) => [n, photos.find(p => p.src === src + ".jpg")]).filter(([, p]) => p).map(([n, p]) => `<li>${n}: ${esc(p.caption || p.alt)} ${esc(p.credit)}. ${rights(p)}</li>`).join("") + "</ul>";
  $("#quick").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { F.topic.value = b.dataset.topic; draw(); } });
  const text = new Map(WWH.ev.map(e => [e, norm([e.title, e.who, e.summary, e.why, e.result, e.uncertain, ...(e.more || []).flatMap(partTexts), e.place, range(e), ...(e.topics || [])].join(" "))]));
  const draw = () => {
    const words = norm(F.q.value).split(/\s+/).filter(Boolean);
    const l = WWH.ev.filter(e => (!F.era.value || e.era === F.era.value) && (!F.topic.value || (e.topics || []).includes(F.topic.value)) && (!F.check.value || check(e) === F.check.value) && words.every(w => text.get(e).includes(w)));
    let h = "", er = "", yr = "";
    for (const e of l) {
      const y = parts(e.date)[0];
      if (e.era !== er) { if (yr) h += "</div></div>"; yr = ""; er = e.era; h += `<div class="erahead"><h2>${esc(era(er).name)}</h2><span class="ui meta">${era(er).years}</span></div>`; }
      if (y !== yr) { if (yr) h += "</div></div>"; h += `<div class="yr" id="y${y}"><h2>${y}</h2><div>`; yr = y; }
      const pic = (e.gallery || (e.more || []).flatMap(m => m.gallery || []))[0];
      h += `<article class="ev${pic ? " has-pic" : ""}"><span class="date">${range(e)}</span><div><h3>${evLink(e)}</h3><p>${esc(e.summary)}</p><span class="ui meta">${esc(e.place)}</span> ${check(e) === "checked" ? "" : "&nbsp; " + tag(e)}</div>${pic ? `<a class="thumb" href="${evUrl(e)}" tabindex="-1" aria-hidden="true">${photoImg(pic, "")}</a>` : ""}</article>`;
    }
    $("#list").innerHTML = l.length ? h + "</div></div>" : "<p>No events match. Try fewer words or clear the filters.</p>";
    $("#count").textContent = `${l.length} of ${WWH.ev.length} events`;
    $("#quick").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.topic === F.topic.value));
    const p = new URLSearchParams(); for (const k in F) if (F[k].value) p.set(k, F[k].value);
    try { history.replaceState(null, "", location.pathname + (p + "" ? "?" + p : "") + location.hash); } catch {}
  };
  for (const k in F) F[k].addEventListener(k === "q" ? "input" : "change", draw);
  $("#clear").addEventListener("click", () => { for (const k in F) F[k].value = ""; draw(); F.q.focus(); });
  draw();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

if (page === "events") {
  const sortT = t => t.replace(/^(the|a|an)\s+/i, "").replace(/^["“]/, "");
  const l = [...WWH.ev].sort((a, b) => sortT(a.title).localeCompare(sortT(b.title))), g = {};
  l.forEach(e => (g[sortT(e.title)[0].toUpperCase()] ??= []).push(e));
  $("#az").innerHTML = Object.keys(g).map(k => `<a class="ui" href="#l-${k}">${k}</a>`).join("");
  $("#list").innerHTML = Object.entries(g).map(([k, a]) => `<section class="letter" id="l-${k}"><h2>${k}</h2><ul>${a.map(e => `<li>${evLink(e)}<span class="ui meta">${range(e)}</span></li>`).join("")}</ul></section>`).join("");
}

/* Reading guide to Martin Gilbert's book, from data/gilbert.js. */
const gilbert = e => {
  const g = WWH.gilbert, r = g?.events[e.id]; if (!r) return "";
  return `<section><h2>In Martin Gilbert's history</h2><ul class="src">${g.chapters.slice(r[0] - 1, r[1]).map((t, i) => `<li>Chapter ${r[0] + i}<small>${esc(t)}</small></li>`).join("")}</ul><p class="meta" style="margin-top:12px">Chapters of <a href="backstory.html?id=gilbert-second-world-war">The Second World War</a> on these dates, matched from its <a href="${g.contents}" rel="noopener">contents list</a>. A reading guide, not a source check.</p></section>`;
};

/* Links from an event to the maps that show it. */
const onMap = e => {
  const l = WWH.mp.filter(m => m.places.some(p => p.events?.includes(e.id)));
  return l.length ? `<section><h2>On the map</h2><ul class="src">${l.map(m => `<li><a href="maps.html#${esc(m.id)}">${esc(m.title)}</a></li>`).join("")}</ul></section>` : "";
};

/* Photos are in the public domain unless they carry a "license". A picture with no page to link to has "rights" and no "url". Creative Commons photos must name the license and link to it. */
const gallery = (a, wide) => `<div class="gallery${wide ? " one wide" : a.length === 1 ? " one" : a.length === 2 ? " pair" : ""}">${a.map(photoFig).join("")}</div>`;

/* Maps, from data/maps.js. The coasts and rivers are in data/map-shapes.js, which only the pages that show maps load. */
const LINE = { attack: "red arrow", other: "blue arrow", front: "red dashes", border: "grey dashes", route: "blue dots", coast: "thick red line" };
const mapFig = (m, level = 2) => {
  const pr = WWH.project(m), sh = WWH.shapes[m.id] || {}, id = "map-" + m.id, n = v => v.toFixed(1);
  const pos = ([lon, lat]) => { const [x, y] = pr(lon, lat); return `left:${n(x / pr.w * 100)}%;top:${n(y / pr.h * 100)}%`; };
  /* A smooth curve through the points, for arrows and routes. */
  const curve = p => p.slice(1).reduce((d, b, i) => {
    const a = p[i], o = p[i - 1] || a, c = p[i + 2] || b;
    return d + `C${n(a[0] + (b[0] - o[0]) / 6)} ${n(a[1] + (b[1] - o[1]) / 6)} ${n(b[0] - (c[0] - a[0]) / 6)} ${n(b[1] - (c[1] - a[1]) / 6)} ${n(b[0])} ${n(b[1])}`;
  }, "M" + p[0].map(n).join(" "));
  const line = l => { const p = l.points.map(x => pr(...x)), arrow = l.kind === "attack" || l.kind === "other"; return `<path class="${l.kind}" d="${arrow || l.kind === "route" ? curve(p) : "M" + p.map(x => x.map(n).join(" ")).join("L")}"${arrow ? ` marker-end="url(#${id}-${l.kind})"` : ""}/>`; };
  const head = k => `<marker id="${id}-${k}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path class="${k}h" d="M0 0L10 5L0 10Z"/></marker>`;
  const trace = (a, end = "") => (a || []).map(l => "M" + l.map(x => pr(...x).map(n).join(" ")).join("L") + end).join("");
  const key = [...new Map(m.lines.map(l => [l.label, l.kind]))];
  return `<section class="map" id="${esc(m.id)}"><h${level}>${esc(m.title)}</h${level}><p>${esc(m.intro)}</p><div class="mapgrid"><figure><div class="mapbox" style="aspect-ratio:${n(pr.w)}/${n(pr.h)}">
    <svg viewBox="0 0 ${n(pr.w)} ${n(pr.h)}" role="img" aria-label="Map: ${esc(m.title)}. The numbered places are listed next to it."><defs>${head("attack")}${head("other")}</defs><path class="land" d="${sh.land || ""}"/><path class="river" d="${sh.rivers || ""}"/><path class="lake" d="${sh.lakes || ""}"/><path class="wood" d="${trace(m.woods, "Z")}"/><path class="road" d="${trace(m.roads)}"/>${m.lines.map(line).join("")}</svg>
    ${m.seas.map(([t, ...at]) => `<span class="area" aria-hidden="true" style="${pos(at)}">${esc(t)}</span>`).join("")}${m.towns.map(([t, lon, lat, side]) => `<span class="town ${side}" aria-hidden="true" style="${pos([lon, lat])}"><b>${esc(t)}</b></span>`).join("")}${m.places.map((p, i) => `<a class="pin ${p.side || "r"}" href="#${id}-${i + 1}" aria-label="${i + 1}, ${esc(p.name)}" style="${pos(p.at)}${p.shift ? `;translate:${p.shift[0]}px ${p.shift[1]}px` : ""}">${i + 1}<b aria-hidden="true">${esc(p.name)}</b></a>`).join("")}</div>
    <figcaption class="ui">${key.length ? `<ul class="mapkey">${key.map(([t, k]) => `<li><svg viewBox="0 0 36 12" role="img" aria-label="${LINE[k]}"><path class="${k}" d="M2 6H${k === "attack" || k === "other" ? 26 : 34}"/>${k === "attack" || k === "other" ? `<path class="${k}h" d="M24 1L35 6L24 11Z"/>` : ""}</svg>${esc(t)}</li>`).join("")}</ul>` : ""}<span>${esc(m.note)}${m.woods ? "" : ` Coasts and rivers are modern, from <a href="https://www.naturalearthdata.com/" rel="noopener">Natural Earth</a>, public domain.`}</span></figcaption></figure>
    <ol class="places">${m.places.map((p, i) => `<li id="${id}-${i + 1}"><span class="num" aria-hidden="true">${i + 1}</span><div><h${level + 1}>${esc(p.name)}</h${level + 1}><span class="date">${esc(p.date)}</span><p>${esc(p.text)}</p>${(p.events || []).map(k => byId[k]).filter(e => e && !(page === "event" && e.id === q.get("id"))).map(e => `<a class="ui more" href="${evUrl(e)}">${esc(e.title)}</a>`).join("")}</div></li>`).join("")}</ol></div></section>`;
};

/* A YouTube video: { video: { id, title, note } }. It plays from YouTube. Add "link: true" when the owner does not allow embedding: only the link is shown. */
const videoFig = v => `<figure class="video">${v.link ? "" : `<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.id)}" title="${esc(v.title)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`}<figcaption class="ui">${esc(v.title)}. <span>${esc(v.note)} <a href="https://www.youtube.com/watch?v=${esc(v.id)}" rel="noopener">Watch on YouTube</a></span></figcaption></figure>`;

/* One part of a backstory's "body" or an event's "more", other than a heading. */
const part = x => typeof x === "string" ? `<p>${rich(x)}</p>` : x.list ? `<ul class="pts">${x.list.map(i => `<li>${rich(i)}</li>`).join("")}</ul>` : x.gallery ? gallery(x.gallery, x.wide) : x.video ? videoFig(x.video) : x.events ? evList(x.events) : x.table ? `<div class="scroll"><table class="stack"><thead><tr>${x.table[0].map(c => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${x.table.slice(1).map(r => `<tr>${r.map((c, i) => `<td data-l="${esc(x.table[0][i])}">${rich(c, true)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";

/* Every event and backstory answers the same five questions: Who, When, What, Why and Aftermath. A part without a text says so. */
const answer = x => x ? `<p>${rich(x)}</p>` : `<p class="meta">Not yet researched.</p>`;
const FIVE = [["who", "Who"], ["when", "When"], ["what", "What"], ["why", "Why"], ["after", "Aftermath"]];
const inShort = (f = {}) => `<section aria-label="In short"><dl class="life wide five">${FIVE.map(([k, t]) => `<div><dt>${t}</dt><dd>${answer(f[k])}</dd></div>`).join("")}</dl></section>`;

if (page === "event") {
  const e = byId[q.get("id")];
  if (!e) missing("event"); else {
    const years = [...new Set([e.date, e.end || e.date].map(d => parts(d)[0]))].join(" to ");
    describe({ title: /\b1[89]\d\d\b/.test(e.title) ? e.title : `${e.title} (${years})`, text: `${range(e)}: ${e.summary}`, file: evUrl(e), image: WWH.st.find(s => s.photo && s.body.some(x => x.events?.includes(e.id)))?.photo.src.replace(/^/, "photos/"), data: { "@type": "Article", headline: e.title, about: { "@type": "Event", name: e.title, startDate: e.date, endDate: e.end || e.date, location: e.place } } });
    const i = WWH.ev.indexOf(e), a = WWH.ev[i - 1], b = WWH.ev[i + 1], sec = (t, x, extra = "") => `<section><h2>${t}</h2>${answer(x)}${extra}</section>`;
    const inSt = WWH.st.filter(s => s.body.some(x => x.events?.includes(e.id)));
    /* A long event page gets a list of its headings, with links. */
    const hs = (e.more || []).filter(x => x.h), hid = x => "s" + (hs.indexOf(x) + 1);
    main.innerHTML = `<div class="band field"><div class="wrap"><p class="ui"><a href="timeline.html?era=${esc(e.era)}">${esc(era(e.era).name)}</a></p><h1>${esc(e.title)}</h1><p class="ui lead"><b>${range(e)}</b>${e.place ? ", " + esc(e.place) : ""}</p></div></div>
    <div class="band"><div class="wrap"><div class="art"><div>
      ${sec("Who", e.who)}${sec("When", range(e) + (e.place ? ", " + e.place : ""))}${sec("What", e.summary, e.gallery ? gallery(e.gallery) : "")}${sec("Why", e.why)}${sec("Aftermath", e.result)}${(e.more || []).map(x => x.h ? `<h2 id="${hid(x)}" style="margin-top:28px">${esc(x.h)}</h2>` : x.map ? mapFig(WWH.mp.find(m => m.id === x.map), 3) : part(x)).join("")}
      ${e.uncertain ? `<section class="doubt"><h2>Uncertain or disputed</h2><p>${rich(e.uncertain)}</p></section>` : ""}
      ${(e.related || []).length ? `<section><h2>Connected events</h2>${evList(e.related)}</section>` : ""}</div>
      <aside>${hs.length > 7 ? `<section aria-label="On this page"><h2>On this page</h2><ul class="src">${hs.map(x => `<li><a href="#${hid(x)}">${esc(x.h)}</a></li>`).join("")}</ul></section>` : ""}<section><h2>Sources</h2>${srcList(e.sources)}<p style="margin-top:12px">${tag(e)}</p></section>
      ${onMap(e)}${gilbert(e)}${inSt.length ? `<section><h2>In the backstories</h2><ul class="src">${inSt.map(s => `<li><a href="${stUrl(s)}">${esc(s.title)}</a></li>`).join("")}</ul></section>` : ""}
      <section><h2>Topics</h2><p>${(e.topics || []).map(t => `<a href="timeline.html?topic=${encodeURIComponent(t)}">${esc(t)}</a>`).join(", ")}</p></section></aside></div>
      <div class="pn ui">${a ? `<a href="${evUrl(a)}">Before: ${esc(a.title)}</a>` : "<span></span>"}${b ? `<a href="${evUrl(b)}">Next: ${esc(b.title)}</a>` : ""}</div></div></div>`;
    if (/^#s\d+$/.test(location.hash)) $(location.hash)?.scrollIntoView();
  }
}

if (page === "maps") {
  $("#jump").innerHTML = WWH.mp.map(m => `<a href="#${esc(m.id)}">${esc(m.title)}</a>`).join("");
  $("#list").innerHTML = WWH.mp.map(m => { const s = WWH.st.find(x => x.id === m.story); return mapFig(m).replace(/<\/section>$/, s ? `<p class="ui after"><a href="${stUrl(s)}">Read the backstory: ${esc(s.title)}</a></p></section>` : "</section>"); }).join("");
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

if (page === "stories") {
  const row = s => `<li class="withphoto">${s.photo ? photoImg(s.photo, "") : "<span></span>"}<div><h3><a href="${stUrl(s)}">${esc(s.title)}</a></h3><p>${esc(s.intro)}</p></div></li>`;
  const groups = WWH.eras.map(r => [r, WWH.st.filter(s => s.era === r.id)]).filter(g => g[1].length);
  $("#jump").innerHTML = groups.map(([r, l]) => `<a href="#${r.id}">${esc(r.name)} <span>${l.length}</span></a>`).join("");
  $("#list").innerHTML = groups.map(([r, l]) => `<section class="eragroup" id="${r.id}"><div class="erahead"><h2>${esc(r.name)}</h2><span class="ui meta">${r.years}</span></div><ul class="rows">${l.map(row).join("")}</ul></section>`).join("");
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

if (page === "story") {
  const s = WWH.st.find(x => x.id === q.get("id"));
  if (!s) missing("backstory"); else {
    describe({ title: s.title, text: s.intro, file: stUrl(s), image: s.photo && "photos/" + s.photo.src, data: { "@type": "Article", headline: s.title } });
    const maps = WWH.mp.filter(m => m.story === s.id).map(m => mapFig(m)).join("");
    const hs = s.body.filter(x => x.h), hid = x => "s" + (hs.indexOf(x) + 1);
    main.innerHTML = `<div class="band field"><div class="wrap${s.photo ? " hero" : ""}"><div><p class="ui"><a href="backstories.html">Backstories</a></p><h1>${esc(s.title)}</h1><p class="lead">${esc(s.intro)}</p></div>${s.photo ? photoFig(s.photo) : ""}</div></div>
    <div class="band"><div class="wrap read-on"><aside><div class="side">${hs.length ? `<nav aria-label="In this account"><h2>In this account</h2><ol>${hs.map(x => `<li><a href="#${hid(x)}">${esc(x.h)}</a></li>`).join("")}<li><a href="#sources">Sources (${s.sources.length})</a></li></ol></nav>` : ""}</div></aside><div class="text art-text">${inShort(s.five)}${hs.length ? "" : maps}${s.body.map(x => x.h ? `${newSection(), x === hs[0] ? maps : ""}<h2 id="${hid(x)}" style="margin-top:28px">${esc(x.h)}</h2>` : typeof x === "string" ? withFaces(x, s.faces, x === s.body.find(y => typeof y === "string")) : part(x)).join("")}
    ${s.uncertain ? `<section class="doubt"><h2>Uncertain or disputed</h2><p>${rich(s.uncertain)}</p></section>` : ""}${s.note ? `<section class="doubt"><h2>Still to be sourced</h2><p>${rich(s.note)}</p></section>` : ""}</div></div></div>
    <div class="band panel" id="sources"><div class="wrap"><h2>Sources</h2>${srcList(s.sources).replace('class="src"', 'class="src srcs"')}</div></div>`;
    if (/^#s\d+$/.test(location.hash)) $(location.hash)?.scrollIntoView();
  }
}

const flagsOf = p => (p.flags || []).map(k => WWH.flags[k]).filter(Boolean);
const shipFlags = s => { const f = WWH.shipFlags[s.navy]; return (s.flags || (typeof f === "string" ? [f] : (s.war || []).map(w => f?.[w]))).map(k => WWH.flags[k]).filter(Boolean); };
const flagImg = (f, alt) => `<img src="assets/flags/${f.file}.svg" alt="${esc(alt)}" title="${esc(f.name)}">`;
const branchesOf = p => (p.branch || []).map(k => WWH.branches[k]).filter(Boolean);
const emblemImg = (b, alt) => `<img class="emblem${b.shape ? " " + b.shape : ""}" src="assets/emblems/${b.file}${b.file.includes(".") ? "" : ".svg"}" alt="${esc(alt)}" title="${esc(b.name)}">`;

const country = f => f.country || f.name;

if (page === "people") {
  const F = { q: $("#q"), country: $("#country"), role: $("#role") }, all = [...WWH.pe].sort((a, b) => a.sort.localeCompare(b.sort, "en"));
  const lands = new Map(all.map(p => [p, new Set(flagsOf(p).map(country))])), text = new Map(all.map(p => [p, norm([p.name, p.sort, p.role, ...p.names, ...branchesOf(p).map(b => b.name)].join(" "))]));
  const count = {}; lands.forEach(s => s.forEach(c => count[c] = (count[c] || 0) + 1));
  F.country.innerHTML += Object.keys(count).sort((a, b) => a.localeCompare(b)).map(c => `<option value="${esc(c)}">${esc(c)} (${count[c]})</option>`).join("");
  F.role.innerHTML += Object.entries(WWH.roles).map(([k, v]) => [k, v, all.filter(p => p.roles?.includes(k)).length]).filter(x => x[2]).map(([k, v, n]) => `<option value="${k}">${esc(v)} (${n})</option>`).join("");
  for (const k in F) if (q.get(k)) F[k].value = q.get(k);
  const row = p => `<li class="folk"><a href="${peUrl(p)}">${p.photo ? photoImg(p.photo, portraitAlt(p)) : silhouette(p.silhouette, portraitAlt(p))}<b>${esc(p.name)}</b><small>${esc(p.role)}</small></a><span class="ui meta"><span class="flags">${flagsOf(p).map(f => flagImg(f, "Flag: " + f.name)).join("")}${branchesOf(p).map(b => emblemImg(b, "Service: " + b.name)).join("")}</span>${p.died ? `${parts(p.born)[0]}–${parts(p.died)[0]}` : `born ${parts(p.born)[0]}`}</span></li>`;
  const draw = () => {
    const words = norm(F.q.value).split(/\s+/).filter(Boolean), g = {};
    const l = all.filter(p => (!F.country.value || lands.get(p).has(F.country.value)) && (!F.role.value || p.roles?.includes(F.role.value)) && words.every(w => text.get(p).includes(w)));
    l.forEach(p => (g[norm(p.sort)[0].toUpperCase()] ??= []).push(p));
    $("#az").innerHTML = l.length > 12 ? Object.keys(g).map(k => `<a class="ui" href="#l-${k}">${k}</a>`).join("") : "";
    $("#list").innerHTML = l.length ? Object.entries(g).map(([k, a]) => `<section class="letter people" id="l-${k}"><h2>${k}</h2><ul>${a.map(row).join("")}</ul></section>`).join("") : "<p>No one matches. Clear a filter or try part of a name.</p>";
    $("#count").textContent = `${l.length} of ${all.length} people`;
    const p = new URLSearchParams(); for (const k in F) if (F[k].value) p.set(k, F[k].value);
    try { history.replaceState(null, "", location.pathname + (p + "" ? "?" + p : "") + location.hash); } catch {}
  };
  for (const k in F) F[k].addEventListener(k === "q" ? "input" : "change", draw);
  $("#clear").addEventListener("click", () => { for (const k in F) F[k].value = ""; draw(); F.q.focus(); });
  draw();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

if (page === "person") {
  const p = WWH.pe.find(x => x.id === q.get("id"));
  if (!p) missing("biography"); else {
    const lived = `${parts(p.born)[0]}${p.died ? " to " + parts(p.died)[0] : ""}`;
    describe({ title: `${p.name}: ${p.role}`, text: `${p.name} (${p.died ? lived : "born " + lived}). ${p.bio[0]}`, file: peUrl(p), image: p.photo && "photos/" + p.photo.src, type: "profile", data: { "@type": "ProfilePage", mainEntity: { "@type": "Person", name: p.name, birthDate: p.born, ...(p.died ? { deathDate: p.died } : {}), jobTitle: p.role } } });
    linked.add(p.id);
    const evs = WWH.ev.filter(e => mentions(p, evTexts(e))), sts = WWH.st.filter(s => mentions(p, stTexts(s)));
    const wiki = { title: p.name, publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/" + encodeURI(p.wiki) };
    const life = (d, at) => withShips(fmt(d) + (at ? ", " + at : ""), esc);
    main.innerHTML = `<div class="band field"><div class="wrap hero face"><div><p class="ui"><a href="biographies.html">Biographies</a></p><h1>${esc(p.name)}</h1><p class="lead">${esc(p.role)}</p></div>${p.photo ? photoFig({ ...p.photo, alt: portraitAlt(p) }) : `<figure>${silhouette(p.silhouette, portraitAlt(p))}<figcaption class="ui">No photo that is free to use has been found. This silhouette is a general drawing, not a likeness.</figcaption></figure>`}</div></div>
    <div class="band"><div class="wrap art"><div>
      <dl class="life"><div><dt>Born</dt><dd>${life(p.born, p.bornAt)}</dd></div>${p.died ? `<div><dt>Died</dt><dd>${life(p.died, p.diedAt)}</dd></div>` : ""}</dl>
      ${flagsOf(p).length || branchesOf(p).length ? `<ul class="flagrow ui">${flagsOf(p).map(f => `<li>${flagImg(f, "Flag: " + f.name)}<span>${esc(f.name)}</span></li>`).join("")}${branchesOf(p).map(b => `<li>${emblemImg(b, b.alt || "Service emblem: " + b.name)}<span>${esc(b.name)}</span></li>`).join("")}</ul>` : ""}${branchesOf(p).filter(b => b.note).map(b => `<p class="meta">${esc(b.note)}${b.credit ? ` Drawing: <a href="${esc(b.credit.url)}" rel="noopener">${esc(b.credit.by)}</a>, <a href="${esc(b.credit.licenseUrl)}" rel="license noopener">${esc(b.credit.license)}</a>.` : ""}</p>`).join("")}${p.flagNote ? `<p class="meta">${esc(p.flagNote)}</p>` : ""}${p.branchNote ? `<p class="meta">${esc(p.branchNote)}</p>` : ""}
      ${p.bio.map(x => `<p>${rich(x)}</p>`).join("")}${p.photos ? gallery(p.photos) : ""}
      ${p.uncertain ? `<section class="doubt"><h2>Uncertain or disputed</h2><p>${rich(p.uncertain)}</p></section>` : ""}
      ${evs.length ? `<section><h2 style="margin-top:28px">Events that mention this person</h2>${evList(evs.map(e => e.id))}</section>` : ""}</div>
      <aside>${sts.length ? `<section><h2>In the backstories</h2><ul class="src">${sts.map(s => `<li><a href="${stUrl(s)}">${esc(s.title)}</a></li>`).join("")}</ul></section>` : ""}
      <section><h2>Sources</h2>${srcList([...(WWH.src[(p.sources || []).find(k => WWH.src[k]?.url === wiki.url)] || !p.wiki ? [] : [wiki]), ...(p.sources || [])])}</section></aside></div></div>`;
  }
}

/* Warships, from the data/ships-*.js files, and the combined timeline of the fleets. */
const shipById = Object.fromEntries(WWH.sh.map(s => [s.id, s]));
const shipDate = l => range({ date: l.d, end: l.to });
const shipKind = s => s.role || (WWH.shipTypes[s.type] || "Ship").replace(/s$/, "");
const shipYear = s => s.last ? `in service from ${parts(s.commissioned)[0]}` : s.commissioned ? "in service " + parts(s.commissioned)[0] : "never in service";
const shipLink = s => `<a href="${shUrl(s)}">${esc(s.name)}</a>`;
const LOGKIND = { b: "Battle or operation", d: "Damage", r: "Repair", s: "Service", f: "Fate" };
const sortDate = d => { const p = parts(d); return p[0] * 10000 + (p[1] || 0) * 100 + (p[2] || 0); };
const fleetId = f => "f" + f.d + "-" + norm(f.title).replace(/[^a-z0-9]+/g, "-");
const WARS = { ww1: "First World War", ww2: "Second World War" };

if (page === "ships") {
  const F = { q: $("#q"), navy: $("#navy"), type: $("#type"), fate: $("#fate"), war: $("#war") }, all = [...WWH.sh];
  const kindOf = s => s.type + (s.role ? "/" + s.role : "");
  const fill = (el, list) => { el.innerHTML += list.filter(x => x[2]).map(([v, t, n]) => `<option value="${esc(v)}">${esc(t)} (${n})</option>`).join(""); };
  const n = f => all.filter(f).length;
  fill(F.navy, Object.entries(WWH.navies).map(([k, v]) => [k, v.name, n(s => s.navy === k)]));
  fill(F.type, Object.entries(WWH.shipTypes).flatMap(([k, v]) => [[k, v, n(s => s.type === k)], ...[...new Set(all.filter(s => s.type === k && s.role).map(s => s.role))].map(r => [k + "/" + r, "– " + r, n(s => kindOf(s) === k + "/" + r)])]));
  fill(F.fate, Object.entries(WWH.fates).map(([k, v]) => [k, v, n(s => s.fate === k)]));
  fill(F.war, Object.entries(WARS).map(([k, v]) => [k, v, n(s => s.war?.includes(k))]));
  for (const k in F) if (q.get(k)) F[k].value = q.get(k);
  const text = new Map(all.map(s => [s, norm([s.name, s.hull, s.role, WWH.cls[s.cls]?.name, s.builder, s.fateText, s.text, ...(s.captains || []).map(c => c.name), ...(s.boats || []).map(b => b.name)].join(" "))]));
  const card = s => `<li class="folk"><a href="${shUrl(s)}">${s.photo ? photoImg(s.photo, "") : `<span class="blank" aria-hidden="true">${esc(s.name.replace(/^USS |^HMS /, "")[0])}</span>`}<b>${esc(s.name)}${s.hull ? ` <span class="ui hull">${esc(s.hull)}</span>` : ""}</b><span class="flags">${shipFlags(s).map(f => flagImg(f, "Flag: " + f.name)).join("")}</span><small>${esc(shipKind(s))}, ${shipYear(s)}</small></a><span class="ui meta${s.fate === "sunk" ? " lost" : ""}">${esc(s.fateText || WWH.fates[s.fate] || "")}</span></li>`;
  const draw = () => {
    const words = norm(F.q.value).split(/\s+/).filter(Boolean), [t, r] = F.type.value.split("/");
    const l = all.filter(s => (!F.navy.value || s.navy === F.navy.value) && (!t || s.type === t) && (!r || s.role === r) && (!F.fate.value || s.fate === F.fate.value) && (!F.war.value || s.war?.includes(F.war.value)) && words.every(w => text.get(s).includes(w)));
    const g = new Map();
    for (const s of l) { const k = `${s.navy}|${s.type}|${s.role || ""}`; g.set(k, [...(g.get(k) || []), s]); }
    const navies = Object.keys(WWH.navies), roles = ["", "Fleet carrier", "Light carrier", "Escort carrier", "Training carrier", "Army carrier", "First World War submarine", "Second World War submarine"], kinds = Object.keys(WWH.shipTypes), rank = ([k]) => { const [navy, type, role] = k.split("|"), i = roles.indexOf(role); return navies.indexOf(navy) * 1000 + kinds.indexOf(type) * 10 + (i < 0 ? 9 : i); };
    $("#list").innerHTML = l.length ? [...g].sort((x, y) => rank(x) - rank(y)).map(([k, a]) => { const [navy, type, role] = k.split("|"); return `<section class="fleet"><div class="erahead"><h2>${esc(WWH.navies[navy]?.name || navy)}: ${esc((role ? role + (a.length > 1 ? "s" : "") : WWH.shipTypes[type] || "Ships").replace(/^(?!Army|First World|Second World)./, c => c.toLowerCase()))}</h2><span class="ui meta">${a.length} ${a.length === 1 ? "record" : "records"}</span></div><ul>${a.sort((x, y) => sortDate(x.commissioned || "1999") - sortDate(y.commissioned || "1999")).map(card).join("")}</ul></section>`; }).join("") : "<p>No ship matches. Clear a filter or try part of a name.</p>";
    $("#count").textContent = `${l.length} of ${all.length} records`;
    const p = new URLSearchParams(); for (const k in F) if (F[k].value) p.set(k, F[k].value);
    try { history.replaceState(null, "", location.pathname + (p + "" ? "?" + p : "") + location.hash); } catch {}
  };
  for (const k in F) F[k].addEventListener(k === "q" ? "input" : "change", draw);
  $("#clear").addEventListener("click", () => { for (const k in F) F[k].value = ""; draw(); F.q.focus(); });
  draw();
}

if (page === "ship") {
  const s = shipById[q.get("id")];
  if (!s) missing("ship"); else {
    const c = WWH.cls[s.cls], navy = WWH.navies[s.navy] || { name: "" }, day = d => d ? esc(fmt(d)) : "";
    describe({ title: `${s.name}${s.hull ? ` (${s.hull})` : ""}: ${shipKind(s)}`, text: `${s.name}, ${shipKind(s).toLowerCase()}, ${navy.name}. ${s.text}`, file: shUrl(s), image: s.photo && "photos/" + s.photo.src, data: { "@type": "Article", headline: s.name } });
    const sisters = WWH.sh.filter(x => x !== s && s.cls && x.cls === s.cls).sort((a, b) => sortDate(a.commissioned || "1999") - sortDate(b.commissioned || "1999"));
    const fact = (t, x) => x ? `<div><dt>${t}</dt><dd>${x}</dd></div>` : "";
    const fleet = WWH.fl.filter(f => f.ships?.includes(s.id)), evs = [...new Set(fleet.map(f => f.event).filter(Boolean))];
    const cap = k => {
      const p = WWH.pe.find(x => x.id === k.person), ph = k.photo || p?.photo, term = [k.from && `from ${fmt(k.from)}`, k.to && `to ${fmt(k.to)}`].filter(Boolean).join(" ");
      return `<li>${ph ? photoImg(ph, "Portrait of " + k.name) : silhouette(p?.silhouette)}<div><b>${p ? `<a href="${peUrl(p)}">${esc(k.name)}</a>` : esc(k.name)}</b><small class="ui">${esc(term)}${k.acting ? ", acting" : ""}${k.killed ? ". Lost with the ship" : ""}</small></div></li>`;
    };
    const credits = (s.captains || []).filter(k => k.photo).map(k => `<li>${esc(k.name)}: ${esc(k.photo.credit || "Wikimedia Commons")}. ${rights(k.photo)}</li>`).join("");
    main.innerHTML = `<div class="band field"><div class="wrap${s.photo ? " hero" : ""}"><div><p class="ui"><a href="weapons.html">Weapons</a> / <a href="ships.html?navy=${esc(s.navy)}">Ships: ${esc(navy.name)}</a></p><h1>${esc(s.name.replace(/-(?=\d|\/)/g, "\u2011"))}</h1><p class="ui lead"><b>${esc(shipKind(s))}${s.hull ? ", " + esc(s.hull) : ""}</b></p><p class="lead">${esc(s.text)}</p></div>${s.photo ? photoFig(s.photo) : ""}</div></div>
    <div class="band"><div class="wrap art"><div>
      <dl class="life wide">${fact("Class", c && esc(c.name))}${fact("Builder", esc(s.builder))}${fact("Laid down", day(s.laid))}${fact("Launched", day(s.launched))}${s.roster ? fact(s.last ? "First and last commissioned" : "Commissioned", day(s.commissioned) + (s.last ? " and " + day(s.last) : "")) : fact("Commissioned", day(s.commissioned))}${s.service && s.service !== s.commissioned ? fact("As a carrier", "from " + day(s.service)) : ""}${fact("Fate", `<b class="${s.fate === "sunk" ? "lost" : ""}">${esc(WWH.fates[s.fate] || "")}</b>${s.fateText ? (WWH.fates[s.fate] ? ". " : "") + esc(s.fateText) : ""}`)}</dl>
      ${s.carried || c?.aircraft ? `<section><h2>${s.type === "carrier" ? "Aircraft carried" : "Main weapons"}</h2><p>${rich([s.carried, c?.aircraft && !s.carried?.includes(c.aircraft) ? "Typical of the class: " + c.aircraft.replace(/^./, x => x.toLowerCase()) : ""].filter(Boolean).join(" "))}</p></section>` : ""}
      ${c?.text ? `<section><h2>The class</h2><p>${rich(c.text)}</p></section>` : ""}
      ${s.boats?.length ? `<section><h2>${s.type === "submarine" ? "Notable boats" : "Notable ships"}</h2><ul class="log">${s.boats.map(b => `<li>${b.photo ? photoImg(b.photo, b.name) : ""}<div><h3>${esc(b.name)}</h3><p>${rich(b.text)}</p>${b.fate ? `<p class="ui meta">${esc(b.fate)}</p>` : ""}${b.photo ? `<p class="ui meta">Photo: ${esc(b.photo.credit)}. ${rights(b.photo)}</p>` : ""}</div></li>`).join("")}</ul></section>` : ""}
      ${s.log?.length ? `<section><h2>Service</h2><ol class="log">${s.log.map(l => `<li class="${esc(l.k)}"><span class="date">${shipDate(l)}</span><div><span class="ui kind">${LOGKIND[l.k] || ""}</span><p>${rich(l.t)}${l.one ? ` <span class="ui one">One source</span>` : ""}</p></div></li>`).join("")}</ol>${s.log.some(l => l.one) ? `<p class="meta">“One source” marks an entry whose day or figure was found in only one of the histories compared, or in neither ship history.</p>` : ""}</section>` : ""}
      ${s.losses?.length ? `<section><h2>Men lost</h2><div class="scroll"><table class="losses"><thead><tr><th scope="col">When and where</th><th scope="col">Killed</th><th scope="col">Wounded</th></tr></thead><tbody>${s.losses.map(l => `<tr><th scope="row"><span class="date">${shipDate(l)}</span>${rich(l.t)}${l.one ? ` <span class="ui one">One source</span>` : ""}${l.note ? `<small>${rich(l.note)}</small>` : ""}</th>${[l.killed, l.wounded].map(n => `<td${/^\D*$/.test(n || "") ? ' class="none"' : ""}>${esc(n || "not found")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${s.losses.some(l => /not found/.test([l.killed || "not found", l.wounded || "not found"].join())) ? `<p class="meta">“Not found” means that the ship histories compared give no figure.</p>` : ""}</section>` : ""}
      ${s.roster ? `<section id="roster" class="roster"><h2>${s.type === "submarine" ? "Every boat" : "Every ship"}</h2><p>Loading the list.</p></section>` : ""}
      ${s.captains?.length ? `<section><h2>Commanding officers</h2><ul class="captains">${s.captains.map(cap).join("")}</ul>${credits ? `<details class="credits page"><summary class="ui">Portrait credits</summary><ul>${credits}</ul></details>` : ""}</section>` : ""}
      ${s.doubt?.length ? `<section class="doubt"><h2>Uncertain or disputed</h2>${s.doubt.map(d => `<p>${rich(d)}</p>`).join("")}</section>` : ""}</div>
      <aside>${sisters.length ? `<section><h2>Same class</h2><ul class="src">${(sisters.length > 12 ? sisters.slice(0, 11) : sisters).map(x => `<li>${shipLink(x)}</li>`).join("")}${sisters.length > 12 ? `<li><a href="ships.html?navy=${s.navy}&amp;type=${encodeURIComponent(s.type + (s.role ? "/" + s.role : ""))}">All ${sisters.length + 1} ships</a></li>` : ""}</ul></section>` : ""}
      ${evs.length ? `<section><h2>Events in this index</h2><ul class="src">${evs.map(i => byId[i]).filter(Boolean).map(e => `<li>${evLink(e)}</li>`).join("")}</ul></section>` : ""}
      ${fleet.length ? `<section><h2>On the combined timeline</h2><ul class="src">${fleet.map(f => `<li><a href="fleet-timeline.html#${fleetId(f)}">${esc(f.title)}</a><small>${shipDate(f)}</small></li>`).join("")}</ul></section>` : ""}
      ${s.type === "submarine" ? `<section><h2>More</h2><ul class="src"><li><a href="submarine-timeline.html?navy=${s.navy}">The submarines of ${esc(navy.name.replace(/^US Navy|^Royal Navy|^Soviet Union/, "the $&"))} on one timeline</a></li></ul></section>` : ""}
      <section><h2>Sources</h2>${srcList(s.sources)}</section></aside></div></div>`;
    /* The list of every ship of a class, from data/rosters/<navy>-<roster>.js, or <navy>-submarines.js when "roster" is only true: [name, type, builder, commissioned, fate, men lost, where the sources differ]. */
    if (s.roster) {
      const box = $("#roster"), f = document.createElement("script"), sub = s.type === "submarine", one = sub ? "boat" : "ship", One = sub ? "Boat" : "Ship";
      f.src = `data/rosters/${s.navy}-${typeof s.roster === "string" ? s.roster : "submarines"}.js?v=${WWH.rosterVersion}`;
      f.onerror = () => { box.lastElementChild.textContent = "The list could not be loaded. Reload the page to try again."; };
      f.onload = () => {
        const l = WWH.ro[s.id] || [], typed = l.some(r => r[1]);
        const row = r => `<tr><th scope="row">${esc(r[0])}${typed && r[1] ? `<small>${esc(r[1])}</small>` : ""}</th><td data-l="Builder">${esc(r[2]) || "not found"}</td><td data-l="In service">${r[3] ? esc(fmt(r[3])) : "not found"}</td><td data-l="What became of her">${esc(r[4])}${r[6] ? `<small class="doubtful">${esc(r[6])}</small>` : ""}</td><td data-l="Men lost">${esc(r[5]) || (/^(Lost|Sunk|Missing|Rammed|Torpedoed|Mined|Wrecked)/.test(r[4]) ? "not found" : "")}</td></tr>`;
        box.innerHTML = `<h2>Every ${one}</h2><p>${l.length === 1 ? "One " + one : l.length + ` ${one}s`}. ${esc(s.rosterNote || "")}${sub ? " Wounded men are seldom recorded for submarines, so none are shown here." : ""}</p>${l.length > 30 ? `<label>Find a ${one}, a builder or a year <input type="search" id="rq" autocomplete="off"></label>` : ""}<div class="scroll"><table class="every"><thead><tr><th scope="col">${One}</th><th scope="col">Builder</th><th scope="col">In service</th><th scope="col">What became of her</th><th scope="col">Men lost</th></tr></thead><tbody></tbody></table></div><button class="plain" type="button" hidden></button>`;
        const body = box.querySelector("tbody"), more = box.querySelector("button"), rq = $("#rq"); let all = l.length <= 60;
        const draw = () => {
          const w = norm(rq?.value || "").split(/\s+/).filter(Boolean), hit = w.length ? l.filter(r => { const t = norm(r.join(" ") + " " + (r[3] ? fmt(r[3]) : "")); return w.every(x => t.includes(x)); }) : l;
          body.innerHTML = (all || w.length ? hit : hit.slice(0, 40)).map(row).join("") || `<tr><td colspan="5">No ${one} matches.</td></tr>`;
          more.hidden = all || !!w.length; more.textContent = `Show all ${l.length} ${one}s`;
        };
        more.addEventListener("click", () => { all = true; draw(); }); rq?.addEventListener("input", draw); draw();
      };
      document.head.append(f);
    }
  }
}

/* Weapons other than ships: the front page, one page for each category, and one page for each weapon. */
const wpKind = w => WWH.weaponCats[w.cat].kinds[w.kind];
const wpFlag = w => { const f = WWH.shipFlags[w.nation]; return WWH.flags[typeof f === "string" ? f : f[w.war[0]]]; };
const wpLead = (up, title, lead) => `<div class="band field"><div class="wrap">${up}<h1>${title}</h1><p class="lead">${lead}</p></div></div>`;

if (page === "weapons" && !(WWH.weaponCats[q.get("cat")] && !WWH.weaponCats[q.get("cat")].url)) {
  const link = (c, id, war) => (c.url || `weapons.html?cat=${id}`) + (war ? `${c.url ? "?" : "&amp;"}war=${war}` : "");
  $("#cats").innerHTML = Object.entries(WWH.weaponCats).map(([id, c]) => `<li><a class="go" href="${link(c, id)}">${photoImg(c.photo, c.photo.alt)}<h2>${esc(c.name)}</h2><p>${esc(c.text)}</p></a><div class="ui">${Object.entries(WARS).map(([k, v]) => `<a href="${link(c, id, k)}">${v}</a>`).join("")}</div></li>`).join("");
} else if (page === "weapons") {
  const id = q.get("cat"), c = WWH.weaponCats[id], all = WWH.we.filter(w => w.cat === id).sort((a, b) => a.year - b.year);
  describe({ title: c.name, text: `${c.text} ${c.lead}`, file: "weapons.html?cat=" + id, image: "photos/" + c.photo.src });
  const opts = (o, test) => Object.entries(o).map(([k, v]) => [k, v, all.filter(w => test(w, k)).length]).filter(x => x[2]).map(([k, v, n]) => `<option value="${k}">${esc(v)} (${n})</option>`).join("");
  main.innerHTML = wpLead(`<p class="ui"><a href="weapons.html">Weapons</a></p>`, esc(c.name), esc(c.lead)) + `<div class="band"><div class="wrap"><p class="narrow ui">Narrow It Down</p>
    <div class="filters four"><label>Name or word<input type="search" id="q" autocomplete="off"></label><label>Nation<select id="nation"><option value="">All nations</option>${opts(WWH.weaponNations, (w, k) => w.nation === k)}</select></label><label>War<select id="war"><option value="">Both wars</option>${opts(WARS, (w, k) => w.war.includes(k))}</select></label><label>Kind<select id="kind"><option value="">All kinds</option>${opts(c.kinds, (w, k) => w.kind === k)}</select></label></div>
    <div class="bar"><span id="count" class="ui" aria-live="polite"></span><div class="chips show" role="group" aria-label="Show as"><button type="button" data-view="">Pictures</button><button type="button" data-view="table">Table</button></div><button class="plain" id="clear" type="button">Clear filters</button></div>
    <div id="list"></div></div></div>`;
  const F = { q: $("#q"), nation: $("#nation"), war: $("#war"), kind: $("#kind") };
  for (const k in F) if (q.get(k)) F[k].value = q.get(k);
  let view = q.get("view") === "table" ? "table" : "";
  const text = new Map(all.map(w => [w, norm([w.name, w.role, wpKind(w), WWH.weaponNations[w.nation], w.text, w.makers, w.users, w.first].join(" "))]));
  const both = w => w.war.length > 1 ? "Used in both wars" : "";
  const card = w => `<li class="folk"><a href="${wpUrl(w)}">${photoImg(w.photo, "")}<b>${esc(w.name)}</b><span class="flags">${flagImg(wpFlag(w), "Flag: " + wpFlag(w).name)}</span><small>${esc(w.role)}, ${w.year}</small></a><span class="ui meta">Built: ${esc(w.built.replace(/^./, x => x.toLowerCase()))}</span>${both(w) ? `<span class="ui meta also">${both(w)}</span>` : ""}</li>`;
  const rows = l => `<table class="stack tbl"><thead><tr><th scope="col">Weapon</th><th scope="col">Nation</th><th scope="col">In service</th><th scope="col">Role</th><th scope="col">Built</th></tr></thead><tbody>${l.map(w => `<tr><th scope="row"><a href="${wpUrl(w)}">${esc(w.name)}</a></th><td data-l="Nation">${esc(WWH.weaponNations[w.nation])}</td><td data-l="In service">${w.year}</td><td data-l="Role">${esc(w.role)}${both(w) ? ". " + both(w) : ""}</td><td data-l="Built">${esc(w.built)}</td></tr>`).join("")}</tbody></table>`;
  const draw = () => {
    const words = norm(F.q.value).split(/\s+/).filter(Boolean);
    const l = all.filter(w => (!F.nation.value || w.nation === F.nation.value) && (!F.war.value || w.war.includes(F.war.value)) && (!F.kind.value || w.kind === F.kind.value) && words.every(x => text.get(w).includes(x)));
    /* A weapon stands under the war it first fought in, unless the reader picked one war. */
    const by = k => l.filter(w => (F.war.value || w.war[0]) === k);
    $("#list").innerHTML = Object.keys(WARS).filter(k => by(k).length).map(k => `<section class="fleet war"><div class="erahead"><h2>${WARS[k]}</h2><span class="ui meta">${by(k).length} ${by(k).length === 1 ? "weapon" : "weapons"}</span></div>${view ? rows(by(k)) : `<ul>${by(k).map(card).join("")}</ul>`}</section>`).join("") || "<p>No weapon matches. Clear a filter or try part of a name.</p>";
    $("#count").textContent = `${l.length} of ${all.length} weapons`;
    main.querySelectorAll("[data-view]").forEach(b => b.setAttribute("aria-pressed", b.dataset.view === view));
    const p = new URLSearchParams({ cat: id }); for (const k in F) if (F[k].value) p.set(k, F[k].value); if (view) p.set("view", view);
    try { history.replaceState(null, "", location.pathname + "?" + p + location.hash); } catch {}
  };
  for (const k in F) F[k].addEventListener(k === "q" ? "input" : "change", draw);
  $("#clear").addEventListener("click", () => { for (const k in F) F[k].value = ""; draw(); F.q.focus(); });
  main.querySelectorAll("[data-view]").forEach(b => b.addEventListener("click", () => { view = b.dataset.view; draw(); }));
  draw();
}

if (page === "weapon") {
  const w = WWH.we.find(x => x.id === q.get("id"));
  if (!w) missing("weapon"); else {
    const c = WWH.weaponCats[w.cat], nation = WWH.weaponNations[w.nation];
    describe({ title: `${w.name}: ${w.role.toLowerCase()}`, text: `${w.name}, ${w.role.toLowerCase()}, ${nation}, ${w.year}. ${w.text}`, file: wpUrl(w), image: "photos/" + w.photo.src, data: { "@type": "Article", headline: w.name } });
    const fact = (t, x) => `<div><dt>${t}</dt><dd>${x}</dd></div>`, evs = (w.events || []).map(i => byId[i]).filter(Boolean), ppl = (w.people || []).map(i => WWH.pe.find(p => p.id === i)).filter(Boolean);
    const near = WWH.we.filter(x => x !== w && x.cat === w.cat && x.war.some(k => w.war.includes(k))).sort((a, b) => Math.abs(a.year - w.year) - Math.abs(b.year - w.year) || (b.kind === w.kind) - (a.kind === w.kind)).slice(0, 6).sort((a, b) => a.year - b.year);
    main.innerHTML = `<div class="band field"><div class="wrap hero"><div><p class="ui"><a href="weapons.html">Weapons</a> / <a href="weapons.html?cat=${w.cat}">${esc(c.name)}</a></p><h1>${esc(w.name.replace(/-(?=\d)/g, "\u2011"))}</h1><p class="ui lead"><b>${esc(w.role)}, ${esc(nation)}, ${w.year}</b></p><p class="lead">${esc(w.text)}</p></div>${photoFig(w.photo)}</div></div>
    <div class="band"><div class="wrap art"><div>
      <dl class="life wide">${fact("Nation", `<span class="flags">${flagImg(wpFlag(w), "")}</span> ${esc(nation)}`)}${fact("Kind", esc(wpKind(w)))}${fact("Used in", w.war.length > 1 ? "Both wars" : WARS[w.war[0]])}${fact("In service from", w.year)}${fact(c.first || "First battle", esc(w.first))}${fact("Makers", esc(w.makers))}${fact("Built", esc(w.built))}${fact("Used by", esc(w.users))}</dl>
      <section><h2>Key figures</h2><table class="keyfig"><tbody>${c.specs.map((s, i) => w.specs[i] ? `<tr><th scope="row">${s}</th><td>${esc(w.specs[i])}</td></tr>` : "").join("")}</tbody></table></section>
      <section><h2>In battle</h2><ol class="log">${w.log.map(([d, t]) => `<li><span class="date">${esc(d)}</span><div><p>${rich(t)}</p></div></li>`).join("")}</ol></section>
      ${w.see ? `<section><h2>Where to see one</h2><p>${esc(w.see)}</p></section>` : ""}
      ${w.doubt?.length ? `<section class="doubt"><h2>Uncertain or disputed</h2>${w.doubt.map(d => `<p>${rich(d)}</p>`).join("")}</section>` : ""}</div>
      <aside>${evs.length ? `<section><h2>Events in this index</h2><ul class="src">${evs.map(e => `<li>${evLink(e)}</li>`).join("")}</ul></section>` : ""}
      ${ppl.length ? `<section><h2>People</h2><ul class="src">${ppl.map(p => `<li><a href="${peUrl(p)}">${esc(p.name)}</a><small>${esc(p.role)}</small></li>`).join("")}</ul></section>` : ""}
      <section><h2>Weapons of its time</h2><ul class="src">${near.map(x => `<li><a href="${wpUrl(x)}">${esc(x.name)}</a><small>${esc(WWH.weaponNations[x.nation])}, ${x.year}</small></li>`).join("")}</ul></section>
      <section><h2>Sources</h2>${srcList(w.sources)}</section></aside></div></div>`;
  }
}

/* Every dated entry of the submarine records, navy by navy. */
if (page === "subs") {
  const S = WWH.sh.filter(s => s.type === "submarine"), has = Object.keys(WWH.navies).filter(k => S.some(s => s.navy === k));
  let on = has.includes(q.get("navy")) ? q.get("navy") : has[0], war = WARS[q.get("war")] ? q.get("war") : "";
  const btn = (k, t, cur, a) => `<button type="button" data-${a}="${k}" aria-pressed="${k === cur}">${esc(t)}</button>`;
  const draw = () => {
    const l = S.filter(s => s.navy === on).flatMap(s => (s.log || []).map(e => ({ ...e, s }))).filter(e => !war || (parts(e.d)[0] <= 1921 ? "ww1" : "ww2") === war).sort((a, b) => sortDate(a.d) - sortDate(b.d)), years = [...new Set(l.map(e => parts(e.d)[0]))];
    $("h1").textContent = `The submarines of ${WWH.navies[on].name.replace(/^US Navy|^Royal Navy/, "the $&")}, year by year`;
    $("#navies").innerHTML = has.map(k => btn(k, WWH.navies[k].name, on, "navy")).join("");
    $("#wars").innerHTML = btn("", "Both wars", war, "war") + Object.entries(WARS).map(([k, v]) => btn(k, v, war, "war")).join("");
    $("#list").innerHTML = years.map(y => `<div class="yr" id="y${y}"><h2>${y}</h2><div>${l.filter(e => parts(e.d)[0] === y).map(e => `<article class="ev has-pic"><span class="date">${shipDate(e)}<span class="ui sides">${LOGKIND[e.k]}</span></span><div><p>${rich(e.t)}${e.one ? ` <span class="ui one">One source</span>` : ""}</p><p class="ui meta">${shipLink(e.s)}</p></div>${e.s.photo ? `<a class="thumb" href="${shUrl(e.s)}" tabindex="-1" aria-hidden="true">${photoImg(e.s.photo, "")}</a>` : ""}</article>`).join("")}</div></div>`).join("");
    try { history.replaceState(null, "", location.pathname + `?navy=${on}${war ? "&war=" + war : ""}`); } catch {}
  };
  document.querySelector("#main").addEventListener("click", e => { const b = e.target.closest("button[data-navy],button[data-war]"); if (!b) return; if ("navy" in b.dataset) on = b.dataset.navy; else war = b.dataset.war; draw(); });
  draw();
}

if (page === "fleet") {
  /* The entries of data/fleet-timeline.js, and every log entry of a ship that has "big: true". */
  const all = [...WWH.fl, ...WWH.sh.filter(s => s.type !== "submarine").flatMap(s => (s.log || []).filter(l => l.big).map(l => ({ d: l.d, to: l.to, navies: [s.navy], title: s.name, text: l.t, ships: [s.id] })))].sort((a, b) => sortDate(a.d) - sortDate(b.d));
  const has = Object.keys(WWH.navies).filter(k => all.some(f => f.navies.includes(k)));
  let on = has.includes(q.get("navy")) ? q.get("navy") : "";
  /* The heading for all navies stands in the page. The carrier count belongs to the American and Japanese timelines. */
  const HEADS = {
    us: ["The American carriers, 1941 to 1945", "The aircraft carriers of the United States, from Pearl Harbor to the surrender in Tokyo Bay."],
    jp: ["The Japanese carriers, 1941 to 1945", "The aircraft carriers of Japan, from Pearl Harbor to the surrender in Tokyo Bay."],
    de: ["The German Navy at war, 1914 to 1946", "Battleships, cruisers and one carrier: from the first shots in the Baltic to Scapa Flow, and from the Westerplatte to the last wrecks at Kiel."],
    it: ["The Italian Navy at war, 1915 to 1945", "From the Adriatic in the First World War to Taranto, Cape Matapan and the armistice of 1943."],
    ru: ["The Russian and Soviet Navy at war, 1914 to 1945", "Battleships and cruisers of the Tsar and of Stalin: from the code books of Magdeburg and the Black Sea to the Ice Voyage, besieged Leningrad and Sevastopol."],
    fr: ["The French Navy at war, 1914 to 1945", "From the Adriatic and the Dardanelles to Mers-el-Kébir, Dakar, the scuttling at Toulon and the return to France in 1944."],
    gb: ["The Royal Navy at war, 1914 to 1945", "Battleships, cruisers and carriers: from Heligoland, the Falklands, Gallipoli and Jutland to Taranto, the hunt for Bismarck, Crete, the Malta convoys, the Arctic, Normandy and the coast of Japan."]
  }, ALL = [$("h1").textContent, $("#fleetlead").textContent];
  const draw = () => {
    [$("h1").textContent, $("#fleetlead").textContent] = HEADS[on] || ALL;
    $("#counted").hidden = !["", "us", "jp"].includes(on);
    const l = all.filter(f => !on || f.navies.includes(on)), years = [...new Set(l.map(f => parts(f.d)[0]))];
    $("#navies").innerHTML = [["", "All navies"], ...has.map(k => [k, WWH.navies[k].name])].map(([k, t]) => `<button type="button" data-navy="${k}" aria-pressed="${k === on}">${esc(t)}</button>`).join("");
    $("#list").innerHTML = years.map(y => `<div class="yr" id="y${y}"><h2>${y}</h2><div>${l.filter(f => parts(f.d)[0] === y).map(f => {
      const s = (f.ships || []).map(i => shipById[i]).filter(Boolean), pic = s.find(x => x.photo)?.photo;
      return `<article class="ev has-pic" id="${fleetId(f)}"><span class="date">${shipDate(f)}<span class="ui sides">${f.navies.map(k => esc(WWH.navies[k].name)).join(" and ")}</span></span><div><h3>${f.event && byId[f.event] ? `<a href="${evUrl(byId[f.event])}">${esc(f.title)}</a>` : esc(f.title)}</h3><p>${rich(f.text)}</p><p class="ui meta">${s.map(shipLink).join(", ")}</p></div>${pic ? `<a class="thumb" href="${shUrl(s.find(x => x.photo))}" tabindex="-1" aria-hidden="true">${photoImg(pic, "")}</a>` : ""}</article>`;
    }).join("")}</div></div>`).join("");
  };
  $("#navies").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; on = b.dataset.navy; draw(); try { history.replaceState(null, "", location.pathname + (on ? "?navy=" + on : "")); } catch {} });
  draw();
  /* Carriers in service, counted from the records: commissioned (or rebuilt as a carrier) by the day, and not yet lost. */
  const DAYS = [["1941-12-07", "Pearl Harbor"], ["1942-06-08", "After Midway"], ["1942-12-31", ""], ["1943-12-31", ""], ["1944-06-18", "Before the Philippine Sea"], ["1944-12-31", ""], ["1945-08-15", "Surrender"]];
  const ROLES = [["Fleet carrier", "Fleet"], ["Light carrier", "Light"], ["Escort carrier", "Escort"]], NAV = ["us", "jp"];
  const count = (navy, role, day) => WWH.sh.filter(s => s.type === "carrier" && s.navy === navy && s.role === role && s.commissioned && sortDate(s.service || s.commissioned) <= sortDate(day) && !(s.lost && sortDate(s.lost) <= sortDate(day))).length;
  const top = Math.max(1, ...DAYS.flatMap(([d]) => NAV.map(k => ROLES.reduce((n, [r]) => n + count(k, r, d), 0))));
  $("#strength").innerHTML = `<table class="strength"><thead><tr><th scope="col">Day</th><th scope="col">Navy</th><th scope="col">Carriers in service</th></tr></thead><tbody>${DAYS.map(([d, t]) => NAV.map((k, i) => {
    const n = ROLES.map(([r, w]) => [w, count(k, r, d)]), sum = n.reduce((a, b) => a + b[1], 0);
    return `<tr>${i ? "" : `<th scope="rowgroup" rowspan="2">${fmt(d)}${t ? `<small>${t}</small>` : ""}</th>`}<td>${esc(WWH.navies[k].name)}</td><td><div class="stack-bar ${k}">${n.map(([w, x]) => x ? `<i class="${w.toLowerCase()}" style="width:${x / top * 100}%"></i>` : "").join("")}<b>${sum}</b></div><small>${n.filter(x => x[1]).map(([w, x]) => `${x} ${w.toLowerCase()}`).join(", ") || "none"}</small></td></tr>`; }).join("")).join("")}</tbody></table>`;
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

if (page === "about") {
  const c = k => WWH.ev.filter(e => check(e) === k).length;
  $("#counts").innerHTML = Object.entries(WWH.checks).map(([k, v]) => `<li><a href="timeline.html?check=${k}">${v}</a>: ${c(k)} events</li>`).join("");
  $("#allsrc").innerHTML = srcList(Object.keys(WWH.src).sort((a, b) => WWH.src[a].title.localeCompare(WWH.src[b].title))).replace('class="src"', 'class="src two"');
}

/* The log of additions, from data/log.js. */
const kinds = [["events", "event", WWH.ev, evUrl, e => e.title], ["stories", "backstory", WWH.st, stUrl, s => s.title], ["people", "person", WWH.pe, peUrl, p => p.name], ["weapons", "weapon", WWH.we, wpUrl, w => w.name], ["ships", "ship", WWH.sh, shUrl, s => s.name]];
const plural = { event: "events", backstory: "backstories", person: "biographies", weapon: "weapons", ship: "ships" }, single = { event: "event", backstory: "backstory", person: "biography", weapon: "weapon", ship: "ship" };
const log = [...WWH.lg].sort((a, b) => new Date(b.at) - new Date(a.at));

if (page === "log") {
  const links = (ids, [, , all, url, name]) => ids.map(id => all.find(x => x.id === id)).filter(Boolean).map(x => `<li><a href="${url(x)}">${esc(name(x))}</a></li>`).join("");
  const group = (word, set) => kinds.filter(k => set?.[k[0]]?.length).map(k => {
    const ids = set[k[0]], n = ids.length, head = `${word} ${n} ${(n === 1 ? single : plural)[k[1]]}`, list = `<ul>${links(ids, k)}</ul>`;
    return n > 8 ? `<details><summary class="ui">${head}</summary>${list}</details>` : `<p class="ui loghead">${head}</p>${list}`;
  }).join("");
  let h = "", day = "";
  for (const x of log) {
    if (dayOf(x.at) !== day) { if (day) h += "</section>"; day = dayOf(x.at); h += `<section class="logday"><h2>${day}</h2>`; }
    h += `<article class="logrow"><time class="date" datetime="${esc(x.at)}">${timeOf(x.at)}</time><div><h3>${esc(x.title)}</h3>${x.note ? `<p>${esc(x.note)}</p>` : ""}${group("Added", x.added)}${group("Revised", x.changed)}</div></article>`;
  }
  /* A safety net: anything on the site that no log entry mentions is listed at the top. */
  const left = Object.fromEntries(kinds.map(k => [k[0], k[2].map(x => x.id).filter(id => !log.some(l => l.added?.[k[0]]?.includes(id)))]));
  const gaps = group("Missing a date:", left);
  const time = `<section id="working-time"><h2>Working time</h2><p>About <b>${span(worked.all)}</b> of work has gone into this site so far.</p>
    <ul class="pts">${[...worked.days].map(([d, m]) => `<li>${d}: ${span(m)}</li>`).join("")}</ul>
    <p>This is an estimate. It runs from the first request of a working session to each update in the log below. Pauses of more than 30 minutes, and the days in between, are left out, and so is the time spent connecting GitHub on 24 December. When several updates were made side by side, the time counts once.</p></section>`;
  $("#list").innerHTML = time + (gaps ? `<section class="doubt"><h2>Not logged yet</h2>${gaps}</section>` : "") + h + "</section>";
}

/* "Added" and "Last revised" dates beside each event, backstory and biography. */
const kind = kinds.find(k => k[1] === ({ event: "event", story: "backstory", person: "person", weapon: "weapon", ship: "ship" })[page]);
if (kind) {
  const id = q.get("id"), when = set => log.filter(x => x[set]?.[kind[0]]?.includes(id)), add = when("added").at(-1), rev = when("changed")[0];
  if (add) ($("main .side") || $("main aside"))?.insertAdjacentHTML("beforeend", `<section><h2>In this index</h2><p class="meta">Added ${stamp(add.at)}${rev ? `<br>Last revised ${stamp(rev.at)}` : ""}<br><a href="log.html">See the log</a></p></section>`);
}

/* Search over everything on the site. The index is made the first time it is needed. */
const plainText = t => " " + norm(t).replace(/[^\p{L}\p{N}]+/gu, " ").trim() + " ";
const SKIP = new Set("a an and at by did for from how in is of on or the to was were what when where which who why with".split(" "));
const ERAWORDS = { ww1: "world war one 1 i ww1 wwi great war", ww2: "world war two 2 ii ww2 wwii" };
let index;
const makeIndex = () => {
  const item = (type, title, url, meta, strong, passages) => ({ type, title, url, meta, passages, t: plainText(title), s: plainText([...strong, ...(title.match(/\p{L}+-\p{L}+/gu) || []).map(w => w.replace("-", ""))].join(" ")), b: plainText(passages.map(p => p.text).join(" ")) });
  const sections = s => { let n = 0, hash = "", name = ""; const out = [s.intro, ...Object.values(s.five || {})].map(text => ({ text })); for (const x of s.body) { if (x.h) { hash = "#s" + ++n; name = x.h; out.push({ text: x.h, hash, name }); } else for (const t of typeof x === "string" ? [x] : x.list || x.gallery?.map(p => p.caption) || x.table?.map(r => r.join(". ")) || []) out.push({ text: t, hash, name }); } return [...out, ...[s.uncertain, s.note].filter(Boolean).map(text => ({ text }))]; };
  return index = [
    ...WWH.ev.map(e => item("Events", e.title, evUrl(e), [range(e), e.place].filter(Boolean).join(", "), [range(e), e.place, ...(e.topics || []), era(e.era).name, ERAWORDS[e.era] || ""], [e.who, e.summary, e.why, e.result, ...(e.more || []).flatMap(x => x.table ? x.table.map(r => r.join(". ")) : partTexts(x)), e.uncertain].filter(Boolean).map(text => ({ text })))),
    ...WWH.st.map(s => item("Backstories", s.title, stUrl(s), era(s.era).name, [s.topic, s.intro, ERAWORDS[s.era] || ""], sections(s))),
    ...WWH.pe.map(p => item("Biographies", p.name, peUrl(p), p.role, [p.sort, p.role, ...p.names, ...flagsOf(p).map(country), ...branchesOf(p).map(b => b.name)], [...p.bio, p.uncertain, p.flagNote, p.branchNote].filter(Boolean).map(text => ({ text })))).map((x, i) => ({ ...x, names: WWH.pe[i].names.map(plainText) })),
    ...WWH.mp.map(m => item("Maps", m.title, "maps.html#" + m.id, "Map", [...m.places.map(p => p.name), ...m.towns.map(t => t[0]), "map"], [m.intro, ...m.places.map(p => `${p.name}, ${p.date}: ${p.text}`)].map(text => ({ text })))),
    ...WWH.we.map(w => item("Weapons", w.name, wpUrl(w), `${w.role}, ${WWH.weaponNations[w.nation]}, ${w.year}`, [w.role, wpKind(w), WWH.weaponNations[w.nation], WWH.weaponCats[w.cat].name, ...w.war.map(k => ERAWORDS[k])], [w.text, `${WWH.weaponCats[w.cat].first || "First battle"}: ${w.first}. Made by ${w.makers}.`, ...w.log.map(([d, t]) => `${d}: ${t}`), w.see, ...(w.doubt || [])].filter(Boolean).map(text => ({ text })))),
    ...WWH.sh.map(s => item("Ships", s.name, shUrl(s), [shipKind(s), s.fateText].filter(Boolean).join(". "), [s.hull, shipKind(s), WWH.navies[s.navy]?.name, WWH.cls[s.cls]?.name, WWH.shipTypes[s.type], ...(s.boats || []).map(b => b.name)], [s.text, s.carried, ...(s.log || []).map(l => `${shipDate(l)}: ${l.t}`), ...(s.boats || []).map(b => `${b.name}: ${b.text}`), s.captains?.length ? "Commanding officers: " + s.captains.map(c => c.name).join(", ") + "." : "", ...(s.doubt || [])].filter(Boolean).map(text => ({ text }))))
  ];
};
/* Words match from their start, so "lenin" finds "Leningrad" too. Single letters and short numbers must match whole. */
const has = (t, w) => t.includes(" " + w + (/^(\d{1,3}|.)$/.test(w) ? " " : ""));
const near = (a, b, max) => { let row = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])); row = next; } return row[b.length] <= max ? row[b.length] : 99; };
const search = text => {
  const list = index || makeIndex(), every = plainText(text).trim().split(" ").filter(Boolean);
  let words = every.filter(w => !SKIP.has(w)), fixed = false; if (!words.length) words = every;
  if (!words.length) return { hits: [], words };
  /* A word that is nowhere on the site is probably misspelled: use the closest word from the titles and names. */
  const known = w => list.some(x => has(x.t, w) || has(x.s, w) || has(x.b, w));
  words = words.map(w => {
    if (w.length < 4 || /\d/.test(w) || known(w)) return w;
    const max = w.length > 5 ? 2 : 1, names = new Set(list.flatMap(x => (x.t + x.s).split(" ")).filter(v => v.length > 3 && Math.abs(v.length - w.length) <= max));
    const best = [...names].map(v => [near(w, v, max), v]).sort((a, b) => a[0] - b[0])[0];
    if (!best || best[0] > max) return w; fixed = true; return best[1];
  });
  const phrase = " " + words.join(" ");
  const rate = x => { let score = 0, found = 0; for (const w of words) { const v = has(x.t, w) ? (x.t.includes(` ${w} `) ? 14 : 9) : has(x.s, w) ? (x.s.includes(` ${w} `) ? 7 : 4) : has(x.b, w) ? 1 : 0; if (v) found++; score += v; } if (x.t.includes(phrase)) score += 12; if (x.t === phrase + " " || x.names?.includes(phrase + " ")) score += 15; if (x.s.includes(phrase + " ")) score += 5; return { x, score, found }; };
  const rated = list.map(rate).filter(r => r.found), full = rated.filter(r => r.found === words.length), some = rated.filter(r => r.found >= words.length / 2);
  return { hits: (full.length ? full : some).sort((a, b) => b.found - a.found || b.score - a.score).map(r => r.x), words, fixed, partial: !full.length && some.length > 0 };
};
const mark = (t, words) => String(t).split(/([\p{L}\p{N}]+)/u).map((x, i) => i % 2 && words.some(w => has(plainText(x), w)) ? `<mark>${esc(x)}</mark>` : esc(x)).join("");
/* The passage that says most about the words, cut to a readable length. Words that are not in the title count for more. */
const passage = (x, words) => {
  const best = x.passages.map(p => { const t = plainText(p.text); return [words.reduce((n, w) => n + (has(t, w) ? (has(x.t, w) ? 1 : 3) : 0), 0), p]; }).reduce((a, b) => b[0] > a[0] ? b : a, [0, x.passages[0]]), p = best[1];
  let t = p.text; const at = best[0] ? [...t.matchAll(/[\p{L}\p{N}]+/gu)].filter(m => words.some(w => has(plainText(m[0]), w))).sort((a, b) => words.some(w => has(x.t, w) && has(plainText(a[0]), w)) - words.some(w => has(x.t, w) && has(plainText(b[0]), w)))[0]?.index || 0 : 0;
  if (at > 120) t = "…" + t.slice(t.indexOf(" ", at - 80));
  return { ...p, text: short(t, 230), found: best[0] };
};

const find = $("#find"), hits = $("#hits"), form = find.form, TYPE = { Events: "Event", Backstories: "Backstory", Biographies: "Biography", Maps: "Map", Weapons: "Weapon", Ships: "Ship" };
let pick = -1;
const shut = () => { hits.hidden = true; pick = -1; find.setAttribute("aria-expanded", "false"); find.removeAttribute("aria-activedescendant"); };
const choose = n => { const l = [...hits.querySelectorAll("[role=option]")]; pick = (n + l.length + 1) % (l.length + 1); l.forEach((o, i) => o.setAttribute("aria-selected", i === pick)); if (l[pick]) find.setAttribute("aria-activedescendant", l[pick].id); else find.removeAttribute("aria-activedescendant"); };
const suggest = () => {
  const text = find.value.trim(); if (text.length < 2) return shut();
  const r = search(text), top = r.hits.slice(0, 7);
  hits.innerHTML = top.map((x, i) => `<li role="option" id="hit${i}" aria-selected="false" data-url="${esc(x.url)}"><a href="${esc(x.url)}" tabindex="-1"><b>${mark(x.title, r.words)}</b><span>${TYPE[x.type]}${x.type === "Maps" ? "" : ": " + esc(x.meta)}</span></a></li>`).join("")
    + (r.hits.length > top.length ? `<li role="option" id="hit${top.length}" aria-selected="false" data-url="search.html?q=${encodeURIComponent(text)}"><a href="search.html?q=${encodeURIComponent(text)}" tabindex="-1"><b>See all ${r.hits.length} results</b></a></li>` : "")
    + (top.length ? "" : `<li class="none" role="presentation">Nothing found. Try fewer words.</li>`);
  hits.hidden = false; pick = -1; find.setAttribute("aria-expanded", "true"); find.removeAttribute("aria-activedescendant");
};
find.addEventListener("input", suggest);
find.addEventListener("focus", () => { if (page !== "search") suggest(); });
/* The weapon and ship records are fetched the first time the search box is used on a page that does not have them. */
const later = [...WWH.weaponFiles, ...WWH.shipFiles].filter(f => !document.querySelector(`script[src="data/${f}"]`));
if (later.length) find.addEventListener("focus", () => Promise.all(later.map(f => new Promise(done => {
  const el = document.head.appendChild(document.createElement("script")); el.src = "data/" + f; el.onload = el.onerror = done;
}))).then(() => { index = undefined; if (document.activeElement === find) suggest(); }), { once: true });
find.addEventListener("keydown", ev => {
  if (ev.key === "Escape") shut();
  if (hits.hidden || !["ArrowDown", "ArrowUp", "Enter"].includes(ev.key)) return;
  if (ev.key === "Enter") { const o = hits.querySelector('[aria-selected="true"]'); if (o) { ev.preventDefault(); location.href = o.dataset.url; } return; }
  ev.preventDefault(); choose(pick + (ev.key === "ArrowDown" ? 1 : -1));
});
form.addEventListener("submit", ev => { if (!find.value.trim()) { ev.preventDefault(); find.focus(); } });
document.addEventListener("click", ev => { if (!form.contains(ev.target)) shut(); });
form.addEventListener("focusout", ev => { if (ev.relatedTarget && !form.contains(ev.relatedTarget)) shut(); });

if (page === "search") {
  const text = (q.get("q") || "").trim(); find.value = text;
  if (!text) $("#head").innerHTML = `<h1>Search</h1><p class="lead">Type a name, a place, a year or a subject in the box at the top. It looks through every event, backstory, biography, weapon, ship and map.</p>`;
  else {
    document.title = `${text}: search | World War History Index`;
    const r = search(text), groups = Object.keys(TYPE).map(k => [k, r.hits.filter(x => x.type === k)]).filter(g => g[1].length);
    $("#head").innerHTML = `<h1>${r.hits.length} result${r.hits.length === 1 ? "" : "s"} for “${esc(text)}”</h1>${r.fixed ? `<p>Showing results for <b>${esc(r.words.join(" "))}</b>, the closest words in the index.</p>` : ""}${r.partial ? `<p>${r.words.length > 1 ? "No page has every one of these words. The pages below have some of them." : ""}</p>` : ""}${r.hits.length ? "" : `<p>Try fewer words or another spelling, or browse the <a href="events.html">index of events</a> and the <a href="biographies.html">biographies</a>.</p>`}`;
    const row = x => { const p = passage(x, r.words); return `<li><h3><a href="${esc(x.url + (x.type === "Backstories" && p.found && p.hash || ""))}">${mark(x.title, r.words)}</a></h3><span class="ui meta">${TYPE[x.type]}${x.type === "Maps" ? "" : ", " + esc(x.meta)}${x.type === "Backstories" && p.found && p.name ? ", in “" + esc(p.name) + "”" : ""}</span><p>${mark(p.text, r.words)}</p></li>`; };
    let type = Object.hasOwn(TYPE, q.get("type") || "") ? q.get("type") : "", max = 25;
    const draw = () => {
      const l = type ? r.hits.filter(x => x.type === type) : r.hits;
      $("#types").innerHTML = groups.length > 1 ? [["", r.hits], ...groups].map(([k, a]) => `<button type="button" data-type="${k}" aria-pressed="${k === type}">${k || "All"} <span>${a.length}</span></button>`).join("") : "";
      $("#list").innerHTML = l.length ? `<ul class="rows results">${l.slice(0, max).map(row).join("")}</ul>${l.length > max ? `<button type="button" class="big" id="more">Show ${Math.min(25, l.length - max)} more</button>` : ""}` : "";
    };
    $("#types").addEventListener("click", ev => { const b = ev.target.closest("[data-type]"); if (!b) return; type = b.dataset.type; max = 25; draw(); $(`#types [data-type="${type}"]`)?.focus(); });
    $("#list").addEventListener("click", ev => { if (ev.target.id !== "more") return; max += 25; draw(); $(`.results li:nth-child(${max - 24}) a`)?.focus(); });
    draw();
  }
}
}
