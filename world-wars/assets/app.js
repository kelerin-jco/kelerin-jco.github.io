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
const evLink = e => `<a href="${evUrl(e)}">${esc(e.title)}</a>`;
const evList = ids => { const l = (ids || []).map(i => byId[i]).filter(Boolean); return l.length ? `<ul class="evl">${l.map(e => `<li><span class="date">${range(e)}</span><span>${evLink(e)}</span></li>`).join("")}</ul>` : ""; };
const srcList = a => `<ul class="src">${(a || []).map(s => typeof s === "string" ? WWH.src[s] || { title: s } : s).map(s => {
  const ok = /^https?:\/\//.test(s.url || ""); return `<li>${ok ? `<a href="${esc(s.url)}" rel="noopener">${esc(s.title)}</a>` : esc(s.title)}<small>${esc(s.publisher)}</small></li>`; }).join("") || "<li>No source listed yet.</li>"}</ul>`;
const check = e => WWH.checks[e.check] ? e.check : "open";
const tag = e => `<span class="ui tag ${check(e) === "checked" ? "" : "no"}">${WWH.checks[check(e)]}</span>`;
const missing = what => { main.innerHTML = `<div class="band"><div class="wrap"><h1>That ${what} was not found</h1><p>It may have been renamed. Try the <a href="timeline.html">timeline</a> or the <a href="events.html">index of events</a>.</p></div></div>`; };

const nav = [["timeline.html", "Timeline", "timeline"], ["events.html", "Index", "events"], ["backstories.html", "Backstories", "stories"], ["add.html", "Add an event", "add"], ["about.html", "About", "about"]];
$("header.top").innerHTML = `<div class="wrap"><a class="brand" href="index.html">World War History Index</a><nav aria-label="Main">${nav.map(n => `<a href="${n[0]}"${(document.body.dataset.nav || page) === n[2] ? ' aria-current="page"' : ""}>${n[1]}</a>`).join("")}</nav></div>`;
$("footer").innerHTML = `<div class="wrap"><p>${WWH.ev.length} events and ${WWH.st.length} backstories so far. Every event shows its sources and how far it has been checked. <a href="about.html">How this index works</a></p></div>`;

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

if (page === "event") {
  const e = byId[q.get("id")];
  if (!e) missing("event"); else {
    document.title = e.title + " | World War History Index";
    const i = WWH.ev.indexOf(e), a = WWH.ev[i - 1], b = WWH.ev[i + 1], sec = (t, x) => x ? `<section><h2>${t}</h2><p>${esc(x)}</p></section>` : "";
    const inSt = WWH.st.filter(s => s.body.some(x => x.events?.includes(e.id)));
    main.innerHTML = `<div class="band field"><div class="wrap"><p class="ui"><a href="timeline.html?era=${esc(e.era)}">${esc(era(e.era).name)}</a></p><h1>${esc(e.title)}</h1><p class="ui lead"><b>${range(e)}</b>${e.place ? ", " + esc(e.place) : ""}</p></div></div>
    <div class="band"><div class="wrap"><div class="art"><div>
      <p class="lead">${esc(e.summary)}</p>${sec("Why it happened", e.why)}${sec("What came of it", e.result)}${(e.more || []).map(p => p.h ? `<h2 style="margin-top:28px">${esc(p.h)}</h2>` : `<p>${esc(p)}</p>`).join("")}
      ${e.uncertain ? `<section class="doubt"><h2>Uncertain or disputed</h2><p>${esc(e.uncertain)}</p></section>` : ""}
      ${(e.related || []).length ? `<section><h2>Connected events</h2>${evList(e.related)}</section>` : ""}</div>
      <aside><section><h2>Sources</h2>${srcList(e.sources)}<p style="margin-top:12px">${tag(e)}</p></section>
      ${inSt.length ? `<section><h2>In the backstories</h2><ul class="src">${inSt.map(s => `<li><a href="${stUrl(s)}">${esc(s.title)}</a></li>`).join("")}</ul></section>` : ""}
      <section><h2>Topics</h2><p>${(e.topics || []).map(t => `<a href="timeline.html?topic=${encodeURIComponent(t)}">${esc(t)}</a>`).join(", ")}</p></section></aside></div>
      <div class="pn ui">${a ? `<a href="${evUrl(a)}">Before: ${esc(a.title)}</a>` : "<span></span>"}${b ? `<a href="${evUrl(b)}">Next: ${esc(b.title)}</a>` : ""}</div></div></div>`;
  }
}

if (page === "stories") $("#list").innerHTML = WWH.st.map(s => `<li><span class="date">${esc(era(s.era).name)}</span><h3><a href="${stUrl(s)}">${esc(s.title)}</a></h3><p>${esc(s.intro)}</p></li>`).join("");

if (page === "story") {
  const s = WWH.st.find(x => x.id === q.get("id"));
  if (!s) missing("backstory"); else {
    document.title = s.title + " | World War History Index";
    main.innerHTML = `<div class="band field"><div class="wrap"><p class="ui"><a href="backstories.html">Backstories</a></p><h1>${esc(s.title)}</h1><p class="lead">${esc(s.intro)}</p></div></div>
    <div class="band"><div class="wrap art"><div>${s.body.map(x => typeof x === "string" ? `<p>${esc(x)}</p>` : x.h ? `<h2 style="margin-top:28px">${esc(x.h)}</h2>` : x.events ? evList(x.events) : x.table ? `<div class="scroll"><table><thead><tr>${x.table[0].map(c => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${x.table.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "").join("")}
    ${s.note ? `<section class="doubt"><h2>Still to be sourced</h2><p>${esc(s.note)}</p></section>` : ""}</div><aside><h2>Sources</h2>${srcList(s.sources)}</aside></div></div>`;
  }
}

if (page === "about") {
  const c = k => WWH.ev.filter(e => check(e) === k).length;
  $("#counts").innerHTML = Object.entries(WWH.checks).map(([k, v]) => `<li><a href="timeline.html?check=${k}">${v}</a>: ${c(k)} events</li>`).join("");
  $("#allsrc").innerHTML = srcList(Object.keys(WWH.src).sort((a, b) => WWH.src[a].title.localeCompare(WWH.src[b].title))).replace('class="src"', 'class="src two"');
}

if (page === "add") {
  const files = { road: "events-1-road-to-war.js", ww1: "events-2-first-world-war.js", peace: "events-3-broken-peace.js", ww2: "events-4-second-world-war.js", trials: "events-5-nuremberg.js" };
  $("#f-era").innerHTML = WWH.eras.map(r => `<option value="${r.id}">${r.name} (${r.years})</option>`).join("");
  $("#f-topics").innerHTML = WWH.topics.map((t, i) => `<label><input type="checkbox" id="t${i}" value="${t}">${t}</label>`).join("");
  $("#f-check").innerHTML = Object.entries(WWH.checks).reverse().map(([k, v]) => `<option value="${k}">${v}</option>`).join("");
  const v = id => $("#f-" + id).value.trim();
  $("form").addEventListener("submit", ev => {
    ev.preventDefault();
    const err = [], valid = d => { const m = /^(\d{4})(?:-(\d\d)(?:-(\d\d))?)?$/.exec(d); if (!m) return false; const [y, mo = 1, da = 1] = m.slice(1).map(x => x && +x); const t = new Date(Date.UTC(y, mo - 1, da)); return t.getUTCMonth() === mo - 1 && t.getUTCDate() === da; };
    if (!v("title")) err.push("Add a title.");
    if (!valid(v("date"))) err.push("Write the start date as 1916, 1916-07 or 1916-07-01.");
    if (v("end") && !valid(v("end"))) err.push("Write the end date the same way, or leave it empty.");
    if (valid(v("end")) && valid(v("date")) && v("end") < v("date").slice(0, v("end").length)) err.push("The end date is before the start date.");
    if (!v("summary")) err.push("Add a short summary.");
    if (v("surl") && !/^https?:\/\//.test(v("surl"))) err.push("The source address should start with https://");
    $("#err").textContent = err.join(" "); if (err.length) { $("#out").hidden = true; $("#err").focus(); return; }
    let id = v("title").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/^the /, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "event", base = id, n = 2;
    while (byId[id]) id = base + "-" + n++;
    const o = { id, date: v("date"), end: v("end"), title: v("title"), era: v("era"), place: v("place"), topics: [...document.querySelectorAll("#f-topics :checked")].map(x => x.value), summary: v("summary"), why: v("why"), result: v("result"), sources: v("stitle") || v("surl") ? [{ title: v("stitle") || v("surl"), publisher: v("spub"), url: v("surl") }] : [], check: v("check"), uncertain: v("uncertain"), related: [] };
    const js = Object.entries(o).filter(([, x]) => x !== "").map(([k, x]) => `  ${k}: ${JSON.stringify(x)}`).join(",\n");
    $("#code").textContent = `,\n{\n${js}\n}`;
    $("#file").textContent = "world-wars/data/" + files[o.era]; $("#out").hidden = false; $("#out").scrollIntoView();
  });
  $("#copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("#code").textContent); $("#copied").textContent = "Copied"; }
    catch { getSelection().selectAllChildren($("#code")); $("#copied").textContent = "Selected. Press Ctrl+C or Cmd+C to copy."; }
  });
}
}
