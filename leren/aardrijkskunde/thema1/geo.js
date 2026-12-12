(() => {
  "use strict";
  const B = GEO.begrippen;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = "leerhoek.geo1.";
  const store = {
    get(k, d) { try { const v = localStorage.getItem(P + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch {} }
  };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const nl = n => n.toLocaleString("nl-BE", { maximumFractionDigits: 3 });
  const NS = "http://www.w3.org/2000/svg";
  const sv = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  const h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const bump = el => { el.classList.remove("flash-bad"); void el.offsetWidth; el.classList.add("flash-bad"); };

  /* ---------- Sterren & confetti ---------- */
  let stars = store.get("stars", 0);
  $("#stars").textContent = stars;
  function addStars(n, fromEl) {
    stars += n; store.set("stars", stars); $("#stars").textContent = stars;
    if (fromEl && fromEl.getBoundingClientRect) {
      const r = fromEl.getBoundingClientRect();
      const p = document.createElement("div"); p.className = "star-pop"; p.textContent = "+" + n + " ⭐";
      p.style.left = (r.left + r.width / 2 - 20) + "px"; p.style.top = (r.top - 10) + "px";
      document.body.appendChild(p); setTimeout(() => p.remove(), 900);
    }
  }
  function confetti(n = 60) {
    const box = $("#confetti"); const emo = ["⭐", "🎉", "🌍", "🧭", "🗺️", "✨", "⛰️"];
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span"); s.textContent = emo[i % emo.length];
      s.style.left = Math.random() * 100 + "vw"; s.style.animationDuration = 1.8 + Math.random() * 1.8 + "s"; s.style.animationDelay = Math.random() * .6 + "s";
      box.appendChild(s); setTimeout(() => s.remove(), 4500);
    }
  }

  /* ---------- Tabs ---------- */
  const tabs = $$(".tab");
  function showTab(name, push = true) {
    if (!$("#p-" + name)) name = "leren";
    tabs.forEach(t => t.setAttribute("aria-selected", t.dataset.tab === name));
    $$(".panel").forEach(p => p.hidden = p.id !== "p-" + name);
    if (push) history.replaceState(null, "", "#" + name);
  }
  tabs.forEach(t => t.addEventListener("click", () => showTab(t.dataset.tab)));
  $(".tabs").addEventListener("keydown", e => {
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); n.click(); }
  });

  /* ---------- Detailvenster ---------- */
  const dlg = $("#detail");
  const seen = new Set(store.get("seen", []));
  let dOrder = [], dCur = null;
  const topicOf = k => GEO.onderwerpen.find(o => o.begrippen.includes(k));
  function openDetail(key, order) {
    const b = B[key]; dCur = key; if (order) dOrder = order;
    const t = topicOf(key);
    $("#d-tag").textContent = t ? `${t.emoji} ${t.titel}` : "Begrip";
    $("#d-title").textContent = b.titel;
    $("#d-def").textContent = b.def;
    let html = "";
    if (b.uitleg) html += `<div class="d-sect"><b class="h">Uitleg</b>${esc(b.uitleg)}</div>`;
    if (b.vb && b.vb.length) html += `<div class="d-sect"><b class="h">Voorbeelden</b><ul>${b.vb.map(v => `<li>${esc(v)}</li>`).join("")}</ul></div>`;
    if (b.tip) html += `<div class="d-sect d-tip">💡 <b>Ezelsbruggetje:</b> ${esc(b.tip)}</div>`;
    $("#d-body").innerHTML = html;
    $("#d-src").innerHTML = "Bron: " + (b.bron || []).map(k => { const s = GEO.bronnen[k]; return `<a href="${s.url}" target="_blank" rel="noopener">${k === "les" ? "samenvatting uit de les" : esc(s.naam.split(":")[0])}</a>`; }).join(" · ");
    const i = dOrder.indexOf(key);
    $("#d-prev").disabled = i <= 0; $("#d-next").disabled = i < 0 || i >= dOrder.length - 1;
    if (!dlg.open) dlg.showModal();
    if (!seen.has(key)) { seen.add(key); store.set("seen", [...seen]); refreshChips(); }
  }
  dlg.addEventListener("close", () => {
    const v = dlg.returnValue; dlg.returnValue = ""; const i = dOrder.indexOf(dCur);
    if (v === "next" && i < dOrder.length - 1) openDetail(dOrder[i + 1]);
    else if (v === "prev" && i > 0) openDetail(dOrder[i - 1]);
  });
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  /* ---------- Onderwerpen ---------- */
  const done = new Set(store.get("done", []));
  let tIdx = Math.max(0, GEO.onderwerpen.findIndex(o => o.id === store.get("topic", "buiten")));
  function renderTopicBar() {
    $("#topics").innerHTML = GEO.onderwerpen.map((o, i) =>
      `<button class="topic-btn${i === tIdx ? " active" : ""}${done.has(o.id) ? " done" : ""}" data-i="${i}" aria-pressed="${i === tIdx}">
        <span class="te">${o.emoji}</span><span class="tt"><b>${o.nr}.</b> ${esc(o.titel)}</span>${done.has(o.id) ? '<span class="tick">✔</span>' : ""}</button>`).join("");
    $$(".topic-btn").forEach(b => b.addEventListener("click", () => { showTopic(+b.dataset.i); $("#topic").scrollIntoView({ behavior: "smooth", block: "start" }); }));
  }
  function refreshChips() {
    $$("#t-chips .chip-btn").forEach(c => c.classList.toggle("seen", seen.has(c.dataset.k)));
  }
  function markDone(id, el) {
    if (done.has(id)) return;
    done.add(id); store.set("done", [...done]); addStars(5, el); confetti(40); renderTopicBar();
    if (done.size === GEO.onderwerpen.length) setTimeout(() => confetti(120), 800);
  }
  function showTopic(i) {
    tIdx = i; const o = GEO.onderwerpen[i]; store.set("topic", o.id);
    renderTopicBar();
    $("#t-nr").textContent = o.emoji;
    $("#t-title").textContent = `${o.nr}. ${o.titel}`;
    $("#t-sub").textContent = o.kort;
    $("#t-chips").innerHTML = o.begrippen.map(k => `<button class="chip-btn" data-k="${k}">${esc(B[k].titel)}</button>`).join("");
    $$("#t-chips .chip-btn").forEach(c => c.addEventListener("click", () => openDetail(c.dataset.k, o.begrippen)));
    refreshChips();
    const box = document.createElement("div"); box.id = "t-game"; $("#t-game").replaceWith(box);
    GAMES[o.spel](box, el => markDone(o.id, el));
    $("#t-prev").disabled = i === 0; $("#t-next").disabled = i === GEO.onderwerpen.length - 1;
  }
  $("#t-prev").addEventListener("click", () => { showTopic(tIdx - 1); $("#topic").scrollIntoView({ behavior: "smooth" }); });
  $("#t-next").addEventListener("click", () => { showTopic(tIdx + 1); $("#topic").scrollIntoView({ behavior: "smooth" }); });

  /* =================== SPELLETJES =================== */
  const GAMES = {};

  /* --- 1. Landschapsspeurtocht --- */
  GAMES.speurtocht = (box, finish) => {
    box.appendChild(h(`<div><p>🔍 <b>Speurtocht:</b> tik op 9 dingen in het landschap en zeg of ze <b>natuurlijk</b> of <b>menselijk</b> zijn.</p>
      <div class="row"><span class="tag" id="sp-count">0/9 gevonden</span><button class="btn ghost small-btn" id="sp-zones">👁️ Toon voorgrond / middengrond / achtergrond</button></div>
      <div class="scene-wrap"><svg id="scene" viewBox="0 0 800 420" role="group" aria-label="Landschap"></svg></div>
      <div class="ask" id="sp-ask" aria-live="polite">Tik op iets in het landschap.</div></div>`));
    const s = $("#scene", box);
    const defs = sv("defs", {}, s);
    const lg = sv("linearGradient", { id: "sky", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    sv("stop", { offset: "0", "stop-color": "#bfe3ff" }, lg); sv("stop", { offset: "1", "stop-color": "#eaf6ff" }, lg);
    const pt = sv("pattern", { id: "akker", width: 14, height: 14, patternUnits: "userSpaceOnUse", patternTransform: "rotate(-8)" }, defs);
    sv("rect", { width: 14, height: 14, fill: "#f3d36b" }, pt); sv("rect", { width: 14, height: 5, fill: "#c9a43a" }, pt);
    sv("rect", { width: 800, height: 420, fill: "url(#sky)" }, s);
    sv("circle", { cx: 715, cy: 62, r: 32, fill: "#ffd23f" }, s);
    [[120, 60], [220, 45], [520, 55]].forEach(([x, y]) => { const c = sv("g", { fill: "#fff", opacity: .9 }, s); sv("ellipse", { cx: x, cy: y, rx: 34, ry: 14 }, c); sv("ellipse", { cx: x + 22, cy: y - 8, rx: 22, ry: 14 }, c); });

    const items = [];
    const add = (id, naam, ans, draw, lx, ly) => { const g = sv("g", { class: "el", tabindex: 0, role: "button", "aria-label": naam }, s); draw(g); items.push({ id, naam, ans, g, lx, ly }); return g; };
    add("heuvels", "heuvels (reliëf)", "n", g => sv("path", { d: "M0 205 Q110 115 240 180 T520 160 T800 190 L800 250 L0 250 Z", fill: "#86b96b" }, g), 120, 150);
    add("bos", "bos (vegetatie)", "n", g => { for (let i = 0; i < 9; i++) { const x = 395 + i * 15 + (i % 2) * 4, y = 175 - (i % 3) * 8; sv("rect", { x: x - 2, y: y + 18, width: 4, height: 8, fill: "#6b4423" }, g); sv("path", { d: `M${x - 11} ${y + 20} L${x} ${y - 8} L${x + 11} ${y + 20} Z`, fill: i % 2 ? "#2f7d3b" : "#3d9447" }, g); } }, 460, 140);
    sv("rect", { x: 0, y: 240, width: 800, height: 145, fill: "#a9d18e" }, s);
    add("fabriek", "fabriek (industrie)", "m", g => {
      sv("rect", { x: 620, y: 196, width: 140, height: 52, fill: "#9aa3ad", stroke: "#4b5563", "stroke-width": 2 }, g);
      sv("path", { d: "M620 196 L655 180 L655 196 L690 180 L690 196 L725 180 L725 196 L760 180 L760 196 Z", fill: "#7b8591" }, g);
      sv("rect", { x: 640, y: 140, width: 12, height: 56, fill: "#b45309" }, g); sv("rect", { x: 735, y: 150, width: 12, height: 46, fill: "#b45309" }, g);
      [[646, 128, 9], [652, 112, 12], [662, 95, 15], [741, 138, 8], [748, 122, 11]].forEach(([x, y, r]) => sv("circle", { cx: x, cy: y, r, fill: "#cfd4da", opacity: .9 }, g));
      for (let i = 0; i < 4; i++) sv("rect", { x: 632 + i * 32, y: 216, width: 16, height: 14, fill: "#dbeafe" }, g);
    }, 690, 262);
    add("rivier", "rivier (water)", "n", g => sv("path", { d: "M440 240 C 460 280, 390 300, 455 330 S 575 360, 545 388", fill: "none", stroke: "#3b82f6", "stroke-width": 20, "stroke-linecap": "round" }, g), 560, 330);
    add("weg", "weg (verkeer)", "m", g => { sv("path", { d: "M0 272 C 220 262, 420 276, 800 262", fill: "none", stroke: "#6b7280", "stroke-width": 14 }, g); sv("path", { d: "M0 272 C 220 262, 420 276, 800 262", fill: "none", stroke: "#fff", "stroke-width": 2, "stroke-dasharray": "12 10" }, g); }, 90, 258);
    add("brug", "brug (verkeer)", "m", g => { sv("rect", { x: 418, y: 260, width: 58, height: 18, rx: 3, fill: "#a16207", stroke: "#713f12", "stroke-width": 2 }, g); sv("path", { d: "M418 260 L418 252 M476 260 L476 252 M418 254 L476 254", stroke: "#713f12", "stroke-width": 3 }, g); }, 447, 296);
    add("dorp", "dorp met kerk (bewoning)", "m", g => {
      [[300, 298], [335, 306], [372, 296]].forEach(([x, y], i) => { sv("rect", { x, y, width: 28, height: 24, fill: ["#fde68a", "#fecaca", "#e9d5ff"][i], stroke: "#7c2d12", "stroke-width": 1.5 }, g); sv("path", { d: `M${x - 3} ${y} L${x + 14} ${y - 15} L${x + 31} ${y} Z`, fill: "#b91c1c" }, g); sv("rect", { x: x + 10, y: y + 12, width: 8, height: 12, fill: "#7c2d12" }, g); });
      sv("rect", { x: 270, y: 280, width: 20, height: 42, fill: "#e5e7eb", stroke: "#374151", "stroke-width": 1.5 }, g); sv("path", { d: "M268 280 L280 252 L292 280 Z", fill: "#374151" }, g); sv("path", { d: "M280 244 L280 254 M276 248 L284 248", stroke: "#374151", "stroke-width": 2 }, g);
    }, 335, 345);
    add("akker", "akker (landbouw)", "m", g => sv("path", { d: "M25 300 L240 292 L262 372 L15 378 Z", fill: "url(#akker)", stroke: "#a16207", "stroke-width": 2 }, g), 135, 395);
    add("bodem", "bodem (doorsnede)", "n", g => { sv("rect", { x: 0, y: 384, width: 800, height: 36, fill: "#8b5e34" }, g); for (let i = 0; i < 40; i++) sv("circle", { cx: (i * 53) % 800 + 8, cy: 392 + (i * 7) % 24, r: 2 + (i % 3), fill: "#6b4423" }, g); }, 690, 402);

    const zones = sv("g", { class: "zones", visibility: "hidden" }, s);
    [["achtergrond", 0, 205, "#1d4ed8"], ["middengrond", 205, 290, "#7c3aed"], ["voorgrond", 290, 384, "#dc2626"]].forEach(([n, y1, y2, c]) => {
      sv("rect", { x: 0, y: y1, width: 800, height: y2 - y1, fill: c, opacity: .08 }, zones);
      sv("line", { x1: 0, x2: 800, y1: y2, y2: y2, stroke: c, "stroke-width": 2, "stroke-dasharray": "8 6" }, zones);
      const t = sv("text", { x: 790, y: y1 + 22, fill: c, "text-anchor": "end", class: "zone-t" }, zones); t.textContent = n.toUpperCase();
    });
    $("#sp-zones", box).addEventListener("click", e => { const on = zones.getAttribute("visibility") === "hidden"; zones.setAttribute("visibility", on ? "visible" : "hidden"); e.currentTarget.classList.toggle("on", on); });

    let found = new Set(), active = null;
    const ask = $("#sp-ask", box);
    items.forEach(it => {
      const go = () => {
        if (found.has(it.id)) { ask.innerHTML = `✔ <b>${esc(it.naam)}</b> heb je al gevonden. Zoek verder!`; return; }
        active = it; $$(".el", s).forEach(x => x.classList.remove("sel")); it.g.classList.add("sel");
        ask.innerHTML = `Je tikte op <b>${esc(it.naam)}</b>. Is dit…<div class="row" style="margin-top:8px"><button class="btn green small-btn" data-a="n">🌳 natuurlijk</button><button class="btn red small-btn" data-a="m">🏘️ menselijk</button></div>`;
        $$("button", ask).forEach(b => b.addEventListener("click", () => answer(b.dataset.a, b)));
      };
      it.g.addEventListener("click", go);
      it.g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    function answer(a, btn) {
      const it = active; if (!it) return;
      if (a === it.ans) {
        found.add(it.id); it.g.classList.remove("sel"); it.g.classList.add("ok", it.ans === "n" ? "nat" : "mens");
        const t = sv("text", { x: it.lx, y: it.ly, class: "el-label " + (it.ans === "n" ? "nat" : "mens") }, s); t.textContent = (it.ans === "n" ? "🌳 " : "🏘️ ") + it.naam;
        addStars(1, btn); $("#sp-count", box).textContent = `${found.size}/${items.length} gevonden`;
        ask.innerHTML = `<span class="good">✔ Juist!</span> ${it.ans === "n" ? "Dat heeft de natuur gemaakt." : "Dat heeft de mens gemaakt of aangelegd."}`;
        active = null;
        if (found.size === items.length) { ask.innerHTML = `<span class="good">🏆 Alles gevonden! Natuurlijk: reliëf, water, bodem, vegetatie. Menselijk: bewoning, verkeer, landbouw, industrie.</span>`; finish(ask); }
      } else {
        bump(ask);
        ask.innerHTML = `<span class="bad">✘ Nog eens denken!</span> ${it.ans === "m" ? "Heeft een mens dit gebouwd, aangelegd of ingezaaid?" : "Was dit er ook al zonder mensen?"}<div class="row" style="margin-top:8px"><button class="btn green small-btn" data-a="n">🌳 natuurlijk</button><button class="btn red small-btn" data-a="m">🏘️ menselijk</button></div>`;
        $$("button", ask).forEach(b => b.addEventListener("click", () => answer(b.dataset.a, b)));
      }
    }
  };

  /* --- 2. Lagentaart + relaties --- */
  GAMES.lagen = (box, finish) => {
    const lagen = [
      ["industrie", "s", "#9ca3af", "Fabrieken en bedrijven.", "🏭"], ["landbouw", "s", "#eab308", "Akkers en weiden.", "🚜"],
      ["infrastructuur", "s", "#6b7280", "Wegen, spoorwegen, kanalen, bruggen, havens, leidingen: alles wat plaatsen verbindt.", "🛣️"], ["bebouwing", "s", "#f97316", "Huizen en andere gebouwen: dorpen en steden.", "🏠"],
      ["vegetatie", "f", "#16a34a", "De plantengroei: bossen, grasland, heide. Ze hangt sterk af van bodem en reliëf.", "🌳"],
      ["reliëf", "f", "#65a30d", "Hoogteverschillen: heuvels, dalen, vlaktes.", "⛰️"], ["bodem", "f", "#92400e", "De bovenste laag waarin planten wortelen: zand, leem, klei…", "🟫"],
      ["ondergrond", "f", "#57534e", "Het gesteente onder de bodem: zand, klei, krijt, leisteen…", "🪨"]
    ];
    box.appendChild(h(`<div class="lagen-wrap">
      <div><p>🍰 <b>De landschapstaart:</b> tik op elke laag.</p>
        <div class="cake" id="cake">${lagen.map(([n, t, c, , e]) => `<button class="slab ${t}" style="--c:${c}" data-n="${n}">${e} ${n}</button>`).join("")}</div>
        <div class="cake-legend"><span class="sw s"></span> landgebruik door de mens <span class="sw f"></span> fysische laag (natuur)</div>
      </div>
      <div class="cake-info card" id="cake-info"><b>Tik op een laag</b> om te zien wat erin zit.<br><br>↕ <b>Verticale relatie</b> = verband tussen lagen <i>op dezelfde plaats</i>.<br>↔ <b>Horizontale relatie</b> = uitwisseling <i>tussen plaatsen</i>.</div>
    </div>`));
    const opened = new Set();
    $$(".slab", box).forEach(b => b.addEventListener("click", () => {
      const l = lagen.find(x => x[0] === b.dataset.n); opened.add(l[0]);
      $$(".slab", box).forEach(x => x.classList.toggle("on", x === b));
      $("#cake-info", box).innerHTML = `<div class="hand" style="font-size:1.8rem;color:${l[2]}">${l[4]} ${esc(l[0])}</div><span class="tag">${l[1] === "f" ? "fysische laag" : "landgebruik door de mens"}</span><p style="margin-top:8px">${esc(l[3])}</p><p class="muted small">${opened.size}/8 lagen bekeken</p>`;
    }));
    box.appendChild(h(`<p style="margin-top:18px">🧩 <b>Opdracht:</b> sorteer de voorbeelden. Is het een verticale of een horizontale relatie?</p>`));
    const sb = document.createElement("div"); box.appendChild(sb);
    mountSort(sb, ["relaties"], el => finish(el), 8);
  };

  /* --- 3. Soorten landschappen --- */
  GAMES.soorten = (box, finish) => {
    const kaarten = [["natuurlandschap", "🏔️🌲🦌🌲", "#dcfce7"], ["cultuurlandschap", "🏘️🛣️🌾", "#fde68a"], ["landelijk", "🌾🚜🐄🏡", "#fef9c3"], ["stedelijk", "🏢🏬🚋🏥", "#e0e7ff"], ["industrieel", "🏭🏭🛢️", "#e5e7eb"], ["havenlandschap", "⚓🚢🏗️📦", "#cffafe"], ["verkeerslandschap", "🛣️🚗🚆✈️", "#f3e8ff"], ["toeristisch", "🏖️🏨🎢⛷️", "#ffe4e6"]];
    const card = ([k, e, c]) => `<button class="scape" style="--bg:${c}" data-k="${k}"><span class="se">${e}</span><b>${esc(B[k].titel)}</b><span class="small muted">${esc(B[k].def)}</span></button>`;
    box.appendChild(h(`<div><p>🖼️ Tik op een kaart om het soort landschap te bekijken.</p>
      <div class="scape-tree"><div class="scape-col">${card(kaarten[0])}</div>
        <div class="scape-col cult">${card(kaarten[1])}<div class="scape-sub">${kaarten.slice(2).map(card).join("")}</div></div></div>
      <p style="margin-top:18px">🧩 <b>Opdracht 1:</b> natuur- of cultuurlandschap?</p><div id="sort-nc"></div>
      <p style="margin-top:18px">🧩 <b>Opdracht 2:</b> welk soort landschap is dit?</p></div>`));
    let ncDone = false, sDone = false;
    mountSort($("#sort-nc", box), ["natcult"], el => { ncDone = true; if (sDone) finish(el); }, 8);
    $$(".scape", box).forEach(b => b.addEventListener("click", () => openDetail(b.dataset.k, kaarten.map(x => x[0]))));
    const sb = document.createElement("div"); box.appendChild(sb);
    mountSort(sb, ["soorten"], el => { sDone = true; if (ncDone) finish(el); }, 10);
  };

  /* --- 4. Kompas + wereldgradennet --- */
  GAMES.kompas = (box, finish) => {
    box.appendChild(h(`<div class="two">
      <div class="card sub"><h3>🧭 Windroos-uitdaging</h3><p class="muted small">Klik op de juiste windrichting. 6 juist = ✔</p>
        <svg id="rose" viewBox="-160 -160 320 320" aria-label="Windroos"></svg>
        <div class="ask" id="rose-q"></div><p class="small muted">Juist: <b id="rose-n">0</b>/6</p></div>
      <div class="card sub"><h3>🌐 Wereldgradennet</h3><p class="muted small">Waar ligt de stad? Kies de juiste coördinaten. 5 juist = ✔</p>
        <svg id="grid" viewBox="0 0 720 380" aria-label="Wereldgradennet"></svg>
        <div class="small muted" id="grid-read">Beweeg over het net om de coördinaten te lezen.</div>
        <div class="ask" id="grid-q"></div><div class="answers grid-ans" id="grid-a"></div><p class="small muted">Juist: <b id="grid-n">0</b>/5</p></div>
    </div>`));
    let roseOk = 0, gridOk = 0, roseDone = false, gridDone = false;
    let oriDoneRef = () => false, extraDoneRef = () => false, brDoneRef = () => false;
    const check = el => { if (roseDone && gridDone && oriDoneRef() && brDoneRef() && extraDoneRef()) finish(el); };

    // Windroos
    const rose = $("#rose", box);
    const dirs = ["N", "NO", "O", "ZO", "Z", "ZW", "W", "NW"];
    const full = { N: "noord", NO: "noordoost", O: "oost", ZO: "zuidoost", Z: "zuid", ZW: "zuidwest", W: "west", NW: "noordwest" };
    sv("circle", { r: 150, fill: "#fff", stroke: "#23324a", "stroke-width": 3 }, rose);
    dirs.forEach((d, i) => {
      const a0 = (i * 45 - 22.5 - 90) * Math.PI / 180, a1 = (i * 45 + 22.5 - 90) * Math.PI / 180, R = 148;
      const g = sv("g", { class: "wedge", "data-d": d, tabindex: 0, role: "button", "aria-label": full[d] }, rose);
      sv("path", { d: `M0 0 L${R * Math.cos(a0)} ${R * Math.sin(a0)} A${R} ${R} 0 0 1 ${R * Math.cos(a1)} ${R * Math.sin(a1)} Z`, class: i % 2 ? "w2" : "w1" }, g);
      const am = (i * 45 - 90) * Math.PI / 180;
      const t = sv("text", { x: 112 * Math.cos(am), y: 112 * Math.sin(am), class: "wl" + (i % 2 ? " small" : "") }, g); t.textContent = d;
    });
    sv("path", { d: "M0 -70 L12 0 L0 70 L-12 0 Z", fill: "#e5e7eb", stroke: "#23324a", "stroke-width": 2 }, rose);
    sv("path", { d: "M0 -70 L12 0 L-12 0 Z", fill: "#d6334a" }, rose);
    sv("circle", { r: 6, fill: "#23324a" }, rose);
    const roseQs = () => {
      const d = pick(dirs);
      return pick([
        { q: `Klik op <b>${full[d]}</b>.`, a: d },
        { q: `Klik op <b>${d}</b>.`, a: d },
        { q: `Welke richting ligt <b>tegenover ${full[d]}</b>?`, a: dirs[(dirs.indexOf(d) + 4) % 8] },
        { q: `Waar staat de zon om <b>12 uur zonnetijd</b>?`, a: "Z" },
        { q: `Waar komt de zon <b>op</b>?`, a: "O" },
        { q: `Waar gaat de zon <b>onder</b>?`, a: "W" },
        { q: `Waar wijst de <b>kompasnaald</b> naar?`, a: "N" },
        { q: `Je kijkt naar het noorden en draait <b>een kwartslag naar rechts</b>. Waar kijk je nu?`, a: "O" }
      ]);
    };
    let rq = roseQs();
    const showRose = () => { $("#rose-q", box).innerHTML = rq.q; };
    $$(".wedge", rose).forEach(g => {
      const go = () => {
        if (g.dataset.d === rq.a) {
          g.classList.add("hit"); setTimeout(() => g.classList.remove("hit"), 600);
          roseOk++; addStars(1, g); $("#rose-n", box).textContent = Math.min(roseOk, 6);
          if (roseOk >= 6 && !roseDone) { roseDone = true; $("#rose-q", box).innerHTML = `<span class="good">✔ Windroos-kampioen!</span> Je mag gewoon verder oefenen.`; check(g); setTimeout(() => { rq = roseQs(); showRose(); }, 1600); return; }
          let n; do { n = roseQs(); } while (n.q === rq.q); rq = n; showRose();
        } else { bump($("#rose-q", box)); g.classList.add("miss"); setTimeout(() => g.classList.remove("miss"), 600); $("#rose-q", box).innerHTML = rq.q + ` <span class="bad">Dat is ${full[g.dataset.d]}. Probeer opnieuw!</span>`; }
      };
      g.addEventListener("click", go); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    showRose();

    // Wereldgradennet (equirectangulaire projectie)
    const grid = $("#grid", box);
    const X = lon => 20 + (lon + 180) / 360 * 680, Y = lat => 20 + (90 - lat) / 180 * 340;
    sv("rect", { x: 20, y: 20, width: 680, height: 340, fill: "#e0f2fe", stroke: "#23324a", "stroke-width": 2 }, grid);
    for (let lon = -150; lon <= 150; lon += 30) sv("line", { x1: X(lon), x2: X(lon), y1: 20, y2: 360, class: "gl" }, grid);
    for (let lat = -60; lat <= 60; lat += 30) sv("line", { x1: 20, x2: 700, y1: Y(lat), y2: Y(lat), class: "gl" }, grid);
    [[23.44, "Kreeftskeerkring"], [-23.44, "Steenbokskeerkring"], [66.56, "Noordpoolcirkel"], [-66.56, "Zuidpoolcirkel"]].forEach(([lat, n]) => {
      sv("line", { x1: 20, x2: 700, y1: Y(lat), y2: Y(lat), class: "gl special" }, grid);
      const t = sv("text", { x: 696, y: Y(lat) - 3, class: "gt sp" }, grid); t.textContent = n;
    });
    sv("line", { x1: 20, x2: 700, y1: Y(0), y2: Y(0), class: "gl eq" }, grid);
    sv("line", { x1: X(0), x2: X(0), y1: 20, y2: 360, class: "gl nm" }, grid);
    const lbl = (x, y, t, c = "gt") => { const e = sv("text", { x, y, class: c }, grid); e.textContent = t; };
    lbl(696, Y(0) - 4, "Evenaar 0°", "gt eqt"); lbl(X(0) + 4, 34, "Nulmeridiaan 0°", "gt nmt");
    [60, 30, -30, -60].forEach(l => lbl(24, Y(l) - 4, Math.abs(l) + "° " + (l > 0 ? "NB" : "ZB"), "gt ax"));
    [-120, -60, 60, 120].forEach(l => lbl(X(l) - 18, 374, Math.abs(l) + "° " + (l > 0 ? "OL" : "WL"), "gt ax"));
    lbl(X(-90) - 70, 52, "noordelijk halfrond", "gt hf"); lbl(X(-90) - 70, 350, "zuidelijk halfrond", "gt hf");
    lbl(30, Y(0) + 36, "← westelijk halfrond", "gt hf"); lbl(X(0) + 14, Y(0) + 36, "oostelijk halfrond →", "gt hf");
    const dot = sv("g", {}, grid);
    const dc = sv("circle", { r: 8, class: "city" }, dot);
    const dt = sv("text", { class: "city-t" }, dot);
    const pt = grid.createSVGPoint();
    grid.addEventListener("pointermove", e => {
      pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(grid.getScreenCTM().inverse());
      if (p.x < 20 || p.x > 700 || p.y < 20 || p.y > 360) return;
      const lon = Math.round((p.x - 20) / 680 * 360 - 180), lat = Math.round(90 - (p.y - 20) / 340 * 180);
      $("#grid-read", box).innerHTML = `Je wijst: <b>${Math.abs(lat)}° ${lat >= 0 ? "NB" : "ZB"}, ${Math.abs(lon)}° ${lon >= 0 ? "OL" : "WL"}</b>`;
    });
    const fmt = (lat, lon) => `${Math.abs(lat)}° ${lat >= 0 ? "NB" : "ZB"}, ${Math.abs(lon)}° ${lon >= 0 ? "OL" : "WL"}`;
    let lastCity = null;
    function nextCity() {
      let c; do { c = pick(GEO.steden); } while (c === lastCity); lastCity = c;
      dc.setAttribute("cx", X(c.lon)); dc.setAttribute("cy", Y(c.lat));
      dt.setAttribute("x", X(c.lon) + (c.lon > 120 ? -12 : 12)); dt.setAttribute("y", Y(c.lat) - 10); dt.setAttribute("text-anchor", c.lon > 120 ? "end" : "start"); dt.textContent = c.naam;
      $("#grid-q", box).innerHTML = `Wat is de sterrenkundige ligging van <b>${c.naam}</b>?`;
      const right = fmt(c.lat, c.lon);
      const opts = new Set([right]);
      const variants = [fmt(-c.lat || 10, c.lon), fmt(c.lat, -c.lon || 20), fmt(-c.lat || -15, -c.lon || -30), fmt(Math.min(85, Math.abs(c.lon) % 90) * Math.sign(c.lat || 1), c.lat * 2)];
      for (const v of shuffle(variants)) { if (opts.size >= 4) break; opts.add(v); }
      const a = $("#grid-a", box); a.innerHTML = "";
      shuffle([...opts]).forEach(o => {
        const b = document.createElement("button"); b.className = "answer"; b.textContent = o;
        b.addEventListener("click", () => {
          $$(".answer", a).forEach(x => { x.disabled = true; if (x.textContent === right) x.classList.add("correct"); });
          if (o === right) {
            gridOk++; addStars(1, b); $("#grid-n", box).textContent = Math.min(gridOk, 5);
            $("#grid-q", box).innerHTML = `<span class="good">✔ Juist!</span> ${c.naam} ligt op ${right}.`;
            if (gridOk >= 5 && !gridDone) { gridDone = true; check(b); }
          } else {
            b.classList.add("wrong");
            $("#grid-q", box).innerHTML = `<span class="bad">✘</span> ${c.naam} ligt ${c.lat >= 0 ? "boven" : "onder"} de evenaar (${c.lat >= 0 ? "NB" : "ZB"}) en ${c.lon >= 0 ? "rechts" : "links"} van de nulmeridiaan (${c.lon >= 0 ? "OL" : "WL"}).`;
          }
          setTimeout(nextCity, o === right ? 1400 : 3200);
        });
        a.appendChild(b);
      });
    }
    nextCity();

    // Breedteligging: stad → NB/ZB en NB/ZB → stad
    box.appendChild(h(`<div class="card sub" style="margin-top:16px"><h3>📏 Breedteligging: NB of ZB?</h3>
      <p class="muted small">Breedtecirkels liggen om de 10°. Boven de evenaar = <b>noorderbreedte (NB)</b>, eronder = <b>zuiderbreedte (ZB)</b>. 8 juist = ✔</p>
      <div class="row sort-modes" id="br-m"><button class="btn ghost small-btn" data-m="mix" aria-pressed="true">🔀 Gemengd</button><button class="btn ghost small-btn" data-m="a" aria-pressed="false">🏙️ Stad → breedte</button><button class="btn ghost small-btn" data-m="b" aria-pressed="false">📏 Breedte → stad</button></div>
      <div class="ask" id="br-q"></div>
      <div class="mg-wrap"><svg id="br-svg" class="mg-svg" viewBox="0 0 720 336" aria-label="Wereldkaart met breedtecirkels"></svg></div>
      <div class="feedback" id="br-f" aria-live="polite"></div><p class="small muted">Juist: <b id="br-n">0</b>/8 · Reeks: <b id="br-s">0</b> 🔥</p></div>`));
    let brOk = 0, brDone = false, brStreak = 0, brMode = "mix", bq = null, brLock = false; brDoneRef = () => brDone;
    const bsv = $("#br-svg", box), BXp = lon => (lon + 180) * 2, BYp = lat => (84 - lat) * 2;
    const brTxt = l => l === 0 ? "0° (evenaar)" : `${Math.abs(l)}° ${l > 0 ? "NB" : "ZB"}`;
    sv("rect", { x: 0, y: 0, width: 720, height: 336, fill: "#dbeafe" }, bsv);
    window.KAARTEN.wereld.land.forEach(l => sv("path", { d: l.d, fill: "#e7e5e4", stroke: "#a8a29e", "stroke-width": .35 }, bsv));
    const brLines = sv("g", { class: "br-lines" }, bsv);
    for (let l = 80; l >= -80; l -= 10) {
      const y = BYp(l), g = sv("g", { class: "br-par" + (l === 0 ? " eq" : ""), "data-lat": l }, brLines);
      sv("line", { x1: 0, x2: 720, y1: y, y2: y, class: "br-ln" }, g);
      sv("line", { x1: 0, x2: 720, y1: y, y2: y, class: "br-hit" }, g);
      sv("text", { x: 4, y: y - 2, class: "br-t" }, g).textContent = brTxt(l).replace(" (evenaar)", " evenaar");
      sv("text", { x: 716, y: y - 2, class: "br-t", "text-anchor": "end" }, g).textContent = brTxt(l).replace(" (evenaar)", "");
    }
    const brCities = sv("g", { class: "br-cities" }, bsv);
    function brDot(c, cls) {
      const g = sv("g", { class: "br-city " + cls, "data-n": c.naam }, brCities);
      sv("circle", { cx: BXp(c.lon), cy: BYp(c.lat), r: 12, class: "br-chit" }, g);
      sv("circle", { cx: BXp(c.lon), cy: BYp(c.lat), r: 5.5, class: "br-cdot" }, g);
      const t = sv("text", { x: BXp(c.lon) + (c.lon > 120 ? -9 : 9), y: BYp(c.lat) + 4, class: "br-cn", "text-anchor": c.lon > 120 ? "end" : "start" }, g); t.textContent = c.naam;
      return g;
    }
    let brLast = null;
    function brNext() {
      brLock = false; brCities.innerHTML = ""; $("#br-f", box).textContent = "";
      $$(".br-par", bsv).forEach(p => p.classList.remove("good", "bad"));
      let c; do { c = pick(GEO.steden); } while (c === brLast); brLast = c;
      const type = brMode === "mix" ? pick(["a", "b"]) : brMode;
      bsv.setAttribute("class", "mg-svg br-" + type);
      if (type === "a") {
        bq = { type, c }; brDot(c, "show");
        $("#br-q", box).innerHTML = `Op welke breedte ligt <b>${c.naam}</b>? Tik op de breedtecirkel die het dichtst bij de stad ligt.`;
      } else {
        const others = shuffle(GEO.steden.filter(x => x !== c && Math.abs(x.lat - c.lat) >= 8));
        const mirror = others.find(x => Math.abs(x.lat + c.lat) <= 4 && Math.abs(c.lat) > 6);
        const picked = [c];
        for (const x of [...(mirror ? [mirror] : []), ...others]) { if (picked.length >= 6) break; if (!picked.includes(x) && picked.every(y => Math.hypot(x.lat - y.lat, x.lon - y.lon) >= 18)) picked.push(x); }
        const opts = shuffle(picked);
        bq = { type, c }; opts.forEach(o => brDot(o, "hide"));
        $("#br-q", box).innerHTML = `Welke stad ligt op <b>${brTxt(c.lat)}</b>? Tik op de juiste stip.`;
      }
    }
    function brGood(el, msg) {
      brLock = true; brOk++; brStreak++; addStars(1, el); $("#br-n", box).textContent = Math.min(brOk, 8); $("#br-s", box).textContent = brStreak;
      $("#br-f", box).innerHTML = `<span class="good">✔ Juist!</span> ${msg}`;
      $$(".br-city", bsv).forEach(x => x.classList.replace("hide", "show"));
      if (brOk >= 8 && !brDone) { brDone = true; check(el); }
      setTimeout(brNext, 2200);
    }
    function brBad(msg) { brStreak = 0; $("#br-s", box).textContent = 0; bump($("#br-q", box)); $("#br-f", box).innerHTML = `<span class="bad">✘ Nog niet.</span> ${msg}`; }
    bsv.addEventListener("click", e => {
      if (brLock || !bq) return;
      if (bq.type === "a") {
        const par = e.target.closest(".br-par"); if (!par) return;
        const l = +par.dataset.lat, c = bq.c;
        if (Math.abs(c.lat - l) <= 5) { par.classList.add("good"); brGood(par, `${c.naam} ligt op ongeveer ${brTxt(c.lat)}.`); }
        else { par.classList.add("bad"); setTimeout(() => par.classList.remove("bad"), 700);
          brBad((c.lat >= 0) !== (l >= 0) && l !== 0 ? `${c.naam} ligt ${c.lat >= 0 ? "boven" : "onder"} de evenaar, dus op ${c.lat >= 0 ? "noorderbreedte (NB)" : "zuiderbreedte (ZB)"}.` : `Zoek de breedtecirkel die het dichtst bij de stip van ${c.naam} ligt.`); }
      } else {
        const g = e.target.closest(".br-city"); if (!g) return;
        const o = GEO.steden.find(x => x.naam === g.dataset.n);
        if (o === bq.c) brGood(g, `${o.naam} ligt op ${brTxt(o.lat)}.`);
        else { g.classList.replace("hide", "show"); g.classList.add("wrong");
          brBad(`Dat is ${o.naam}, op ${brTxt(o.lat)}. ${(o.lat >= 0) !== (bq.c.lat >= 0) ? `Let op: ${bq.c.lat >= 0 ? "NB = boven" : "ZB = onder"} de evenaar!` : "Volg de breedtecirkel naar links of rechts."}`); }
      }
    });
    $$("#br-m button", box).forEach(b => b.addEventListener("click", () => { brMode = b.dataset.m; $$("#br-m button", box).forEach(x => x.setAttribute("aria-pressed", x === b)); brNext(); }));
    brNext();

    // Oriënteren: "X ligt ten ___ van Y"
    box.appendChild(h(`<div class="card sub" style="margin-top:16px"><h3>🗺️ Ligt het ten noorden, zuiden, oosten of westen?</h3>
      <p class="muted small">Vul de windrichting in. Tip: vertrek in gedachten vanuit de <b>tweede</b> plaats en kijk in welke richting de eerste ligt. 8 juist = ✔</p>
      <div class="row sort-modes" id="or-m"><button class="btn ghost small-btn" data-m="be" aria-pressed="true">🇧🇪 België</button><button class="btn ghost small-btn" data-m="eu" aria-pressed="false">🇪🇺 Europa</button><button class="btn ghost small-btn" data-m="mix" aria-pressed="false">🔀 Gemengd</button></div>
      <div class="or-grid"><div><p class="or-zin" id="or-q"></p>
        <div class="or-rose" id="or-a">${["NW", "N", "NO", "W", "", "O", "ZW", "Z", "ZO"].map(d => d ? `<button class="btn ghost" data-d="${d}">${full[d]}en</button>` : `<span class="or-c">🧭</span>`).join("")}</div>
        <div class="feedback" id="or-f" aria-live="polite"></div><p class="small muted">Juist: <b id="or-n">0</b>/8 · Reeks: <b id="or-s">0</b> 🔥</p></div>
        <svg id="or-svg" viewBox="0 0 260 260" aria-label="Schets van de ligging"></svg></div></div>`));
    let oriOk = 0, oriDone = false; oriDoneRef = () => oriDone; let oriStreak = 0, orMode = "be", oq = null;
    const bearing = (a, b) => { const dx = (a.lon - b.lon) * Math.cos(b.lat * Math.PI / 180), dy = a.lat - b.lat; return { ang: (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360, dist: Math.hypot(dx, dy), dx, dy }; };
    function beQ() {
      for (let k = 0; k < 200; k++) {
        const [a, b] = shuffle(GEO.belgie).slice(0, 2); const r = bearing(a, b);
        const sec = Math.round(r.ang / 45) % 8, off = Math.abs(((r.ang - sec * 45) + 540) % 360 - 180);
        if (off <= 14 && r.dist > .25) return { x: a, y: b, ok: [dirs[sec]], r };
      }
    }
    function euQ() { const [x, y, ok] = pick(GEO.landParen); const X = { naam: x, lat: GEO.landen[x][0], lon: GEO.landen[x][1] }, Y = { naam: y, lat: GEO.landen[y][0], lon: GEO.landen[y][1] }; return { x: X, y: Y, ok, r: bearing(X, Y) }; }
    function nextOri() {
      oq = (orMode === "be" || (orMode === "mix" && Math.random() < .5)) ? beQ() : euQ();
      $("#or-q", box).innerHTML = `<b>${oq.x.naam}</b> ligt ten <span class="blank">______</span> van <b>${oq.y.naam}</b>.`;
      $("#or-f", box).textContent = ""; $$("#or-a button", box).forEach(b => { b.disabled = false; b.classList.remove("correct", "wrong"); });
      drawOri(false);
    }
    function drawOri(show) {
      const s = $("#or-svg", box); s.innerHTML = "";
      sv("rect", { x: 1, y: 1, width: 258, height: 258, rx: 12, fill: "#f8fafc", stroke: "#cbd5e1" }, s);
      sv("path", { d: "M230 18 L238 42 L230 37 L222 42 Z", fill: "#23324a" }, s); sv("text", { x: 230, y: 56, "text-anchor": "middle", "font-weight": 800, "font-size": 12 }, s).textContent = "N";
      const c = 130, R = 85, nx = oq.r.dx / oq.r.dist, ny = oq.r.dy / oq.r.dist;
      sv("circle", { cx: c, cy: c, r: 7, fill: "#2563eb" }, s); sv("text", { x: c, y: c + 22, "text-anchor": "middle", class: "or-lbl" }, s).textContent = oq.y.naam;
      if (!show) { sv("text", { x: c, y: 40, "text-anchor": "middle", class: "or-lbl muted" }, s).textContent = "Waar ligt " + oq.x.naam + "?"; return; }
      const X = c + nx * R, Y = c - ny * R;
      sv("line", { x1: c, y1: c, x2: X, y2: Y, stroke: "#d6334a", "stroke-width": 3, "stroke-dasharray": "6 4" }, s);
      sv("circle", { cx: X, cy: Y, r: 7, fill: "#d6334a" }, s); sv("text", { x: X, y: Y + (ny > 0 ? -12 : 22), "text-anchor": "middle", class: "or-lbl" }, s).textContent = oq.x.naam;
    }
    $$("#or-a button", box).forEach(b => b.addEventListener("click", () => {
      const ok = oq.ok.includes(b.dataset.d);
      if (ok) {
        $$("#or-a button", box).forEach(x => x.disabled = true); b.classList.add("correct");
        oriOk++; oriStreak++; addStars(1, b); $("#or-n", box).textContent = Math.min(oriOk, 8); $("#or-s", box).textContent = oriStreak;
        $("#or-q", box).innerHTML = `<b>${oq.x.naam}</b> ligt ten <span class="fill">${full[b.dataset.d]}en</span> van <b>${oq.y.naam}</b>.`;
        $("#or-f", box).innerHTML = `<span class="good">✔ Juist!</span>${oq.ok.length > 1 ? ` (${oq.ok.map(d => full[d] + "en").join(" of ")} is allebei goed)` : ""}`;
        drawOri(true);
        if (oriOk >= 8 && !oriDone) { oriDone = true; check(b); }
        setTimeout(nextOri, 2200);
      } else {
        b.classList.add("wrong"); b.disabled = true; oriStreak = 0; $("#or-s", box).textContent = 0;
        $("#or-f", box).innerHTML = `<span class="bad">✘ Nog niet.</span> Sta in gedachten in <b>${oq.y.naam}</b>. In welke richting moet je gaan om in <b>${oq.x.naam}</b> te komen?`;
      }
    }));
    $$("#or-m button", box).forEach(b => b.addEventListener("click", () => { orMode = b.dataset.m; $$("#or-m button", box).forEach(x => x.setAttribute("aria-pressed", x === b)); nextOri(); }));
    nextOri();

    /* ---- Manieren van oriënteren ---- */
    const mp = { kaart: false, zon: false, uur: false, hulp: false };
    extraDoneRef = () => mp.kaart && mp.zon && mp.uur && mp.hulp;
    const W4 = ["noorden", "oosten", "zuiden", "westen"];
    const W8 = ["noorden", "noordoosten", "oosten", "zuidoosten", "zuiden", "zuidwesten", "westen", "noordwesten"];
    const md = a => ((a % 360) + 360) % 360;
    const svgPt = (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    box.appendChild(h(`<div class="mo-head"><h3>🧭 Manieren van oriënteren</h3><p class="muted small">Met een <b>kaart</b> (+ kompas of herkenbare landschapselementen), met de <b>zon</b> of met een <b>uurwerk</b>. En welk <b>hulpmiddel</b> kies je om de weg te vinden?</p></div>`));
    box.appendChild(h(`<div class="two mo-two">
      <div class="card sub"><h3>🗺️ Kaart oriënteren</h3><p class="muted small">Draai de kaart tot ze juist ligt. Druk dan op <b>Klaar</b>. 5 juist = ✔</p>
        <div class="ask" id="ok-q"></div>
        <div class="ok-wrap"><svg id="ok-svg" viewBox="0 0 320 320" aria-label="Kaart om te draaien"></svg><div id="ok-side"></div></div>
        <div class="row ok-btns"><button class="btn ghost" id="ok-l" aria-label="Draai links">⟲ links</button><button class="btn ghost" id="ok-r" aria-label="Draai rechts">rechts ⟳</button><button class="btn" id="ok-go">✔ Klaar</button></div>
        <div class="feedback" id="ok-f" aria-live="polite"></div><p class="small muted">Juist: <b id="ok-n">0</b>/5</p></div>
      <div class="card sub"><h3>☀️ Oriënteren met de zon</h3><p class="muted small">’s Ochtends staat de zon in het <b>oosten</b>, om 12 uur zonnetijd in het <b>zuiden</b>, ’s avonds in het <b>westen</b>. Je schaduw valt aan de andere kant. 6 juist = ✔</p>
        <div class="ask" id="zs-q"></div><svg id="zs-svg" viewBox="0 0 280 280" aria-label="Zon en schaduw"></svg>
        <div class="row zs-btns" id="zs-a">${W4.map(w => `<button class="btn ghost" data-w="${w}">${w}</button>`).join("")}</div>
        <div class="feedback" id="zs-f" aria-live="polite"></div><p class="small muted">Juist: <b id="zs-n">0</b>/6</p></div>
    </div>`));
    box.appendChild(h(`<div class="two mo-two">
      <div class="card sub"><h3>⌚ Oriënteren met een uurwerk</h3><p class="muted small"><b>Stap 1:</b> draai het uurwerk tot de <b>kleine wijzer naar de zon</b> wijst. <b>Stap 2:</b> tik op de rand <b>halverwege</b> tussen de kleine wijzer en de <b>12</b> (wintertijd ❄️) of de <b>1</b> (zomertijd 🌞). Daar ligt het <b>zuiden</b>. 5 juist = ✔</p>
        <div class="ask" id="uw-q"></div><svg id="uw-svg" viewBox="0 0 320 320" aria-label="Uurwerk en zon"></svg>
        <div class="row ok-btns" id="uw-rb"><button class="btn ghost" id="uw-l" aria-label="Draai links">⟲ links</button><button class="btn ghost" id="uw-r" aria-label="Draai rechts">rechts ⟳</button><button class="btn" id="uw-go">✔ Wijst naar de zon</button></div>
        <div class="feedback" id="uw-f" aria-live="polite"></div><p class="small muted">Juist: <b id="uw-n">0</b>/5</p></div>
      <div class="card sub"><h3>🧳 Welk hulpmiddel is het best?</h3><p class="muted small">Papieren kaart, routeplanner of gps? Tip: <b>vooraf</b> plannen = routeplanner, <b>onderweg</b> live = gps, <b>overzicht</b> zonder batterij = papieren kaart. 8 juist = ✔</p>
        <div class="ask hm-s" id="hm-q"></div>
        <div class="answers hm-a" id="hm-a"><button class="answer" data-a="k">🗺️ Papieren kaart</button><button class="answer" data-a="r">💻 Routeplanner</button><button class="answer" data-a="g">🛰️ Gps</button></div>
        <div class="feedback" id="hm-f" aria-live="polite"></div><button class="btn small-btn" id="hm-next" hidden>Volgende →</button><p class="small muted">Juist: <b id="hm-n">0</b>/8</p></div>
    </div>`));

    // 1. Kaart oriënteren (kompas of landschapselementen)
    const EL = [["⛪", "kerk"], ["🏰", "kasteel"], ["🌲", "bos"], ["🌉", "brug"], ["🏭", "fabriek"], ["🚉", "station"], ["🗼", "toren"], ["🏡", "boerderij"]];
    const okSvg = $("#ok-svg", box);
    let okRot = 0, okRound = 0, okOk = 0, okQ = null, okLock = false;
    function okNew() {
      okLock = false; okRound++;
      const mode = okRound % 2 ? "kompas" : "land";
      const els = shuffle(EL).slice(0, 4), base = pick([0, 45, 90, 135, 180, 225, 270, 315]);
      const angs = [base, base + 90, base + 270, base + pick([135, 180, 225])].map(md);
      okQ = { mode, items: els.map((e, i) => ({ e, a: angs[i] })), C: pick([0, 45, 90, 135, 180, 225, 270, 315]) };
      do { okRot = pick([0, 45, 90, 135, 180, 225, 270, 315]); } while (okIsRight());
      const side = $("#ok-side", box);
      if (mode === "kompas") {
        $("#ok-q", box).innerHTML = `🧭 <b>Met een kompas:</b> draai de kaart tot de <b>noordpijl op de kaart</b> dezelfde kant op wijst als de <b>rode kompasnaald</b>.`;
        side.innerHTML = `<svg viewBox="-50 -50 100 100" class="ok-comp" aria-label="Kompas"><circle r="46" fill="#fff" stroke="#23324a" stroke-width="3"/><g transform="rotate(${okQ.C})"><path d="M0 -38 L7 0 L-7 0 Z" fill="#d6334a"/><path d="M0 38 L7 0 L-7 0 Z" fill="#cbd5e1"/></g><circle r="4" fill="#23324a"/></svg><div class="small muted">jouw kompas</div>`;
      } else {
        const [f, r, l] = okQ.items;
        $("#ok-q", box).innerHTML = `👀 <b>Met landschapselementen:</b> vóór je zie je de <b>${f.e[1]}</b>, rechts de <b>${r.e[1]}</b> en links de <b>${l.e[1]}</b>. Draai de kaart zodat ze klopt met wat je ziet.`;
        side.innerHTML = `<div class="ok-view" aria-label="Wat je ziet"><span><i>${l.e[0]}</i>links</span><span class="front"><i>${f.e[0]}</i>vóór je</span><span><i>${r.e[0]}</i>rechts</span></div><div class="small muted">wat je ziet</div>`;
      }
      $("#ok-f", box).textContent = ""; okDraw();
    }
    function okIsRight() { return okQ.mode === "kompas" ? md(okRot) === md(okQ.C) : md(okQ.items[0].a + okRot) === 0; }
    function okDraw() {
      okSvg.innerHTML = "";
      const g = sv("g", { class: "ok-map", style: `transform: rotate(${okRot}deg)` }, okSvg);
      sv("rect", { x: 50, y: 50, width: 220, height: 220, rx: 6, fill: "#fef9c3", stroke: "#23324a", "stroke-width": 3 }, g);
      sv("path", { d: "M60 230 Q120 200 160 215 T262 190", fill: "none", stroke: "#60a5fa", "stroke-width": 5 }, g);
      sv("path", { d: "M160 60 L160 262", stroke: "#94a3b8", "stroke-width": 4, "stroke-dasharray": "2 0" }, g);
      sv("path", { d: "M248 60 L256 84 L248 78 L240 84 Z", fill: "#23324a" }, g);
      sv("text", { x: 248, y: 98, "text-anchor": "middle", class: "ok-n" }, g).textContent = "N";
      okQ.items.forEach(({ e, a }) => {
        const r = a * Math.PI / 180, x = 160 + 78 * Math.sin(r), y = 160 - 78 * Math.cos(r);
        sv("text", { x, y: y + 9, "text-anchor": "middle", class: "ok-e" }, g).textContent = e[0];
        sv("text", { x, y: y + 26, "text-anchor": "middle", class: "ok-l" }, g).textContent = e[1];
      });
      sv("circle", { cx: 160, cy: 160, r: 9, fill: "#d6334a", stroke: "#fff", "stroke-width": 3 }, g);
      sv("text", { x: 160, y: 146, "text-anchor": "middle", class: "ok-l" }, g).textContent = "jij";
      sv("path", { d: "M160 8 L170 26 L150 26 Z", fill: "#16a34a" }, okSvg);
      sv("text", { x: 160, y: 42, "text-anchor": "middle", class: "ok-l" }, okSvg).textContent = "vóór je";
    }
    const okTurn = d => { if (okLock) return; okRot += d; $(".ok-map", okSvg).style.transform = `rotate(${okRot}deg)`; };
    $("#ok-l", box).addEventListener("click", () => okTurn(-45));
    $("#ok-r", box).addEventListener("click", () => okTurn(45));
    $("#ok-go", box).addEventListener("click", e => {
      if (okLock) return;
      if (okIsRight()) {
        okLock = true; okOk++; addStars(1, e.target); $("#ok-n", box).textContent = Math.min(okOk, 5);
        $("#ok-f", box).innerHTML = `<span class="good">✔ De kaart ligt juist!</span> ` + (okQ.mode === "kompas" ? "Noordpijl en kompasnaald wijzen dezelfde kant op." : `De ${okQ.items[0].e[1]} ligt nu vóór je op de kaart.`);
        if (okOk >= 5 && !mp.kaart) { mp.kaart = true; check(e.target); }
        setTimeout(okNew, 2000);
      } else {
        bump($("#ok-q", box));
        $("#ok-f", box).innerHTML = `<span class="bad">✘ Nog niet juist.</span> ` + (okQ.mode === "kompas" ? "Kijk naar de zwarte noordpijl op de kaart: wijst hij naar dezelfde kant als de rode naald?" : `De ${okQ.items[0].e[1]} moet op de kaart <b>boven</b> (vóór je) liggen.`);
      }
    });
    okNew();

    // 2. Zon en schaduw
    const ZT = [{ t: "’s ochtends (± 7 uur)", a: 90, z: "oosten" }, { t: "om 12 uur zonnetijd", a: 180, z: "zuiden" }, { t: "’s avonds (± 19 uur, zomer)", a: 270, z: "westen" }];
    const zsSvg = $("#zs-svg", box);
    let zsOk = 0, zq = null;
    function zsNew() {
      const t = pick(ZT), s = pick([0, 90, 180, 270]);
      let q; do { q = pick([0, 90, 180, 270]); } while (q === s);
      const shadow = q === md(s + 180) && Math.random() < .7;
      zq = { t, s, q, shadow, ans: W4[md(t.a - s + q) / 90] };
      $("#zs-q", box).innerHTML = `Het is <b>${t.t}</b>. ` + (shadow ? `Naar welke windrichting valt je <b>schaduw</b>?` : `Welke windrichting ligt bij het <b>vraagteken</b>?`);
      $("#zs-f", box).textContent = ""; $$("#zs-a button", box).forEach(b => { b.disabled = false; b.classList.remove("correct", "wrong"); });
      zsDraw(false);
    }
    function zsDraw(show) {
      zsSvg.innerHTML = ""; const c = 140, P = (a, r) => [c + r * Math.sin(a * Math.PI / 180), c - r * Math.cos(a * Math.PI / 180)];
      sv("rect", { x: 1, y: 1, width: 278, height: 278, rx: 14, fill: "#dcfce7", stroke: "#86efac" }, zsSvg);
      const [sx, sy] = P(zq.s, 105), [hx, hy] = P(zq.s + 180, 70);
      sv("line", { x1: c, y1: c, x2: hx, y2: hy, stroke: "#475569", "stroke-width": 14, "stroke-linecap": "round", opacity: .45 }, zsSvg);
      if (!zq.shadow) sv("text", { x: sx, y: sy + 14, "text-anchor": "middle", class: "zs-sun" }, zsSvg).textContent = "☀️";
      else sv("text", { x: sx, y: sy + 6, "text-anchor": "middle", class: "zs-lbl muted" }, zsSvg).textContent = "(zon)";
      sv("text", { x: c, y: c + 12, "text-anchor": "middle", class: "zs-kid" }, zsSvg).textContent = "🧍";
      if (!zq.shadow) { const [qx, qy] = P(zq.q, 112); sv("text", { x: qx, y: qy + 10, "text-anchor": "middle", class: "zs-q" }, zsSvg).textContent = show ? "" : "?"; }
      else { sv("text", { x: hx, y: hy + (Math.abs(hy - c) < 5 ? 26 : (hy > c ? 26 : -12)), "text-anchor": "middle", class: "zs-lbl" }, zsSvg).textContent = "schaduw"; }
      if (show) [0, 90, 180, 270].forEach(q => { const [x, y] = P(q, 120); sv("text", { x, y: y + 6, "text-anchor": "middle", class: "zs-w" + (q === zq.q ? " hit" : "") }, zsSvg).textContent = W4[md(zq.t.a - zq.s + q) / 90][0].toUpperCase(); });
    }
    $$("#zs-a button", box).forEach(b => b.addEventListener("click", () => {
      if (b.dataset.w === zq.ans) {
        $$("#zs-a button", box).forEach(x => x.disabled = true); b.classList.add("correct");
        zsOk++; addStars(1, b); $("#zs-n", box).textContent = Math.min(zsOk, 6);
        $("#zs-f", box).innerHTML = `<span class="good">✔ Juist!</span> ${zq.t.t[0].toUpperCase() + zq.t.t.slice(1)} staat de zon in het ${zq.t.z}.`;
        zsDraw(true);
        if (zsOk >= 6 && !mp.zon) { mp.zon = true; check(b); }
        setTimeout(zsNew, 2200);
      } else {
        b.classList.add("wrong"); b.disabled = true;
        $("#zs-f", box).innerHTML = `<span class="bad">✘</span> Tip: ${zq.t.t} staat de zon in het <b>${zq.t.z}</b>.` + (zq.shadow ? " Je schaduw valt aan de <b>andere kant</b>." : " Zoek dan het vraagteken: rechts, links of tegenover de zon?");
      }
    }));
    zsNew();

    // 3. Uurwerk
    const uwSvg = $("#uw-svg", box);
    let uwOk = 0, uq = null;
    function uwNew() {
      const zomer = Math.random() < .5, hr = zomer ? pick([8, 9, 10, 11, 13, 14, 15, 16, 17, 18]) : pick([7, 8, 9, 10, 11, 13, 14, 15, 16, 17]);
      const hA = (hr % 12) * 30, ref = zomer ? 30 : 0, d = md(hA - ref + 180) - 180;
      uq = { zomer, hr, hA, ref, mid: md(ref + d / 2), S: pick([0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]), phase: 1 };
      do { uq.R = pick([0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]); } while (md(uq.R + hA) === uq.S);
      $("#uw-q", box).innerHTML = `Het is <b>${hr}:00</b> · ${zomer ? "zomertijd 🌞 → gebruik de <b>1</b>" : "wintertijd ❄️ → gebruik de <b>12</b>"}. <b>Stap 1:</b> draai de kleine wijzer naar de zon.`;
      $("#uw-f", box).textContent = ""; $("#uw-rb", box).hidden = false; uwDraw();
    }
    function uwDraw(click) {
      uwSvg.innerHTML = ""; const c = 160, P = (a, r) => [c + r * Math.sin(a * Math.PI / 180), c - r * Math.cos(a * Math.PI / 180)];
      sv("rect", { x: 1, y: 1, width: 318, height: 318, rx: 14, fill: "#f0f9ff", stroke: "#bae6fd" }, uwSvg);
      const [sx, sy] = P(uq.S, 138); sv("text", { x: sx, y: sy + 12, "text-anchor": "middle", class: "zs-sun" }, uwSvg).textContent = "☀️";
      const g = sv("g", { class: "uw-clock", style: `transform: rotate(${uq.R}deg)` }, uwSvg);
      sv("circle", { cx: c, cy: c, r: 98, fill: "#fff", stroke: "#23324a", "stroke-width": 5 }, g);
      for (let i = 1; i <= 12; i++) {
        const [x, y] = P(i * 30, 80), hl = (uq.zomer && i === 1) || (!uq.zomer && i === 12);
        sv("text", { x, y: y + 6, "text-anchor": "middle", class: "uw-num" + (hl ? " hl" : "") }, g).textContent = i;
      }
      const [hx, hy] = P(uq.hA, 56); sv("line", { x1: c, y1: c, x2: hx, y2: hy, stroke: "#23324a", "stroke-width": 8, "stroke-linecap": "round" }, g);
      sv("line", { x1: c, y1: c, x2: c, y2: c - 78, stroke: "#64748b", "stroke-width": 4, "stroke-linecap": "round" }, g);
      sv("circle", { cx: c, cy: c, r: 6, fill: "#d6334a" }, g);
      if (uq.phase === 3) {
        const zA = uq.R + uq.mid, [zx, zy] = P(zA, 112), [nx, ny] = P(zA + 180, 112);
        sv("line", { x1: nx, y1: ny, x2: zx, y2: zy, stroke: "#16a34a", "stroke-width": 3, "stroke-dasharray": "6 4" }, uwSvg);
        sv("text", { x: zx, y: zy + 7, "text-anchor": "middle", class: "uw-dir" }, uwSvg).textContent = "Z";
        sv("text", { x: nx, y: ny + 7, "text-anchor": "middle", class: "uw-dir" }, uwSvg).textContent = "N";
      }
      if (click) sv("circle", { cx: click[0], cy: click[1], r: 8, fill: "#d6334a", opacity: .6 }, uwSvg);
    }
    const uwTurn = d => { if (uq.phase !== 1) return; uq.R = md(uq.R + d); $(".uw-clock", uwSvg).style.transform = `rotate(${uq.R}deg)`; };
    $("#uw-l", box).addEventListener("click", () => uwTurn(-30));
    $("#uw-r", box).addEventListener("click", () => uwTurn(30));
    $("#uw-go", box).addEventListener("click", e => {
      if (uq.phase !== 1) return;
      if (md(uq.R + uq.hA) === uq.S) {
        uq.phase = 2; $("#uw-rb", box).hidden = true;
        $("#uw-q", box).innerHTML = `<b>${uq.hr}:00</b> · ${uq.zomer ? "zomertijd 🌞" : "wintertijd ❄️"}. <b>Stap 2:</b> tik op de rand van het uurwerk halverwege tussen de kleine wijzer en de <b>${uq.zomer ? 1 : 12}</b>.`;
        $("#uw-f", box).innerHTML = `<span class="good">✔ De kleine wijzer wijst naar de zon.</span>`;
      } else { bump($("#uw-q", box)); $("#uw-f", box).innerHTML = `<span class="bad">✘</span> De <b>kleine (dikke) wijzer</b> moet naar de ☀️ wijzen.`; }
    });
    uwSvg.addEventListener("pointerdown", e => {
      if (uq.phase !== 2) return;
      const p = svgPt(uwSvg, e), dx = p.x - 160, dy = p.y - 160; if (Math.hypot(dx, dy) < 30) return;
      const ang = md(Math.atan2(dx, -dy) * 180 / Math.PI), want = md(uq.R + uq.mid), off = Math.abs(md(ang - want + 180) - 180);
      if (off <= 16) {
        uq.phase = 3; uwOk++; addStars(1, uwSvg); $("#uw-n", box).textContent = Math.min(uwOk, 5); uwDraw();
        $("#uw-f", box).innerHTML = `<span class="good">✔ Juist! Daar ligt het zuiden.</span> Het noorden ligt er recht tegenover.`;
        if (uwOk >= 5 && !mp.uur) { mp.uur = true; check(uwSvg); }
        setTimeout(uwNew, 2600);
      } else {
        uwDraw([p.x, p.y]);
        $("#uw-f", box).innerHTML = `<span class="bad">✘ Nog niet.</span> Zoek de kortste weg van de kleine wijzer naar de <b>${uq.zomer ? 1 : 12}</b> en tik precies in het midden.`;
      }
    });
    uwNew();

    // 4. Welk hulpmiddel?
    const HN = { k: "papieren kaart", r: "routeplanner", g: "gps" };
    let hmDeck = [], hmOk = 0, hq = null;
    function hmNew() {
      if (!hmDeck.length) hmDeck = shuffle(GEO.hulp);
      hq = hmDeck.pop();
      $("#hm-q", box).textContent = hq.s; $("#hm-f", box).textContent = ""; $("#hm-next", box).hidden = true;
      $$("#hm-a .answer", box).forEach(b => { b.disabled = false; b.classList.remove("correct", "wrong"); });
    }
    $$("#hm-a .answer", box).forEach(b => b.addEventListener("click", () => {
      $$("#hm-a .answer", box).forEach(x => { x.disabled = true; if (x.dataset.a === hq.a) x.classList.add("correct"); });
      if (b.dataset.a === hq.a) {
        hmOk++; addStars(1, b); $("#hm-n", box).textContent = Math.min(hmOk, 8);
        $("#hm-f", box).innerHTML = `<span class="good">✔ Juist: ${HN[hq.a]}!</span> ${hq.w}`;
        if (hmOk >= 8 && !mp.hulp) { mp.hulp = true; check(b); }
      } else { b.classList.add("wrong"); $("#hm-f", box).innerHTML = `<span class="bad">✘ Het best is: ${HN[hq.a]}.</span> ${hq.w}`; }
      $("#hm-next", box).hidden = false;
    }));
    $("#hm-next", box).addEventListener("click", hmNew);
    hmNew();

  };

  /* --- 5. Kaartonderdelen + schaal --- */
  GAMES.kaart = (box, finish) => {
    box.appendChild(h(`<div class="two">
      <div class="card sub"><h3>🗺️ Zoek de kaartonderdelen</h3>
        <svg id="kmap" viewBox="0 0 640 420" aria-label="Wandelkaart"></svg>
        <div class="ask" id="km-q"></div></div>
      <div class="card sub"><h3>📏 Schaal-uitdaging</h3><p class="muted small">Reken uit. Gebruik een komma voor decimalen. 5 juist = ✔</p>
        <div class="scale-q" id="sc-q"></div>
        <div id="sc-in"></div>
        <div class="feedback" id="sc-f" aria-live="polite"></div>
        <button class="btn" id="sc-next" hidden>Volgende →</button>
        <p class="small muted">Juist: <b id="sc-n">0</b>/5</p>
        <details class="howto"><summary>💡 Hoe reken ik?</summary>
          <ol><li>Kaart-cm × getal van de schaal = cm in het echt.</li><li>÷ 100 → meter.</li><li>÷ 1000 → kilometer.</li></ol>
          <p>Voorbeeld 1 : 50.000 → 1 cm = 50.000 cm = 500 m = 0,5 km.</p></details>
      </div></div>`));
    let mapDone = false, scDone = false;
    const check = el => { if (mapDone && scDone) finish(el); };

    // Kaart
    const m = $("#kmap", box);
    sv("rect", { x: 4, y: 4, width: 632, height: 412, rx: 8, fill: "#fffef5", stroke: "#23324a", "stroke-width": 3 }, m);
    const part = (id, draw) => { const g = sv("g", { class: "kpart", "data-id": id, tabindex: 0, role: "button" }, m); draw(g); return g; };
    // landschap (niet klikbaar)
    const land = sv("g", {}, m);
    sv("path", { d: "M40 360 C 140 320, 200 260, 300 240 S 470 200, 600 120", fill: "none", stroke: "#60a5fa", "stroke-width": 7 }, land);
    sv("path", { d: "M30 120 L 610 330", fill: "none", stroke: "#ef4444", "stroke-width": 4 }, land);
    [[470, 300], [490, 312], [505, 292], [520, 306]].forEach(([x, y]) => { sv("rect", { x, y, width: 10, height: 10, fill: "#111" }, land); });
    [[110, 300], [140, 330], [90, 340], [170, 300]].forEach(([x, y]) => sv("text", { x, y, "font-size": 18 }, land).textContent = "🌲");
    part("hoogtelijnen", g => { [[70, 44], [52, 32], [34, 20], [16, 9]].forEach(([rx, ry], i) => sv("ellipse", { cx: 360 + i * 6, cy: 160 - i * 3, rx, ry, fill: ["#f6ecd9", "#efdcbc", "#e6cb9f", "#d6b98c"][i], stroke: "#a16207", "stroke-width": 2 }, g)); sv("text", { x: 372, y: 163, "font-size": 11, fill: "#713f12" }, g).textContent = "60"; sv("text", { x: 290, y: 160, "font-size": 11, fill: "#a16207" }, g).textContent = "30"; });
    part("titel", g => { sv("rect", { x: 160, y: 14, width: 320, height: 40, rx: 6, fill: "transparent" }, g); const t = sv("text", { x: 320, y: 42, "text-anchor": "middle", class: "kt" }, g); t.textContent = "Groenveld: wandelkaart"; });
    part("orientatie", g => { sv("rect", { x: 560, y: 20, width: 60, height: 80, fill: "transparent" }, g); sv("path", { d: "M590 30 L604 80 L590 70 L576 80 Z", fill: "#23324a" }, g); sv("text", { x: 590, y: 96, "text-anchor": "middle", class: "kn" }, g).textContent = "N"; });
    part("schaal", g => { sv("rect", { x: 22, y: 372, width: 200, height: 40, fill: "transparent" }, g); sv("rect", { x: 30, y: 388, width: 80, height: 8, fill: "#23324a" }, g); sv("rect", { x: 110, y: 388, width: 80, height: 8, fill: "#fff", stroke: "#23324a" }, g); sv("text", { x: 26, y: 384, class: "ks" }, g).textContent = "0"; sv("text", { x: 104, y: 384, class: "ks" }, g).textContent = "1"; sv("text", { x: 184, y: 384, class: "ks" }, g).textContent = "2 km"; });
    part("legende", g => {
      sv("rect", { x: 430, y: 340, width: 196, height: 70, rx: 6, fill: "#fff", stroke: "#23324a", "stroke-width": 1.5 }, g);
      const rows = [["#60a5fa", "rivier"], ["#ef4444", "weg"], ["#111", "gebouw"]];
      rows.forEach(([c, n], i) => { sv("rect", { x: 440, y: 348 + i * 20, width: 18, height: 10, fill: c }, g); sv("text", { x: 464, y: 357 + i * 20, class: "ks" }, g).textContent = n; });
      sv("text", { x: 540, y: 357, class: "ks" }, g).textContent = "🌲 bos"; sv("text", { x: 540, y: 377, class: "ks" }, g).textContent = "〰 hoogtelijn";
    });
    const parts = { titel: "de titel", legende: "de legende", schaal: "de schaal (lijnschaal)", orientatie: "de noordpijl (oriëntatie)", hoogtelijnen: "de hoogtelijnen" };
    let queue = shuffle(Object.keys(parts)), foundP = new Set();
    const showP = () => { $("#km-q", box).innerHTML = queue.length ? `Klik op <b>${parts[queue[0]]}</b>. (${foundP.size}/5)` : `<span class="good">✔ Alle 5 kaartonderdelen gevonden!</span> Titel, legende, schaal, oriëntatie en hoogtelijnen.`; };
    $$(".kpart", m).forEach(g => {
      const go = () => {
        if (!queue.length) return;
        if (g.dataset.id === queue[0]) {
          foundP.add(queue.shift()); g.classList.add("found"); addStars(1, g);
          const b = B[g.dataset.id];
          showP(); if (b) $("#km-q", box).innerHTML += `<div class="small">📘 ${esc(b.def)}</div>`;
          if (!queue.length && !mapDone) { mapDone = true; check(g); }
        } else { bump($("#km-q", box)); $("#km-q", box).innerHTML = `Dat is ${parts[g.dataset.id]}. Zoek <b>${parts[queue[0]]}</b>!`; }
      };
      g.addEventListener("click", go); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    showP();

    // Schaal
    const scales = [10000, 20000, 25000, 50000, 100000, 200000, 250000, 500000, 1000000];
    let scOk = 0, cur = null;
    const unitOf = cm => cm >= 100000 ? ["km", cm / 100000] : ["m", cm / 100];
    function newQ() {
      const type = pick(["k2w", "k2w", "w2k", "groot"]);
      const S = pick(scales);
      if (type === "k2w") {
        const d = pick([1, 2, 3, 4, 5, 6, 8, 2.5, 1.5]);
        const [u, val] = unitOf(d * S);
        cur = { type, ans: val, text: `Schaal <b>1 : ${nl(S)}</b>. Op de kaart meet je <b>${nl(d)} cm</b>. Hoeveel <b>${u}</b> is dat in het echt?`, unit: u,
          uitleg: `${nl(d)} cm × ${nl(S)} = ${nl(d * S)} cm = ${nl(d * S / 100)} m${d * S >= 100000 ? ` = ${nl(d * S / 100000)} km` : ""}.` };
      } else if (type === "w2k") {
        const d = pick([1, 2, 3, 4, 5, 6, 8, 10]);
        const [u, val] = unitOf(d * S);
        cur = { type, ans: d, text: `Schaal <b>1 : ${nl(S)}</b>. In het echt is de afstand <b>${nl(val)} ${u}</b>. Hoeveel <b>cm</b> is dat op de kaart?`, unit: "cm",
          uitleg: `${nl(val)} ${u} = ${nl(d * S)} cm. ${nl(d * S)} ÷ ${nl(S)} = ${nl(d)} cm.` };
      } else {
        const opts = shuffle(scales).slice(0, 3); const big = Math.min(...opts);
        cur = { type, ans: big, opts, text: `Welke kaart heeft de <b>grootste schaal</b> (meeste detail)?`, uitleg: `Hoe kleiner het getal achter ‘1 :’, hoe groter de schaal. 1 : ${nl(big)} is de grootste.` };
      }
      $("#sc-q", box).innerHTML = cur.text; $("#sc-f", box).innerHTML = ""; $("#sc-next", box).hidden = true;
      const inp = $("#sc-in", box);
      if (cur.type === "groot") {
        inp.innerHTML = `<div class="answers">${cur.opts.map(o => `<button class="answer" data-v="${o}">1 : ${nl(o)}</button>`).join("")}</div>`;
        $$(".answer", inp).forEach(b => b.addEventListener("click", () => { $$(".answer", inp).forEach(x => { x.disabled = true; if (+x.dataset.v === cur.ans) x.classList.add("correct"); }); if (+b.dataset.v !== cur.ans) b.classList.add("wrong"); result(+b.dataset.v === cur.ans, b); }));
      } else {
        inp.innerHTML = `<form class="row sc-form"><input id="sc-val" inputmode="decimal" autocomplete="off" aria-label="Antwoord" placeholder="?"> <b>${cur.unit}</b> <button class="btn yellow">Controleer</button></form>`;
        const f = $("form", inp); f.addEventListener("submit", e => {
          e.preventDefault(); const raw = $("#sc-val", inp).value.trim().replace(/\s|\./g, "").replace(",", ".");
          if (raw === "" || isNaN(+raw)) { $("#sc-f", box).innerHTML = `Typ een getal.`; return; }
          $("#sc-val", inp).disabled = true; $("button", f).disabled = true;
          result(Math.abs(+raw - cur.ans) < 1e-6, f);
        });
        setTimeout(() => $("#sc-val", inp).focus({ preventScroll: true }), 50);
      }
    }
    function result(ok, el) {
      if (ok) { scOk++; addStars(1, el); $("#sc-n", box).textContent = Math.min(scOk, 5); }
      $("#sc-f", box).innerHTML = (ok ? `<span class="good">✔ Juist!</span> ` : `<span class="bad">✘ Het juiste antwoord is ${cur.type === "groot" ? "1 : " + nl(cur.ans) : nl(cur.ans) + " " + cur.unit}.</span> `) + esc(cur.uitleg);
      if (scOk >= 5 && !scDone) { scDone = true; check(el); }
      const n = $("#sc-next", box); n.hidden = false; n.focus({ preventScroll: true });
    }
    $("#sc-next", box).addEventListener("click", newQ);
    newQ();
  };

  /* --- 5. Van landschap naar kaart --- */
  // Kleine SVG-tekening van een kaartsymbool
  function symbolSVG(id, w = 90, hgt = 56) {
    const s = sv("svg", { viewBox: "0 0 90 56", width: w, height: hgt, class: "sym" });
    sv("rect", { x: 1, y: 1, width: 88, height: 54, rx: 6, fill: "#fffef5", stroke: "#cbd5e1" }, s);
    const D = {
      kerk: () => { sv("path", { d: "M45 14 L45 42 M35 24 L55 24", stroke: "#111", "stroke-width": 4 }, s); },
      station: () => { sv("path", { d: "M5 34 L85 22", stroke: "#111", "stroke-width": 3 }, s); sv("rect", { x: 38, y: 20, width: 14, height: 14, fill: "#111" }, s); },
      spoorweg: () => { sv("path", { d: "M5 28 L85 28", stroke: "#111", "stroke-width": 3 }, s); for (let x = 10; x < 85; x += 10) sv("path", { d: `M${x} 22 L${x} 34`, stroke: "#111", "stroke-width": 2 }, s); },
      autosnelweg: () => { sv("path", { d: "M5 28 L85 28", stroke: "#dc2626", "stroke-width": 9 }, s); sv("path", { d: "M5 28 L85 28", stroke: "#fde047", "stroke-width": 3 }, s); },
      rivier: () => { sv("path", { d: "M5 32 C 25 14, 40 44, 60 24 S 80 22, 85 26", stroke: "#2563eb", "stroke-width": 4, fill: "none" }, s); },
      grens: () => { sv("path", { d: "M5 28 L85 28", stroke: "#7c3aed", "stroke-width": 3, "stroke-dasharray": "12 4 3 4" }, s); },
      hoogtelijn: () => { sv("path", { d: "M5 40 C 25 10, 60 10, 85 38", stroke: "#a16207", "stroke-width": 2, fill: "none" }, s); sv("text", { x: 40, y: 22, "font-size": 9, fill: "#a16207" }, s).textContent = "50"; },
      bos: () => { sv("rect", { x: 10, y: 10, width: 70, height: 36, fill: "#86c98a" }, s); [[22, 22], [40, 30], [58, 20], [68, 36], [28, 38]].forEach(([x, y]) => sv("circle", { cx: x, cy: y, r: 3, fill: "#166534" }, s)); },
      bebouwing: () => { sv("rect", { x: 10, y: 10, width: 70, height: 36, fill: "#f9a8a8" }, s); [[18, 16], [40, 16], [58, 28], [24, 32]].forEach(([x, y]) => sv("rect", { x, y, width: 12, height: 8, fill: "#7f1d1d" }, s)); },
      meer: () => { sv("ellipse", { cx: 45, cy: 28, rx: 34, ry: 17, fill: "#93c5fd", stroke: "#2563eb", "stroke-width": 1.5 }, s); },
      akker: () => { sv("rect", { x: 10, y: 10, width: 70, height: 36, fill: "#fde68a" }, s); for (let y = 16; y < 46; y += 7) sv("path", { d: `M10 ${y} L80 ${y}`, stroke: "#d97706", "stroke-width": 1 }, s); },
      weiland: () => { sv("rect", { x: 10, y: 10, width: 70, height: 36, fill: "#d9f99d" }, s); [[20, 20], [45, 18], [65, 26], [30, 36], [58, 40]].forEach(([x, y]) => sv("path", { d: `M${x - 3} ${y} L${x} ${y - 5} L${x + 3} ${y}`, stroke: "#4d7c0f", fill: "none" }, s)); }
    };
    D[id](); return s;
  }
  const SYM = { kerk: ["kerk", "p"], station: ["station", "p"], spoorweg: ["spoorweg", "l"], autosnelweg: ["autosnelweg", "l"], rivier: ["rivier", "l"], grens: ["grens", "l"], hoogtelijn: ["hoogtelijn", "l"], bos: ["bos", "v"], bebouwing: ["bebouwing", "v"], meer: ["meer", "v"], akker: ["akker", "v"], weiland: ["weiland", "v"] };

  GAMES.naarkaart = (box, finish) => {
    box.appendChild(h(`<div>
      <div class="card sub"><h3>🛩️ Van luchtfoto naar kaart</h3>
        <p class="muted small">Sleep de schuifbalk. Links zie je de luchtfoto, rechts de kaart van <b>hetzelfde</b> gebied.</p>
        <div class="ph-wrap"><svg id="ph" viewBox="0 0 600 340" aria-label="Luchtfoto en kaart van hetzelfde gebied"></svg></div>
        <input type="range" id="ph-r" min="0" max="600" value="300" aria-label="Schuif tussen luchtfoto en kaart">
        <div class="row ph-legend" id="ph-leg"></div>
        <details class="howto" open><summary>Wat verandert er van luchtfoto naar kaart?</summary>
          <ul><li><b>Verkleinen</b> met een schaal.</li><li><b>Vereenvoudigen:</b> auto’s, schaduwen en losse bomen laat je weg.</li><li><b>Symbolen en kleuren</b> voor de landschapselementen, verklaard in de <b>legende</b>.</li><li><b>Namen</b>, een <b>titel</b> en een <b>noordpijl</b> toevoegen.</li></ul></details>
      </div>
      <div class="two" style="margin-top:16px">
        <div class="card sub"><h3>🔣 Symbolenspel</h3><p class="muted small">Welk landschapselement hoort bij het symbool? 6 juist = ✔</p>
          <div class="sym-q" id="sy-q"></div><div class="answers sym-ans" id="sy-a"></div><div class="feedback" id="sy-f"></div><p class="small muted">Juist: <b id="sy-n">0</b>/6</p></div>
        <div class="card sub"><h3>🏝️ Oefeneiland: register en kaartvak</h3><p class="muted small">Gebruik het register en tik op het juiste kaartvak. 5 juist = ✔</p>
          <div class="isl-wrap"><svg id="isl" viewBox="0 0 640 450" aria-label="Fictieve atlaskaart Oefeneiland"></svg>
            <div class="reg card"><b>Register</b><ul id="reg"></ul></div></div>
          <div class="ask" id="is-q"></div><p class="small muted">Juist: <b id="is-n">0</b>/5</p></div>
      </div>
      <div class="card sub" style="margin-top:16px"><h3>📕 Zoek in je atlas (Plantyn Algemene Wereldatlas)</h3>
        <p class="small">Neem je atlas. Zoek elke plaats in het <b>register</b> en vul de <b>pagina</b>, het <b>kaartvak</b> en het <b>land</b> in. Het land wordt meteen nagekeken. Pagina en kaartvak kijkt mama of papa na met de knop onderaan.</p>
        <div class="atlas-tbl" id="at"></div>
        <div class="row" style="margin-top:10px"><button class="btn yellow small-btn" id="at-new">🔀 Nieuwe lijst</button><button class="btn ghost small-btn" id="at-parent">👨‍👩‍👦 Ouder-controle</button></div>
        <div id="at-p" hidden></div>
      </div></div>`));
    let syOk = 0, isOk = 0, syDone = false, isDone = false, sortDone = false;
    const check = el => { if (syDone && isDone && sortDone) finish(el); };

    /* Luchtfoto ↔ kaart */
    const ph = $("#ph", box);
    const defs = sv("defs", {}, ph);
    const cp = sv("clipPath", { id: "mapclip" }, defs); const cr = sv("rect", { x: 300, y: 0, width: 300, height: 340 }, cp);
    const pa = sv("pattern", { id: "ph-akker", width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(25)" }, defs);
    sv("rect", { width: 10, height: 10, fill: "#c9b46a" }, pa); sv("rect", { width: 10, height: 3, fill: "#a8914c" }, pa);
    const pw = sv("pattern", { id: "ph-wei", width: 12, height: 12, patternUnits: "userSpaceOnUse" }, defs);
    sv("rect", { width: 12, height: 12, fill: "#6f9a4b" }, pw); sv("circle", { cx: 3, cy: 4, r: 1.5, fill: "#5d8a3d" }, pw); sv("circle", { cx: 9, cy: 9, r: 1.5, fill: "#82ad5c" }, pw);
    const shapes = {
      weiland: "M0 0 L260 0 L230 150 L0 170 Z", akker: "M260 0 L600 0 L600 120 L380 140 L230 150 Z", bos: "M0 170 L230 150 L210 340 L0 340 Z",
      dorp: "M380 140 L600 120 L600 250 L420 260 Z", akker2: "M230 150 L380 140 L420 260 L600 250 L600 340 L210 340 Z"
    };
    const river = "M0 235 C 100 222, 150 262, 250 250 S 420 300, 600 290", road = "M260 0 C 280 80, 330 130, 400 200 S 520 300, 560 340", rail = "M0 120 L600 200";
    // Foto-laag
    const P = sv("g", {}, ph);
    sv("path", { d: shapes.weiland, fill: "url(#ph-wei)" }, P); sv("path", { d: shapes.akker, fill: "url(#ph-akker)" }, P);
    sv("path", { d: shapes.akker2, fill: "#9fae5a" }, P); sv("path", { d: shapes.dorp, fill: "#8c9a7a" }, P); sv("path", { d: shapes.bos, fill: "#2f5d2a" }, P);
    for (let i = 0; i < 90; i++) { const x = (i * 37) % 210 + 5, y = 160 + (i * 53) % 175; if (y > 170 - x * 0.09) sv("circle", { cx: x, cy: y, r: 7 + (i % 4), fill: i % 3 ? "#244d20" : "#3b7432", opacity: .9 }, P); }
    sv("ellipse", { cx: 120, cy: 70, rx: 60, ry: 32, fill: "#3a6f7d" }, P); sv("ellipse", { cx: 112, cy: 64, rx: 40, ry: 14, fill: "#5d93a0", opacity: .6 }, P);
    sv("path", { d: river, stroke: "#2f5f6b", "stroke-width": 13, fill: "none" }, P);
    sv("path", { d: rail, stroke: "#6b6b6b", "stroke-width": 6 }, P); sv("path", { d: rail, stroke: "#3f3f3f", "stroke-width": 2, "stroke-dasharray": "2 3" }, P);
    sv("path", { d: road, stroke: "#7d7d7d", "stroke-width": 12, fill: "none" }, P); sv("path", { d: road, stroke: "#e5e5e5", "stroke-width": 1.5, "stroke-dasharray": "8 8", fill: "none" }, P);
    [[300, 72], [355, 150], [470, 262]].forEach(([x, y], i) => sv("rect", { x, y, width: 8, height: 5, fill: ["#e11d48", "#1d4ed8", "#facc15"][i], transform: `rotate(55 ${x} ${y})` }, P));
    for (let i = 0; i < 16; i++) { const x = 420 + (i % 6) * 28 + (i % 2) * 6, y = 150 + Math.floor(i / 6) * 32 + (i % 3) * 4; sv("rect", { x: x + 3, y: y + 3, width: 18, height: 14, fill: "#000", opacity: .25 }, P); sv("rect", { x, y, width: 18, height: 14, fill: i % 3 ? "#a3392f" : "#6b6b6b" }, P); sv("path", { d: `M${x} ${y + 7} L${x + 18} ${y + 7}`, stroke: "#5a1f19", "stroke-width": 1 }, P); }
    sv("rect", { x: 500, y: 172, width: 12, height: 26, fill: "#9ca3af" }, P); sv("rect", { x: 494, y: 196, width: 24, height: 14, fill: "#6b7280" }, P);
    // Kaart-laag
    const M = sv("g", { "clip-path": "url(#mapclip)" }, ph);
    sv("rect", { width: 600, height: 340, fill: "#fffef5" }, M);
    sv("path", { d: shapes.weiland, fill: "#d9f99d" }, M); sv("path", { d: shapes.akker, fill: "#fde68a" }, M); sv("path", { d: shapes.akker2, fill: "#fde68a" }, M);
    sv("path", { d: shapes.dorp, fill: "#f9a8a8" }, M); sv("path", { d: shapes.bos, fill: "#86c98a" }, M);
    for (let i = 0; i < 30; i++) { const x = (i * 41) % 190 + 12, y = 185 + (i * 29) % 145; sv("circle", { cx: x, cy: y, r: 2.5, fill: "#166534" }, M); }
    sv("ellipse", { cx: 120, cy: 70, rx: 60, ry: 32, fill: "#93c5fd", stroke: "#2563eb", "stroke-width": 1.5 }, M);
    sv("path", { d: river, stroke: "#2563eb", "stroke-width": 5, fill: "none" }, M);
    sv("path", { d: rail, stroke: "#111", "stroke-width": 3 }, M); for (let x = 10; x < 600; x += 16) { const y = 120 + x * 80 / 600; sv("path", { d: `M${x} ${y - 5} L${x} ${y + 5}`, stroke: "#111", "stroke-width": 1.5 }, M); }
    sv("path", { d: road, stroke: "#dc2626", "stroke-width": 8, fill: "none" }, M); sv("path", { d: road, stroke: "#fde047", "stroke-width": 2.5, fill: "none" }, M);
    sv("path", { d: "M506 172 L506 200 M496 182 L516 182", stroke: "#111", "stroke-width": 4 }, M);
    sv("rect", { x: 462, y: 175, width: 12, height: 12, fill: "#111" }, M);
    const lab = (x, y, t, st = "") => { const e = sv("text", { x, y, class: "ph-t " + st }, M); e.textContent = t; };
    lab(120, 74, "Blauwmeer", "it"); lab(510, 240, "MEERDORP"); lab(90, 300, "Donkerbos", "it"); lab(330, 30, "N12", "rd"); lab(150, 225, "Kleibeek", "it bl");
    sv("path", { d: "M570 20 L580 50 L570 44 L560 50 Z", fill: "#111" }, M); lab(570, 64, "N");
    const div = sv("g", {}, ph); const dl = sv("line", { x1: 300, x2: 300, y1: 0, y2: 340, stroke: "#fff", "stroke-width": 4 }, div);
    const tl = sv("text", { x: 10, y: 22, class: "ph-tag" }, ph); tl.textContent = "LUCHTFOTO";
    const tr = sv("text", { x: 590, y: 22, class: "ph-tag", "text-anchor": "end" }, ph); tr.textContent = "KAART";
    $("#ph-r", box).addEventListener("input", e => { const v = +e.target.value; cr.setAttribute("x", v); cr.setAttribute("width", 600 - v); dl.setAttribute("x1", v); dl.setAttribute("x2", v); });
    const leg = $("#ph-leg", box);
    ["meer", "rivier", "bos", "weiland", "akker", "bebouwing", "autosnelweg", "spoorweg", "kerk", "station"].forEach(k => { const d = document.createElement("span"); d.className = "leg-i"; d.appendChild(symbolSVG(k, 46, 28)); d.append(" " + SYM[k][0]); leg.appendChild(d); });

    /* Symbolenspel */
    const keys = Object.keys(SYM); let last = null;
    function nextSym() {
      let k; do { k = pick(keys); } while (k === last); last = k;
      const reverse = Math.random() < .4;
      const q = $("#sy-q", box), a = $("#sy-a", box); q.innerHTML = ""; a.innerHTML = ""; $("#sy-f", box).textContent = "";
      const opts = shuffle([k, ...shuffle(keys.filter(x => x !== k)).slice(0, 3)]);
      if (!reverse) {
        q.append("Wat stelt dit symbool voor?"); const w = document.createElement("div"); w.className = "sym-big"; w.appendChild(symbolSVG(k, 180, 112)); q.appendChild(w);
        opts.forEach(o => { const b = document.createElement("button"); b.className = "answer"; b.textContent = SYM[o][0]; b.addEventListener("click", () => ans(o === k, b, k)); a.appendChild(b); });
      } else {
        q.innerHTML = `Welk symbool hoort bij <b>${SYM[k][0]}</b>?`;
        opts.forEach(o => { const b = document.createElement("button"); b.className = "answer sym-opt"; b.setAttribute("aria-label", SYM[o][0]); b.appendChild(symbolSVG(o, 90, 56)); b.addEventListener("click", () => ans(o === k, b, k)); a.appendChild(b); });
      }
    }
    function ans(ok, b, k) {
      $$("#sy-a .answer", box).forEach(x => x.disabled = true);
      const soort = { p: "puntsymbool", l: "lijnsymbool", v: "vlaksymbool" }[SYM[k][1]];
      if (ok) { b.classList.add("correct"); syOk++; addStars(1, b); $("#sy-n", box).textContent = Math.min(syOk, 6); $("#sy-f", box).innerHTML = `<span class="good">✔ Juist!</span> ${SYM[k][0]} is een <b>${soort}</b>.`; if (syOk >= 6 && !syDone) { syDone = true; check(b); } }
      else { b.classList.add("wrong"); $("#sy-f", box).innerHTML = `<span class="bad">✘</span> Het was <b>${SYM[k][0]}</b> (${soort}).`; }
      setTimeout(nextSym, ok ? 1300 : 2400);
    }
    nextSym();

    /* Oefeneiland */
    const isl = $("#isl", box); const C = "ABCDEF";
    sv("rect", { x: 40, y: 30, width: 600, height: 400, fill: "#bfdbfe" }, isl);
    sv("path", { d: "M90 90 C 120 40, 250 40, 330 70 S 560 60, 600 150 S 580 330, 520 380 S 330 410, 250 390 S 80 380, 60 300 S 60 140, 90 90 Z", fill: "#e7f5c9", stroke: "#4d7c0f", "stroke-width": 2 }, isl);
    sv("path", { d: "M260 160 C 300 220, 330 260, 380 300 S 450 360, 470 400", stroke: "#2563eb", "stroke-width": 4, fill: "none" }, isl);
    sv("ellipse", { cx: 200, cy: 140, rx: 50, ry: 26, fill: "#a16207", opacity: .25 }, isl);
    for (let i = 0; i <= 6; i++) sv("line", { x1: 40 + i * 100, x2: 40 + i * 100, y1: 30, y2: 430, class: "isl-gl" }, isl);
    for (let j = 0; j <= 4; j++) sv("line", { x1: 40, x2: 640, y1: 30 + j * 100, y2: 30 + j * 100, class: "isl-gl" }, isl);
    for (let i = 0; i < 6; i++) { const t = sv("text", { x: 90 + i * 100, y: 22, class: "isl-ax" }, isl); t.textContent = C[i]; }
    for (let j = 0; j < 4; j++) { const t = sv("text", { x: 22, y: 86 + j * 100, class: "isl-ax" }, isl); t.textContent = j + 1; }
    const cells = sv("g", {}, isl);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const r = sv("rect", { x: 40 + i * 100, y: 30 + j * 100, width: 100, height: 100, class: "isl-cell", "data-v": C[i] + (j + 1), tabindex: 0, role: "button", "aria-label": "kaartvak " + C[i] + (j + 1) }, cells); }
    GEO.eiland.forEach(t => { sv("circle", { cx: t.x + 40, cy: t.y + 30, r: 6, fill: "#111", "pointer-events": "none" }, isl); const e = sv("text", { x: t.x + 50, y: t.y + 34, class: "isl-t" }, isl); e.textContent = t.naam; });
    $("#reg", box).innerHTML = [...GEO.eiland].sort((a, b) => a.naam.localeCompare(b.naam)).map(t => `<li><span>${t.naam}</span><span>24 ${t.vak}</span></li>`).join("");
    let iq = null, lastT = null;
    function nextIsl() {
      let t; do { t = pick(GEO.eiland); } while (t === lastT); lastT = t;
      iq = Math.random() < .6 ? { type: "find", t } : { type: "which", t };
      $$(".isl-cell", isl).forEach(c => c.classList.remove("hit", "miss"));
      if (iq.type === "find") $("#is-q", box).innerHTML = `Zoek <b>${t.naam}</b> in het register en tik op het juiste <b>kaartvak</b>.`;
      else {
        $("#is-q", box).innerHTML = `Welke plaats ligt in kaartvak <b>${t.vak}</b>?<div class="row" style="margin-top:8px">${shuffle([t, ...shuffle(GEO.eiland.filter(x => x !== t)).slice(0, 3)]).map(o => `<button class="btn ghost small-btn" data-n="${o.naam}">${o.naam}</button>`).join("")}</div>`;
        $$("#is-q button", box).forEach(b => b.addEventListener("click", () => islRes(b.dataset.n === t.naam, b, t)));
      }
    }
    function islRes(ok, el, t) {
      if (ok) { isOk++; addStars(1, el); $("#is-n", box).textContent = Math.min(isOk, 5); $("#is-q", box).innerHTML = `<span class="good">✔ Juist!</span> ${t.naam} ligt in kaartvak ${t.vak} (kolom ${t.vak[0]}, rij ${t.vak[1]}).`; if (isOk >= 5 && !isDone) { isDone = true; check(el); } setTimeout(nextIsl, 1500); }
      else { bump($("#is-q", box)); if (iq.type === "which") { el.disabled = true; el.classList.add("wrong-btn"); } }
    }
    $$(".isl-cell", isl).forEach(c => {
      const go = () => {
        if (!iq || iq.type !== "find") return;
        if (c.dataset.v === iq.t.vak) { c.classList.add("hit"); islRes(true, c, iq.t); iq = null; }
        else { c.classList.add("miss"); setTimeout(() => c.classList.remove("miss"), 600); bump($("#is-q", box)); $("#is-q", box).innerHTML = `Dat is kaartvak <b>${c.dataset.v}</b>. Kijk in het register: ${iq.t.naam} → <b>24 ${iq.t.vak}</b>. Zoek letter ${iq.t.vak[0]} boven en cijfer ${iq.t.vak[1]} links.`; }
      };
      c.addEventListener("click", go); c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    nextIsl();

    /* Atlasoefening (zelfcontrole) */
    const norm = x => x.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z]/g, "");
    let atlas = store.get("atlas", {});
    let list = store.get("atlasList", null);
    const newList = () => { list = shuffle(GEO.plaatsen).slice(0, 8).map(p => p.naam); store.set("atlasList", list); };
    if (!list) newList();
    function renderAtlas() {
      const t = $("#at", box);
      t.innerHTML = `<div class="at-row at-h"><span>Plaats</span><span>Pagina</span><span>Kaartvak</span><span>Land</span><span></span></div>` + list.map(n => {
        const a = atlas[n] || {};
        return `<div class="at-row" data-n="${esc(n)}"><b>${esc(n)}</b>
          <input inputmode="numeric" data-f="p" value="${esc(a.p || "")}" aria-label="Pagina voor ${esc(n)}" placeholder="blz.">
          <input data-f="v" value="${esc(a.v || "")}" aria-label="Kaartvak voor ${esc(n)}" placeholder="bv. C4" maxlength="5">
          <input data-f="l" value="${esc(a.l || "")}" aria-label="Land voor ${esc(n)}" placeholder="land">
          <span class="at-st"></span><button class="at-hint" type="button" title="Tip" aria-label="Tip voor ${esc(n)}">💡</button></div>`;
      }).join("");
      $$(".at-row[data-n]", t).forEach(row => {
        const n = row.dataset.n, pl = GEO.plaatsen.find(p => p.naam === n);
        const st = $(".at-st", row);
        const evalLand = (award) => {
          const v = $("[data-f=l]", row).value; if (!v.trim()) { st.textContent = ""; row.classList.remove("ok", "bad"); return; }
          const ok = [pl.land, ...(pl.ook || [])].some(x => norm(x) === norm(v));
          st.textContent = ok ? "✔" : "✘"; row.classList.toggle("ok", ok); row.classList.toggle("bad", !ok);
          if (ok && award && !(atlas[n] || {}).landOk) { atlas[n] = { ...(atlas[n] || {}), landOk: true }; store.set("atlas", atlas); addStars(1, row); }
        };
        $$("input", row).forEach(inp => inp.addEventListener("change", () => {
          atlas[n] = { ...(atlas[n] || {}), [inp.dataset.f]: inp.dataset.f === "v" ? inp.value.toUpperCase().trim() : inp.value.trim() };
          if (inp.dataset.f === "v") inp.value = atlas[n].v;
          store.set("atlas", atlas); if (inp.dataset.f === "l") evalLand(true);
        }));
        $(".at-hint", row).addEventListener("click", () => { st.innerHTML = `<span class="small">${esc(pl.deel === "België" ? "in België" : "in " + pl.deel)}</span>`; });
        evalLand(false);
      });
    }
    renderAtlas();
    $("#at-new", box).addEventListener("click", () => { newList(); renderAtlas(); $("#at-p", box).hidden = true; });
    $("#at-parent", box).addEventListener("click", () => {
      const p = $("#at-p", box); p.hidden = !p.hidden; if (p.hidden) return;
      p.innerHTML = `<div class="parent card"><p><b>Voor mama of papa:</b> controleer pagina en kaartvak in de atlas en vink aan wat juist is (+1 ⭐ per plaats).</p>` + list.map(n => {
        const a = atlas[n] || {}, pl = GEO.plaatsen.find(x => x.naam === n);
        return `<label class="par-row"><input type="checkbox" data-n="${esc(n)}" ${a.ok ? "checked" : ""}> <b>${esc(n)}</b>: blz. ${esc(a.p || "–")}, vak ${esc(a.v || "–")}, land ${esc(a.l || "–")} <span class="muted small">(juist land: ${esc(pl.land)})</span></label>`;
      }).join("") + `</div>`;
      $$("input[type=checkbox]", p).forEach(cb => cb.addEventListener("change", () => {
        const n = cb.dataset.n; const was = !!(atlas[n] || {}).ok;
        atlas[n] = { ...(atlas[n] || {}), ok: cb.checked }; store.set("atlas", atlas);
        if (cb.checked && !was) addStars(1, cb);
      }));
    });

    // Sorteerspel punt / lijn / vlak
    box.appendChild(h(`<p style="margin-top:18px">🧩 <b>Opdracht:</b> is het een punt-, lijn- of vlaksymbool?</p>`));
    const sb = document.createElement("div"); box.appendChild(sb);
    mountSort(sb, ["symbolen"], el => { sortDone = true; check(el); }, 9);
  };

  /* --- 8 & 9. Kaartspel: tik op de kaart --- */
  // o: { svgId, w, h, draw(svg), modes: [{ id, naam, items: [[k, naam, x, y]], need, attr, vraag(it), wrong(el) }], explore(el) }
  function mapGame(box, finish, o) {
    box.appendChild(h(`<div class="card sub mg"><div class="row sort-modes mg-modes"></div>
      <div class="ask mg-q" aria-live="polite"></div>
      <div class="mg-wrap"><svg id="${o.svgId}" class="mg-svg" viewBox="0 0 ${o.w} ${o.h}" role="img" aria-label="Stomme kaart"></svg></div>
      <div class="feedback mg-f" aria-live="polite"></div><div class="mg-prog small"></div></div>`));
    const svg = $(".mg-svg", box), q = $(".mg-q", box), fb = $(".mg-f", box);
    o.draw(svg);
    const lbls = sv("g", { class: "mg-lbls" }, svg);
    const st = {}; o.modes.forEach(m => st[m.id] = { ok: new Set(), deck: [] });
    let mode = null, cur = null, lock = false, allDone = false;
    const modeBtns = [{ id: "ver", naam: "🔍 Verkennen" }, ...o.modes];
    $(".mg-modes", box).innerHTML = modeBtns.map(m => `<button class="btn ghost small-btn" data-m="${m.id}">${m.naam}</button>`).join("");
    $$(".mg-modes button", box).forEach(b => b.addEventListener("click", () => setMode(b.dataset.m)));
    function prog() {
      $(".mg-prog", box).innerHTML = o.modes.map(m => `<span class="mg-pill${st[m.id].ok.size >= m.need ? " done" : ""}">${m.naam}: <b>${Math.min(st[m.id].ok.size, m.need)}</b>/${m.need}</span>`).join(" ");
    }
    function label(x, y, t, cls = "") { const e = sv("text", { x, y, class: "mg-l " + cls, "text-anchor": "middle" }, lbls); e.textContent = t; return e; }
    function setMode(id) {
      mode = id; svg.setAttribute("class", "mg-svg m-" + id);
      $$(".mg-modes button", box).forEach(b => b.setAttribute("aria-pressed", b.dataset.m === id));
      lbls.innerHTML = ""; $$(".found", svg).forEach(e => e.classList.remove("found")); fb.textContent = "";
      if (id === "ver") { cur = null; q.innerHTML = "🔍 <b>Verkennen:</b> tik op de kaart om de namen te leren. Kies daarna een oefening hierboven."; return; }
      st[id].deck = []; next();
    }
    function next() {
      const m = o.modes.find(x => x.id === mode), s = st[mode];
      if (!s.deck.length) { s.deck = shuffle(m.items); lbls.innerHTML = ""; $$(".found", svg).forEach(e => e.classList.remove("found")); }
      cur = s.deck.pop(); lock = false;
      q.innerHTML = m.vraag(cur); fb.textContent = "";
    }
    svg.addEventListener("click", e => {
      const el = e.target.closest("[data-hit]"); if (!el) return;
      if (mode === "ver") { fb.innerHTML = o.explore(el); el.classList.add("pulse"); setTimeout(() => el.classList.remove("pulse"), 500); return; }
      if (lock || !cur) return;
      const m = o.modes.find(x => x.id === mode), k = el.dataset[m.attr];
      if (!k) { fb.innerHTML = `<span class="bad">✘</span> ${m.miss}`; return; }
      if (k === cur[0]) {
        lock = true; const s = st[mode], first = !s.ok.has(k); s.ok.add(k);
        $$(`[data-${m.attr}="${k}"]`, svg).forEach(x => x.classList.add("found"));
        label(cur[2], cur[3], cur[1]);
        addStars(1, el.getBoundingClientRect ? el : svg);
        fb.innerHTML = `<span class="good">✔ Juist!</span> ${m.uitleg ? m.uitleg(cur) : ""}`;
        prog();
        if (first && s.ok.size === m.need) { confetti(20); fb.innerHTML += ` <b>Alle ${m.need} gevonden!</b>`; }
        if (!allDone && o.modes.every(x => st[x.id].ok.size >= x.need)) { allDone = true; finish(el); }
        setTimeout(next, 1300);
      } else {
        bump(q); el.classList.add("miss"); setTimeout(() => el.classList.remove("miss"), 600);
        fb.innerHTML = `<span class="bad">✘ Nee,</span> ${m.wrong(el, k)} Probeer opnieuw!`;
      }
    });
    prog(); setMode(o.modes[0].id);
  }

  GAMES.wereld = (box, finish) => {
    const W = window.KAARTEN.wereld, D = GEO.wereldDelen;
    const P = (lon, lat) => [(lon + 180) * 2, (84 - lat) * 2];
    const it = a => a.map(([k, n, lon, lat]) => [k, n, ...P(lon, lat)]);
    const nm = (arr, k) => (arr.find(x => x[0] === k) || [, "?"])[1];
    box.appendChild(h(`<p class="muted small">Leer eerst met <b>🔍 Verkennen</b>. Zoek daarna alle continenten, werelddelen en oceanen op de stomme kaart. Alles gevonden = ✔</p>`));
    mapGame(box, finish, {
      svgId: "wmap", w: W.w, h: W.h,
      draw(svg) {
        sv("rect", { x: 0, y: 0, width: W.w, height: W.h, class: "sea", "data-hit": 1, "data-o": "st" }, svg);
        for (const k in W.oceans) sv("path", { d: W.oceans[k], class: "sea", "data-hit": 1, "data-o": k }, svg);
        W.lakes.forEach(d => sv("path", { d, class: "lake", "data-hit": 1, "data-lake": 1 }, svg));
        W.land.forEach(l => { const a = { d: l.d, class: "land w-" + l.w + " c-" + (l.c || "x"), "data-hit": 1, "data-w": l.w }; if (l.c) a["data-c"] = l.c; sv("path", a, svg); });
      },
      explore(el) {
        const d = el.dataset;
        if (d.o) return `🌊 <b>${nm(D.oce, d.o)}</b>`;
        if (d.lake) return `🏞️ <b>Kaspische Zee / Aralmeer</b>: grote meren, geen oceaan.`;
        return `Continent: <b>${d.c ? nm(D.cont, d.c) : "geen (eilanden van Oceanië)"}</b> · Werelddeel: <b>${nm(D.wd, d.w)}</b>`;
      },
      modes: [
        { id: "cont", naam: "🌍 Continenten", items: it(D.cont), need: D.cont.length, attr: "c", miss: "Dat hoort bij geen continent. Tik op een groot stuk land.",
          vraag: c => `Tik op het continent <b>${c[1]}</b>.`, wrong: (el, k) => `dat is <b>${nm(D.cont, k)}</b>.` },
        { id: "wd", naam: "🗺️ Werelddelen", items: it(D.wd), need: D.wd.length, attr: "w", miss: "Tik op het land, niet op het water.",
          vraag: c => `Tik op het werelddeel <b>${c[1]}</b>.`, wrong: (el, k) => `dat is <b>${nm(D.wd, k)}</b>.` },
        { id: "oce", naam: "🌊 Oceanen", items: it(D.oce), need: D.oce.length, attr: "o", miss: "Dat is land (of een meer). Tik op het water.",
          vraag: c => `Tik op de <b>${c[1]}</b>.`, wrong: (el, k) => `dat is de <b>${nm(D.oce, k)}</b>.` }
      ]
    });
  };

  GAMES.belgie = (box, finish) => {
    const B = window.KAARTEN.belgie, PR = GEO.provincies, co = Math.cos(50.5 * Math.PI / 180);
    const P = (lon, lat) => [(lon - 2.45) * 230 * co + 10, (51.58 - lat) * 230 + 10];
    const prov = k => PR.find(p => p.k === k), gew = k => GEO.gewesten.find(g => g[0] === k);
    const stadVan = s => PR.find(p => p.hst === s);
    box.appendChild(h(`<p class="muted small">Leer eerst met <b>🔍 Verkennen</b>. Zoek daarna alle provincies, hoofdsteden, gewesten en rivieren. Alles gevonden = ✔</p>`));
    mapGame(box, finish, {
      svgId: "bmap", w: B.w, h: B.h,
      draw(svg) {
        sv("rect", { x: 0, y: 0, width: B.w, height: B.h, class: "bg" }, svg);
        [...PR, { k: "bru", g: "br" }].forEach(p => sv("path", { d: B.prov[p.k], class: "prov g-" + p.g, "data-hit": 1, "data-p": p.k === "bru" ? "" : p.k, "data-g": p.g, "data-bru": p.k === "bru" ? 1 : "" }, svg));
        GEO.rivieren.forEach(([k]) => {
          sv("path", { d: B.riv[k], class: "riv", "data-r": k }, svg);
          sv("path", { d: B.riv[k], class: "riv-hit", "data-hit": 1, "data-r": k }, svg);
        });
        for (const s in B.stad) {
          const [x, y] = B.stad[s], p = stadVan(s);
          const g = sv("g", { class: "stad" + (s === "Brussel" ? " bxl" : ""), "data-hit": 1, "data-s": p ? p.k : "", "data-naam": s }, svg);
          sv("circle", { cx: x, cy: y, r: 13, class: "stad-hit" }, g); sv("circle", { cx: x, cy: y, r: 6, class: "stad-dot" }, g);
        }
      },
      explore(el) {
        const d = el.dataset;
        if (d.r) { const r = GEO.rivieren.find(x => x[0] === d.r); return `🌊 <b>${r[1]}</b>: ${r[2]}.`; }
        if (d.naam) { const p = stadVan(d.naam); return p ? `📍 <b>${d.naam}</b>: hoofdstad van de provincie ${p.n} (${gew(p.g)[1]}).` : `📍 <b>Brussel</b>: hoofdstad van België (en van Vlaanderen), in het Brussels Hoofdstedelijk Gewest. Geen provinciehoofdstad.`; }
        if (d.bru) return `🏙️ <b>Brussels Hoofdstedelijk Gewest</b>: geen provincie.`;
        const p = prov(d.p); return `🗺️ Provincie <b>${p.n}</b> · hoofdstad <b>${p.hst}</b> · ${gew(p.g)[1]}`;
      },
      modes: [
        { id: "prov", naam: "🗺️ Provincies", items: PR.map(p => [p.k, p.n, ...P(...p.lbl)]), need: 10, attr: "p", miss: "Dat is het Brussels Hoofdstedelijk Gewest: dat is geen provincie!",
          vraag: c => `Tik op de provincie <b>${c[1]}</b>.`, wrong: (el, k) => `dat is <b>${prov(k).n}</b>.`, uitleg: c => `Hoofdstad: ${prov(c[0]).hst}.` },
        { id: "hst", naam: "📍 Hoofdsteden", items: PR.map(p => [p.k, p.hst, B.stad[p.hst][0], B.stad[p.hst][1] - 11]), need: 10, attr: "s", miss: "Dat is Brussel: de hoofdstad van België, maar geen provinciehoofdstad.",
          vraag: c => `Tik op de hoofdstad van de provincie <b>${prov(c[0]).n}</b>.`, wrong: (el, k) => `dat is <b>${prov(k).hst}</b>, de hoofdstad van ${prov(k).n}.`, uitleg: c => `${c[1]} is de hoofdstad van ${prov(c[0]).n}.` },
        { id: "gew", naam: "🏛️ Gewesten", items: GEO.gewesten.map(([k, n, lon, lat]) => [k, n, ...P(lon, lat)]), need: 3, attr: "g", miss: "",
          vraag: c => `Tik op het <b>${c[1]}</b>.`, wrong: (el, k) => `dat hoort bij het <b>${gew(k)[1]}</b>.` },
        { id: "riv", naam: "🌊 Rivieren", items: GEO.rivieren.map(([k, n, , lon, lat]) => [k, n, ...P(lon, lat)]), need: 4, attr: "r", miss: "Tik precies op een blauwe rivier.",
          vraag: c => `Tik op de <b>${c[1]}</b>.`, wrong: (el, k) => `dat is de <b>${GEO.rivieren.find(x => x[0] === k)[1]}</b>.`, uitleg: c => `De ${c[1]} ${GEO.rivieren.find(x => x[0] === c[0])[2]}.` }
      ]
    });
  };

  /* --- 6. Stappenplan --- */
  GAMES.stappen = (box, finish) => {
    const S = GEO.stappen, N = S.length;
    box.appendChild(h(`<div>
      <p>🪜 <b>Zet de ${N} stappen in de juiste volgorde:</b> klik ze aan van stap 1 tot stap ${N}.</p>
      <div class="steps-slots" id="st-slots">${S.map((_, n) => `<div class="slot"><span class="sn">${n + 1}</span><span class="sv">?</span></div>`).join("")}</div>
      <div class="row" id="st-pool"></div>
      <div class="feedback" id="st-f" aria-live="polite"></div>
      <div id="st-ex" hidden>
        <h3 class="sect">🔎 Een volledig onderzoek</h3>
        <p class="muted small">De zinnen van dit onderzoek staan door elkaar. Bij welke stap hoort elke zin? Klik het juiste nummer.</p>
        <div class="row sort-modes" id="st-cases"></div>
        <div class="st-legend small">${S.map((s, i) => `<span><b>${i + 1}</b> ${esc(s.naam)}</span>`).join("")}</div>
        <div id="st-match"></div><div class="feedback" id="st-mf" aria-live="polite"></div>
      </div></div>`));
    let next = 0, caseDone = false;
    const pool = $("#st-pool", box);
    shuffle(S.map((s, i) => ({ ...s, i }))).forEach(s => {
      const b = document.createElement("button"); b.className = "btn ghost step-btn"; b.textContent = s.naam;
      b.addEventListener("click", () => {
        if (s.i === next) {
          const slot = $$(".slot", box)[next]; slot.classList.add("filled"); $(".sv", slot).innerHTML = `<b>${esc(s.naam)}</b><span class="small muted">${esc(s.uitleg)}</span>`;
          b.remove(); addStars(1, slot); next++;
          if (next === N) { $("#st-f", box).innerHTML = `<span class="good">✔ Perfect! Zien → vragen → vermoeden → verzamelen → verwerken → besluiten → controleren.</span>`; $("#st-ex", box).hidden = false; showCase(0); }
          else $("#st-f", box).textContent = "";
        } else { bump(b); $("#st-f", box).innerHTML = `<span class="bad">Nog niet.</span> Wat doe je in stap ${next + 1}? ${next === 0 ? "Alles begint met iets wat je ziet." : `Na ‘${esc(S[next - 1].naam.toLowerCase())}’ komt…`}`; }
      });
      pool.appendChild(b);
    });
    const cases = $("#st-cases", box);
    cases.innerHTML = GEO.onderzoeken.map((o, i) => `<button class="btn ghost small-btn" data-i="${i}">${esc(o.titel)}</button>`).join("");
    $$("button", cases).forEach(b => b.addEventListener("click", () => showCase(+b.dataset.i)));
    function hintStap(z) {
      if (z.endsWith("?")) return "Een zin met een vraagteken…";
      if (z.startsWith("Ik denk") || z.startsWith("Ik vermoed")) return "Een vermoeden vóór het onderzoek…";
      if (z.startsWith("Mijn hypothese") || z.startsWith("Mijn vermoeden")) return "Hier kijk je terug naar je vermoeden…";
      return "Tip: zie je iets, zoek je, orden je, of geef je al het antwoord?";
    }
    function showCase(ci) {
      const o = GEO.onderzoeken[ci], mbox = $("#st-match", box); let left = N, errs = 0;
      $$("button", cases).forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === ci));
      mbox.innerHTML = ""; $("#st-mf", box).textContent = "";
      shuffle(o.zinnen.map((z, i) => ({ z, i }))).forEach(({ z, i }) => {
        const row = h(`<div class="match-row"><p>“${esc(z)}”</p><div class="row st-nums">${S.map((x, j) => `<button class="btn ghost small-btn" data-j="${j}" title="${esc(x.naam)}">${j + 1}</button>`).join("")}</div><div class="small st-why"></div></div>`);
        $$("button", row).forEach(b => b.addEventListener("click", () => {
          const j = +b.dataset.j;
          if (j === i) {
            $$("button", row).forEach(x => x.disabled = true); b.classList.add("right"); row.classList.add("ok"); addStars(1, b);
            $(".st-why", row).innerHTML = `<span class="good">✔ Stap ${i + 1}: ${esc(S[i].naam)}</span>`; left--;
            if (!left) {
              $("#st-mf", box).innerHTML = `<span class="good">🏆 Onderzoek opgelost${errs ? ` (${errs} fout${errs > 1 ? "en" : ""})` : " zonder fouten! +3 ⭐"}.</span> Kies hierboven een ander onderzoek om verder te oefenen.`;
              if (!errs) { addStars(3); confetti(30); }
              if (!caseDone) { caseDone = true; finish(b); }
            }
          } else {
            errs++; bump(b); b.disabled = true;
            $(".st-why", row).innerHTML = `<span class="bad">Niet stap ${j + 1} (${esc(S[j].naam.toLowerCase())}).</span> ${esc(hintStap(z))}`;
          }
        }));
        mbox.appendChild(row);
      });
    }
  };

  /* =================== SORTEERSPEL =================== */
  function mountSort(box, modes, onComplete, maxItems = 10) {
    let mode = modes[0], selected = null, left = 0, errors = 0;
    box.innerHTML = `${modes.length > 1 ? `<div class="row sort-modes">${modes.map(m => `<button class="btn ghost small-btn" data-mode="${m}" aria-pressed="${m === mode}">${esc(GEO.sorteer[m].label)}</button>`).join("")}</div>` : ""}
      <div class="sort-pool"></div><div class="sort-bins"></div><div class="feedback" aria-live="polite"></div><button class="btn yellow small-btn restart">Nieuwe kaartjes</button>`;
    const poolEl = $(".sort-pool", box), binsEl = $(".sort-bins", box), fb = $(".feedback", box);
    function start() {
      const m = GEO.sorteer[mode]; poolEl.innerHTML = ""; binsEl.innerHTML = ""; selected = null; errors = 0; fb.textContent = "";
      const items = shuffle(m.items).slice(0, Math.min(maxItems, m.items.length)); left = items.length;
      items.forEach(([t, ans]) => {
        const b = document.createElement("button"); b.className = "sort-item"; b.textContent = t; b.dataset.ans = ans; b.draggable = true;
        b.addEventListener("click", () => { if (selected) selected.classList.remove("selected"); selected = selected === b ? null : b; if (selected) b.classList.add("selected"); $$(".bin", box).forEach(x => x.classList.toggle("ready", !!selected)); });
        b.addEventListener("dragstart", e => { selected = b; b.classList.add("dragging"); e.dataTransfer.setData("text/plain", t); });
        b.addEventListener("dragend", () => b.classList.remove("dragging"));
        poolEl.appendChild(b);
      });
      m.manden.forEach(md => {
        const bin = document.createElement("div"); bin.className = "bin"; bin.dataset.id = md.id; bin.tabIndex = 0; bin.setAttribute("role", "button"); bin.setAttribute("aria-label", "Mand " + md.naam);
        bin.innerHTML = `<h3>${md.emoji} ${esc(md.naam)}</h3><div class="muted small" style="text-align:center">${esc(m.uitleg[md.id])}</div>`;
        bin.addEventListener("click", () => drop(bin));
        bin.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); drop(bin); } });
        bin.addEventListener("dragover", e => { e.preventDefault(); bin.classList.add("over"); });
        bin.addEventListener("dragleave", () => bin.classList.remove("over"));
        bin.addEventListener("drop", e => { e.preventDefault(); bin.classList.remove("over"); drop(bin); });
        binsEl.appendChild(bin);
      });
    }
    function drop(bin) {
      if (!selected) { fb.textContent = "👆 Kies eerst een kaartje."; return; }
      const m = GEO.sorteer[mode];
      if (selected.dataset.ans === bin.dataset.id) {
        const p = document.createElement("span"); p.className = "placed"; p.textContent = "✔ " + selected.textContent; bin.appendChild(p);
        addStars(1, bin); selected.remove(); selected = null; left--; fb.innerHTML = `<span class="good">Juist!</span>`;
        if (!left) {
          fb.innerHTML = `<span class="good">🎉 Alles gesorteerd${errors ? ` met ${errors} fout${errors > 1 ? "en" : ""}` : " zonder fouten! +3 ⭐"}</span>`;
          if (!errors) { addStars(3); confetti(30); }
          if (onComplete) onComplete(bin);
        }
      } else {
        errors++; const goed = m.manden.find(x => x.id === selected.dataset.ans);
        bump(bin); fb.innerHTML = `<span class="bad">Niet juist.</span> Tip: ${esc(m.uitleg[goed.id])} Probeer nog eens!`;
      }
      $$(".bin", box).forEach(x => x.classList.toggle("ready", !!selected));
    }
    $$(".sort-modes .btn", box).forEach(b => b.addEventListener("click", () => { mode = b.dataset.mode; $$(".sort-modes .btn", box).forEach(x => x.setAttribute("aria-pressed", x === b)); start(); }));
    $(".restart", box).addEventListener("click", start);
    start();
  }
  mountSort($("#sort-big"), Object.keys(GEO.sorteer), null, 12);

  /* =================== FLITSKAARTEN =================== */
  const allKeys = GEO.onderwerpen.flatMap(o => o.begrippen);
  let known = new Set(store.get("known", []));
  let deck = [];
  const card = $("#flashcard");
  const fcSel = $("#fc-topic");
  GEO.onderwerpen.forEach(o => fcSel.appendChild(new Option(`${o.nr}. ${o.titel}`, o.id)));
  const fcKeys = () => { const t = GEO.onderwerpen.find(o => o.id === fcSel.value); return t ? t.begrippen : allKeys; };
  const fcMode = () => $("input[name=fcmode]:checked").value;
  function buildDeck() { deck = shuffle(fcKeys().filter(k => !known.has(k))); }
  function fcRender() {
    card.classList.remove("flipped");
    const keys = fcKeys(), kn = keys.filter(k => known.has(k)).length;
    $("#fc-known").textContent = kn; $("#fc-left").textContent = keys.length - kn;
    $("#fc-bar").style.width = (kn / keys.length * 100) + "%";
    const front = $("#fc-front"), back = $("#fc-back");
    if (!deck.length) {
      front.className = "fc-text"; front.innerHTML = "🏆<br>Alle kaarten gekend!"; back.textContent = "Kies een ander onderwerp of klik op ‘Opnieuw beginnen’.";
      $("#fc-ok").disabled = $("#fc-again").disabled = true; return;
    }
    $("#fc-ok").disabled = $("#fc-again").disabled = false;
    const b = B[deck[0]];
    if (fcMode() === "term") { front.className = "fc-text term"; front.textContent = b.titel; back.textContent = b.def; }
    else { front.className = "fc-text"; front.textContent = b.def; back.innerHTML = `<span class="hand" style="font-size:2.2rem;color:var(--red)">${esc(b.titel)}</span>`; }
  }
  card.addEventListener("click", () => card.classList.toggle("flipped"));
  $("#fc-ok").addEventListener("click", e => { if (!deck.length) return; known.add(deck.shift()); store.set("known", [...known]); addStars(1, e.currentTarget); if (!deck.length) confetti(); fcRender(); });
  $("#fc-again").addEventListener("click", () => { if (!deck.length) return; const k = deck.shift(); deck.splice(Math.min(3, deck.length), 0, k); fcRender(); });
  $("#fc-reset").addEventListener("click", () => { fcKeys().forEach(k => known.delete(k)); store.set("known", [...known]); buildDeck(); fcRender(); });
  $$("input[name=fcmode]").forEach(r => r.addEventListener("change", fcRender));
  fcSel.addEventListener("change", () => { buildDeck(); fcRender(); });
  buildDeck(); fcRender();

  /* =================== QUIZ =================== */
  const Q = { list: [], i: 0, score: 0, wrong: [] };
  let best = store.get("best", null);
  const showBest = () => $("#quiz-best").textContent = best === null ? "nog geen" : `${best.s}/${best.n}`;
  showBest();
  function quizStart(n) {
    Q.list = shuffle(GEO.quiz).slice(0, n).map(q => { const opts = q.a.map((t, i) => ({ t, ok: i === q.c })); return { ...q, opts: q.a.length === 2 ? opts : shuffle(opts) }; });
    Q.i = 0; Q.score = 0; Q.wrong = [];
    $("#quiz-start").hidden = true; $("#quiz-end").hidden = true; $("#quiz-run").hidden = false; quizShow();
  }
  function quizShow() {
    const q = Q.list[Q.i];
    $("#quiz-count").textContent = `Vraag ${Q.i + 1}/${Q.list.length}`; $("#quiz-score").textContent = `Score ${Q.score}`;
    $("#quiz-bar").style.width = (Q.i / Q.list.length * 100) + "%"; $("#quiz-q").textContent = q.q;
    $("#quiz-feedback").innerHTML = ""; $("#quiz-next").hidden = true;
    const box = $("#quiz-answers"); box.innerHTML = "";
    q.opts.forEach(o => { const b = document.createElement("button"); b.className = "answer"; b.textContent = o.t; b.addEventListener("click", () => quizAnswer(o, b)); box.appendChild(b); });
  }
  function quizAnswer(o, btn) {
    const q = Q.list[Q.i];
    $$("#quiz-answers .answer").forEach((b, i) => { b.disabled = true; if (q.opts[i].ok) b.classList.add("correct"); });
    if (o.ok) { Q.score++; addStars(1, btn); $("#quiz-feedback").innerHTML = `<span class="good">✔ Juist!</span> ${esc(q.e)}`; }
    else { btn.classList.add("wrong"); Q.wrong.push(q); $("#quiz-feedback").innerHTML = `<span class="bad">✘ Helaas.</span> ${esc(q.e)}`; }
    $("#quiz-score").textContent = `Score ${Q.score}`;
    const nx = $("#quiz-next"); nx.hidden = false; nx.textContent = Q.i === Q.list.length - 1 ? "Bekijk je resultaat 🏁" : "Volgende →"; nx.focus({ preventScroll: true });
  }
  $("#quiz-next").addEventListener("click", () => { Q.i++; if (Q.i < Q.list.length) quizShow(); else quizEnd(); });
  function quizEnd() {
    $("#quiz-run").hidden = true; $("#quiz-end").hidden = false;
    const s = Q.score, n = Q.list.length, pct = s / n;
    const st = pct === 1 ? 3 : pct >= .8 ? 2 : pct >= .5 ? 1 : 0;
    $("#quiz-end-stars").textContent = "⭐".repeat(st) + "☆".repeat(3 - st);
    $("#quiz-end-title").textContent = pct === 1 ? `PERFECT! ${s}/${n} 🎉` : `${s}/${n} goed`;
    $("#quiz-end-text").textContent = pct === 1 ? "Jij bent klaar voor het examen! Bonus: +5 ⭐" : pct >= .8 ? "Heel goed! Nog een paar dingetjes herhalen." : pct >= .5 ? "Goed bezig. Bekijk je fouten hieronder en probeer opnieuw." : "Oefen eerst nog wat bij ‘Leren’ en met de flitskaarten. Je kan het!";
    $("#quiz-review").innerHTML = Q.wrong.length ? "<h3>Nog eens bekijken:</h3>" + Q.wrong.map(q => `<div class="review-item"><b>${esc(q.q)}</b><br>✔ ${esc(q.a[q.c])}<br><span class="muted">${esc(q.e)}</span></div>`).join("") : "";
    if (pct === 1) { addStars(5); confetti(); }
    if (best === null || pct > best.s / best.n || (pct === best.s / best.n && n > best.n)) { best = { s, n }; store.set("best", best); showBest(); }
  }
  $$("#quiz-start [data-n]").forEach(b => b.addEventListener("click", () => quizStart(+b.dataset.n)));
  $("#quiz-again").addEventListener("click", () => { $("#quiz-end").hidden = true; $("#quiz-start").hidden = false; });

  /* =================== BRONNEN =================== */
  $("#source-list").innerHTML = Object.values(GEO.bronnen).map(s => `<li><span class="flag ${s.land}">${s.land === "LES" ? "LES" : s.land}</span><a href="${s.url}" target="_blank" rel="noopener">${esc(s.naam)}</a></li>`).join("");

  showTopic(tIdx);
  showTab((location.hash || "#leren").slice(1), false);
})();
