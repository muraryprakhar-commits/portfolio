(() => {
"use strict";
const { $, $$, esc, RM, YT, thumb, MAIL, REEL, I, ROLES, ROLE_KEYS, COLLS, T, byId, SCRIPT, PAL, C, MOTIF } = window.PPD;
let uid = 0;
const NARROW = matchMedia("(max-width: 860px)");
function art(motif, k, mode) {
  const p = PAL[k % PAL.length], A = p[2], u = ++uid;
  let vb, tr, W = 300, H = 300, par = "xMidYMid slice";
  if (mode === "hero") { vb = "0 0 620 200"; W = 620; H = 200; tr = "translate(330 -18)"; par = "xMaxYMid slice"; }
  else if (mode === "detail") { vb = "0 0 640 360"; W = 640; H = 360; tr = "translate(320 30) scale(1.06)"; par = "xMaxYMin slice"; }
  else { vb = "0 20 300 169"; tr = "translate(134 0) scale(.62)"; }
  const body = (MOTIF[motif] || MOTIF.page)(A);
  return `<svg viewBox="${vb}" preserveAspectRatio="${par}" aria-hidden="true" focusable="false"><defs><linearGradient id="g${u}" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient><radialGradient id="r${u}" cx=".8" cy=".15" r=".75"><stop offset="0" stop-color="${A}" stop-opacity=".42"/><stop offset="1" stop-color="${A}" stop-opacity="0"/></radialGradient><pattern id="n${u}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(115)"><rect width="1" height="7" fill="rgba(255,255,255,.05)"/></pattern></defs><rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="url(#g${u})"/><rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="url(#r${u})"/><g transform="${tr}">${body}</g><rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="url(#n${u})"/></svg>`;
}
const maxOK = {};
function upgradeThumbs(root) {
  $$("img[data-yt]", root || document).forEach(img => {
    if (img.dataset.up) return; img.dataset.up = "1";
    const id = img.dataset.yt;
    if (maxOK[id] === true) { img.src = thumb(id, "maxresdefault"); return; }
    if (maxOK[id] === false) return;
    const probe = new Image();
    probe.onload = () => { maxOK[id] = probe.naturalWidth > 200; if (maxOK[id]) $$(`img[data-yt="${id}"]`).forEach(x => { x.src = probe.src; }); };
    probe.onerror = () => { maxOK[id] = false; };
    probe.src = thumb(id, "maxresdefault");
  });
}
const fontCls = f => "f-" + (f || "ui");
const ytImg = (id, cls, lazy) => `<img${cls ? ` class="${cls}"` : ""} src="${thumb(id)}" data-yt="${id}" alt=""${lazy ? ` loading="lazy" decoding="async"` : ""} onerror="this.remove()">`;
const PHONE = "(max-width: 560px) and (orientation: portrait)";
const pic = (small, img) => small ? `<picture><source media="${PHONE}" srcset="${small}">${img}</picture>` : img;
const keyImg = (t, mode, cls, lazy) => t.card ? pic(mode === "card" ? "" : (mode === "hero" && t.tall) || t.phone, `<img${cls ? ` class="${cls}"` : ""} src="${mode === "card" ? t.card : t.full}" alt=""${lazy ? ` loading="lazy"` : ""} decoding="async" onerror="this.remove()">`) : (t.img ? ytImg(t.img, cls, lazy) : "");
const visual = (t, mode) => `<span class="art">${art(t.motif, t.pal, mode)}</span>` + keyImg(t, mode, "art", 1);
const hrefOf = t => t.special === "trailer" ? "#/trailer" : `#/title/${t.id}`;

/* ---------- state ---------- */
const params = new URLSearchParams(location.search);
let role = ROLE_KEYS.includes(params.get("for")) ? params.get("for") : (sessionStorage.getItem("pp-role") || "");
const watch = new Set(JSON.parse(localStorage.getItem("pp-watch") || "[]").filter(id => byId[id]));
const saveWatch = () => localStorage.setItem("pp-watch", JSON.stringify([...watch]));

/* ---------- toast ---------- */
const toast = document.createElement("div");
toast.className = "toast"; toast.setAttribute("role", "status"); document.body.appendChild(toast);
let toastT = 0;
function say(msg) { toast.textContent = msg; toast.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("on"), 2200); }

/* ---------- nav ---------- */
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("solid", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
function setNav(key) { $$(".menu a").forEach(a => { if (a.dataset.nav === key) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); }); }

const whoBtn = $("#who-btn"), whoMenu = $("#who-menu");
function renderWho() {
  const r = ROLES[role] || ROLES.all;
  $("#who-nm").textContent = r.name;
  const av = $("#who-av"); av.className = `avatar sm av-${role || "all"}`; av.innerHTML = I.roles[role || "all"];
  $("#who-list").innerHTML = ROLE_KEYS.map(k => `<button class="wm-role" type="button" data-role="${k}" aria-current="${k === role}"><span class="avatar xs av-${k}" aria-hidden="true">${I.roles[k]}</span>${esc(ROLES[k].name)}</button>`).join("");
}
const toggleWho = open => { whoMenu.hidden = !open; whoBtn.setAttribute("aria-expanded", String(open)); };
whoBtn.addEventListener("click", e => { e.stopPropagation(); toggleWho(whoMenu.hidden); });
document.addEventListener("click", e => { if (!whoMenu.hidden && !e.target.closest(".who")) toggleWho(false); });
whoMenu.addEventListener("keydown", e => { if (e.key === "Escape") { toggleWho(false); whoBtn.focus(); } });

/* ---------- hero carousel ---------- */
const track = $("#car-track"), dotsEl = $("#car-dots"), car = $("#car");
let slides = [], ci = 0, timer = 0, hover = false;
function slideHTML(t, k) {
  const r = ROLES[role] || ROLES.all;
  const personal = role && role !== "all" && t.id === r.hero;
  const kicker = personal ? `Because you're hiring for <b>${esc(r.name)}</b>` : `<b>${esc(t.kind)}</b>${t.badge ? " · " + esc(t.badge[0]) : ""}`;
  const bg = `<span class="bg">${art(t.motif, t.pal, NARROW.matches ? "detail" : "hero")}</span>` + keyImg(t, "hero", "bg", k > 0);
  let btns;
  if (t.play) btns = `<a class="btn btn-play" href="#/watch/${t.id}/en">${I.play}Play</a><a class="btn btn-ghost" href="#/title/${t.id}">Details</a>`;
  else if (t.special === "trailer") btns = `<a class="btn btn-play" href="#/trailer">${I.play}Play trailer</a><a class="btn btn-ghost" href="${MAIL}">Email me</a>`;
  else btns = `<a class="btn btn-play" href="#/title/${t.id}">Details</a>`;
  return `<div class="slide${t.tall ? " tall" : ""}" role="group" aria-roledescription="slide" aria-label="${k + 1} of ${slides.length}: ${esc(t.title)}" data-href="${hrefOf(t)}"><div class="slide-in">${bg}<span class="shade"></span><div class="copy"><p class="kicker">${kicker}</p><h2 class="tl ${fontCls(t.font)}">${esc(t.title)}</h2><p class="tag">${esc(t.hook || t.logline)}</p><div class="btns">${btns}</div></div></div></div>`;
}
NARROW.addEventListener("change", () => renderHero());
function renderHero() {
  const r = ROLES[role] || ROLES.all;
  const ids = [...new Set(["pralavya", r.hero, "btd", "trailer", "neverbored", "series"])];
  slides = ids.map(id => byId[id]).filter(Boolean);
  track.innerHTML = slides.map(slideHTML).join("");
  dotsEl.innerHTML = slides.map((t, k) => `<button type="button" aria-label="Show slide ${k + 1}: ${esc(t.title)}"></button>`).join("");
  upgradeThumbs(track);
  go(0);
}
function go(i) {
  const n = slides.length; if (!n) return;
  ci = (i + n) % n;
  track.style.transform = `translateX(-${ci * 100}%)`;
  $$(".slide", track).forEach((s, k) => { s.inert = k !== ci; s.setAttribute("aria-hidden", String(k !== ci)); });
  $$("button", dotsEl).forEach((d, k) => d.setAttribute("aria-current", String(k === ci)));
  arm();
}
function arm() {
  clearTimeout(timer);
  if (RM || hover || document.hidden || $("dialog[open]")) return;
  timer = setTimeout(() => go(ci + 1), 8000);
}
$(".car-arrow.prev").addEventListener("click", () => go(ci - 1));
$(".car-arrow.next").addEventListener("click", () => go(ci + 1));
dotsEl.addEventListener("click", e => { const b = e.target.closest("button"); if (b) go($$("button", dotsEl).indexOf(b)); });
car.addEventListener("mouseenter", () => { hover = true; arm(); });
car.addEventListener("mouseleave", () => { hover = false; arm(); });
car.addEventListener("focusin", () => { hover = true; arm(); });
car.addEventListener("focusout", () => { hover = false; arm(); });
document.addEventListener("visibilitychange", arm);
track.addEventListener("click", e => {
  if (e.target.closest("a,button")) return;
  const s = e.target.closest(".slide"); if (s && s.dataset.href) location.hash = s.dataset.href;
});
let sx = null;
track.addEventListener("pointerdown", e => { sx = e.clientX; }, { passive: true });
track.addEventListener("pointerup", e => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) go(ci + (dx < 0 ? 1 : -1)); }, { passive: true });

/* ---------- brand tiles ---------- */
function renderTiles() {
  $("#viewers").innerHTML = Object.entries(COLLS).map(([k, c]) => `<a class="vt" href="#/collection/${k}" style="--vbg:${c.vbg};--vglow:${c.glow}" aria-label="${esc(c.name)}: ${esc(c.sub)}"><span class="wm"><b>${esc(c.name)}</b><small>${esc(c.sub)}</small></span></a>`).join("");
}

/* ---------- tabs ---------- */
function tabsHTML(prefix, list) {
  return `<div class="tabs" role="tablist">${list.map((x, k) => `<button class="tab" type="button" role="tab" id="${prefix}-t${k}" aria-controls="${prefix}-p${k}" aria-selected="${k === 0}" tabindex="${k === 0 ? 0 : -1}">${esc(x[0])}</button>`).join("")}</div>` +
    list.map((x, k) => `<div class="panel" role="tabpanel" id="${prefix}-p${k}" aria-labelledby="${prefix}-t${k}"${k ? " hidden" : ""} tabindex="0">${x[1]}</div>`).join("");
}
function wireTabs(root) {
  const tabs = $$("[role=tab]", root);
  const sel = t => tabs.forEach(x => { const on = x === t; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute("aria-controls")); if (p) p.hidden = !on; });
  tabs.forEach((t, k) => {
    t.addEventListener("click", () => sel(t));
    t.addEventListener("keydown", e => {
      let n = null;
      if (e.key === "ArrowRight") n = tabs[(k + 1) % tabs.length];
      if (e.key === "ArrowLeft") n = tabs[(k - 1 + tabs.length) % tabs.length];
      if (n) { e.preventDefault(); sel(n); n.focus(); }
    });
  });
}

/* ---------- the briefing (one per role) ---------- */
const chip = id => { const t = byId[id]; return t ? `<a class="chip" href="${hrefOf(t)}">${esc(t.title)}</a>` : ""; };
function renderBrief() {
  const el = $("#brief"), r = ROLES[role] || ROLES.all;
  if (!role || role === "all") {
    el.style.setProperty("--accent", r.accent);
    el.innerHTML = `<div class="b-head"><span class="avatar av-all" aria-hidden="true">${I.roles.all}</span><div class="b-txt"><h2 id="brief-h">${esc(r.head)}</h2><p>${esc(r.sub)}</p></div></div>
      <div class="panel"><div class="allroles">${["ip", "strategy", "partnerships"].map(k => `<div class="rcard"><span class="avatar av-${k}" aria-hidden="true">${I.roles[k]}</span><h3>${esc(ROLES[k].name)}</h3><p>${esc(ROLES[k].head)}</p><button class="btn btn-ghost btn-sm" type="button" data-role="${k}">Switch to this view</button></div>`).join("")}</div></div>`;
    return;
  }
  el.style.setProperty("--accent", r.accent);
  const practice = `<ol class="steps">${r.practice.map(p => `<li><b>${esc(p[0])}</b><span>${esc(p[1])}</span></li>`).join("")}</ol>`;
  const rules = `<div class="rules">${r.rules.map(x => `<div class="rule"><h3>${esc(x.h)}</h3><p>${esc(x.p)}</p><div class="proof">${x.proof.map(chip).join("")}</div></div>`).join("")}</div>`;
  const fit = `<table class="fit"><thead><tr><th scope="col">What the role needs</th><th scope="col">What I bring</th><th scope="col">Honest gap</th></tr></thead><tbody>${r.fit.map(f => `<tr><td data-h="What the role needs">${esc(f[0])}</td><td data-h="What I bring">${esc(f[1])}</td><td class="gap" data-h="Honest gap">${esc(f[2])}</td></tr>`).join("")}</tbody></table><p class="note">The gaps are listed on purpose. Each one is something I am working on, not something I would hide in an interview.</p>`;
  const days = `<div class="days">${r.days.map(d => `<div class="day"><p class="d">${esc(d[0])}</p><p>${esc(d[1])}</p></div>`).join("")}</div><p class="note">A first draft from the outside. I would rewrite it after week one, once I had seen the real data.</p>`;
  el.innerHTML = `<div class="b-head"><span class="avatar av-${role}" aria-hidden="true">${I.roles[role]}</span><div class="b-txt"><p class="kicker">Your briefing</p><h2 id="brief-h">${esc(r.head)}</h2><p>${esc(r.sub)}</p></div><button class="btn btn-ghost btn-sm" type="button" data-role="all">See all three roles</button></div>` +
    tabsHTML("bt", [["How the job works", practice], ["My house rules", rules], ["Fit, honestly", fit], ["First 90 days", days]]);
  wireTabs(el);
}

/* ---------- rows ---------- */
const cardHTML = t => `<a class="card" href="${hrefOf(t)}" aria-label="${esc(t.title)}, ${esc(t.kind)}">${visual(t, "card")}<span class="fade"></span>${t.badge ? `<span class="badge ${t.badge[1] || ""}">${esc(t.badge[0])}</span>` : ""}${t.play || t.special === "trailer" || t.ext ? `<span class="playmark" aria-hidden="true">${I.play}</span>` : ""}<span class="ct"><span class="k">${esc(t.kind)}</span><span class="tl ${fontCls(t.font)}">${esc(t.title)}</span></span></a>`;
const inColl = k => T.filter(t => t.coll && t.coll.includes(k));
function rowHTML(title, list, more) {
  return `<section class="row" aria-label="${esc(title)}"><div class="row-h"><h2>${esc(title)}</h2>${more ? `<a href="${more}">View all</a>` : ""}</div><div class="rail-wrap"><button class="r-arrow l" type="button" aria-label="Scroll ${esc(title)} left">${I.l}</button><div class="rail">${list.map(cardHTML).join("")}</div><button class="r-arrow r" type="button" aria-label="Scroll ${esc(title)} right">${I.r}</button></div></section>`;
}
function renderRows() {
  const r = ROLES[role] || ROLES.all;
  const out = r.rows.map(k => {
    if (k === "hiring") return rowHTML(role && role !== "all" ? `Because you're hiring for ${r.name}` : "Top picks", r.rank.map(id => byId[id]).filter(Boolean));
    const c = COLLS[k]; return rowHTML(c.name, inColl(k), `#/collection/${k}`);
  });
  $("#rows").innerHTML = out.join("");
  wireRails($("#rows"));
  upgradeThumbs($("#rows"));
}
function wireRails(root) {
  $$(".rail-wrap", root).forEach(w => {
    const rail = $(".rail", w), L = $(".r-arrow.l", w), R = $(".r-arrow.r", w);
    const upd = () => { L.disabled = rail.scrollLeft < 8; R.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8; };
    L.addEventListener("click", () => rail.scrollBy({ left: -rail.clientWidth * .9, behavior: RM ? "auto" : "smooth" }));
    R.addEventListener("click", () => rail.scrollBy({ left: rail.clientWidth * .9, behavior: RM ? "auto" : "smooth" }));
    rail.addEventListener("scroll", upd, { passive: true }); upd();
  });
}

/* ---------- role switching ---------- */
function setRole(k, quiet) {
  if (!ROLE_KEYS.includes(k)) return;
  role = k; sessionStorage.setItem("pp-role", k);
  const u = new URL(location.href); u.searchParams.set("for", k); history.replaceState(null, "", u.pathname + u.search + u.hash);
  renderWho(); renderHero(); renderBrief(); renderRows();
  if (detail.open && detail.dataset.kind === "title") renderDetail(detail.dataset.id);
  if (!quiet) say(k === "all" ? "Showing everything" : `Now showing the ${ROLES[k].name} view`);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-role]"); if (!b) return;
  e.preventDefault(); toggleWho(false);
  if (gate.open) { gate.close(); syncLock(); }
  setRole(b.dataset.role, false);
});

/* ---------- dialogs and routing ---------- */
const gate = $("#gate"), detail = $("#detail"), player = $("#player"), trailer = $("#trailer");
function syncLock() { document.documentElement.classList.toggle("lock", !!$("dialog[open]")); arm(); }
function openDlg(d) { if (!d.open) d.showModal(); syncLock(); }
function closeDlg(d) { if (d.open) d.close(); if (d === player) $("#p-frame").innerHTML = ""; if (d === trailer) trStop(); syncLock(); }

const stack = [location.hash || "#/"];
function goBack() { if (stack.length > 1) history.back(); else location.hash = "#/"; }
[detail, player, trailer].forEach(d => d.addEventListener("cancel", e => { e.preventDefault(); goBack(); }));
document.addEventListener("click", e => { if (e.target.closest("[data-close]")) { e.preventDefault(); goBack(); } });
gate.addEventListener("cancel", e => { e.preventDefault(); gate.close(); syncLock(); setRole("all", true); });

function topBar() { return `<div class="d-top"><button class="back" type="button" data-close aria-label="Back">${I.back}</button><a class="logo" href="#/" aria-label="prakhar+ home"><span>prakhar</span><i aria-hidden="true">+</i></a></div>`; }

function whyHTML(t) {
  const lab = k => ROLES[k].name;
  const keys = ["ip", "strategy", "partnerships"].filter(k => t.angle && t.angle[k]);
  if (!keys.length) return "";
  if (!role || role === "all") {
    return `<div class="why"><h4>Why it matters, by role</h4><div class="other" style="border:0;margin:0;padding:0">${keys.map(k => `<p><b>${esc(lab(k))}</b>${esc(t.angle[k])}</p>`).join("")}</div></div>`;
  }
  const mine = t.angle[role];
  const others = keys.filter(k => k !== role);
  return `<div class="why"><h4>Why it matters for ${esc(lab(role))}</h4><p>${esc(mine || "Not the strongest proof for this role, but here is how it reads through the other lenses.")}</p>${others.length ? `<div class="other">${others.map(k => `<p><b>${esc(lab(k))}</b>${esc(t.angle[k])}</p>`).join("")}</div>` : ""}</div>`;
}
function suggestFor(t) {
  const set = new Set(t.coll || []);
  return T.filter(x => x.id !== t.id && x.special !== "trailer" && (x.coll || []).some(c => set.has(c))).slice(0, 8);
}
function epsHTML(t) {
  return `<div class="season-pick" role="group" aria-label="Season">${t.eps.map((s, k) => `<button type="button" data-season="${k}" aria-pressed="${k === 0}">${esc(s[0].split(":")[0])}</button>`).join("")}</div>` +
    t.eps.map((s, k) => `<div class="eps" data-s="${k}"${k ? " hidden" : ""}><p class="kicker">${esc(s[0])}</p>${s[1].map((e, j) => `<div class="ep"><div class="ep-art">${art(e.m, k * 3 + j, "card")}<span>E${j + 1}</span></div><div><h3>${esc(e.t)}</h3><p class="when">${esc(e.w)}</p><p>${esc(e.p)}</p>${e.to ? `<a class="chip" href="#/title/${e.to}">Open ${esc(byId[e.to].title)}</a>` : ""}${e.cta ? `<a class="chip" href="${MAIL}">${I.mail} Cast me</a>` : ""}</div></div>`).join("")}</div>`).join("");
}
function extrasHTML(t) {
  const n = (t.stills || []).length;
  const stills = n ? `<div><h4>Stills</h4><div class="stills">${t.stills.map((src, k) => `<button class="shot" type="button" data-lb="${src}" data-alt="Still ${k + 1} of ${n} from ${esc(t.title)}" aria-label="Open still ${k + 1} of ${n}"><img src="${src}" alt="Still ${k + 1} of ${n} from ${esc(t.title)}" loading="lazy" decoding="async"></button>`).join("")}</div></div>` : "";
  const poster = t.poster ? `<div class="poster-col"><h4>Poster</h4><button class="shot" type="button" data-lb="${t.poster}" data-alt="${esc(t.title)} poster" aria-label="Open the poster"><img src="${t.poster}" alt="${esc(t.title)} poster" loading="lazy" decoding="async"></button></div>` : "";
  return `<div class="extras">${poster}${stills}</div>${t.stillsNote ? `<p class="x-note">${esc(t.stillsNote)}</p>` : ""}`;
}
function renderDetail(id) {
  const t = byId[id]; if (!t) return false;
  detail.dataset.kind = "title"; detail.dataset.id = id;
  const bg = `<span>${art(t.motif, t.pal, "detail")}</span>` + keyImg(t, "full");
  const inList = watch.has(t.id);
  let btns = "";
  if (t.play) btns += `<a class="btn btn-play" href="#/watch/${t.id}/en">${I.play}Play</a><a class="btn btn-ghost" href="#/watch/${t.id}/hi">Hindi version</a>`;
  else if (t.ext) btns += `<a class="btn btn-play" href="${t.ext.h}" target="_blank" rel="noopener">${I.play}${esc(t.ext.l)}</a>`;
  else if (t.links && t.links[0]) btns += `<a class="btn btn-play" href="${t.links[0].h}" target="_blank" rel="noopener">${esc(t.links[0].l)}${I.ext}</a>`;
  else if (t.eps && !t.soon) btns += `<a class="btn btn-play" href="#/trailer">${I.play}Play trailer</a>`;
  btns += `<button class="circle${inList ? " on" : ""}" type="button" data-watch="${t.id}" aria-pressed="${inList}" aria-label="${inList ? "Remove from" : "Add to"} watchlist">${inList ? I.check : I.plus}</button><button class="circle" type="button" data-share="${t.id}" aria-label="Copy a link to this title">${I.share}</button>`;
  const meta = `<p class="meta">${t.meta.map((m, k) => (k ? `<span class="dot" aria-hidden="true">•</span>` : "") + `<span>${esc(m)}</span>`).join("")}</p>`;
  const laurels = t.laurels ? `<div class="laurels">${t.laurels.map(l => `<span class="laurel">${I.laurel}${esc(l)}</span>`).join("")}</div>` : "";
  const labels = { problem: "The problem", did: "What I did", trade: "The trade-off", result: "The result" };
  const facts = t.facts ? `<div class="facts">${Object.keys(labels).filter(k => t.facts[k]).map(k => `<div class="fact"><h4>${labels[k]}</h4><p>${esc(t.facts[k])}</p></div>`).join("")}</div>` : "";
  const overview = `<div class="cols"><div class="side">${t.desc ? `<p class="logline" style="font-size:17px">${esc(t.desc)}</p>` : ""}${facts}</div><div class="side">${whyHTML(t)}${t.credit ? `<p class="credit">${esc(t.credit)}</p>` : ""}</div></div>`;
  const links = (t.links || []).map(l => `<a class="chip" href="${l.h}" target="_blank" rel="noopener">${esc(l.l)} ${I.ext}</a>`).join("") + (t.play ? `<a class="chip" href="https://youtu.be/${t.play.en}" target="_blank" rel="noopener">English on YouTube ${I.ext}</a><a class="chip" href="https://youtu.be/${t.play.hi}" target="_blank" rel="noopener">Hindi on YouTube ${I.ext}</a>` : "") + (t.ext ? `<a class="chip" href="${t.ext.h}" target="_blank" rel="noopener">${esc(t.ext.l)} ${I.ext}</a>` : "");
  const details = `<div class="cols"><div class="side">${t.credit ? `<div><h4>Credits</h4><p class="credit">${esc(t.credit)}</p></div>` : ""}${t.details ? `<div><h4>Details</h4><ul>${t.details.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>` : ""}${links ? `<div><h4>Links</h4><div class="links">${links}</div></div>` : ""}</div><div class="side"><div><h4>Collections</h4><div class="links">${(t.coll || []).map(c => `<a class="chip" href="#/collection/${c}">${esc(COLLS[c].name)}</a>`).join("")}</div></div></div></div>`;
  const sug = suggestFor(t);
  const suggested = sug.length ? `<div class="grid">${sug.map(cardHTML).join("")}</div>` : `<p class="empty">More coming soon.</p>`;
  const tabs = [];
  if (t.eps) tabs.push(["Episodes", epsHTML(t)]);
  if (t.facts || t.angle) tabs.push(["Overview", overview]);
  if (t.stills || t.poster) tabs.push(["Extras", extrasHTML(t)]);
  tabs.push(["Suggested", suggested]);
  if (t.credit || t.details || links || t.coll) tabs.push(["Details", details]);
  detail.innerHTML = topBar() + `<div class="d-hero"><div class="d-bg">${bg}</div><div class="d-copy"><p class="kicker">${esc(t.kind)}</p><h1 class="tl ${fontCls(t.font)}" id="d-title">${esc(t.title)}</h1>${meta}${laurels}<div class="btns">${btns}</div><p class="logline">${esc(t.logline)}</p></div></div><div class="d-body">${tabsHTML("dt", tabs)}</div>`;
  wireTabs(detail); upgradeThumbs(detail);
  $$("[data-season]", detail).forEach(b => b.addEventListener("click", () => {
    $$("[data-season]", detail).forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    $$(".eps", detail).forEach(p => { p.hidden = p.dataset.s !== b.dataset.season; });
  }));
  return true;
}
function openDetail(id) {
  if (!renderDetail(id)) { location.hash = "#/"; return; }
  closeDlg(player); closeDlg(trailer);
  openDlg(detail); detail.scrollTop = 0;
  setNav(id === "pralavya" ? "films" : "");
  const b = $(".back", detail); if (b) b.focus({ preventScroll: true });
}
function pageHTML(o) {
  return topBar() + `<div class="c-hero" style="--vbg:${o.vbg || "transparent"}"><p class="kicker">${esc(o.kicker || "")}</p><h1 id="d-title">${esc(o.h)}</h1>${o.p ? `<p>${esc(o.p)}</p>` : ""}${o.extra || ""}</div><div class="d-body"><div id="pg-res">${o.body || ""}</div></div>`;
}
function openCollection(k) {
  const c = COLLS[k]; if (!c) { location.hash = "#/"; return; }
  detail.dataset.kind = "coll"; detail.dataset.id = k;
  const switcher = c.role && c.role !== role ? `<div class="btns"><button class="btn btn-ghost btn-sm" type="button" data-role="${c.role}">Switch to the ${esc(ROLES[c.role].name)} view</button></div>` : "";
  detail.innerHTML = pageHTML({ kicker: "Collection", h: c.name, p: c.blurb, vbg: c.vbg, extra: switcher, body: `<div class="grid">${inColl(k).map(cardHTML).join("")}</div>` });
  upgradeThumbs(detail); closeDlg(player); closeDlg(trailer); openDlg(detail); detail.scrollTop = 0;
  setNav(k === "originals" ? "originals" : "");
  $(".back", detail).focus({ preventScroll: true });
}
function openSearch() {
  detail.dataset.kind = "search"; detail.dataset.id = "";
  detail.innerHTML = pageHTML({ kicker: "Search", h: "Find a title", extra: `<label class="search-in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="m15.5 15.5 5.5 5.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg><span class="sr">Search titles</span><input id="q" type="search" placeholder="Search by title, skill or topic: chess, AI, rights, data" autocomplete="off"></label>` });
  const q = $("#q", detail), res = $("#pg-res", detail);
  const run = () => {
    const s = q.value.trim().toLowerCase();
    const hits = !s ? T : T.filter(t => [t.title, t.kind, t.logline, t.tags, (t.meta || []).join(" ")].join(" ").toLowerCase().includes(s));
    res.innerHTML = hits.length ? `<div class="grid">${hits.map(cardHTML).join("")}</div>` : `<p class="empty">Nothing matches "${esc(q.value)}". Try chess, AI, rights, data or strike.</p>`;
    upgradeThumbs(res);
  };
  q.addEventListener("input", run); run();
  closeDlg(player); closeDlg(trailer); openDlg(detail); detail.scrollTop = 0; setNav("search");
  q.focus();
}
function openWatchlist() {
  detail.dataset.kind = "watch"; detail.dataset.id = "";
  const list = [...watch].map(id => byId[id]).filter(Boolean);
  detail.innerHTML = pageHTML({ kicker: "Saved on this device", h: "Your watchlist", p: list.length ? "Titles you saved with the + button." : "", body: list.length ? `<div class="grid">${list.map(cardHTML).join("")}</div>` : `<p class="empty">Nothing here yet. Press + on any title to save it for later.</p>` });
  upgradeThumbs(detail); closeDlg(player); closeDlg(trailer); openDlg(detail); detail.scrollTop = 0; setNav("watchlist");
  $(".back", detail).focus({ preventScroll: true });
}
document.addEventListener("click", e => {
  const w = e.target.closest("[data-watch]");
  if (w) {
    const id = w.dataset.watch, on = !watch.has(id);
    on ? watch.add(id) : watch.delete(id); saveWatch();
    w.classList.toggle("on", on); w.setAttribute("aria-pressed", String(on)); w.setAttribute("aria-label", (on ? "Remove from" : "Add to") + " watchlist"); w.innerHTML = on ? I.check : I.plus;
    say(on ? "Added to your watchlist" : "Removed from your watchlist");
    return;
  }
  const s = e.target.closest("[data-share]");
  if (s) {
    const u = new URL(location.href); u.searchParams.set("for", role || "all"); u.hash = `#/title/${s.dataset.share}`;
    const done = () => say("Link copied");
    if (navigator.clipboard) navigator.clipboard.writeText(u.href).then(done, () => say(u.href)); else say(u.href);
  }
});

/* ---------- player ---------- */
function openPlayer(id, lang) {
  const t = byId[id]; if (!t || !t.play) { location.hash = "#/"; return; }
  lang = t.play[lang] ? lang : "en";
  const vid = t.play[lang];
  $("#p-title").textContent = `${t.title} (${lang === "hi" ? "Hindi" : "English"})`;
  $("#p-lang").innerHTML = Object.keys(t.play).map(k => `<button type="button" data-lang="${k}" aria-pressed="${k === lang}">${k === "hi" ? "Hindi" : "English"}</button>`).join("");
  $("#p-ext").href = `https://youtu.be/${vid}`;
  $("#p-frame").innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="${esc(t.title)}, ${lang === "hi" ? "Hindi" : "English"} version" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  player.dataset.id = id;
  closeDlg(trailer); openDlg(player);
  $(".back", player).focus({ preventScroll: true });
}
$("#p-lang").addEventListener("click", e => {
  const b = e.target.closest("[data-lang]"); if (!b) return;
  const h = `#/watch/${player.dataset.id}/${b.dataset.lang}`;
  history.replaceState(null, "", location.pathname + location.search + h); stack[stack.length - 1] = h;
  openPlayer(player.dataset.id, b.dataset.lang);
});

/* ---------- lightbox for stills and posters ---------- */
const lb = $("#lightbox"), lbImg = $("#lb-img");
document.addEventListener("click", e => {
  const b = e.target.closest("[data-lb]"); if (!b) return;
  e.preventDefault(); lbImg.src = b.dataset.lb; lbImg.alt = b.dataset.alt || ""; lb.showModal();
});
lb.addEventListener("click", e => { if (e.target === lb || e.target.closest("[data-lb-close]")) lb.close(); });
lb.addEventListener("close", () => lbImg.removeAttribute("src"));

/* ---------- trailer: captions at 2.5 words a second ---------- */
const trCap = $("#tr-cap"), trSec = $("#tr-sec"), trBg = $("#tr-bg"), trProg = $("#tr-prog");
const cues = []; let trTotal = 0;
SCRIPT.forEach((s, si) => s.lines.forEach((l, li) => {
  const words = l.split(/\s+/).length, d = Math.max(2.2, words / 2.5) + .35;
  cues.push({ si, text: l, start: trTotal, dur: d }); trTotal += d; if (li === s.lines.length - 1) trTotal += .9;
}));
let trT = 0, trLast = 0, trRaf = 0, trPlaying = false, trCue = -1, trSi = -1;
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const TRBG = { img: "stills/pralavya-01.avif", chess: "stills/pralavya-04.avif", frames: "art/launch.avif", venn: "art/swa.avif", bars: "art/trustmrr.avif" };
function trBgFor(si) {
  const b = SCRIPT[si].bg, src = TRBG[b];
  return `<span>${b === "img" ? art("chess", 1, "detail") : art(b, si + 1, "detail")}</span>` + (src ? pic(src.startsWith("art/") ? src.replace(".avif", "-m.avif") : b === "img" ? "art/pralavya-m.avif" : "", `<img src="${src}" alt="" decoding="async" onerror="this.remove()">`) : "");
}
function trPaint() {
  let k = cues.findIndex(c => trT >= c.start && trT < c.start + c.dur);
  if (k === -1 && trT >= trTotal) k = cues.length - 1;
  if (k !== -1 && k !== trCue) {
    trCue = k; const c = cues[k];
    trCap.classList.add("out");
    setTimeout(() => { trCap.textContent = c.text; trCap.classList.remove("out"); }, RM ? 0 : 180);
    if (c.si !== trSi) { trSi = c.si; trSec.textContent = `${String(c.si + 1).padStart(2, "0")} · ${SCRIPT[c.si].sec}`; trBg.style.opacity = 0; setTimeout(() => { trBg.innerHTML = trBgFor(c.si); upgradeThumbs(trBg); trBg.style.opacity = ""; }, RM ? 0 : 450); }
  }
  trProg.style.width = Math.min(100, trT / trTotal * 100) + "%";
}
function trTick(now) {
  if (!trPlaying) return;
  trT += (now - trLast) / 1000; trLast = now;
  if (trT >= trTotal) { trT = trTotal; trPaint(); trEnd(); return; }
  trPaint(); trRaf = requestAnimationFrame(trTick);
}
function trPlay() { if (trT >= trTotal) trRestart(); trPlaying = true; trLast = performance.now(); trailer.classList.remove("paused"); $("#tr-toggle").setAttribute("aria-label", "Pause"); cancelAnimationFrame(trRaf); trRaf = requestAnimationFrame(trTick); }
function trPause() { trPlaying = false; cancelAnimationFrame(trRaf); trailer.classList.add("paused"); $("#tr-toggle").setAttribute("aria-label", "Play"); }
function trRestart() { trT = 0; trCue = -1; trSi = -1; trPaint(); }
function trEnd() { trPause(); trCap.innerHTML = `Let's make something worth watching.<span class="tr-end"><a class="btn btn-play btn-sm" href="${MAIL}">${I.mail} Email Prakhar</a><a class="btn btn-ghost btn-sm" href="#/">Browse the work</a></span>`; }
function trStop() { trPause(); trailer.classList.remove("script"); }
$("#tr-toggle").addEventListener("click", () => (trPlaying ? trPause() : trPlay()));
$("#tr-restart").addEventListener("click", () => { trRestart(); trPlay(); });
$("#tr-scr").addEventListener("click", () => {
  const on = !trailer.classList.contains("script");
  trailer.classList.toggle("script", on);
  $("#tr-scr").textContent = on ? "Back to the trailer" : "Read the script";
  if (on) { trPause(); $("#tr-script").focus(); }
});
function renderScript() {
  const words = SCRIPT.reduce((n, s) => n + s.lines.join(" ").split(/\s+/).length, 0);
  let i = 0;
  $("#tr-script").innerHTML = `<h3>Shooting script</h3><p class="sub">${words} words, about ${mmss(trTotal)} at 2.5 words a second with breathing room. Visual notes are for the shoot. Facts are taken from my emails, resume and festival record.</p><div class="btns" style="margin-bottom:12px"><button class="btn btn-ghost btn-sm" type="button" id="tr-copy">Copy the script</button></div>` +
    SCRIPT.map((s, si) => { const a = cues[i].start; i += s.lines.length; const b = cues[i - 1].start + cues[i - 1].dur; return `<div class="sc"><p class="t">${String(si + 1).padStart(2, "0")} ${esc(s.sec)}<span>${mmss(a)} to ${mmss(b)}</span></p><div><p class="v">${esc(s.vis)}</p>${s.lines.map(l => `<p class="l">${esc(l)}</p>`).join("")}</div></div>`; }).join("");
  $("#tr-copy").addEventListener("click", () => {
    const txt = SCRIPT.map((s, si) => `${si + 1}. ${s.sec.toUpperCase()}\n[${s.vis}]\n${s.lines.join(" ")}`).join("\n\n");
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => say("Script copied"), () => say("Copy failed"));
  });
}
function openTrailer() {
  closeDlg(player);
  trailer.classList.remove("script"); $("#tr-scr").textContent = "Read the script";
  openDlg(trailer); trRestart(); trPlay();
  $(".back", trailer).focus({ preventScroll: true });
}

/* ---------- router ---------- */
function route() {
  const h = location.hash || "#/";
  if (stack.length > 1 && stack[stack.length - 2] === h) stack.pop(); else if (stack[stack.length - 1] !== h) stack.push(h);
  if (stack.length > 50) stack.splice(1, stack.length - 50);
  const [a, b, c] = h.replace(/^#\/?/, "").split("/");
  switch (a) {
    case "title": openDetail(b); break;
    case "watch": openPlayer(b, c); break;
    case "trailer": openTrailer(); break;
    case "collection": openCollection(b); break;
    case "search": openSearch(); break;
    case "watchlist": openWatchlist(); break;
    case "brief":
      closeDlg(player); closeDlg(trailer); closeDlg(detail); setNav("brief");
      requestAnimationFrame(() => $("#brief").scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" }));
      break;
    default:
      closeDlg(player); closeDlg(trailer); closeDlg(detail); setNav("home");
  }
}
addEventListener("hashchange", route);

/* ---------- gate ---------- */
$("#profiles").innerHTML = ROLE_KEYS.map(k => `<button class="pf" type="button" data-role="${k}"><span class="avatar av-${k}" aria-hidden="true">${I.roles[k]}</span><span class="nm">${esc(ROLES[k].name)}</span><span class="ds">${esc(ROLES[k].desc)}</span></button>`).join("");

/* ---------- boot ---------- */
renderTiles(); renderScript();
const first = !role;
if (!role) role = "all";
renderWho(); renderHero(); renderBrief(); renderRows();
route();
if (first && (!location.hash || location.hash === "#/")) { gate.showModal(); syncLock(); const p = $(".pf", gate); if (p) p.focus(); }
})();
