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
const evLink = e => `<a href="${evUrl(e)}">${esc(e.title)}</a>`;
const evList = ids => { const l = (ids || []).map(i => byId[i]).filter(Boolean); return l.length ? `<ul class="evl">${l.map(e => `<li><span class="date">${range(e)}</span><span>${evLink(e)}</span></li>`).join("")}</ul>` : ""; };
const srcList = a => `<ul class="src">${(a || []).map(s => typeof s === "string" ? WWH.src[s] || { title: s } : s).map(s => {
  const ok = /^https?:\/\//.test(s.url || ""); return `<li>${ok ? `<a href="${esc(s.url)}" rel="noopener">${esc(s.title)}</a>` : esc(s.title)}<small>${esc(s.publisher)}</small></li>`; }).join("") || "<li>No source listed yet.</li>"}</ul>`;
const check = e => WWH.checks[e.check] ? e.check : "open";
const tag = e => `<span class="ui tag ${check(e) === "checked" ? "" : "no"}">${WWH.checks[check(e)]}</span>`;
const missing = what => { main.innerHTML = `<div class="band"><div class="wrap"><h1>That ${what} was not found</h1><p>It may have been renamed. Try the <a href="timeline.html">timeline</a> or the <a href="events.html">index of events</a>.</p></div></div>`; };

/* People. The first mention of a person on a page links to their biography. */
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const byName = Object.fromEntries(WWH.pe.flatMap(p => p.names.map(n => [n, p])));
const nameRe = new RegExp("(?<![\\p{L}\\p{N}-])(" + Object.keys(byName).sort((a, b) => b.length - a.length).map(reEsc).join("|") + ")(?![\\p{L}\\p{N}-]| (?:Line|Offensive|Plan|Telegram)\\b)", "gu");
const linked = new Set();
/* Escapes text and links names. "again" links a name even if the page has linked it before, for tables. */
const rich = (t, again) => String(t ?? "").split(nameRe).map((x, i) => {
  const p = i % 2 && byName[x];
  if (!p || (linked.has(p.id) && !again)) return esc(x);
  linked.add(p.id); return `<a href="${peUrl(p)}">${esc(x)}</a>`;
}).join("");
const mentions = (p, texts) => texts.some(t => [...String(t ?? "").matchAll(nameRe)].some(m => byName[m[0]] === p));
const evTexts = e => [e.title, e.summary, e.why, e.result, e.uncertain, ...(e.more || []).map(x => x.h || x)];
const stTexts = s => [s.title, s.intro, s.uncertain, s.note, ...s.body.flatMap(x => typeof x === "string" ? x : x.h || x.list || x.gallery?.map(p => p.caption) || (x.table || []).flat())];

const nav = [["timeline.html", "Timeline", "timeline"], ["events.html", "Index", "events"], ["backstories.html", "Backstories", "stories"], ["biographies.html", "Biographies", "people"], ["log.html", "Log", "log"], ["about.html", "About", "about"]];
// The date and time shown under the menu on every page. Change it whenever the site is updated.
// -06:00 is US Central time in winter; use -05:00 in summer.
const REVISED = "2026-12-26T19:17-06:00";
const central = (at, o) => new Date(at).toLocaleString("en-US", { timeZone: "America/Chicago", ...o });
const dayOf = at => `${central(at, { day: "numeric" })} ${central(at, { month: "long" })} ${central(at, { year: "numeric" })}`;
const timeOf = at => central(at, { hour: "numeric", minute: "2-digit", timeZoneName: "short" });
const stamp = at => `<time datetime="${esc(at)}">${dayOf(at)}, ${timeOf(at)}</time>`;
$("header.top").innerHTML = `<div class="wrap"><a class="brand" href="index.html">World War History Index</a><nav aria-label="Main">${nav.map(n => `<a href="${n[0]}"${(document.body.dataset.nav || page) === n[2] ? ' aria-current="page"' : ""}>${n[1]}</a>`).join("")}</nav><p class="revised ui">Revised Date: ${stamp(REVISED)}</p></div>`;
$("footer").innerHTML = `<div class="wrap"><p>${WWH.ev.length} events, ${WWH.st.length} backstories and ${WWH.pe.length} biographies so far. Every event shows its sources and how far it has been checked. <a href="about.html">How this index works</a></p><p class="credit ui">Conceived and produced by Joseph O'Malley</p></div>`;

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
  $("#eras").innerHTML = WWH.eras.map(r => `<a href="timeline.html?era=${r.id}"><h3>${r.name}</h3><span class="date">${r.years}</span><p>${r.text}</p><span class="ui meta">${WWH.ev.filter(e => e.era === r.id).length} events</span></a>`).join("");
  $("#stories").innerHTML = WWH.st.map(s => `<li><h3><a href="${stUrl(s)}">${esc(s.title)}</a></h3><p>${esc(s.intro)}</p></li>`).join("");
}

if (page === "timeline") {
  const F = { q: $("#q"), era: $("#era"), topic: $("#topic"), check: $("#check") };
  F.era.innerHTML += WWH.eras.map(r => `<option value="${r.id}">${r.name}</option>`).join("");
  F.topic.innerHTML += [...new Set([...WWH.topics, ...WWH.ev.flatMap(e => e.topics || [])])].filter(t => WWH.ev.some(e => (e.topics || []).includes(t))).map(t => `<option>${esc(t)}</option>`).join("");
  F.check.innerHTML += Object.entries(WWH.checks).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");
  for (const k in F) if (q.get(k)) F[k].value = q.get(k);
  const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const text = new Map(WWH.ev.map(e => [e, norm([e.title, e.summary, e.why, e.result, e.uncertain, ...(e.more || []).map(p => p.h || p), e.place, range(e), ...(e.topics || [])].join(" "))]));
  const draw = () => {
    const words = norm(F.q.value).split(/\s+/).filter(Boolean);
    const l = WWH.ev.filter(e => (!F.era.value || e.era === F.era.value) && (!F.topic.value || (e.topics || []).includes(F.topic.value)) && (!F.check.value || check(e) === F.check.value) && words.every(w => text.get(e).includes(w)));
    let h = "", er = "", yr = "";
    for (const e of l) {
      const y = parts(e.date)[0];
      if (e.era !== er) { if (yr) h += "</div></div>"; yr = ""; er = e.era; h += `<div class="erahead"><h2>${esc(era(er).name)}</h2><span class="ui meta">${era(er).years}</span></div>`; }
      if (y !== yr) { if (yr) h += "</div></div>"; h += `<div class="yr" id="y${y}"><h2>${y}</h2><div>`; yr = y; }
      h += `<article class="ev"><span class="date">${range(e)}</span><div><h3>${evLink(e)}</h3><p>${esc(e.summary)}</p><span class="ui meta">${esc(e.place)}</span> ${check(e) === "checked" ? "" : "&nbsp; " + tag(e)}</div></article>`;
    }
    $("#list").innerHTML = l.length ? h + "</div></div>" : "<p>No events match. Try fewer words or clear the filters.</p>";
    $("#count").textContent = `${l.length} of ${WWH.ev.length} events`;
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

if (page === "event") {
  const e = byId[q.get("id")];
  if (!e) missing("event"); else {
    document.title = e.title + " | World War History Index";
    const i = WWH.ev.indexOf(e), a = WWH.ev[i - 1], b = WWH.ev[i + 1], sec = (t, x) => x ? `<section><h2>${t}</h2><p>${rich(x)}</p></section>` : "";
    const inSt = WWH.st.filter(s => s.body.some(x => x.events?.includes(e.id)));
    main.innerHTML = `<div class="band field"><div class="wrap"><p class="ui"><a href="timeline.html?era=${esc(e.era)}">${esc(era(e.era).name)}</a></p><h1>${esc(e.title)}</h1><p class="ui lead"><b>${range(e)}</b>${e.place ? ", " + esc(e.place) : ""}</p></div></div>
    <div class="band"><div class="wrap"><div class="art"><div>
      <p class="lead">${rich(e.summary)}</p>${sec("Why it happened", e.why)}${sec("What came of it", e.result)}${(e.more || []).map(p => p.h ? `<h2 style="margin-top:28px">${esc(p.h)}</h2>` : `<p>${rich(p)}</p>`).join("")}
      ${e.uncertain ? `<section class="doubt"><h2>Uncertain or disputed</h2><p>${rich(e.uncertain)}</p></section>` : ""}
      ${(e.related || []).length ? `<section><h2>Connected events</h2>${evList(e.related)}</section>` : ""}</div>
      <aside><section><h2>Sources</h2>${srcList(e.sources)}<p style="margin-top:12px">${tag(e)}</p></section>
      ${gilbert(e)}${inSt.length ? `<section><h2>In the backstories</h2><ul class="src">${inSt.map(s => `<li><a href="${stUrl(s)}">${esc(s.title)}</a></li>`).join("")}</ul></section>` : ""}
      <section><h2>Topics</h2><p>${(e.topics || []).map(t => `<a href="timeline.html?topic=${encodeURIComponent(t)}">${esc(t)}</a>`).join(", ")}</p></section></aside></div>
      <div class="pn ui">${a ? `<a href="${evUrl(a)}">Before: ${esc(a.title)}</a>` : "<span></span>"}${b ? `<a href="${evUrl(b)}">Next: ${esc(b.title)}</a>` : ""}</div></div></div>`;
  }
}

const photoImg = (p, alt) => `<img src="assets/photos/${esc(p.src)}" alt="${esc(alt)}" loading="lazy">`;
/* Photos are in the public domain unless they carry a "license". Creative Commons photos must name the license and link to it. */
const LICENSES = { "CC BY-SA 3.0 DE": "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/" };
const rights = p => p.license ? `<a href="${esc(p.url)}" rel="noopener">Source</a>, license <a href="${esc(LICENSES[p.license])}" rel="noopener">${esc(p.license)}</a>` : `<a href="${esc(p.url)}" rel="noopener">Public domain</a>`;
const photoFig = p => `<figure>${photoImg(p, p.alt)}<figcaption class="ui">${p.caption ? esc(p.caption) + " " : ""}<span>Photo: ${esc(p.credit)}. ${rights(p)}</span></figcaption></figure>`;
const gallery = a => `<div class="gallery${a.length === 1 ? " one" : ""}">${a.map(photoFig).join("")}</div>`;

if (page === "stories") $("#list").innerHTML = WWH.st.map(s => `<li class="withphoto">${s.photo ? photoImg(s.photo, "") : "<span></span>"}<div><span class="date">${esc(era(s.era).name)}</span><h3><a href="${stUrl(s)}">${esc(s.title)}</a></h3><p>${esc(s.intro)}</p></div></li>`).join("");

if (page === "story") {
  const s = WWH.st.find(x => x.id === q.get("id"));
  if (!s) missing("backstory"); else {
    document.title = s.title + " | World War History Index";
    const hs = s.body.filter(x => x.h), hid = x => "s" + (hs.indexOf(x) + 1);
    main.innerHTML = `<div class="band field"><div class="wrap${s.photo ? " hero" : ""}"><div><p class="ui"><a href="backstories.html">Backstories</a></p><h1>${esc(s.title)}</h1><p class="lead">${esc(s.intro)}</p></div>${s.photo ? photoFig(s.photo) : ""}</div></div>
    <div class="band"><div class="wrap art"><div>${hs.length > 7 ? `<nav class="toc" aria-label="In this account"><h2>In this account</h2><ol>${hs.map(x => `<li><a href="#${hid(x)}">${esc(x.h)}</a></li>`).join("")}</ol></nav>` : ""}${s.body.map(x => typeof x === "string" ? `<p>${rich(x)}</p>` : x.h ? `<h2 id="${hid(x)}" style="margin-top:28px">${esc(x.h)}</h2>` : x.list ? `<ul class="pts">${x.list.map(i => `<li>${rich(i)}</li>`).join("")}</ul>` : x.gallery ? gallery(x.gallery) : x.events ? evList(x.events) : x.table ? `<div class="scroll"><table class="stack"><thead><tr>${x.table[0].map(c => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${x.table.slice(1).map(r => `<tr>${r.map((c, i) => `<td data-l="${esc(x.table[0][i])}">${rich(c, true)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "").join("")}
    ${s.uncertain ? `<section class="doubt"><h2>Uncertain or disputed</h2><p>${rich(s.uncertain)}</p></section>` : ""}${s.note ? `<section class="doubt"><h2>Still to be sourced</h2><p>${rich(s.note)}</p></section>` : ""}</div><aside><h2>Sources</h2>${srcList(s.sources)}</aside></div></div>`;
    if (/^#s\d+$/.test(location.hash)) $(location.hash)?.scrollIntoView();
  }
}

const flagsOf = p => (p.flags || []).map(k => WWH.flags[k]).filter(Boolean);
const flagImg = (f, alt) => `<img src="assets/flags/${f.file}.svg" alt="${esc(alt)}" title="${esc(f.name)}">`;

if (page === "people") {
  const plain = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, ""), g = {};
  [...WWH.pe].sort((a, b) => a.sort.localeCompare(b.sort, "en")).forEach(p => (g[plain(p.sort)[0].toUpperCase()] ??= []).push(p));
  $("#az").innerHTML = Object.keys(g).map(k => `<a class="ui" href="#l-${k}">${k}</a>`).join("");
  $("#list").innerHTML = Object.entries(g).map(([k, a]) => `<section class="letter people" id="l-${k}"><h2>${k}</h2><ul>${a.map(p => `<li><span class="face">${p.photo ? `<a href="${peUrl(p)}">${photoImg(p.photo, p.name)}</a>` : ""}</span><span class="flags">${flagsOf(p).map(f => flagImg(f, "Flag: " + f.name)).join("")}</span><span><a href="${peUrl(p)}">${esc(p.sort)}</a><small>${esc(p.role)}</small></span><span class="ui meta">${p.died ? `${parts(p.born)[0]} to ${parts(p.died)[0]}` : `born ${parts(p.born)[0]}`}</span></li>`).join("")}</ul></section>`).join("");
}

if (page === "person") {
  const p = WWH.pe.find(x => x.id === q.get("id"));
  if (!p) missing("biography"); else {
    document.title = p.name + " | World War History Index";
    linked.add(p.id);
    const evs = WWH.ev.filter(e => mentions(p, evTexts(e))), sts = WWH.st.filter(s => mentions(p, stTexts(s)));
    const wiki = { title: p.name, publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/" + encodeURI(p.wiki) };
    const life = (d, at) => esc(fmt(d) + (at ? ", " + at : ""));
    main.innerHTML = `<div class="band field"><div class="wrap${p.photo ? " hero face" : ""}"><div><p class="ui"><a href="biographies.html">Biographies</a></p><h1>${esc(p.name)}</h1><p class="lead">${esc(p.role)}</p></div>${p.photo ? photoFig({ alt: "Portrait of " + p.name, ...p.photo }) : ""}</div></div>
    <div class="band"><div class="wrap art"><div>
      <dl class="life"><div><dt>Born</dt><dd>${life(p.born, p.bornAt)}</dd></div>${p.died ? `<div><dt>Died</dt><dd>${life(p.died, p.diedAt)}</dd></div>` : ""}</dl>
      ${flagsOf(p).length ? `<ul class="flagrow ui">${flagsOf(p).map(f => `<li>${flagImg(f, "")}<span>${esc(f.name)}</span></li>`).join("")}</ul>` : ""}${p.flagNote ? `<p class="meta">${esc(p.flagNote)}</p>` : ""}
      ${p.bio.map(x => `<p>${rich(x)}</p>`).join("")}${p.photos ? gallery(p.photos) : ""}
      ${p.uncertain ? `<section class="doubt"><h2>Uncertain or disputed</h2><p>${rich(p.uncertain)}</p></section>` : ""}
      ${evs.length ? `<section><h2 style="margin-top:28px">Events that mention this person</h2>${evList(evs.map(e => e.id))}</section>` : ""}</div>
      <aside>${sts.length ? `<section><h2>In the backstories</h2><ul class="src">${sts.map(s => `<li><a href="${stUrl(s)}">${esc(s.title)}</a></li>`).join("")}</ul></section>` : ""}
      <section><h2>Sources</h2>${srcList([...(WWH.src[(p.sources || []).find(k => WWH.src[k]?.url === wiki.url)] || !p.wiki ? [] : [wiki]), ...(p.sources || [])])}</section></aside></div></div>`;
  }
}

if (page === "about") {
  const c = k => WWH.ev.filter(e => check(e) === k).length;
  $("#counts").innerHTML = Object.entries(WWH.checks).map(([k, v]) => `<li><a href="timeline.html?check=${k}">${v}</a>: ${c(k)} events</li>`).join("");
  $("#allsrc").innerHTML = srcList(Object.keys(WWH.src).sort((a, b) => WWH.src[a].title.localeCompare(WWH.src[b].title))).replace('class="src"', 'class="src two"');
}

/* The log of additions, from data/log.js. */
const kinds = [["events", "event", WWH.ev, evUrl, e => e.title], ["stories", "backstory", WWH.st, stUrl, s => s.title], ["people", "person", WWH.pe, peUrl, p => p.name]];
const plural = { event: "events", backstory: "backstories", person: "biographies" }, single = { event: "event", backstory: "backstory", person: "biography" };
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
  $("#list").innerHTML = (gaps ? `<section class="doubt"><h2>Not logged yet</h2>${gaps}</section>` : "") + h + "</section>";
}

/* "Added" and "Last revised" dates beside each event, backstory and biography. */
const kind = kinds.find(k => k[1] === ({ event: "event", story: "backstory", person: "person" })[page]);
if (kind) {
  const id = q.get("id"), when = set => log.filter(x => x[set]?.[kind[0]]?.includes(id)), add = when("added").at(-1), rev = when("changed")[0];
  if (add) $("main aside")?.insertAdjacentHTML("beforeend", `<section><h2>In this index</h2><p class="meta">Added ${stamp(add.at)}${rev ? `<br>Last revised ${stamp(rev.at)}` : ""}<br><a href="log.html">See the log</a></p></section>`);
}
}
