(() => {
  "use strict";
  const B = LES.begrippen;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem("leerhoek.materie." + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("leerhoek.materie." + k, JSON.stringify(v)); } catch {} }
  };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  /* ---------- Sterren ---------- */
  let stars = store.get("stars", 0);
  const starsEl = $("#stars");
  starsEl.textContent = stars;
  function addStars(n, fromEl) {
    stars += n; store.set("stars", stars); starsEl.textContent = stars;
    if (fromEl) {
      const r = fromEl.getBoundingClientRect();
      const p = document.createElement("div");
      p.className = "star-pop"; p.textContent = "+" + n + " ⭐";
      p.style.left = (r.left + r.width / 2 - 20) + "px"; p.style.top = (r.top - 10) + "px";
      document.body.appendChild(p); setTimeout(() => p.remove(), 900);
    }
  }
  function confetti(n = 60) {
    const box = $("#confetti"); const emo = ["⭐", "🎉", "⚛️", "💧", "🧊", "✨", "🔬"];
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.textContent = emo[i % emo.length];
      s.style.left = Math.random() * 100 + "vw";
      s.style.animationDuration = 1.8 + Math.random() * 1.8 + "s";
      s.style.animationDelay = Math.random() * .6 + "s";
      box.appendChild(s); setTimeout(() => s.remove(), 4500);
    }
  }

  /* ---------- Tabs ---------- */
  const tabs = $$(".tab");
  function showTab(name, push = true) {
    if (!$("#p-" + name)) name = "kaart";
    tabs.forEach(t => t.setAttribute("aria-selected", t.dataset.tab === name));
    $$(".panel").forEach(p => p.hidden = p.id !== "p-" + name);
    if (push) history.replaceState(null, "", "#" + name);
    if (name === "spel") lab.start(); else lab.stop();
  }
  tabs.forEach(t => t.addEventListener("click", () => showTab(t.dataset.tab)));
  $(".tabs").addEventListener("keydown", e => {
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); n.click();
    }
  });

  /* ---------- Schema (SVG) ---------- */
  const NS = "http://www.w3.org/2000/svg";
  const svg = $("#map");
  svg.setAttribute("viewBox", "0 0 1000 1190");
  const el = (tag, attrs = {}, parent = svg) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };

  const defs = el("defs");
  const mk = el("marker", { id: "arrowhead", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }, defs);
  el("path", { d: "M0,0 L10,5 L0,10 z", fill: "#23324a" }, mk);

  // Lijnen (achter de vakjes)
  const edges = [
    "M500 112 C 460 140, 380 150, 340 158", "M500 112 C 540 140, 620 150, 660 158",
    "M330 212 C 360 250, 420 260, 440 274", "M670 212 C 640 250, 540 260, 510 274",
    "M350 310 L 230 310", "M590 310 L 710 304",
    "M400 342 L 420 418", "M440 347 L 450 414", "M470 348 L 470 414", "M500 347 L 490 414", "M540 342 L 520 418",
    "M810 327 L 810 388",
    "M470 486 C 470 530, 470 560, 470 600",
    "M810 452 C 830 500, 840 530, 840 580",
    "M670 740 L 700 740",
    "M300 870 C 260 885, 220 890, 210 907",
    "M210 953 C 240 975, 330 975, 415 970",
    "M70 337 L 70 520", "M70 385 L 90 385", "M70 430 L 90 430", "M70 475 L 90 475", "M70 520 L 90 520"
  ];
  edges.forEach(d => el("path", { d, class: "edge" }));
  ["M420 474 C 390 500, 365 515, 358 540", "M520 474 C 550 500, 590 515, 600 540"].forEach(d => el("path", { d, class: "edge extra" }));
  el("rect", { x: 270, y: 600, width: 400, height: 270, rx: 14, class: "box" });

  // Pijlen faseovergangen
  [["M280 1085 L 430 993"], ["M450 1000 L 300 1092"], ["M570 993 L 720 1085"], ["M700 1092 L 550 1000"],
   ["M330 1102 L 685 1102", true], ["M685 1120 L 330 1120", true]].forEach(([d, x]) => el("path", { d, class: "arrow" + (x ? " extra" : "") }));

  // Vakjes: [key, vorm, x, y, w, h, label, klasse]
  const nodes = [
    ["stofdeeltjes", "circle", 840, 720, 140, 140, "STOFDEELTJES", "", -105],
    ["moleculen", "ellipse", 840, 748, 100, 78, "MOLECULEN", "", -38],
    ["atomen", "ellipse", 840, 778, 60, 30, "ATOMEN", "sm"],
    ["materie", "ellipse", 500, 70, 120, 42, "MATERIE", "big"],
    ["organismen", "rect", 330, 185, 200, 54, "ORGANISMEN"],
    ["voorwerpen", "rect", 670, 185, 200, 54, "VOORWERPEN"],
    ["stoffen", "ellipse", 470, 310, 120, 38, "STOFFEN", "big"],
    ["eigenschappen", "rect", 130, 310, 200, 54, "EIGENSCHAPPEN"],
    ["kleur", "rect", 170, 385, 150, 36, "kleur", "sm"],
    ["geur", "rect", 170, 430, 150, 36, "geur", "sm"],
    ["smaak", "rect", 170, 475, 150, 36, "smaak", "sm"],
    ["brandbaarheid", "rect", 180, 520, 170, 36, "brandbaarheid", "sm"],
    ["zuiver", "rect", 810, 300, 210, 54, "ZUIVERE STOF"],
    ["eensoort", "rect", 810, 420, 200, 64, "1 soort|stofdeeltjes", "sm"],
    ["mengsel", "ellipse", 470, 450, 105, 36, "MENGSEL", "big"],
    ["homogeen", "rect", 355, 560, 150, 40, "homogeen", "sm"],
    ["heterogeen", "rect", 605, 560, 160, 40, "heterogeen", "sm"],
    ["deeltjesmodel", "rect", 470, 635, 270, 46, "DEELTJESMODEL"],
    ["regel1", "rect", 470, 695, 370, 40, "① materie = kleine deeltjes", "sm"],
    ["regel2", "rect", 470, 745, 370, 40, "② afstand >< deeltjes", "sm"],
    ["regel3", "rect", 470, 795, 370, 40, "③ bewegen: ↑ temp ↑ sneller", "sm"],
    ["regel4", "rect", 470, 845, 370, 40, "④ oefenen krachten uit", "sm"],
    ["faseovergangen", "rect", 210, 930, 240, 46, "FASEOVERGANGEN"],
    ["vloeistof", "rect", 500, 970, 170, 46, "VLOEISTOF"],
    ["vast", "rect", 240, 1110, 170, 46, "VASTE STOF"],
    ["gas", "rect", 760, 1110, 140, 46, "GAS"],
    ["smelten", "rect", 300, 1010, 120, 34, "smelten", "sm"],
    ["stollen", "rect", 430, 1062, 110, 34, "stollen", "sm"],
    ["verdampen", "rect", 700, 1010, 140, 34, "verdampen", "sm"],
    ["condenseren", "rect", 580, 1062, 150, 34, "condenseren", "sm"],
    ["sublimeren", "rect", 420, 1158, 170, 34, "sublimeren →", "sm"],
    ["rijpen", "rect", 620, 1158, 130, 34, "← rijpen", "sm"]
  ];
  const seen = new Set(store.get("seen", []));
  const nodeEls = {};
  nodes.forEach(([key, shape, x, y, w, h, label, cls = "", ty = 0]) => {
    const info = B[key];
    const g = el("g", { class: "node " + cls + (info.extra ? " extra" : "") + (shape === "circle" || shape === "ellipse" ? " circle" : ""), tabindex: 0, role: "button", "aria-label": info.titel + ": uitleg openen", "data-key": key });
    if (shape === "rect") el("rect", { class: "shape", x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 12 }, g);
    else el("ellipse", { class: "shape", cx: x, cy: y, rx: w, ry: h }, g);
    const lines = label.split("|");
    lines.forEach((t, i) => { const tx = el("text", { x, y: y + ty + (i - (lines.length - 1) / 2) * 24 }, g); tx.textContent = t; });
    const ck = el("text", { class: "check", x: shape === "rect" ? x + w / 2 - 10 : x + w * .7, y: shape === "rect" ? y - h / 2 + 10 : y + ty - 20 }, g);
    ck.textContent = seen.has(key) ? "✔" : "";
    g.addEventListener("click", e => { e.stopPropagation(); openDetail(key); });
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDetail(key); } });
    nodeEls[key] = g;
    if (seen.has(key)) g.classList.add("seen");
  });
  // Faseovergangen in het schema heten "vloeistof"; begrip is "vloeistof"
  // (sleutels kloppen met LES.begrippen)

  /* ---------- Detailvenster ---------- */
  const dlg = $("#detail");
  const order = LES.volgorde.concat(["kleur", "geur", "smaak", "brandbaarheid"].filter(k => !LES.volgorde.includes(k)));
  let current = null;
  function openDetail(key) {
    const b = B[key]; current = key;
    $("#d-tag").textContent = b.tag + (b.extra ? " · niet in je schrift" : "");
    $("#d-title").textContent = b.titel;
    $("#d-def").textContent = b.def;
    let html = "";
    if (b.uitleg) html += `<div class="d-sect"><b class="h">Uitleg</b>${esc(b.uitleg)}</div>`;
    if (b.vb && b.vb.length) html += `<div class="d-sect"><b class="h">Voorbeelden</b><ul>${b.vb.map(v => `<li>${esc(v)}</li>`).join("")}</ul></div>`;
    if (b.tip) html += `<div class="d-sect d-tip">💡 <b>Tip:</b> ${esc(b.tip)}</div>`;
    $("#d-body").innerHTML = html;
    $("#d-src").innerHTML = "Nagekeken met: " + (b.bron || []).map(k => { const s = LES.bronnen[k]; return `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.naam.split(":")[0])}</a>`; }).join(" · ");
    const i = order.indexOf(key);
    $("#d-prev").disabled = i <= 0; $("#d-next").disabled = i < 0 || i >= order.length - 1;
    if (!dlg.open) dlg.showModal();
    $$("#map .pulse").forEach(n => n.classList.remove("pulse"));
    if (nodeEls[key]) nodeEls[key].classList.add("pulse");
    if (!seen.has(key)) {
      seen.add(key); store.set("seen", [...seen]);
      if (nodeEls[key]) { nodeEls[key].classList.add("seen"); nodeEls[key].querySelector(".check").textContent = "✔"; }
      if (seen.size === nodes.length) { addStars(5); confetti(40); }
    }
  }
  dlg.addEventListener("close", () => {
    const v = dlg.returnValue; dlg.returnValue = "";
    const i = order.indexOf(current);
    if (v === "next" && i < order.length - 1) openDetail(order[i + 1]);
    else if (v === "prev" && i > 0) openDetail(order[i - 1]);
    else { $$("#map .pulse").forEach(n => n.classList.remove("pulse")); if (nodeEls[current]) nodeEls[current].focus(); }
  });
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  $("#tour-btn").addEventListener("click", () => openDetail(order[0]));

  /* ---------- Flitskaarten ---------- */
  const fcKeys = LES.volgorde;
  let known = new Set(store.get("known", []));
  let deck = [];
  const card = $("#flashcard");
  function fcMode() { return $("input[name=fcmode]:checked").value; }
  function buildDeck() { deck = shuffle(fcKeys.filter(k => !known.has(k))); }
  function fcRender() {
    card.classList.remove("flipped");
    $("#fc-known").textContent = known.size;
    $("#fc-left").textContent = fcKeys.length - known.size;
    $("#fc-bar").style.width = (known.size / fcKeys.length * 100) + "%";
    const front = $("#fc-front"), back = $("#fc-back");
    if (!deck.length) {
      front.className = "fc-text"; front.innerHTML = "🏆<br>Alle kaarten gekend!";
      back.textContent = "Klik op ‘Opnieuw beginnen’ om nog eens te oefenen.";
      $("#fc-ok").disabled = $("#fc-again").disabled = true;
      return;
    }
    $("#fc-ok").disabled = $("#fc-again").disabled = false;
    const b = B[deck[0]];
    setTimeout(() => {
      if (fcMode() === "term") { front.className = "fc-text term"; front.textContent = b.titel; back.textContent = b.def; }
      else { front.className = "fc-text"; front.textContent = b.def.replace(new RegExp(b.titel.split(" ")[0], "gi"), "…"); back.innerHTML = `<span class="hand" style="font-size:2.2rem;color:var(--red)">${esc(b.titel)}</span>`; }
    }, card.classList.contains("flipped") ? 250 : 0);
  }
  card.addEventListener("click", () => card.classList.toggle("flipped"));
  $("#fc-ok").addEventListener("click", e => {
    if (!deck.length) return;
    const k = deck.shift(); known.add(k); store.set("known", [...known]); addStars(1, e.currentTarget);
    if (!deck.length) confetti();
    fcRender();
  });
  $("#fc-again").addEventListener("click", () => { if (!deck.length) return; const k = deck.shift(); deck.splice(Math.min(3, deck.length), 0, k); fcRender(); });
  $("#fc-reset").addEventListener("click", () => { known = new Set(); store.set("known", []); buildDeck(); fcRender(); });
  $$("input[name=fcmode]").forEach(r => r.addEventListener("change", fcRender));
  document.addEventListener("keydown", e => {
    if ($("#p-kaarten").hidden || dlg.open) return;
    if (e.key === " " && document.activeElement === document.body) { e.preventDefault(); card.click(); }
  });
  buildDeck(); fcRender();

  /* ---------- Quiz ---------- */
  const Q = { list: [], i: 0, score: 0, wrong: [] };
  let best = store.get("best", null);
  const showBest = () => $("#quiz-best").textContent = best === null ? "nog geen" : best + "/10";
  showBest();
  function quizStart() {
    Q.list = shuffle(LES.quiz).slice(0, 10).map(q => {
      const opts = q.a.map((t, i) => ({ t, ok: i === q.c }));
      const tf = q.a.length === 2;
      return { ...q, opts: tf ? opts : shuffle(opts) };
    });
    Q.i = 0; Q.score = 0; Q.wrong = [];
    $("#quiz-start").hidden = true; $("#quiz-end").hidden = true; $("#quiz-run").hidden = false;
    quizShow();
  }
  function quizShow() {
    const q = Q.list[Q.i];
    $("#quiz-count").textContent = `Vraag ${Q.i + 1}/${Q.list.length}`;
    $("#quiz-score").textContent = `Score ${Q.score}`;
    $("#quiz-bar").style.width = (Q.i / Q.list.length * 100) + "%";
    $("#quiz-q").textContent = q.q;
    $("#quiz-feedback").innerHTML = ""; $("#quiz-next").hidden = true;
    const box = $("#quiz-answers"); box.innerHTML = "";
    q.opts.forEach(o => {
      const b = document.createElement("button"); b.className = "answer"; b.textContent = o.t;
      b.addEventListener("click", () => quizAnswer(o, b)); box.appendChild(b);
    });
    box.firstChild.focus({ preventScroll: true });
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
    const s = Q.score, n = Q.list.length;
    const st = s === n ? 3 : s >= 8 ? 2 : s >= 5 ? 1 : 0;
    $("#quiz-end-stars").textContent = "⭐".repeat(st) + "☆".repeat(3 - st);
    $("#quiz-end-title").textContent = s === n ? "PERFECT! 10/10 🎉" : `${s}/${n} goed`;
    $("#quiz-end-text").textContent = s === n ? "Jij bent klaar voor het examen. Bonus: +5 ⭐" : s >= 8 ? "Heel goed! Nog een paar dingetjes herhalen." : s >= 5 ? "Goed bezig. Bekijk de fouten hieronder en probeer opnieuw." : "Oefen eerst nog wat met de flitskaarten en het schema, en probeer dan opnieuw. Je kan het!";
    $("#quiz-review").innerHTML = Q.wrong.length ? "<h3>Nog eens bekijken:</h3>" + Q.wrong.map(q => `<div class="review-item"><b>${esc(q.q)}</b><br>✔ ${esc(q.a[q.c])}<br><span class="muted">${esc(q.e)}</span></div>`).join("") : "";
    if (s === n) { addStars(5); confetti(); }
    if (best === null || s > best) { best = s; store.set("best", best); showBest(); }
  }
  $("#quiz-go").addEventListener("click", quizStart);
  $("#quiz-again").addEventListener("click", quizStart);

  /* ---------- Sorteerspel ---------- */
  let sortMode = "zuiver", selected = null, sortLeft = 0, sortErrors = 0;
  function sortStart() {
    const m = LES.sorteer[sortMode];
    const pool = $("#sort-pool"), bins = $("#sort-bins");
    pool.innerHTML = ""; bins.innerHTML = ""; selected = null; sortErrors = 0;
    $("#sort-feedback").textContent = "";
    const items = shuffle(m.items).slice(0, Math.min(10, m.items.length));
    sortLeft = items.length;
    items.forEach(([t, ans]) => {
      const b = document.createElement("button"); b.className = "sort-item"; b.textContent = t; b.dataset.ans = ans; b.draggable = true;
      b.addEventListener("click", () => { if (selected) selected.classList.remove("selected"); selected = selected === b ? null : b; if (selected) b.classList.add("selected"); $$(".bin").forEach(x => x.classList.toggle("ready", !!selected)); });
      b.addEventListener("dragstart", e => { selected = b; b.classList.add("dragging"); e.dataTransfer.setData("text/plain", t); });
      b.addEventListener("dragend", () => b.classList.remove("dragging"));
      pool.appendChild(b);
    });
    m.manden.forEach(md => {
      const bin = document.createElement("div"); bin.className = "bin"; bin.dataset.id = md.id; bin.tabIndex = 0; bin.setAttribute("role", "button");
      bin.setAttribute("aria-label", "Mand " + md.naam);
      bin.innerHTML = `<h3>${md.emoji} ${esc(md.naam)}</h3><div class="muted small" style="text-align:center">${esc(m.uitleg[md.id])}</div>`;
      bin.addEventListener("click", () => drop(bin));
      bin.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); drop(bin); } });
      bin.addEventListener("dragover", e => { e.preventDefault(); bin.classList.add("over"); });
      bin.addEventListener("dragleave", () => bin.classList.remove("over"));
      bin.addEventListener("drop", e => { e.preventDefault(); bin.classList.remove("over"); drop(bin); });
      bins.appendChild(bin);
    });
  }
  function drop(bin) {
    if (!selected) { $("#sort-feedback").textContent = "👆 Kies eerst een kaartje."; return; }
    const m = LES.sorteer[sortMode];
    const fb = $("#sort-feedback");
    if (selected.dataset.ans === bin.dataset.id) {
      const p = document.createElement("span"); p.className = "placed"; p.textContent = "✔ " + selected.textContent; bin.appendChild(p);
      addStars(1, bin); selected.remove(); selected = null; sortLeft--;
      fb.innerHTML = `<span class="good">Juist!</span>`;
      if (!sortLeft) { fb.innerHTML = `<span class="good">🎉 Alles gesorteerd${sortErrors ? ` met ${sortErrors} fout${sortErrors > 1 ? "en" : ""}` : " zonder fouten! +3 ⭐"}</span>`; if (!sortErrors) { addStars(3); confetti(30); } }
    } else {
      sortErrors++;
      const goed = m.manden.find(x => x.id === selected.dataset.ans);
      bin.classList.remove("flash-bad"); void bin.offsetWidth; bin.classList.add("flash-bad");
      fb.innerHTML = `<span class="bad">Niet juist.</span> Denk na: ${esc(m.uitleg[goed.id])} Probeer nog eens!`;
    }
    $$(".bin").forEach(x => x.classList.toggle("ready", !!selected));
  }
  $$(".sort-modes .btn").forEach(b => b.addEventListener("click", () => {
    sortMode = b.dataset.mode; $$(".sort-modes .btn").forEach(x => x.setAttribute("aria-pressed", x === b)); sortStart();
  }));
  $("#sort-restart").addEventListener("click", sortStart);
  sortStart();

  /* ---------- Deeltjeslab ---------- */
  const lab = (() => {
    const cv = $("#lab"), ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height, R = 11, N = 42;
    const cols = 7, gap = 2 * R + 2;
    const ps = [];
    for (let i = 0; i < N; i++) {
      const c = i % cols, r = Math.floor(i / cols);
      const hx = W / 2 - (cols - 1) * gap / 2 + c * gap + (r % 2 ? gap / 2 - 1 : 0);
      const hy = H - 18 - r * (gap * .88);
      ps.push({ x: hx, y: hy, vx: 0, vy: 0, hx, hy });
    }
    let T = -20, raf = 0, running = false;
    const slider = $("#temp");
    const state = () => T < 0 ? "vast" : T < 100 ? "vloeibaar" : "gas";
    const facts = {
      vast: ["Deeltjes zitten dicht opeen (kleine afstand).", "Ze trillen alleen op hun plaats.", "Sterke aantrekkingskrachten.", "Eigen vorm en eigen volume."],
      vloeibaar: ["Deeltjes zitten dicht bij elkaar maar schuiven langs elkaar.", "Ze bewegen sneller dan in een vaste stof.", "De krachten zijn zwakker.", "Eigen volume, vorm van het recipiënt."],
      gas: ["Deeltjes zitten ver uit elkaar (veel lege ruimte).", "Ze bewegen heel snel, alle kanten op.", "De krachten zijn bijna nul.", "Geen eigen vorm, geen eigen volume."]
    };
    const names = { vast: "🧊 Vaste stof (ijs)", vloeibaar: "💧 Vloeistof (water)", gas: "💨 Gas (waterdamp)" };
    let lastState = null;
    function ui() {
      $("#temp-val").textContent = T + " °C";
      $("#mercury").style.height = ((T + 40) / 200 * 100) + "%";
      const s = state();
      if (s !== lastState) {
        $("#state-name").textContent = names[s];
        $("#state-facts").innerHTML = facts[s].map(f => `<li>${f}</li>`).join("");
        lastState = s;
      }
    }
    slider.addEventListener("input", () => { T = +slider.value; ui(); if (!running) draw(); });
    function step() {
      const s = state();
      const speed = 0.25 + (T + 40) / 200 * 5.5; // sneller bij hogere T
      for (const p of ps) {
        if (s === "vast") {
          const amp = .4 + (T + 40) / 40 * 2.2;
          p.vx += (p.hx - p.x) * .2 + (Math.random() - .5) * amp;
          p.vy += (p.hy - p.y) * .2 + (Math.random() - .5) * amp;
          p.vx *= .5; p.vy *= .5;
        } else {
          p.vx += (Math.random() - .5) * speed * .5;
          p.vy += (Math.random() - .5) * speed * .5;
          if (s === "vloeibaar") p.vy += .35; // zakt naar beneden: vloeistof neemt bodem in
          const v = Math.hypot(p.vx, p.vy) || 1, target = s === "gas" ? speed * 1.3 : speed * .55;
          p.vx = p.vx / v * (v * .9 + target * .1); p.vy = p.vy / v * (v * .9 + target * .1);
        }
      }
      // botsingen / afstand houden
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const a = ps[i], b = ps[j]; let dx = b.x - a.x, dy = b.y - a.y; const d = Math.hypot(dx, dy) || .01;
        const min = 2 * R + 1;
        if (d < min) { const o = (min - d) / 2; dx /= d; dy /= d; a.x -= dx * o; a.y -= dy * o; b.x += dx * o; b.y += dy * o;
          if (s !== "vast") { const t = a.vx; a.vx = b.vx * .9; b.vx = t * .9; const u = a.vy; a.vy = b.vy * .9; b.vy = u * .9; } }
        else if (s === "vloeibaar" && d < min * 1.6) { const f = .04; a.vx += dx / d * f; a.vy += dy / d * f; b.vx -= dx / d * f; b.vy -= dy / d * f; }
      }
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < R) { p.x = R; p.vx = Math.abs(p.vx); } if (p.x > W - R) { p.x = W - R; p.vx = -Math.abs(p.vx); }
        if (p.y < R) { p.y = R; p.vy = Math.abs(p.vy); } if (p.y > H - R) { p.y = H - R; p.vy = -Math.abs(p.vy) * .6; }
      }
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#f7fbff"; ctx.fillRect(0, 0, W, H);
      const s = state();
      const col = s === "vast" ? "#7fb2f0" : s === "vloeibaar" ? "#2f6fd6" : "#9aa7bd";
      for (const p of ps) {
        ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, Math.PI * 2);
        ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#23324a"; ctx.stroke();
        ctx.beginPath(); ctx.arc(p.x - 3.5, p.y - 3.5, 3, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fill();
      }
      ctx.fillStyle = "#23324a"; ctx.font = "16px 'Patrick Hand', cursive";
      ctx.fillText("● = één stofdeeltje (watermolecule)", 10, 20);
    }
    function loop() { step(); draw(); raf = requestAnimationFrame(loop); }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    ui(); draw();
    return {
      start() { if (running || reduce) return; running = true; loop(); },
      stop() { running = false; cancelAnimationFrame(raf); }
    };
  })();

  /* ---------- Pijlenspel ---------- */
  let streak = 0, phaseBest = store.get("phaseBest", 0), lastPhase = -1;
  $("#phase-best").textContent = phaseBest;
  const label = { vast: "VAST", vloeibaar: "VLOEIBAAR", gas: "GAS" };
  function phaseNext() {
    let i; do { i = Math.floor(Math.random() * LES.fasen.length); } while (i === lastPhase); lastPhase = i;
    const f = LES.fasen[i];
    $("#phase-q").innerHTML = `<b>${label[f.van]}</b> ➜ <b>${label[f.naar]}</b><span class="ex">${esc(f.vb)}</span>`;
    $("#phase-feedback").textContent = "";
    const box = $("#phase-answers"); box.innerHTML = "";
    shuffle(LES.fasen).forEach(o => {
      const b = document.createElement("button"); b.className = "answer"; b.textContent = o.naam;
      b.addEventListener("click", () => {
        $$("#phase-answers .answer").forEach(x => { x.disabled = true; if (x.textContent === f.naam) x.classList.add("correct"); });
        if (o === f) { streak++; addStars(1, b); $("#phase-feedback").innerHTML = `<span class="good">✔ Juist: ${f.naam}!</span>`;
          if (streak > phaseBest) { phaseBest = streak; store.set("phaseBest", phaseBest); $("#phase-best").textContent = phaseBest; }
          if (streak % 6 === 0) confetti(25);
        } else { b.classList.add("wrong"); streak = 0; $("#phase-feedback").innerHTML = `<span class="bad">✘ Dat is ${o.naam} (${o.van} → ${o.naar}).</span>`; }
        $("#phase-streak").textContent = streak;
        setTimeout(phaseNext, o === f ? 1100 : 2400);
      });
      box.appendChild(b);
    });
  }
  phaseNext();

  /* ---------- Bronnen ---------- */
  $("#source-list").innerHTML = Object.values(LES.bronnen).map(s => `<li><span class="flag ${s.land}">${s.land}</span><a href="${s.url}" target="_blank" rel="noopener">${esc(s.naam)}</a></li>`).join("");

  /* ---------- Start ---------- */
  showTab((location.hash || "#kaart").slice(1), false);
})();
