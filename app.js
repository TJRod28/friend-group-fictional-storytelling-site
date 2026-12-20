/* CANON — application logic */
(function(){
"use strict";

/* ---------- storage (safe) ---------- */
const store = {
  get(k, d){ try{ const v = localStorage.getItem("canon_"+k); return v===null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem("canon_"+k, JSON.stringify(v)); }catch(e){} }
};
const state = {
  name: store.get("name", null),
  omega: store.get("omega", false),
  reviewed: new Set(store.get("reviewed", [])),
  votes: store.get("votes", {}),
  calm: store.get("calm", false),
  divFilter: "ALL", statusFilter: "ALL", query: "", tlFilter: "ALL", year: 0, orient: 0, tx: 0
};
const $ = (s, r=document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const redact = s => esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="redact" title="Click to declassify">$1</span>');
const byId = id => FILES.find(f => f.id === id);
const divColor = d => DIVISIONS[d] ? DIVISIONS[d].color : "#f2a33a";
const caseNo = str => { let h=0; for(const c of str) h=(h*31+c.charCodeAt(0))>>>0; return "V-"+(h%9000+1000)+"-"+String.fromCharCode(65+h%26)+String.fromCharCode(65+(h>>5)%26); };
const stampClass = s => /DECEASED|DESTROYED|DAMNED|ENDED/.test(s) ? "" : /ACTIVE|OPERATIONAL|RESOLVED/.test(s) ? "green" : /SUSTAIN|SEALED|LOST|FAR/.test(s) ? "violet" : "amber";

/* ---------- boot ---------- */
const bootLines = [
  "CANON ARCHIVE TERMINAL v.7.92.1",
  "PATRON SIGNAL ............ LOCKED [NIHILISTA]",
  "MEGAVERSE INTEGRITY ...... 99.98%",
  "RESIDUAL REBIRTH ERRORS .. " + ANOMALIES.filter(a=>a.status!=="RESOLVED").length + " FLAGGED",
  "",
  "NOTHING LOST. NOTHING FORGOTTEN.",
  ""
];
function boot(){
  const box = $("#bootText");
  if(state.name){ // returning visitor: quick boot
    box.textContent = bootLines.join("\n") + "\nWELCOME BACK, " + state.name.toUpperCase() + ".";
    setTimeout(() => $("#boot").remove(), 1100);
    return start();
  }
  let i=0, j=0, out="";
  const tick = () => {
    if(i >= bootLines.length){ box.innerHTML = esc(out) + "IDENTIFY YOURSELF, VARIANT.<span class='cursor'>&nbsp;</span>"; $("#bootForm").classList.add("show"); $("#bootName").focus(); return; }
    const line = bootLines[i];
    if(j <= line.length){ box.textContent = out + line.slice(0,j); j++; setTimeout(tick, 14); }
    else { out += line + "\n"; i++; j=0; setTimeout(tick, 120); }
  };
  tick();
  const finish = name => {
    state.name = name || "Anonymous Variant"; store.set("name", state.name);
    $("#boot").style.transition="opacity .5s"; $("#boot").style.opacity=0; setTimeout(()=>$("#boot").remove(), 500);
    start();
  };
  $("#bootForm").addEventListener("submit", e => { e.preventDefault(); finish($("#bootName").value.trim()); });
  $("#bootSkip").addEventListener("click", () => finish(""));
}

/* ---------- header ---------- */
const PAGES = [
  ["home","Orientation"],["personnel","Personnel Files"],["canonline","Canon Line"],["bloodlines","Bloodlines"],
  ["incidents","Incident Reports"],["anomalies","Anomaly Desk"],["atlas","Omniversal Atlas"],["realm","Realm Division"],["nihilista","The Benefactor"]
];
function renderHeader(){
  $("#visitor").innerHTML = `VISITOR: <b>${esc(state.name||"—")}</b><br>FILE ${caseNo(state.name||"x")} · <span class="clr ${state.omega?"omega":""}">CLEARANCE ${state.omega?"Ω OMEGA":"LEVEL 1"}</span>`;
  $("#tabs").innerHTML = PAGES.map(([k,l]) => `<button data-p="${k}">${l}</button>`).join("");
  $("#tabs").onclick = e => { const b=e.target.closest("button"); if(b) location.hash = b.dataset.p; };
}
function markTab(p){ document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.p===p)); }

/* ---------- router ---------- */
function route(){
  const h = decodeURIComponent(location.hash.slice(1)) || "home";
  const [page, arg] = h.split("/");
  const fn = VIEWS[page] || VIEWS.home;
  markTab(VIEWS[page] ? page : "home");
  $("#app").onclick = null;
  $("#app").innerHTML = `<div class="page">${fn(arg)}</div>`;
  (AFTER[page]||(()=>{}))(arg);
  window.scrollTo(0,0);
  if(arg && (page==="incidents"||page==="anomalies")){ const el=document.getElementById(arg); if(el){ el.scrollIntoView({behavior:"smooth",block:"center"}); el.style.outline="3px solid #f2a33a"; setTimeout(()=>el.style.outline="",2200);} }
  if(page==="file" && arg){ openFile(arg); }
}
function openRef(ref){
  if(!ref) return;
  if(byId(ref)) return openFile(ref);
  if(ref.startsWith("inc-")) { closeModal(); location.hash = "incidents/"+ref; return; }
  if(ref.startsWith("anom-")) { closeModal(); location.hash = "anomalies/"+ref; return; }
  if(ref==="realm"){ closeModal(); location.hash="realm"; }
}

/* ---------- views ---------- */
const VIEWS = {}, AFTER = {};

VIEWS.home = () => {
  const open = ANOMALIES.filter(a=>a.status!=="RESOLVED").length;
  return `
  <div class="hero">
    <div class="monitor">
      <div class="screen">
        <div class="lbl">ORIENTATION // REEL ${state.orient+1} OF ${ORIENTATION.length}</div>
        <div class="orient" id="orient"></div>
      </div>
      <div class="knobs">
        <button class="btn ghost" id="oPrev">◀ BACK</button>
        <div class="dots">${ORIENTATION.map((_,i)=>`<i class="${i===state.orient?"on":""}"></i>`).join("")}</div>
        <button class="btn" id="oNext">NEXT ▶</button>
      </div>
    </div>
    <div>
      <p class="motto">NOTHING <span>LOST.</span><br>NOTHING <span>FORGOTTEN.</span></p>
      <div class="stats">
        <div class="stat"><b>${FILES.length}</b><small>FILES</small></div>
        <div class="stat"><b>${EVENTS.length}</b><small>EVENTS</small></div>
        <div class="stat"><b>${INCIDENTS.length}</b><small>INCIDENTS</small></div>
        <div class="stat"><b>${open}</b><small>OPEN FLAGS</small></div>
      </div>
      <div class="progress">FILES YOU'VE REVIEWED: ${state.reviewed.size}/${FILES.length}<span class="barx"><i style="width:${Math.round(state.reviewed.size/FILES.length*100)}%"></i></span></div>
      <div class="tx" id="homeTx">
        <div class="from">◈ ASTRAL TRANSMISSION · NIHILISTA</div>
        <q id="homeTxQ"></q>
        <button class="btn ghost" id="homeTxBtn">TUNE AGAIN</button>
      </div>
    </div>
  </div>
  <div class="tiles">
    ${[
      ["personnel","Personnel Files","Every hero, villain, heir and variant on record."],
      ["canonline","The Canon Line","From Creation to Diamond X, with the Realm branch alongside."],
      ["bloodlines","Bloodlines","The Drago dynasty and the Reines redemption line."],
      ["incidents","Incident Reports","Declassify the nights that broke the Megaverse."],
      ["anomalies","Anomaly Desk","Residual errors of the Rebirth. Help us rule on them."],
      ["atlas","Omniversal Atlas","Layers of reality, numbered Omniverses, artifacts, terms."],
      ["realm","Realm Division","Overworld 7921 and 101526. The Emperor who survived."],
      ["nihilista","The Benefactor","The Princess who holds everything together."]
    ].map(([k,t,d],i)=>`<button class="tile" onclick="location.hash='${k}'"><span class="num">0${i+1}</span><h3>${t}</h3><p>${d}</p></button>`).join("")}
  </div>
  <div class="rule"></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap">
    <button class="btn" id="randFile">PULL A RANDOM FILE</button>
    <button class="btn ghost" onclick="document.getElementById('termBtn').click()">OPEN TERMINAL</button>
  </div>`;
};
AFTER.home = () => {
  const draw = () => typeInto($("#orient"), ORIENTATION[state.orient]);
  draw();
  $("#oNext").onclick = () => { state.orient = (state.orient+1)%ORIENTATION.length; route(); };
  $("#oPrev").onclick = () => { state.orient = (state.orient-1+ORIENTATION.length)%ORIENTATION.length; route(); };
  const tune = () => { state.tx = (state.tx + 1 + Math.floor(Math.random()*(TRANSMISSIONS.length-1))) % TRANSMISSIONS.length;
    const t=$("#homeTx"); t.classList.remove("static"); void t.offsetWidth; t.classList.add("static"); $("#homeTxQ").textContent = TRANSMISSIONS[state.tx]; };
  tune(); $("#homeTxBtn").onclick = tune;
  $("#randFile").onclick = () => openFile(FILES[Math.floor(Math.random()*FILES.length)].id);
};
let typeTimer;
function typeInto(el, text){
  clearTimeout(typeTimer); let i=0;
  const step = () => { el.innerHTML = esc(text.slice(0,i)) + '<span class="cursor">&nbsp;</span>'; if(i++ < text.length) typeTimer = setTimeout(step, state.calm?0:18); };
  step();
}

/* Personnel */
VIEWS.personnel = () => `
  <h2 class="sec">PERSONNEL FILES</h2>
  <p class="sub">Click a folder to open the case file. Stamp it "Reviewed" to track your progress.</p>
  <div class="controls">
    <input class="search" id="q" placeholder="SEARCH NAME, ALIAS, KEYWORD..." value="${esc(state.query)}">
    <span class="progress">${state.reviewed.size}/${FILES.length} REVIEWED</span>
  </div>
  <div class="controls" id="divChips">
    <button class="chip ${state.divFilter==="ALL"?"on":""}" data-d="ALL">ALL DIVISIONS</button>
    ${Object.entries(DIVISIONS).map(([k,v])=>`<button class="chip ${state.divFilter===k?"on":""}" style="--c:${v.color}" data-d="${k}">${v.name}</button>`).join("")}
    <select class="chip" id="statusSel">
      ${["ALL","ACTIVE","DECEASED","OTHER"].map(s=>`<option value="${s}" ${state.statusFilter===s?"selected":""}>STATUS: ${s}</option>`).join("")}
    </select>
  </div>
  <div class="grid" id="grid"></div>`;
AFTER.personnel = () => {
  const draw = () => {
    const q = state.query.toLowerCase();
    const list = FILES.filter(f =>
      (state.divFilter==="ALL" || f.div.includes(state.divFilter)) &&
      (state.statusFilter==="ALL" || (state.statusFilter==="ACTIVE" ? /ACTIVE|OPERATIONAL/.test(f.status) : state.statusFilter==="DECEASED" ? /DECEASED|DESTROYED|DAMNED/.test(f.status) : !/ACTIVE|OPERATIONAL|DECEASED|DESTROYED|DAMNED/.test(f.status))) &&
      (!q || [f.name,f.aka,f.faction,f.summary,f.cls,(f.notes||[]).join(" ")].join(" ").toLowerCase().includes(q)));
    $("#grid").innerHTML = list.length ? list.map(f => `
      <button class="folder" data-id="${f.id}" data-tab="${esc(DIVISIONS[f.div[0]].short)}">
        <span class="divs">${f.div.map(d=>`<i style="background:${divColor(d)}" title="${DIVISIONS[d].name}"></i>`).join("")}</span>
        <h4>${esc(f.name)}</h4><div class="aka">${esc(f.aka)}</div>
        <div class="sm">${esc(f.summary)}</div>
        <span class="stamp ${stampClass(f.status)}">${esc(f.status.split("(")[0].trim())}</span>
        ${state.reviewed.has(f.id)?'<span class="rev">✔ REVIEWED</span>':""}
      </button>`).join("") : `<p class="sub">NO RECORDS MATCH. Either it doesn't exist, or it hasn't been written yet.</p>`;
  };
  draw();
  $("#q").oninput = e => { state.query = e.target.value; draw(); };
  $("#divChips").onclick = e => { const b=e.target.closest("button[data-d]"); if(!b) return; state.divFilter=b.dataset.d; document.querySelectorAll("#divChips .chip[data-d]").forEach(c=>c.classList.toggle("on",c===b)); draw(); };
  $("#statusSel").onchange = e => { state.statusFilter = e.target.value; draw(); };
  $("#grid").onclick = e => { const b=e.target.closest(".folder"); if(b) openFile(b.dataset.id); };
};

/* Case file modal */
function openFile(id){
  const f = byId(id); if(!f) return;
  const m = $("#modal");
  const rev = state.reviewed.has(f.id);
  m.innerHTML = `<div class="casefile" role="dialog" aria-label="${esc(f.name)}">
    <div class="clip"></div>
    <button class="x" aria-label="Close">×</button>
    <div class="hdr"><span>CANON PERSONNEL FILE</span><span>REF ${caseNo(f.id)}</span></div>
    <span class="stamp bigstamp ${stampClass(f.status)}">${esc(f.status)}</span>
    <h2>${esc(f.name)}</h2>
    <div class="aka">${esc(f.aka)}</div>
    <table>
      <tr><td>DIVISION</td><td>${f.div.map(d=>`<span style="color:${divColor(d)};filter:brightness(.6)">■</span> ${DIVISIONS[d].name}`).join(" &nbsp; ")}</td></tr>
      <tr><td>AFFILIATION</td><td>${esc(f.faction)}</td></tr>
      <tr><td>RECORD DATES</td><td>${esc(f.dates)}</td></tr>
      <tr><td>CLASSIFICATION</td><td>${esc(f.cls)}</td></tr>
    </table>
    <p>${esc(f.summary)}</p>
    ${f.notes && f.notes.length ? `<ul>${f.notes.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>` : ""}
    ${f.omega ? (state.omega ? `<div class="sealed"><b>Ω OMEGA ADDENDUM</b><br>${esc(f.omega)}</div>` : `<div class="sealed"><b>█ SEALED ADDENDUM</b> · Ω clearance required. (Some say the motto is a password.)</div>`) : ""}
    ${f.links && f.links.length ? `<div class="xref"><span style="font-family:var(--head);letter-spacing:2px">CROSS-REFERENCE:</span>${f.links.map(l => { const t = byId(l); const a = ANOMALIES.find(x=>x.id===l); return `<button data-ref="${l}">${esc(t ? t.name : a ? a.code+" ANOMALY" : l)}</button>`; }).join("")}</div>` : ""}
    <div class="actions">
      <button class="btn ${rev?"ghost":""}" id="revBtn">${rev ? "✔ REVIEWED" : "STAMP: REVIEWED"}</button>
      <span style="font-size:12px;color:var(--ink2)">Nothing lost. Nothing forgotten.</span>
    </div>
  </div>`;
  m.classList.add("show");
  m.onclick = e => {
    if(e.target === m || e.target.classList.contains("x")) return closeModal();
    const r = e.target.closest("[data-ref]"); if(r) return openRef(r.dataset.ref);
    if(e.target.id==="revBtn"){
      state.reviewed.has(f.id) ? state.reviewed.delete(f.id) : state.reviewed.add(f.id);
      store.set("reviewed", [...state.reviewed]); openFile(f.id);
      if(state.reviewed.size===FILES.length) toast("FULL ARCHIVE REVIEWED","Nihilista noticed. \"Nothing forgotten. Thank you.\"");
      const g=$("#grid"); if(g) AFTER.personnel();
    }
  };
}
function closeModal(){ $("#modal").classList.remove("show"); $("#modal").innerHTML=""; }
document.addEventListener("keydown", e => { if(e.key==="Escape"){ closeModal(); $("#term").classList.remove("show"); } });

/* Canon Line */
VIEWS.canonline = () => `
  <h2 class="sec">THE CANON LINE</h2>
  <p class="sub">The verified flow of history across the Megaverse. Click any segment or event. The Realm branch runs in parallel Overworlds.</p>
  ${overviewSVG()}
  <div class="controls" id="tlChips">
    <button class="chip ${state.tlFilter==="ALL"?"on":""}" data-d="ALL">ALL</button>
    ${Object.entries(DIVISIONS).map(([k,v])=>`<button class="chip ${state.tlFilter===k?"on":""}" style="--c:${v.color}" data-d="${k}">${v.name}</button>`).join("")}
    <button class="chip" id="expandAll">EXPAND ALL</button>
  </div>
  <div class="tl" id="tl"></div>`;
function overviewSVG(){
  const segs = [["OG","CREATION",0,90],["OG","ORIGINAL · TO 2024",92,250],["RB","REBIRTH",344,150],["LG","LEGACY · 2033–2306",496,300],["LG","FUTURE",798,100]];
  return `<svg class="overview" viewBox="0 0 900 120" role="img" aria-label="Timeline overview">
    <line x1="0" y1="42" x2="900" y2="42" stroke="#f2a33a" stroke-width="2" opacity=".5"/>
    ${segs.map(([d,l,x,w])=>`<g class="seg" data-d="${d}"><rect x="${x}" y="28" width="${w}" height="28" fill="${divColor(d)}" opacity=".75"/><text x="${x+8}" y="48" font-size="15" fill="#1a1008">${l}</text></g>`).join("")}
    <path d="M300 56 C 320 86, 340 90, 380 92" stroke="${divColor("RM")}" stroke-width="2" fill="none" stroke-dasharray="5 4"/>
    <g class="seg" data-d="RM"><rect x="380" y="78" width="420" height="26" fill="${divColor("RM")}" opacity=".75"/><text x="390" y="97" font-size="16" fill="#1a1008">REALM BRANCH · OVERWORLDS (PARALLEL)</text></g>
    <text x="4" y="18" font-size="14" fill="#efe2c4" opacity=".7">CANON LINE // NOT TO SCALE</text>
  </svg>`;
}
AFTER.canonline = () => {
  const draw = () => {
    const order = ["OG","RB","LG","RM"];
    let html = "";
    order.forEach(d => {
      if(state.tlFilter!=="ALL" && state.tlFilter!==d) return;
      const evs = EVENTS.filter(e=>e.div===d).sort((a,b)=>a.sort-b.sort);
      html += `<div class="era-h" id="era-${d}" style="--c:${divColor(d)}">${DIVISIONS[d].name.toUpperCase()} · ${DIVISIONS[d].span}</div>`;
      html += evs.map(e => `<div class="ev" style="--c:${divColor(e.div)}"><span class="yr">${esc(e.y)}</span><h4>${esc(e.t)}</h4>
        <div class="d">${esc(e.d)}${e.ref?`<div class="go"><button class="chip" data-ref="${e.ref}">OPEN RECORD →</button></div>`:""}</div></div>`).join("");
    });
    $("#tl").innerHTML = html;
  };
  draw();
  $("#tl").onclick = e => { const r=e.target.closest("[data-ref]"); if(r){ e.stopPropagation(); return openRef(r.dataset.ref);} const ev=e.target.closest(".ev"); if(ev) ev.classList.toggle("open"); };
  $("#tlChips").onclick = e => { const b=e.target.closest("button"); if(!b) return;
    if(b.id==="expandAll"){ document.querySelectorAll(".ev").forEach(x=>x.classList.add("open")); return; }
    state.tlFilter=b.dataset.d; document.querySelectorAll("#tlChips .chip[data-d]").forEach(c=>c.classList.toggle("on",c===b)); draw(); };
  document.querySelectorAll(".overview .seg").forEach(g => g.onclick = () => { state.tlFilter="ALL"; draw(); const el=$("#era-"+g.dataset.d); if(el) el.scrollIntoView({behavior:"smooth"}); });
};

/* Bloodlines */
const treeHTML = (title, color, rows) => `<div class="tree"><h3 style="color:${color}">${title}</h3>
  ${rows.map(r=>`<div class="gen"><div class="gl">${esc(r.g)}</div>${r.m.map(([id,l]) => id ? `<button class="node" data-ref="${id}">${esc(l)}</button>` : `<span class="node plain">${esc(l)}</span>`).join("")}</div>`).join("")}</div>`;
VIEWS.bloodlines = () => `
  <h2 class="sec">BLOODLINES</h2>
  <p class="sub">The Dragos accumulate blessings. The Reines accumulate wounds and spend generations repairing them. Click a name to open the file.</p>
  ${treeHTML("THE DRAGO DYNASTY", "#7fc8a9", DRAGO_TREE)}
  ${treeHTML("THE REINES LINE", "#e0563b", REINES_TREE)}
  <div class="tree"><h3 style="color:var(--amber)">GENETIC HERITAGE INDEX</h3>
    <p class="sub" style="margin-bottom:10px">Trevor and Selena were fully human. Every later species mix came from partners.</p>
    <table class="her"><tr><th>SUBJECT</th><th>HUMAN</th><th>NON-HUMAN HERITAGE</th></tr>
    ${HERITAGE.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</table>
  </div>
  <div class="tree"><h3 style="color:var(--amber)">OVERLAP WINDOWS</h3>
    <table class="her"><tr><th>WINDOW</th><th>DRAGOS ALIVE</th><th>REINES ALIVE</th></tr>
      <tr><td>~2058–2105 · Disgraced Event</td><td>Trevor & Selena (see AF-001), the four siblings</td><td>Elena, Mirek, Cassia, Rowan, Helena, Sarah</td></tr>
      <tr><td>~2145–2188 · Trent window</td><td>Trent, Lupus, Colubro, Caesar (late)</td><td>Caelum, Lyra, Alexandria, Gerald, Ferdinand, Penelope, Eirene</td></tr>
      <tr><td>~2190–2228 · Nera's purge</td><td>Ace, Loba, Tempest, Ronan</td><td>Nera, young Aria</td></tr>
      <tr><td>2228–2232 · Reconciliation</td><td>Leo</td><td>Aria, Nyx, the J-Pop sisters</td></tr>
    </table></div>`;
AFTER.bloodlines = () => { $("#app").onclick = e => { const r=e.target.closest("[data-ref]"); if(r) openRef(r.dataset.ref); }; };

/* Incidents */
VIEWS.incidents = () => `
  <h2 class="sec">INCIDENT REPORTS</h2>
  <p class="sub">Black bars are redactions. Click a redaction to declassify it. Your clearance is noted either way.</p>
  ${INCIDENTS.map(r => `<article class="report" id="${r.id}">
    <div class="rh"><span>${r.code} · ${DIVISIONS[r.div].name.toUpperCase()}</span><span class="sev ${r.sev}">SEVERITY: ${r.sev}</span></div>
    <h3>${esc(r.title)}</h3><div class="when">${esc(r.when)}</div>
    ${r.body.map(p=>`<p>${redact(p)}</p>`).join("")}
    <div class="out"><b>OUTCOME:</b> ${esc(r.outcome)}</div>
  </article>`).join("")}`;
AFTER.incidents = () => { $("#app").onclick = e => { const r=e.target.closest(".redact"); if(r) r.classList.add("shown"); }; };

/* Anomalies */
VIEWS.anomalies = () => `
  <h2 class="sec">ANOMALY DESK</h2>
  <p class="sub">The Rebirth healed the Megaverse, but not cleanly. These are records that disagree with each other. CANON never deletes a version. It flags both, and waits for the Author's ruling. Cast your own (non-binding) vote.</p>
  ${ANOMALIES.map(a => { const v = state.votes[a.id]; const sc = a.status.split(" ")[0];
    return `<div class="ticket" id="${a.id}">
      <div class="tc">${a.code}<small class="st-${sc}">${a.status}</small></div>
      <div class="tb"><h4>${esc(a.title)}</h4>
        <div class="vs"><div><b>RECORD A</b><br>${esc(a.a)}</div><div class="vsx">VS</div><div><b>RECORD B</b><br>${esc(a.b)}</div></div>
        <div class="nt">ARCHIVIST NOTE: ${esc(a.note)}</div>
        ${a.status==="RESOLVED"||a.status==="SEALED" ? "" : `<div class="vote">YOUR RULING: ${["A","B","BOTH"].map(o=>`<button data-v="${a.id}|${o}" class="${v===o?"on":""}">${o==="BOTH"?"BOTH ARE TRUE":"RECORD "+o}</button>`).join("")}</div>`}
      </div></div>`; }).join("")}`;
AFTER.anomalies = () => { $("#app").onclick = e => { const b=e.target.closest("[data-v]"); if(!b) return; const [id,o]=b.dataset.v.split("|"); state.votes[id]=o; store.set("votes",state.votes);
  b.parentElement.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b)); toast("RULING LOGGED", "Forwarded to the Author. Non-binding, but noted."); }; };

/* Atlas */
VIEWS.atlas = () => {
  let nest = ""; for(let i=LAYERS.length-1;i>=0;i--){ nest = `<div class="layer" style="margin:6px ${i?8:0}px 0"><div class="ln">${LAYERS[i].n}</div><div class="ld">${esc(LAYERS[i].d)}</div>${nest}</div>`; }
  return `<h2 class="sec">OMNIVERSAL ATLAS</h2>
  <p class="sub">How reality is layered. Click a layer to read it. The afterlife (Heaven, Purgatory, Hell, the Netherworld) sits inside Creation.</p>
  <div class="nest" id="nest">${nest}</div>
  <div class="rule"></div>
  <h2 class="sec" style="font-size:30px">CATALOGUED LOCATIONS</h2>
  <div class="controls"><input class="search" id="pq" placeholder="FILTER LOCATIONS..."></div>
  <div class="places" id="places"></div>
  <div class="rule"></div>
  <h2 class="sec" style="font-size:30px">ARTIFACTS OF NOTE</h2>
  <div class="places">${ARTIFACTS.map(a=>`<div class="place"><div class="k">ARTIFACT</div><h4>${a[0]}</h4><p>${esc(a[1])}</p></div>`).join("")}</div>
  <div class="rule"></div>
  <h2 class="sec" style="font-size:30px">GLOSSARY</h2>
  <dl class="gloss">${GLOSSARY.map(g=>`<dt>${g[0]}</dt><dd>${esc(g[1])}</dd>`).join("")}</dl>`;
};
AFTER.atlas = () => {
  $("#nest").onclick = e => { const l=e.target.closest(".layer"); if(l){ e.stopPropagation(); l.classList.toggle("open"); } };
  const draw = q => $("#places").innerHTML = PLACES.filter(p=>!q||(p.n+p.d+p.k).toLowerCase().includes(q)).map(p=>`<div class="place"><div class="k">${p.k.toUpperCase()}</div><h4>${esc(p.n)}</h4><p>${esc(p.d)}</p></div>`).join("");
  draw(""); $("#pq").oninput = e => draw(e.target.value.toLowerCase());
};

/* Realm */
VIEWS.realm = () => {
  const cast = FILES.filter(f=>f.div.includes("RM") && f.id.startsWith("rm_") && !["rm_lyra","rm_andrias","rm_sage","rm_panther7921","rm_roman"].includes(f.id));
  const y = REALM_YEARS[state.year];
  return `<h2 class="sec" style="color:var(--violet)">REALM DIVISION</h2>
  <p class="sub">A spinoff jurisdiction: the numbered Overworlds. These records are co-maintained with the Realm's Lore Keepers.</p>
  <div class="warn"><b>LOCKED CROSSOVER RULE:</b> The Realm's Diamond is Fallen Emperor Diamond of Overworld 7921, a variant. He is NOT Trevor Drago (Prime Diamond 1). The Dead Void is not The Void. The Enders are not the Elder's allies.</div>
  <div class="realmhead"><h3>OVERWORLD 7921 · A WORLD THAT IS NO MORE</h3>
    <p style="margin:6px 0 0;color:var(--paper)">The only account of this world comes from its sole survivor. Five years: a republic, two great wars, an empire, a resurrection, a wedding, and then an incursion.</p></div>
  <div class="ytabs" id="ytabs">${REALM_YEARS.map((r,i)=>`<button data-y="${i}" class="${i===state.year?"on":""}">${r.y.toUpperCase()}</button>`).join("")}</div>
  <div class="ybody"><h4>${esc(y.y)}: ${esc(y.t)}</h4>${y.p.map(p=>`<p>${esc(p)}</p>`).join("")}
    ${state.year===4?`<p><button class="btn" data-ref="inc-incursion">READ INCIDENT IR-7921-INC →</button></p>`:""}</div>
  <div class="xref" style="margin:14px 0;display:flex;gap:8px;flex-wrap:wrap">
    ${["rm_diamond","rm_lyra","rm_andrias","rm_sage","rm_panther7921","rm_roman"].map(id=>`<button class="chip" data-ref="${id}">${esc(byId(id).name)}</button>`).join("")}
  </div>
  <div class="rule"></div>
  <div class="realmhead"><h3>OVERWORLD 101526 · THE CURRENT REALM</h3>
    <p style="margin:6px 0 0;color:var(--paper)">A fresh Overworld under a sky of miniature rifts. A man calling himself TJ has spent three years building a cathedral that rises to the heavens.</p></div>
  <div class="grid" id="rgrid">${cast.map(f=>`<button class="folder" data-ref="${f.id}" data-tab="101526" style="background:#ddd0f2">
    <h4>${esc(f.name)}</h4><div class="aka">${esc(f.aka)}</div><div class="sm">${esc(f.cls)}</div>
    <span class="stamp ${stampClass(f.status)}">${esc(f.status)}</span></button>`).join("")}</div>
  <div class="rule"></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap">
    <button class="btn" data-ref="inc-cathedral">CHAPTER 1: THE CATHEDRAL DEFILEMENT</button>
    <button class="btn" data-ref="inc-void">CHAPTER 2: THE VOID AUDIENCE</button>
    <button class="btn ghost" data-ref="elder">FILE: THE ELDER</button>
  </div>
  <div class="warn" style="border-color:var(--violet)"><b>FUTURE RECORDS:</b> Sealed by order of the Lore Keepers. CANON does not publish what has not happened yet. (Mostly.)</div>`;
};
AFTER.realm = () => { $("#app").onclick = e => {
  const y=e.target.closest("[data-y]"); if(y){ state.year=+y.dataset.y; const sy=window.scrollY; route(); window.scrollTo(0,sy); return; }
  const r=e.target.closest("[data-ref]"); if(r) openRef(r.dataset.ref); }; };

/* Nihilista */
VIEWS.nihilista = () => { const n = byId("nihilista"); return `
  <h2 class="sec" style="color:var(--violet)">THE BENEFACTOR</h2>
  <p class="sub">Princess Nihilista: Princess of the Primordials, Sustainer of the Megaverse, patron of CANON.</p>
  <div class="nih">
    <div>
      <div class="astral"><svg viewBox="0 0 100 100"><g fill="none" stroke="rgba(255,255,255,.55)" stroke-width=".6">
        <circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="40" stroke-dasharray="1 3"/>
        <path d="M50 22 L58 50 L50 78 L42 50 Z" fill="rgba(255,255,255,.15)"/><path d="M22 50 H78"/></g></svg></div>
      <p style="text-align:center;font-family:var(--head);letter-spacing:3px;color:var(--violet)">ASTRAL PROJECTION · SIGNAL STABLE</p>
    </div>
    <div>
      <div class="report" style="margin-bottom:16px">
        <div class="rh"><span>PATRON FILE</span><span class="sev OMEGA">ULTIMATE</span></div>
        <h3>${esc(n.name)}</h3><div class="when">${esc(n.aka)}</div>
        <p>${esc(n.summary)}</p><ul>${n.notes.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
      </div>
      <div class="receiver" id="rx"><div class="meta">RECEIVER IDLE · press TUNE</div></div>
      <div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn" id="tune" style="background:var(--violet)">TUNE RECEIVER</button>
        <button class="btn ghost" data-ref="queen">FILE: THE QUEEN</button>
        <button class="btn ghost" data-ref="sukaran">FILE: SUKARAN</button>
        <button class="btn ghost" data-ref="canon">FILE: CANON</button>
      </div>
    </div>
  </div>`; };
AFTER.nihilista = () => {
  $("#app").onclick = e => { const r=e.target.closest("[data-ref]"); if(r) openRef(r.dataset.ref); };
  $("#tune").onclick = () => { const rx=$("#rx"); rx.innerHTML='<div class="meta">░▒▓ SEARCHING THE EDGE OF THE MEGAVERSE ▓▒░</div>';
    setTimeout(()=>{ state.tx=(state.tx+1+Math.floor(Math.random()*(TRANSMISSIONS.length-1)))%TRANSMISSIONS.length;
      const ts = new Date(Date.now()+ (60000*(3+Math.floor(Math.random()*40))));
      rx.innerHTML = `<div class="meta">TRANSMISSION ${String(state.tx+1).padStart(3,"0")} · STAMPED ${ts.toLocaleTimeString()} (ahead of local time)</div><span id="rxT"></span>`; typeInto($("#rxT"), TRANSMISSIONS[state.tx]); }, state.calm?50:700); };
};

/* ---------- terminal ---------- */
const termOut = () => $("#termOut");
function tprint(html){ termOut().insertAdjacentHTML("beforeend", html+"\n"); termOut().scrollTop = 1e9; }
const CMDS = {
  help: () => tprint("COMMANDS:\n  search <words>   find files\n  open <id>        open a file by id\n  random           random file\n  go <page>        home, personnel, canonline, bloodlines, incidents, anomalies, atlas, realm, nihilista\n  transmission     listen for Nihilista\n  flags            list open anomalies\n  whoami           your visitor record\n  motto            recite the motto\n  clear            clear the screen"),
  search: q => { q=q.toLowerCase(); if(!q) return tprint("USAGE: search <words>");
    const r = FILES.filter(f=>[f.name,f.aka,f.summary,f.faction].join(" ").toLowerCase().includes(q)).slice(0,12);
    tprint(r.length ? r.map(f=>`  <a data-ref="${f.id}">${esc(f.id)}</a> · ${esc(f.name)}`).join("\n") : "NO MATCH. NOTHING LOST, BUT NOTHING FOUND."); },
  open: id => byId(id) ? (openFile(id), tprint("OPENING "+esc(id)+"...")) : tprint("NO FILE WITH ID '"+esc(id)+"'. TRY: search"),
  random: () => { const f=FILES[Math.floor(Math.random()*FILES.length)]; tprint("PULLED: "+esc(f.name)); openFile(f.id); },
  go: p => { if(VIEWS[p]){ location.hash=p; tprint("ROUTING..."); } else tprint("UNKNOWN PAGE"); },
  transmission: () => tprint('<span style="color:#d9c8ff">◈ NIHILISTA: "'+esc(TRANSMISSIONS[Math.floor(Math.random()*TRANSMISSIONS.length)])+'"</span>'),
  flags: () => tprint(ANOMALIES.filter(a=>a.status!=="RESOLVED").map(a=>`  <a data-ref="${a.id}">${a.code}</a> [${a.status}] ${esc(a.title)}`).join("\n")),
  whoami: () => tprint(`VISITOR: ${esc(state.name)}\nFILE: ${caseNo(state.name||"x")}\nCLEARANCE: ${state.omega?"Ω OMEGA":"LEVEL 1"}\nFILES REVIEWED: ${state.reviewed.size}/${FILES.length}`),
  motto: () => tprint("NOTHING LOST. NOTHING FORGOTTEN."),
  clear: () => { termOut().innerHTML=""; },
  sudo: () => tprint("NICE TRY. THE ARCHIVE ANSWERS TO NIHILISTA, NOT TO YOU."),
  diamond: () => tprint("WHICH ONE? There are more of everyone than you'd think. Try: open diamond, or open rm_diamond"),
  reset: () => { store.set("reviewed",[]); store.set("votes",{}); store.set("omega",false); store.set("name",null); tprint("VISITOR RECORD PURGED. RELOADING..."); setTimeout(()=>location.reload(),700); }
};
function runCmd(raw){
  const line = raw.trim(); if(!line) return;
  tprint(`<span class="u">&gt; ${esc(line)}</span>`);
  const norm = line.toLowerCase().replace(/[^a-z ]/g,"").replace(/\s+/g," ").trim();
  if(norm==="nothing lost nothing forgotten" || norm==="nothing lost"){
    if(state.omega) return tprint("YOU ALREADY HOLD Ω CLEARANCE.");
    state.omega = true; store.set("omega", true); renderHeader(); markTab((location.hash.slice(1)||"home").split("/")[0]);
    tprint('<span style="color:#ff8a6a">Ω CLEARANCE GRANTED. SEALED ADDENDA ARE NOW VISIBLE IN SELECT FILES.</span>');
    return toast("Ω OMEGA CLEARANCE GRANTED","Sealed addenda unlocked. Nihilista is watching. Kindly.");
  }
  const [c, ...rest] = line.split(" ");
  const fn = CMDS[c.toLowerCase()];
  fn ? fn(rest.join(" ")) : tprint("UNKNOWN COMMAND. TYPE 'help'.");
}
function initTerm(){
  $("#termBtn").onclick = () => { $("#term").classList.toggle("show"); if($("#term").classList.contains("show")){ if(!termOut().innerHTML) tprint("CANON ARCHIVE TERMINAL\nWELCOME, "+esc((state.name||"VARIANT").toUpperCase())+". TYPE 'help'."); $("#termIn").focus(); } };
  $("#termX").onclick = () => $("#term").classList.remove("show");
  $("#termIn").addEventListener("keydown", e => { if(e.key==="Enter"){ runCmd(e.target.value); e.target.value=""; } });
  termOut().addEventListener("click", e => { const a=e.target.closest("[data-ref]"); if(a) openRef(a.dataset.ref); });
}

/* ---------- toasts & ambient anomalies ---------- */
let toastTimer;
function toast(title, sub, ref){
  const t=$("#toast"); t.innerHTML = esc(title)+(sub?`<small>${esc(sub)}</small>`:"");
  t.onclick = ref ? () => { openRef(ref); t.classList.remove("show"); } : null; t.style.cursor = ref?"pointer":"default";
  t.classList.add("show"); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove("show"), 4200);
}
const AMBIENT = [
  ["⚠ ANOMALY DETECTED · OMNIVERSE 4","Unidentified signature near an old rift scar. Tap to view AF-002.","anom-o4"],
  ["⚠ SEAM ACTIVITY · OVERWORLD 101526","A mirror somewhere is trying to reassemble itself.","elder"],
  ["⚠ RECORD CONFLICT","Two clerks spelled \"Thassalaria\" two different ways again.","anom-thass"],
  ["⚠ TEMPORAL ECHO · 2232","Tempest Drago detected where Tempest Drago cannot be.","anom-tempest"],
  ["◈ PATRON SIGNAL FLUCTUATION","Nihilista sends her regards. Tap to tune in.","nihilista"],
  ["⚠ UNAUTHORIZED READER","Someone opened Caesar Drago's file just to laugh. Again.","caesar"]
];
function ambient(){
  setTimeout(function tick(){
    if(!state.calm && !$("#modal").classList.contains("show")){ const a = AMBIENT[Math.floor(Math.random()*AMBIENT.length)];
      if(a[2]==="nihilista") toast(a[0],a[1]); else toast(a[0],a[1],a[2]); }
    setTimeout(tick, 70000 + Math.random()*60000);
  }, 45000);
}

/* ---------- start ---------- */
function applyCalm(){ document.body.classList.toggle("reduce", state.calm); $("#calmToggle").checked = state.calm; }
let started=false;
function start(){
  if(started) return; started=true;
  renderHeader(); initTerm(); applyCalm(); ambient();
  $("#calmToggle").onchange = e => { state.calm = e.target.checked; store.set("calm", state.calm); applyCalm(); };
  window.addEventListener("hashchange", route);
  route();
}
boot();
})();
