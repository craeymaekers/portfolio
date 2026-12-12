(() => {
  "use strict";
  const B = HIST.begrippen;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = "leerhoek.hist1.";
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
    const box = $("#confetti"); const emo = ["⭐", "🎉", "🏺", "🦴", "🔥", "✨", "📜"];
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
  const topicOf = k => HIST.onderwerpen.find(o => o.begrippen.includes(k));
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
    $("#d-src").innerHTML = "Bron: " + (b.bron || []).map(k => { const s = HIST.bronnen[k]; return `<a href="${s.url}" target="_blank" rel="noopener">${k === "les" ? "samenvatting uit de les" : esc(s.naam.split(":")[0])}</a>`; }).join(" · ");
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
  let tIdx = Math.max(0, HIST.onderwerpen.findIndex(o => o.id === store.get("topic", "buiten")));
  function renderTopicBar() {
    $("#topics").innerHTML = HIST.onderwerpen.map((o, i) =>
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
    if (done.size === HIST.onderwerpen.length) setTimeout(() => confetti(120), 800);
  }
  function showTopic(i) {
    tIdx = i; const o = HIST.onderwerpen[i]; store.set("topic", o.id);
    renderTopicBar();
    $("#t-nr").textContent = o.emoji;
    $("#t-title").textContent = `${o.nr}. ${o.titel}`;
    $("#t-sub").textContent = o.kort;
    $("#t-chips").innerHTML = o.begrippen.map(k => `<button class="chip-btn" data-k="${k}">${esc(B[k].titel)}</button>`).join("");
    $$("#t-chips .chip-btn").forEach(c => c.addEventListener("click", () => openDetail(c.dataset.k, o.begrippen)));
    refreshChips();
    const box = document.createElement("div"); box.id = "t-game"; $("#t-game").replaceWith(box);
    GAMES[o.spel](box, el => markDone(o.id, el));
    $("#t-prev").disabled = i === 0; $("#t-next").disabled = i === HIST.onderwerpen.length - 1;
  }
  $("#t-prev").addEventListener("click", () => { showTopic(tIdx - 1); $("#topic").scrollIntoView({ behavior: "smooth" }); });
  $("#t-next").addEventListener("click", () => { showTopic(tIdx + 1); $("#topic").scrollIntoView({ behavior: "smooth" }); });

  /* =================== SPELLETJES =================== */
  const GAMES = {};
  const PER = HIST.periodes;
  const jaarTxt = j => j < 0 ? `${-j} v.C.` : `${j}`;
  const perVan = j => { let p = PER[0]; PER.forEach(x => { if (x.start !== null && j >= x.start) p = x; }); return p; };
  const normTxt = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
  const ordinal = n => n + "e";

  /* kleine helper: meerkeuze-vraag met knoppen */
  function mcRound(el, { vraag, opties, juist, uitleg, onGood, onBad }) {
    el.innerHTML = `<div class="ask">${vraag}</div><div class="answers mc-a"></div><div class="feedback" aria-live="polite"></div>`;
    const a = $(".mc-a", el), f = $(".feedback", el);
    shuffle(opties).forEach(o => {
      const b = document.createElement("button"); b.className = "answer"; b.innerHTML = o;
      b.addEventListener("click", () => {
        if (o === juist) { $$(".answer", a).forEach(x => x.disabled = true); b.classList.add("correct"); f.innerHTML = `<span class="good">✔ Juist!</span> ${uitleg || ""}`; addStars(1, b); onGood && onGood(b); }
        else { b.classList.add("wrong"); b.disabled = true; f.innerHTML = `<span class="bad">✘ Nog niet.</span> ${typeof onBad === "function" ? onBad(o) : "Probeer opnieuw!"}`; }
      });
      a.appendChild(b);
    });
  }
  /* tel onderdelen af; topic klaar als alles af is */
  function parts(names, finish) {
    const done = new Set();
    return (name, el) => { if (done.has(name)) return; done.add(name); if (names.every(n => done.has(n))) finish(el); };
  }

  /* --- 1. Tijdlijn --- */
  GAMES.tijdlijn = (box, finish) => {
    const part = parts(["volgorde", "data", "periode"], finish);
    box.appendChild(h(`<div>
      <div class="card sub"><h3>🧱 Bouw de tijdlijn</h3><p class="muted small">Klik de periodes aan van <b>oud naar nieuw</b>.</p>
        <div class="tl-band" id="tl-band">${PER.map((p, i) => `<div class="tl-slot" style="--c:${p.kleur}"><span class="tl-q">${i + 1}</span></div>`).join("")}</div>
        <div class="row" id="tl-pool"></div><div class="feedback" id="tl-f" aria-live="polite"></div></div>
      <div class="card sub" id="tl-data" hidden><h3>🔢 Startdata invullen <span class="muted small">(niet afronden!)</span></h3>
        <p class="muted small">Typ het jaartal waarop elke periode begint. Vergeet <b>v.C.</b> niet waar nodig.</p><div id="tl-in"></div></div>
      <div class="card sub" id="tl-ev" hidden><h3>📌 In welke periode?</h3><p class="muted small">Kies de juiste periode. 8 juist = ✔</p>
        <div id="tl-evq"></div><p class="small muted">Juist: <b id="tl-evn">0</b>/8</p></div>
      <div class="card sub otzi-box"><h3>🧊 Ötzi op de tijdlijn: prehistorie of oudheid?</h3>
        <p>Ötzi leefde rond <b>3300 v.C.</b> De oudheid begon al in <b>3500 v.C.</b> Toch leefde Ötzi in de <b>prehistorie</b>! Hoe kan dat?</p>
        <details class="howto"><summary>Bekijk het antwoord</summary><p>De prehistorie eindigde <b>niet overal tegelijk</b>. In Mesopotamië (het Nabije Oosten) werd het schrift rond 3500 v.C. uitgevonden: daar begon toen de geschiedenis. In de Alpen, waar Ötzi woonde, kon niemand schrijven. Daar was het dus nog <b>prehistorie</b>. Bij ons begon men pas veel later te schrijven, toen de Romeinen kwamen.</p></details></div>
    </div>`));
    // A. volgorde
    let next = 0; const pool = $("#tl-pool", box);
    shuffle(PER.map((p, i) => ({ ...p, i }))).forEach(p => {
      const b = document.createElement("button"); b.className = "btn ghost step-btn"; b.textContent = p.n;
      b.addEventListener("click", () => {
        if (p.i === next) {
          const s = $$(".tl-slot", box)[next]; s.classList.add("on");
          s.innerHTML = `<b>${esc(p.n)}</b><span>${p.startTxt ? "vanaf " + p.startTxt : "vóór 3500 v.C."}</span><i>${esc(p.reden)}</i>`;
          b.remove(); addStars(1, s); next++;
          if (next === PER.length) { $("#tl-f", box).innerHTML = `<span class="good">✔ Chronologisch geordend!</span>`; part("volgorde", s); $("#tl-data", box).hidden = false; startData(); }
          else $("#tl-f", box).textContent = "";
        } else { bump(b); $("#tl-f", box).innerHTML = `<span class="bad">Nog niet.</span> Welke periode komt op plaats ${next + 1}?`; }
      });
      pool.appendChild(b);
    });
    // B. startdata typen
    function startData() {
      const wrap = $("#tl-in", box); let left = PER.length - 1;
      PER.slice(1).forEach(p => {
        const row = h(`<form class="tl-row"><label>${esc(p.n)} begint in</label><input inputmode="text" autocomplete="off" placeholder="jaartal"><button class="btn small-btn">OK</button><span class="tl-fb small"></span></form>`);
        const inp = $("input", row), fb = $(".tl-fb", row);
        row.addEventListener("submit", e => {
          e.preventDefault(); if (inp.disabled) return;
          const raw = inp.value.trim().toLowerCase(), num = parseInt(raw.replace(/\D/g, ""), 10), vc = /v\.?\s*c|voor|vóór|^-/.test(raw);
          const want = Math.abs(p.start), wantVc = p.start < 0;
          if (num === want && vc === wantVc) { inp.disabled = true; row.classList.add("ok"); fb.innerHTML = `<span class="good">✔ ${p.startTxt}: ${esc(p.reden)}</span>`; addStars(1, row); if (!--left) { part("data", row); $("#tl-ev", box).hidden = false; } }
          else if (num === want && wantVc) { bump(inp); fb.innerHTML = `<span class="bad">Bijna! Vergeet <b>v.C.</b> niet.</span>`; }
          else if (num && Math.abs(num - want) <= 60 && num % 100 === 0) { bump(inp); fb.innerHTML = `<span class="bad">Niet afronden!</span> Het juiste jaartal is geen rond getal.`; }
          else { bump(inp); fb.innerHTML = `<span class="bad">Nog niet.</span> Tip: ${esc(p.reden)}.`; }
        });
        wrap.appendChild(row);
      });
    }
    // C. gebeurtenis → periode
    let evOk = 0, last = null;
    const otziQ = { t: "Ötzi leeft in de Alpen", j: -3300, p: "pre", txt: "3300 v.C.", otzi: true };
    function nextEv() {
      let e; do { e = Math.random() < .12 ? otziQ : pick(HIST.gebeurtenissen); } while (e === last); last = e;
      const el = $("#tl-evq", box), juist = PER.find(p => p.k === e.p).n;
      mcRound(el, { vraag: `<b>${esc(e.t)}</b> (${e.txt}). In welke periode?`, opties: PER.map(p => p.n), juist,
        uitleg: e.otzi ? "In de Alpen schreef men nog niet, dus daar was het nog prehistorie." : `${e.txt} ligt in de ${juist.toLowerCase()}.`,
        onBad: o => e.otzi && o === "Oudheid" ? "Let op! 3300 v.C. komt wel na 3500 v.C., maar in de Alpen kon men nog niet schrijven…" : "Kijk naar de startdata op je tijdlijn.",
        onGood: b => { evOk++; $("#tl-evn", box).textContent = Math.min(evOk, 8); if (evOk >= 8) part("periode", b); setTimeout(nextEv, 1400); } });
    }
    nextEv();
  };

  /* --- 2. Werken met tijd --- */
  GAMES.rekenen = (box, finish) => {
    const part = parts(["eeuw", "balk", "per"], finish);
    box.appendChild(h(`<div>
      <div class="two">
        <div class="card sub"><h3>💯 Eeuw of millennium?</h3>
          <p class="muted small">Eeuw: honderdtallen + 1 · millennium: duizendtallen + 1. Een rond jaartal (1500, 2000) sluit de eeuw af. 8 juist = ✔</p>
          <form id="ee-form"><div class="ask" id="ee-q"></div>
            <div class="row ee-in"><input id="ee-n" inputmode="numeric" autocomplete="off" aria-label="Getal"><span class="ee-suf" id="ee-suf">e eeuw</span>
              <span class="row ee-era"><label><input type="radio" name="era" value="vc"> v.C.</label><label><input type="radio" name="era" value="nc"> n.C.</label></span>
              <button class="btn">Controleer</button></div></form>
          <div class="feedback" id="ee-f" aria-live="polite"></div><p class="small muted">Juist: <b id="ee-c">0</b>/8</p></div>
        <div class="card sub"><h3>📅 Welke periode?</h3><p class="muted small">In welke periode valt dit jaartal? 6 juist = ✔</p>
          <div id="pp"></div><p class="small muted">Juist: <b id="pp-c">0</b>/6</p></div>
      </div>
      <div class="card sub" style="margin-top:16px"><h3>📏 De tijdbalk</h3><p class="muted small">Lees de tijdbalk af of tik op de juiste plaats. Links = oud, rechts = nieuw. 6 juist = ✔</p>
        <div class="ask" id="tb-q"></div><svg id="tb" viewBox="0 0 720 130" aria-label="Tijdbalk"></svg>
        <div class="answers tb-a" id="tb-a"></div><div class="feedback" id="tb-f" aria-live="polite"></div><p class="small muted">Juist: <b id="tb-c">0</b>/6</p></div>
    </div>`));
    // A. eeuw / millennium
    let eeOk = 0, eq = null;
    function nextEe() {
      const mil = Math.random() < .35, vc = Math.random() < .35;
      let j = vc ? 1 + Math.floor(Math.random() * 4999) : 1 + Math.floor(Math.random() * 2099);
      if (Math.random() < .2) j = mil ? (1 + Math.floor(Math.random() * (vc ? 4 : 2))) * 1000 : (1 + Math.floor(Math.random() * (vc ? 40 : 20))) * 100;
      const n = Math.floor((j - 1) / (mil ? 1000 : 100)) + 1;
      eq = { j, vc, mil, n };
      $("#ee-q", box).innerHTML = `In welk${mil ? " <b>millennium</b>" : "e <b>eeuw</b>"} ligt het jaar <b>${j}${vc ? " v.C." : ""}</b>?`;
      $("#ee-suf", box).textContent = mil ? "e millennium" : "e eeuw";
      $("#ee-n", box).value = ""; $$("input[name=era]", box).forEach(r => r.checked = false); $("#ee-f", box).textContent = "";
    }
    $("#ee-form", box).addEventListener("submit", e => {
      e.preventDefault(); const v = parseInt($("#ee-n", box).value, 10), era = ($("input[name=era]:checked", box) || {}).value;
      const unit = eq.mil ? 1000 : 100, rule = `${Math.floor((eq.j - 1) / unit)} + 1 = ${eq.n}`;
      if (!era) { $("#ee-f", box).innerHTML = `<span class="bad">Kies ook v.C. of n.C.</span>`; return; }
      if (v === eq.n && (era === "vc") === eq.vc) {
        eeOk++; addStars(1, e.submitter || $("#ee-n", box)); $("#ee-c", box).textContent = Math.min(eeOk, 8);
        $("#ee-f", box).innerHTML = `<span class="good">✔ Juist: ${eq.n}e ${eq.mil ? "millennium" : "eeuw"} ${eq.vc ? "v.C." : "n.C."}</span>`;
        if (eeOk >= 8) part("eeuw", $("#ee-n", box)); setTimeout(nextEe, 1500);
      } else {
        bump($("#ee-q", box));
        const rond = eq.j % unit === 0;
        $("#ee-f", box).innerHTML = (era === "vc") !== eq.vc ? `<span class="bad">Let op v.C./n.C.!</span> Het jaartal staat ${eq.vc ? "vóór" : "na"} Christus.` :
          `<span class="bad">Nog niet.</span> ${rond ? `Rond jaartal: ${eq.j} is het <b>laatste</b> jaar van de ${eq.mil ? "millennium" : "eeuw"} (${eq.j / unit}).` : `Tip: ${eq.mil ? "duizendtallen" : "honderdtallen"} + 1.`}`;
        if (!rond) $("#ee-f", box).innerHTML += ` <span class="muted small">(${rule})</span>`;
      }
    });
    nextEe();
    // B. periode herkennen
    let ppOk = 0;
    function nextPp() {
      let j; do { j = Math.random() < .15 ? -Math.floor(4000 + Math.random() * 20000) : Math.floor(-3400 + Math.random() * 5420); } while (j === 0 || PER.some(p => p.start !== null && Math.abs(j - p.start) < 12));
      const p = perVan(j);
      mcRound($("#pp", box), { vraag: `Het jaar <b>${jaarTxt(j)}</b>`, opties: PER.map(x => x.n), juist: p.n, uitleg: `${jaarTxt(j)} ligt in de ${p.n.toLowerCase()}.`,
        onBad: () => "Vergelijk met de startdata: 3500 v.C. · 476 · 1492 · 1789 · 1945.",
        onGood: b => { ppOk++; $("#pp-c", box).textContent = Math.min(ppOk, 6); if (ppOk >= 6) part("per", b); setTimeout(nextPp, 1300); } });
    }
    nextPp();
    // C. tijdbalk
    const RANGES = [{ a: 1000, b: 2000, s: 100 }, { a: -500, b: 500, s: 100 }, { a: -4000, b: -2000, s: 250 }, { a: 1400, b: 2000, s: 50 }, { a: 0, b: 1000, s: 100 }];
    const svg = $("#tb", box); let tbOk = 0, tq = null;
    const X0 = 40, X1 = 680;
    function lbl(v) { return v === 0 ? "Chr." : v < 0 ? `${-v} v.C.` : `${v}`; }
    function drawBar(R) {
      svg.innerHTML = ""; const X = v => X0 + (v - R.a) / (R.b - R.a) * (X1 - X0);
      sv("line", { x1: X0 - 14, x2: X1 + 14, y1: 70, y2: 70, stroke: "#23324a", "stroke-width": 4, "marker-end": "" }, svg);
      sv("path", { d: `M${X1 + 22} 70 L${X1 + 8} 62 L${X1 + 8} 78 Z`, fill: "#23324a" }, svg);
      for (let v = R.a; v <= R.b; v += R.s) {
        const big = (v - R.a) % (R.s * 2) === 0 || R.b - R.a <= 1000 && R.s === 100;
        sv("line", { x1: X(v), x2: X(v), y1: 60, y2: 80, stroke: "#23324a", "stroke-width": 2 }, svg);
        if (big) sv("text", { x: X(v), y: 102, "text-anchor": "middle", class: "tb-l" }, svg).textContent = lbl(v);
      }
      sv("rect", { x: X0 - 14, y: 40, width: X1 - X0 + 28, height: 60, fill: "transparent", class: "tb-hit" }, svg);
      return X;
    }
    function nextTb() {
      const R = pick(RANGES), n = (R.b - R.a) / R.s; const X = drawBar(R);
      const half = Math.random() < .35, k = 1 + Math.floor(Math.random() * (n - 1));
      const v = R.a + k * R.s + (half ? R.s / 2 : 0);
      const type = Math.random() < .5 ? "lees" : "plaats";
      tq = { R, v, X, type, tol: R.s / 4 };
      $("#tb-f", box).textContent = ""; const a = $("#tb-a", box); a.innerHTML = "";
      if (type === "lees") {
        sv("path", { d: `M${X(v)} 58 L${X(v) - 9} 36 L${X(v) + 9} 36 Z`, fill: "#d6334a" }, svg);
        $("#tb-q", box).innerHTML = `Welk jaartal duidt de <b style="color:var(--red)">rode pijl</b> aan?`;
        const opts = new Set([v]); const cand = shuffle([v + R.s, v - R.s, v + R.s / 2, v - R.s / 2, -v, v + 2 * R.s].filter(x => x !== 0 && x > R.a - R.s && x < R.b + R.s));
        for (const c of cand) { if (opts.size >= 4) break; opts.add(c); }
        shuffle([...opts]).forEach(o => {
          const b = document.createElement("button"); b.className = "answer"; b.textContent = lbl(o).replace("Chr.", "geboorte van Christus");
          b.addEventListener("click", () => {
            if (o === v) { $$(".answer", a).forEach(x => x.disabled = true); b.classList.add("correct"); tbGood(b, `De pijl staat op ${lbl(v)}.`); }
            else { b.classList.add("wrong"); b.disabled = true; $("#tb-f", box).innerHTML = `<span class="bad">✘</span> Tel de streepjes: elk streepje is <b>${R.s} jaar</b>.${v < 0 ? " Vóór Christus tel je naar links toe op!" : ""}`; }
          });
          a.appendChild(b);
        });
      } else {
        $("#tb-q", box).innerHTML = `Tik op de tijdbalk waar het jaar <b>${lbl(v)}</b> ligt. <span class="muted small">(elk streepje = ${R.s} jaar)</span>`;
      }
    }
    function tbGood(el, msg) { tbOk++; addStars(1, el); $("#tb-c", box).textContent = Math.min(tbOk, 6); $("#tb-f", box).innerHTML = `<span class="good">✔ Juist!</span> ${msg}`; if (tbOk >= 6) part("balk", el); setTimeout(nextTb, 1600); }
    svg.addEventListener("click", e => {
      if (!tq || tq.type !== "plaats" || tq.locked) return;
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      const val = tq.R.a + (p.x - X0) / (X1 - X0) * (tq.R.b - tq.R.a);
      const mark = sv("circle", { cx: p.x, cy: 70, r: 7, fill: Math.abs(val - tq.v) <= tq.tol ? "#16a34a" : "#d6334a" }, svg);
      if (Math.abs(val - tq.v) <= tq.tol) { tq.locked = true; sv("text", { x: tq.X(tq.v), y: 30, "text-anchor": "middle", class: "tb-l good-t" }, svg).textContent = lbl(tq.v); tbGood(mark, ""); }
      else { setTimeout(() => mark.remove(), 900); $("#tb-f", box).innerHTML = `<span class="bad">✘ Nog niet.</span> Zoek eerst het streepje met een jaartal in de buurt en tel dan verder per ${tq.R.s} jaar.`; }
    });
    nextTb();
  };

  /* --- 3. Waar leefde Ötzi? --- */
  GAMES.ruimte = (box, finish) => {
    const part = parts(["kaart", "fh", "struct"], finish);
    box.appendChild(h(`<div>
      <div class="two">
        <div class="card sub"><h3>🗺️ Situeren in de ruimte</h3><p class="muted small">Tik op de kaart van Europa waar Ötzi gevonden werd.</p>
          <div class="ask" id="oz-q">Ötzi werd gevonden in de <b>Alpen</b>, op de grens van <b>Italië en Oostenrijk</b>. Tik op die plek!</div>
          <div class="mg-wrap"><svg id="oz" class="mg-svg" viewBox="330 38 110 66" aria-label="Kaart van Europa"></svg></div>
          <div class="feedback" id="oz-f" aria-live="polite"></div></div>
        <div class="card sub"><h3>🧭 Ötzi situeren: van groot naar klein</h3>
          <ol class="zoom-list"><li>🌍 werelddeel: <b>Europa</b></li><li>⛰️ gebergte: <b>de Alpen</b></li><li>🇮🇹🇦🇹 op de grens van <b>Italië en Oostenrijk</b></li><li>📍 <b>Ötztaler Alpen</b>, ± 3200 m hoog, in het ijs</li></ol>
          <p class="note small">Structuurbegrippen: de vindplaats is <b>ruraal</b> (in de natuur, niet in een stad) en <b>continentaal</b> (op het vasteland, ver van zee).</p></div>
      </div>
      <h3 class="sect">🔍 Feit of hypothese?</h3><div id="fh-sort"></div>
      <h3 class="sect">🏷️ Structuurbegrippen: ruraal/stedelijk en continentaal/maritiem</h3><p class="muted small">Doe beide oefeningen (kies bovenaan).</p><div id="st-sort"></div>
    </div>`));
    const svg = $("#oz", box);
    sv("rect", { x: 300, y: 0, width: 200, height: 140, fill: "#cfe4fb" }, svg);
    window.KAARTEN.wereld.land.forEach(l => sv("path", { d: l.d, fill: "#efe9dc", stroke: "#a8a29e", "stroke-width": .25 }, svg));
    const ax = (10.84 + 180) * 2, ay = (84 - 46.78) * 2;
    sv("path", { d: `M${ax - 9} ${ay + 3} L${ax - 4} ${ay - 3} L${ax} ${ay + 1} L${ax + 4} ${ay - 4} L${ax + 9} ${ay + 3} Z`, fill: "#a8a29e", opacity: .55 }, svg);
    sv("text", { x: ax, y: ay + 8, "text-anchor": "middle", class: "oz-lbl" }, svg).textContent = "Alpen";
    let found = false;
    svg.addEventListener("click", e => {
      if (found) return;
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      const d = Math.hypot(p.x - ax, p.y - ay);
      if (d <= 4.5) {
        found = true; sv("text", { x: ax, y: ay + 1.5, "text-anchor": "middle", class: "oz-pin" }, svg).textContent = "📍";
        sv("text", { x: ax + 3, y: ay - 4, class: "oz-name" }, svg).textContent = "Ötzi (Ötztaler Alpen)";
        $("#oz-f", box).innerHTML = `<span class="good">✔ Gevonden!</span> Ötztaler Alpen, grens Italië–Oostenrijk.`; addStars(2, svg); part("kaart", svg);
      } else {
        const m = sv("circle", { cx: p.x, cy: p.y, r: 1.4, fill: "#d6334a" }, svg); setTimeout(() => m.remove(), 800);
        $("#oz-f", box).innerHTML = `<span class="bad">✘ Nog niet.</span> ${d > 25 ? "Zoek eerst de Alpen: midden in Europa, ten zuiden van Duitsland." : "Je bent dichtbij! Zoek de grens tussen Italië (de laars) en Oostenrijk."}`;
      }
    });
    mountSort($("#fh-sort", box), ["fh"], el => part("fh", el), 10);
    let structDone = 0;
    mountSort($("#st-sort", box), ["ruraal", "conti"], el => { if (++structDone >= 2) part("struct", el); }, 8);
  };

  /* --- 4. Bronnen --- */
  GAMES.bronnen = (box, finish) => {
    box.appendChild(h(`<div>
      <div class="two">
        <div class="card sub schema-b"><h3>🏺 Historische bron</h3><p>Een <b>overblijfsel uit de tijd zelf</b>.</p><p class="small muted">bv. Ötzi’s koperen bijl, een grotschildering, een brief uit 1500</p>
          <ul class="small"><li><b>materiële bron</b>: voorwerp of gebouw zonder tekst</li><li><b>geschreven bron</b>: met tekst (pas vanaf het schrift)</li></ul></div>
        <div class="card sub schema-w"><h3>📗 Historisch werk</h3><p><b>Later gemaakt</b> door onderzoekers, op basis van bronnen.</p><p class="small muted">bv. je handboek, een documentaire, een reconstructie van Ötzi in het museum</p>
          <p class="small">💡 Stel jezelf de vraag: <b>komt het uit die tijd zelf</b>, of werd het <b>later</b> gemaakt?</p></div>
      </div>
      <h3 class="sect">🧺 Sorteer: bron of werk?</h3><div id="bw-sort"></div>
      <h3 class="sect">🧺 Extra: materieel of geschreven?</h3><div id="mg-sort"></div></div>`));
    mountSort($("#bw-sort", box), ["bronwerk"], el => finish(el), 10);
    mountSort($("#mg-sort", box), ["matges"], null, 8);
  };

  /* --- 5. Domeinen --- */
  GAMES.domeinen = (box, finish) => {
    const D = HIST.sorteer.domein;
    box.appendChild(h(`<div><div class="dom-grid">${D.manden.map(m => `<div class="dom-card dom-${m.id}"><span class="dom-i">${m.emoji}</span><b>${m.naam}</b><span class="small">${esc(D.uitleg[m.id])}</span></div>`).join("")}</div>
      <p class="note small">Ezelsbrug: <b>P-E-S-C</b>. Vraag je af: gaat het over <b>macht</b>, over <b>de kost verdienen</b>, over <b>samenleven</b> of over <b>denken, geloven en maken</b>?</p>
      <h3 class="sect">🧺 Sorteer in het juiste domein</h3><div id="dm-sort"></div></div>`));
    mountSort($("#dm-sort", box), ["domein"], el => finish(el), 12);
  };

  /* --- 6. Rechtop lopen --- */
  GAMES.rechtop = (box, finish) => {
    box.appendChild(h(`<div>
      <div class="savanne-strip" aria-hidden="true"><div class="sv-a">🌳🌳🌴🌳🌳<span>bos</span></div><div class="sv-arrow">droger klimaat ➜</div><div class="sv-b">🌾🌾🧍🌾🦁🌾<span>savanne</span></div></div>
      <div class="card sub"><h3>✅ Welke redenen kloppen?</h3><p class="muted small">Tik alle <b>juiste</b> redenen aan en klik dan op ‘Controleer’.</p>
        <div class="reasons" id="rs"></div><div class="row"><button class="btn" id="rs-go">Controleer</button><button class="btn ghost" id="rs-new">Andere redenen</button></div>
        <div class="feedback" id="rs-f" aria-live="polite"></div></div></div>`));
    let won = false;
    function deal() {
      const t = shuffle(HIST.rechtop.filter(r => r[1])).slice(0, 4), f = shuffle(HIST.rechtop.filter(r => !r[1])).slice(0, 3);
      $("#rs", box).innerHTML = ""; $("#rs-f", box).textContent = "";
      shuffle([...t, ...f]).forEach(([txt, ok]) => {
        const b = document.createElement("button"); b.className = "reason"; b.textContent = txt; b.dataset.ok = ok; b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"));
        $("#rs", box).appendChild(b);
      });
    }
    $("#rs-go", box).addEventListener("click", e => {
      const bs = $$(".reason", box); let fout = 0;
      bs.forEach(b => { const on = b.getAttribute("aria-pressed") === "true", ok = b.dataset.ok === "true"; b.classList.remove("r-good", "r-bad", "r-miss"); if (on && ok) b.classList.add("r-good"); else if (on && !ok) { b.classList.add("r-bad"); fout++; } else if (!on && ok) { b.classList.add("r-miss"); fout++; } });
      if (!fout) { $("#rs-f", box).innerHTML = `<span class="good">✔ Perfect!</span> Droger klimaat → savanne → rechtop: handen vrij en verder kijken.`; addStars(3, e.target); if (!won) { won = true; finish(e.target); } }
      else $("#rs-f", box).innerHTML = `<span class="bad">${fout} fout${fout > 1 ? "en" : ""}.</span> Rood = fout aangeduid, gestippeld = juiste reden vergeten.`;
    });
    $("#rs-new", box).addEventListener("click", deal);
    deal();
  };

  /* --- 7. Mensensoorten --- */
  GAMES.soorten = (box, finish) => {
    const part = parts(["volg", "data", "evo"], finish), M = HIST.mensen;
    box.appendChild(h(`<div>
      <div class="card sub"><h3>🧬 Van oud naar jong</h3><p class="muted small">Klik de mensensoorten aan van de <b>oudste</b> naar de <b>jongste</b>.</p>
        <div class="mens-line" id="ml">${M.map((_, i) => `<div class="mens-slot"><span>${i + 1}</span></div>`).join("")}</div>
        <div class="row" id="ml-pool"></div><div class="feedback" id="ml-f" aria-live="polite"></div></div>
      <div class="card sub" id="md-box" hidden style="margin-top:16px"><h3>📅 Wanneer leefden ze? <span class="muted small">(werkboek p. 36–37)</span></h3><div id="md"></div><p class="small muted">Juist: <b id="md-c">0</b>/4</p></div>
      <h3 class="sect">🐢⚡ Evolutie of revolutie?</h3><div id="er-sort"></div></div>`));
    let next = 0;
    shuffle(M.map((m, i) => ({ ...m, i }))).forEach(m => {
      const b = document.createElement("button"); b.className = "btn ghost step-btn"; b.textContent = m.n;
      b.addEventListener("click", () => {
        if (m.i === next) {
          const s = $$(".mens-slot", box)[next]; s.classList.add("on"); s.innerHTML = `<b>${esc(m.n)}</b><span>${esc(m.txt)}</span><i>${esc(m.bet)}: ${esc(m.kenm)}</i>`;
          b.remove(); addStars(1, s); next++;
          if (next === M.length) { $("#ml-f", box).innerHTML = `<span class="good">✔ Juist! Dit is evolutie: een trage verandering over miljoenen jaren.</span>`; part("volg", s); $("#md-box", box).hidden = false; nextMd(); }
        } else { bump(b); $("#ml-f", box).innerHTML = `<span class="bad">Nog niet.</span> Welke soort is nummer ${next + 1}?`; }
      });
      $("#ml-pool", box).appendChild(b);
    });
    let mdOk = 0; const mdOrder = shuffle(M);
    function nextMd() {
      if (mdOk >= M.length) { $("#md", box).innerHTML = `<p class="good">✔ Alle data gekend!</p>`; return; }
      const m = mdOrder[mdOk];
      mcRound($("#md", box), { vraag: `Wanneer leefde de <b>${esc(m.n)}</b>?`, opties: M.map(x => x.txt), juist: m.txt, uitleg: `${m.n}: ${m.txt}.`,
        onGood: b => { mdOk++; $("#md-c", box).textContent = mdOk; if (mdOk >= M.length) part("data", b); setTimeout(nextMd, 1300); } });
    }
    mountSort($("#er-sort", box), ["evorev"], el => part("evo", el), 8);
  };

  /* --- 8. Waar? --- */
  GAMES.waar = (box, finish) => {
    const W = window.KAARTEN.wereld, part = parts(["route", "kaart"], finish);
    const WD = { eu: "Europa", az: "Azië", af: "Afrika", na: "Noord-Amerika", za: "Zuid-Amerika", oc: "Oceanië", an: "Antarctica" };
    box.appendChild(h(`<div class="card sub">
      <div class="row"><button class="btn yellow" id="wr-go">▶ Toon hoe de mens zich verspreidde</button></div>
      <div class="ask" id="wr-q"></div>
      <div class="mg-wrap"><svg id="wr" class="mg-svg" viewBox="0 0 720 300" aria-label="Wereldkaart"></svg></div>
      <div class="feedback" id="wr-f" aria-live="polite"></div><p class="small muted">Juist: <b id="wr-c">0</b>/5</p></div>`));
    const svg = $("#wr", box);
    const defs = sv("defs", {}, svg); const mk = sv("marker", { id: "wr-arr", viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto-start-reverse" }, defs);
    sv("path", { d: "M0 0 L10 5 L0 10 Z", fill: "#d6334a" }, mk);
    sv("rect", { x: 0, y: 0, width: 720, height: 336, fill: "#dbeafe" }, svg);
    W.land.forEach(l => sv("path", { d: l.d, class: "wr-land w-" + l.w, "data-w": l.w }, svg));
    const P = (lon, lat) => [(lon + 180) * 2, (84 - lat) * 2];
    const routes = [[[35, 5], [45, 28]], [[50, 30], [100, 25]], [[105, 15], [133, -22]], [[45, 30], [20, 48]], [[110, 45], [160, 63], [-160, 63]], [[-150, 60], [-100, 45], [-80, 10], [-62, -15]]];
    const lbls = [["1. uit Afrika weg", 60, 18], ["2. Azië", 95, 35], ["3. Australië", 135, -30], ["4. Europa", 0, 56], ["5. via de Beringstraat", 150, 70], ["6. als laatste Amerika", -100, 30]];
    $("#wr-go", box).addEventListener("click", e => {
      $$(".wr-route", svg).forEach(x => x.remove());
      sv("text", { x: P(20, -18)[0], y: P(20, -18)[1], "text-anchor": "middle", class: "wr-l wr-route" }, svg).textContent = "Afrika: hier begon alles";
      $("#wr-f", box).innerHTML = "🧭 Homo ergaster trok als eerste uit Afrika weg. Homo sapiens raakte later op alle werelddelen (behalve Antarctica).";
      routes.forEach((r, i) => setTimeout(() => {
        const pts = r.map(([a, b]) => P(a, b));
        const segs = []; for (let k = 0; k < pts.length - 1; k++) if (Math.abs(pts[k + 1][0] - pts[k][0]) < 300) segs.push([pts[k], pts[k + 1]]);
        segs.forEach(([a, b], s) => sv("path", { d: `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`, class: "wr-route wr-path", "marker-end": s === segs.length - 1 ? "url(#wr-arr)" : "" }, svg));
        const [t, lo, la] = lbls[i]; const [x, y] = P(lo, la); sv("text", { x, y, "text-anchor": "middle", class: "wr-l wr-route" }, svg).textContent = t;
        if (i === routes.length - 1) part("route", e.target);
      }, 700 * i));
    });
    const Q = [
      { q: "Tik op het werelddeel waar <b>alle mensensoorten</b> ontstaan zijn.", ok: ["af"], e: "Afrika is de wieg van de mensheid." },
      { q: "Waar leefde de <b>Australopithecus</b>? Tik op het werelddeel.", ok: ["af"], e: "De Australopithecus leefde alleen in Afrika." },
      { q: "Waar leefde <b>Homo habilis</b>? Tik op het werelddeel.", ok: ["af"], e: "Homo habilis leefde ook alleen in Afrika." },
      { q: "Welk werelddeel bereikte de mens als <b>laatste</b> (Antarctica niet meegerekend)?", ok: ["na", "za"], e: "Amerika, via de Beringstraat vanuit Azië." },
      { q: "Via welk werelddeel trokken mensen naar <b>Australië</b>?", ok: ["az"], e: "Via Zuidoost-Azië naar Australië." },
      { q: "Waar vond men <b>Ötzi</b>, een Homo sapiens? Tik op het werelddeel.", ok: ["eu"], e: "In Europa, in de Alpen." }
    ];
    let wrOk = 0, qi = shuffle(Q), cur = null;
    function nextQ() { if (!qi.length) qi = shuffle(Q); cur = qi.pop(); $("#wr-q", box).innerHTML = cur.q; $("#wr-f", box).textContent = ""; }
    svg.addEventListener("click", e => {
      const el = e.target.closest("[data-w]"); if (!el || !cur) return;
      const w = el.dataset.w;
      if (cur.ok.includes(w)) {
        $$(`[data-w="${w}"]`, svg).forEach(x => { x.classList.add("found"); setTimeout(() => x.classList.remove("found"), 1200); });
        wrOk++; addStars(1, el); $("#wr-c", box).textContent = Math.min(wrOk, 5); $("#wr-f", box).innerHTML = `<span class="good">✔ ${WD[w]}!</span> ${cur.e}`;
        if (wrOk >= 5) part("kaart", el); cur = null; setTimeout(nextQ, 1500);
      } else { el.classList.add("miss"); setTimeout(() => el.classList.remove("miss"), 600); $("#wr-f", box).innerHTML = `<span class="bad">✘ Dat is ${WD[w]}.</span> Probeer opnieuw!`; }
    });
    nextQ();
  };

  /* --- 9. Overleven --- */
  GAMES.overleven = (box, finish) => {
    const part = parts(["mc", "dom"], finish);
    box.appendChild(h(`<div>
      <div class="card sub"><h3>🔥 Hoe overleefden ze?</h3><p class="muted small">6 juist = ✔</p><div id="ov"></div><p class="small muted">Juist: <b id="ov-c">0</b>/6</p></div>
      <h3 class="sect">🏛️ De 4 domeinen bij de jagers-verzamelaars</h3><div id="ov-sort"></div></div>`));
    let ok = 0, deck = [];
    function nextOv() {
      if (!deck.length) deck = shuffle(HIST.overleven); const q = deck.pop();
      mcRound($("#ov", box), { vraag: q.q, opties: [q.a, ...q.fout], juist: q.a, onGood: b => { ok++; $("#ov-c", box).textContent = Math.min(ok, 6); if (ok >= 6) part("mc", b); setTimeout(nextOv, 1300); } });
    }
    nextOv();
    mountSort($("#ov-sort", box), ["domein"], el => part("dom", el), 8);
  };

  /* =================== INVULOEFENING =================== */
  function mountInvul() {
    const box = $("#invul"); let done = 0;
    function start() {
      const used = new Set(), picks = [];
      for (const s of shuffle(HIST.invul)) { if (picks.length >= 6) break; if (!used.has(s[1])) { used.add(s[1]); picks.push(s); } }
      const extra = shuffle(HIST.invul.filter(s => !used.has(s[1]))).slice(0, 3).map(s => s[1]).filter((x, i, a) => a.indexOf(x) === i);
      box.innerHTML = `<div class="iv-bank" aria-label="Woordenbank"></div><ol class="iv-list"></ol><div class="feedback" id="iv-f" aria-live="polite"></div><button class="btn yellow small-btn" id="iv-new">Nieuwe zinnen</button>`;
      const bank = $(".iv-bank", box), list = $(".iv-list", box); let sel = null, left = picks.length, errs = 0;
      shuffle([...picks.map(p => p[1]), ...extra]).forEach(w => {
        const b = document.createElement("button"); b.className = "sort-item iv-w"; b.textContent = w;
        b.addEventListener("click", () => { if (sel) sel.classList.remove("selected"); sel = sel === b ? null : b; if (sel) b.classList.add("selected"); $("#iv-f").textContent = sel ? "Tik nu op de juiste open plek." : ""; });
        bank.appendChild(b);
      });
      picks.forEach(([zin, ans]) => {
        const [a, c] = zin.split("___");
        const li = h(`<li><span>${esc(a)}</span><button class="iv-gap" aria-label="open plek">……</button><span>${esc(c)}</span></li>`);
        const gap = $(".iv-gap", li);
        gap.addEventListener("click", () => {
          if (gap.disabled) return;
          if (!sel) { $("#iv-f").innerHTML = "👆 Kies eerst een woord uit de woordenbank."; return; }
          if (sel.textContent === ans) {
            gap.textContent = ans; gap.disabled = true; gap.classList.add("ok"); addStars(1, gap); sel.remove(); sel = null; left--;
            $("#iv-f").innerHTML = `<span class="good">✔ Juist!</span>`;
            if (!left) { $("#iv-f").innerHTML = `<span class="good">🎉 Alles juist ingevuld${errs ? ` (${errs} fout${errs > 1 ? "en" : ""})` : " zonder fouten! +3 ⭐"}</span>`; if (!errs) { addStars(3); confetti(30); } done++; }
          } else { errs++; bump(gap); $("#iv-f").innerHTML = `<span class="bad">✘ ‘${esc(sel.textContent)}’ past hier niet.</span> Lees de zin nog eens.`; }
        });
        list.appendChild(li);
      });
      $("#iv-new").addEventListener("click", start);
    }
    start();
  }

  /* =================== SORTEERSPEL =================== */
  function mountSort(box, modes, onComplete, maxItems = 10) {
    let mode = modes[0], selected = null, left = 0, errors = 0;
    box.innerHTML = `${modes.length > 1 ? `<div class="row sort-modes">${modes.map(m => `<button class="btn ghost small-btn" data-mode="${m}" aria-pressed="${m === mode}">${esc(HIST.sorteer[m].label)}</button>`).join("")}</div>` : ""}
      <div class="sort-pool"></div><div class="sort-bins"></div><div class="feedback" aria-live="polite"></div><button class="btn yellow small-btn restart">Nieuwe kaartjes</button>`;
    const poolEl = $(".sort-pool", box), binsEl = $(".sort-bins", box), fb = $(".feedback", box);
    function start() {
      const m = HIST.sorteer[mode]; poolEl.innerHTML = ""; binsEl.innerHTML = ""; selected = null; errors = 0; fb.textContent = "";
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
      const m = HIST.sorteer[mode];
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
  mountSort($("#sort-big"), Object.keys(HIST.sorteer), null, 12);

  /* =================== FLITSKAARTEN =================== */
  const allKeys = HIST.onderwerpen.flatMap(o => o.begrippen);
  let known = new Set(store.get("known", []));
  let deck = [];
  const card = $("#flashcard");
  const fcSel = $("#fc-topic");
  HIST.onderwerpen.forEach(o => fcSel.appendChild(new Option(`${o.nr}. ${o.titel}`, o.id)));
  const fcKeys = () => { const t = HIST.onderwerpen.find(o => o.id === fcSel.value); return t ? t.begrippen : allKeys; };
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
    Q.list = shuffle(HIST.quiz).slice(0, n).map(q => { const opts = q.a.map((t, i) => ({ t, ok: i === q.c })); return { ...q, opts: q.a.length === 2 ? opts : shuffle(opts) }; });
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
  $("#source-list").innerHTML = Object.values(HIST.bronnen).map(s => `<li><span class="flag ${s.land}">${s.land === "LES" ? "LES" : s.land}</span><a href="${s.url}" target="_blank" rel="noopener">${esc(s.naam)}</a></li>`).join("");

  mountInvul();
  showTopic(tIdx);
  showTab((location.hash || "#leren").slice(1), false);
})();
