(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ================= Time ================= */
  const FROM = 2002, TO = 2027, SPAN = TO - FROM, START = 2003; // START: first listed role
  const today = new Date();
  const NOW = today.getFullYear() + today.getMonth() / 12 + (today.getDate() - 1) / 365;
  const ym = (y, m) => y + (m - 1) / 12;
  const frac = (t) => (t - FROM) / SPAN;
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const monthOf = (t) => Math.min(11, Math.floor((t - Math.floor(t)) * 12 + 1e-6));
  const longDate = (t) => `${MONTHS[monthOf(t)]} ${Math.floor(t)}`;
  const shortDate = (t) => `${MONTHS[monthOf(t)].slice(0, 3)} ${Math.floor(t)}`;
  const isYear = (t) => Math.abs(t - Math.round(t)) < 1e-6;
  const when = (t) => (isYear(t) ? String(t) : longDate(t));
  $("#year").textContent = today.getFullYear();

  /* ================= The CV as plan data ================= */
  const P = {
    pmo90: ["Field note: building a PMO in 90 days", [
      "<b>Days 1 to 30.</b> Ask each sponsor which decision they are waiting for. Map those decisions to active work, budget owners and deadlines. Duplicate projects tend to surface when two sponsors describe the same outcome.",
      "<b>Days 31 to 60.</b> Pilot a one-page charter on two projects. Agree who can change scope, who owns risk and when the team must escalate.",
      "<b>Days 61 to 90.</b> Run a portfolio review around competing priorities. Retire a report if its reader cannot name a decision it informs."]],
    ai: ["Field note: where AI saves a project manager time", [
      "The reporting assistant draws on Teams, Slack, Outlook, Jira and Confluence. A useful test is whether it can spot a decision buried in a thread that never reached the project board.",
      "For a pilot, compare three weekly reports with the original messages. Track time spent correcting drafts alongside time saved writing them. Keep a person responsible for escalation."]],
    recon: ["Field note: reconciling 150,000 client records", [
      "A matching row count can hide a duplicated customer and a missing one. For each batch, compare unique identifiers first, then test relationships between clients, accounts and payment records.",
      "Give every exception an owner and a resolution. On Astro, Christophe reconciled the migration personally: zero data loss across more than 150,000 client records."]],
    retire: ["Field note: when to build, buy or retire software", [
      "Start by asking which business process would stop if the tool disappeared. If nobody can name one, investigate retirement before opening a procurement process.",
      "For a live dependency, compare three years of licence and integration fees with engineering, migration and ongoing support. For a $25K monthly contract the annual fee alone is $300K: a cost baseline, not a savings estimate."]],
    risk: ["Field note: reporting portfolio risk to the COO", [
      "Delivery is reported weekly, risk and budget monthly, and progress against objectives quarterly. A risk worth escalating needs a decision date.",
      "“The integration is late” leaves the next step unclear. “By Friday we need to move the launch or defer the second payment provider” gives the sponsor a choice. Add the impact and a recommendation."]],
  };

  const stages = [
    ["Scope", "Which client journeys depend on legacy services? Map funding, accounts and commissions to their owners."],
    ["Mapping", "Which identifiers link clients across systems? Agree how to handle duplicates and missing links."],
    ["Pilot", "What would stop a transfer? Test a small batch against the agreed criteria."],
    ["Transfer", "Can each batch be traced to its source? Keep a record of unresolved exceptions."],
    ["Reconcile", "Do account links still point to the correct clients? Check relationships as well as record counts."],
    ["Sign-off", "Who accepts the result? Review exceptions, retention requirements and support readiness."],
  ];
  const MIG0 = ym(2025, 11);

  const groups = [
    { name: "Experience", items: [
      { id: "kodak", type: "summary", label: "Technical engineer", sub: "Eastman Kodak, Brussels", s: 2003, e: ym(2007, 4), open: false,
        details: ["Repaired digital cameras and kept spare parts in stock.",
          "Started as a service engineer on the technical side and moved to stock management (logistics) after three years."],
        kids: [
          { id: "kodak-svc", type: "task", est: true, label: "Service engineer", sub: "Eastman Kodak", s: 2003, e: 2006,
            status: "Repairing digital cameras and lenses, and tracing faults to the failing part.", team: null,
            note: "The move to stock management came after about three years, so it is placed in 2006.",
            details: ["Repaired digital cameras and lenses and replaced fuses on power boards.",
              "Troubleshot faulty units to find which part was causing the fault."] },
          { id: "kodak-stock", type: "task", est: true, label: "Stock management (logistics)", sub: "Eastman Kodak", s: 2006, e: ym(2007, 4),
            status: "Managing spare-parts stock and reporting on parts cost.", team: null,
            note: "The move to stock management came after about three years, so it is placed in 2006.",
            details: ["Managed the spare-parts stock.",
              "Supplied external repair centres with parts salvaged from dead-on-arrival units, to cut repair costs.",
              "Ran reports and statistics on which parts were used most and cost most: a cost and revenue analysis."] },
        ] },
      { id: "deloitte", type: "task", label: "Front office IT officer", sub: "Deloitte Belgium", s: ym(2007, 4), e: ym(2012, 5),
        status: "Supporting Deloitte Belgium's staff and training new IT colleagues.", team: null,
        details: ["IT support for Deloitte Belgium's internal staff, hardware and software: Windows problems from blue screens to failed updates, Microsoft Office, AuditSystem 2.0, printers, iPhones, fax, connectivity and viruses.",
          "Repaired laptops, from replacing keyboards to troubleshooting water damage.",
          "Managed the Phoenix 2.0 call-handling system: users, categories and set-up.",
          "Trained newly hired IT colleagues."] },
      { id: "gkg-po", type: "task", label: "Product owner and project manager", sub: "Global Kapital Group, Istanbul", s: 2014, e: 2019,
        status: "Shipping CRM, partner, risk and trading platforms end to end.", team: null,
        details: ["End-to-end delivery: discovery, process modelling, backlog, release management, UAT and adoption.",
          "Shipped an in-house CRM that replaced Salesforce, a partner portal, an FX/CFD risk platform, a MetaTrader 4 web interface and a central trading-data platform."] },
      { id: "gkg-pmo", type: "task", label: "Head of IT project management office", sub: "Global Kapital Group, Istanbul", s: 2019, e: 2022,
        status: "Leading about 15 QA specialists, business analysts and product owners.", team: 15,
        details: ["Recruited, mentored and led about 15 QA specialists, business analysts and product owners.",
          "Redesigned the project and software-development lifecycles and led IT's move to Agile.",
          "Moved the team from office-based to fully remote work."] },
      { id: "taurex", type: "summary", label: "Taurex", sub: "Remote from Belgium", s: 2022, e: "now", open: true,
        details: ["Joined as head of project management and was promoted to PMO director in 2023. Reports to the COO.",
          "Teams in London, Dubai, Kuala Lumpur, Bogotá and Sofia.",
          "Coordinates 10 developers, 4 QA, 2 product and analysis specialists and about 50 stakeholders across six business functions."],
        kids: [
          { id: "taurex-hpm", type: "task", label: "Head of project management", sub: "Taurex", s: 2022, e: 2023,
            status: "Building the PMO from scratch: Jira, Agile, OKRs and process management.", team: 4, play: P.pmo90,
            details: ["Built the enterprise PMO from scratch: Jira, Agile, OKRs and process management.",
              "Hired and developed two project managers and two product owners.",
              "Set up governance: charters, steering committees, risk management, stage reviews, closures and a PMO handbook."] },
          { id: "taurex-promo", type: "ms", label: "Promoted to PMO director", sub: "Taurex", m: 2023,
            details: ["Promoted from head of project management after building the PMO."] },
          { id: "taurex-dir", type: "task", label: "PMO director", sub: "Taurex", s: 2023, e: "now",
            status: "Running about 10 projects on a $500K budget, reporting to the COO.", team: 4, play: P.risk,
            details: ["Owns a $500K annual PMO budget and about 10 concurrent projects.",
              "Saved $400K a year in operating costs through tool consolidation, licence optimisation, vendor changes, workforce allocation and AI automation.",
              "Reports delivery weekly, risk and budget monthly, and OKRs quarterly to the COO and executive team.",
              "Introduced company-wide OKRs and leads the annual strategy seminar."] },
        ] },
    ] },
    { name: "Programmes", items: [
      { id: "astro", type: "summary", label: "Astro", sub: "Programme lead and product owner", s: ym(2024, 10), e: "now", open: true, play: P.retire,
        details: ["A $500K+ transformation of the back and middle office at Taurex.",
          "Replaced a third-party back office costing $25K a month and an external cashier. Funding, trading accounts and partner commissions all depended on client data.",
          "Scope: client journey, funding, trading accounts, partner commissions, payment providers, localisation, assignment rules, workflow automation and a self-service portal.",
          "What to carry forward: agree what counts as a successful reconciliation before moving the first batch, give business owners time to review exceptions, and make the stop decision explicit."],
        kids: [
          { id: "astro-gov", type: "task", label: "Governance and product decisions", sub: "About 50 stakeholders", s: ym(2024, 10), e: "now",
            details: ["Owned scope and product decisions across roughly 50 stakeholders.", "Brought internal teams and vendors together in steering committees."] },
          { id: "astro-mig", type: "summary", est: true, label: "Client-record migration", sub: "Six months, 150K+ records", s: MIG0, e: MIG0 + 0.5, open: false, play: P.recon,
            note: "The six-month duration is documented. The months shown and their order are illustrative.",
            details: ["An incremental migration of more than 150,000 client records across several integrated systems.",
              "Reconciled personally. Zero data loss, low support impact, and compliant with UAE regulation, backup and retention rules."],
            kids: stages.map(([name, q], i) => ({
              id: "mig-" + (i + 1), type: "task", est: true, label: `Month ${i + 1}: ${name}`, sub: "Migration",
              s: MIG0 + i / 12, e: MIG0 + (i + 1) / 12,
              note: "Illustrative step in the documented six-month migration.", details: [q] })) },
          { id: "astro-launch", type: "ms", label: "First live release", sub: "Astro", m: ym(2026, 4),
            details: ["5,000+ new registrations.", "10,000 transactions worth $12M. This is transaction volume, not revenue.", "$8K in partner commissions distributed."] },
        ] },
    ] },
    { name: "AI in delivery", items: [
      { id: "ai", type: "summary", fade: true, label: "AI tools at Taurex", sub: "Built and rolled out", s: 2025, e: "now", open: false, play: P.ai,
        note: "In use now. Start dates are not listed in the CV.",
        details: ["Assistants and agents that each take a specific job off a team."],
        kids: [
          { id: "ai-copilot", type: "task", fade: true, label: "Reporting assistant", sub: "Microsoft Copilot", s: 2025, e: "now", play: P.ai,
            details: ["Writes daily and weekly project reports from Teams, Slack, Outlook, Jira and Confluence.", "Flags missed items, risks and open decisions, so nobody chases status by hand."] },
          { id: "ai-rovo", type: "task", fade: true, label: "Support agent", sub: "Atlassian Rovo", s: 2025, e: "now",
            details: ["Answers staff questions about the back-office tool and fills gaps in the knowledge base.", "Resolves assigned tickets on its own, so fewer reach the team."] },
          { id: "ai-proto", type: "task", fade: true, label: "Rapid prototyping", sub: "Claude Code", s: 2025, e: "now",
            details: ["Builds interactive prototypes that match the live product.", "Stakeholders confirm what they need in minutes instead of days."] },
          { id: "ai-data", type: "task", fade: true, label: "Plain-language data queries", sub: "Claude", s: 2025, e: "now",
            details: ["Lets users query the back-office database in plain language, including ad-hoc regulatory reports.", "Data-feed projects finish at least a week sooner."] },
          { id: "ai-po", type: "task", fade: true, label: "Product-owner assistant", sub: "Claude", s: 2025, e: "now",
            details: ["Custom skills and shared memory catch conflicting requirements before development.", "Suggests solutions and drafts mockups and workflow diagrams for user stories."] },
        ] },
    ] },
    { name: "Credentials", items: [
      { id: "certs", type: "msgroup", label: "Certifications", sub: "Six, 2015 to 2025", open: false,
        details: ["Also completed OKR leadership and implementation training (undated)."],
        kids: [
          { id: "cert-darden", type: "ms", label: "Project planning and management", sub: "UVA Darden", m: 2015.5, year: 2015, cert: true, details: ["Fundamentals of Project Planning and Management."] },
          { id: "cert-lss", type: "ms", label: "Data analytics for Lean Six Sigma", sub: "University of Amsterdam", m: 2017.5, year: 2017, cert: true, details: ["Data Analytics for Lean Six Sigma."] },
          { id: "cert-sfc", type: "ms", label: "Scrum Fundamentals Certified", sub: "SCRUMstudy", m: 2018.3, year: 2018, cert: true, details: ["Scrum Fundamentals Certified (SFC)."] },
          { id: "cert-pspo", type: "ms", label: "Professional Scrum Product Owner I", sub: "Scrum.org", m: 2018.7, year: 2018, cert: true, details: ["PSPO I, the year before moving up to head of the IT PMO."] },
          { id: "cert-iso", type: "ms", label: "ISO 27001 Foundation", sub: "CFE Certification", m: 2021.5, year: 2021, cert: true, details: ["Information security management foundation."] },
          { id: "cert-ai", type: "ms", label: "The AI-Driven Project Manager", sub: "LinkedIn Learning", m: 2025.5, year: 2025, cert: true, details: ["Applying AI to project management."] },
        ] },
    ] },
  ];

  // index items, parents, resolve "now"
  const byId = new Map(), parent = new Map(), all = [];
  const walk = (items, par) => items.forEach((it) => {
    if (it.e === "now") { it.e = NOW; it.live = true; }
    byId.set(it.id, it); all.push(it); if (par) parent.set(it.id, par.id);
    if (it.kids) walk(it.kids, it);
  });
  groups.forEach((g) => walk(g.items, null));
  const roles = ["kodak-svc", "kodak-stock", "deloitte", "gkg-po", "gkg-pmo", "taurex-hpm", "taurex-dir"].map((id) => byId.get(id));
  const certs = all.filter((i) => i.cert);

  /* ================= Render rows ================= */
  const rowsEl = $("#rows"), inner = $("#chartInner"), chart = $("#chart");
  const dates = (it) => {
    if (it.type === "ms") return it.year ? String(it.year) : when(it.m);
    if (it.type === "msgroup") return "";
    const a = it.fade ? "In use" : when(it.s);
    if (it.fade) return "In use now";
    return `${a} to ${it.live ? "now" : when(it.e)}`;
  };
  const barHTML = (it) => {
    if (it.type === "ms") return `<span class="ms" style="--m:${frac(it.m)}" data-ms="${it.m}"></span>`;
    if (it.type === "msgroup") return it.kids.map((k) => `<span class="ms ms-sm" style="--m:${frac(k.m)}" data-ms="${k.m}"></span>`).join("");
    const cls = ["bar", it.type === "summary" ? "sum" : "task", it.fade ? "fade" : "", it.est ? "est" : "", it.live ? "live" : ""].join(" ");
    return `<span class="${cls}" style="--a:${frac(it.s)};--b:${frac(it.e)}"><span class="ink"></span></span>`;
  };
  const rowHTML = (it, depth) => {
    const kids = it.kids ? `<div class="kids${it.open ? " open" : ""}" id="kids-${it.id}"><div class="kids-in">${it.kids.map((k) => rowHTML(k, depth + 1)).join("")}</div></div>` : "";
    const tog = it.kids
      ? `<button class="tog" type="button" aria-expanded="${!!it.open}" aria-controls="kids-${it.id}" aria-label="Show sub-tasks of ${it.label}"></button>`
      : `<span class="tog-gap"></span>`;
    return `<div class="row t-${it.type}" data-id="${it.id}" style="--depth:${depth}">
      <div class="label">${tog}<button class="pick" type="button" data-id="${it.id}"><b>${it.label}</b><small>${it.sub}${dates(it) ? ", " + dates(it) : ""}</small></button></div>
      <div class="lane" data-id="${it.id}">${barHTML(it)}</div>
    </div>${kids}`;
  };
  rowsEl.innerHTML = groups.map((g) => `<div class="row t-group"><div class="label"><h2>${g.name}</h2></div><div class="lane"></div></div>${g.items.map((it) => rowHTML(it, 0)).join("")}`).join("");
  const msEls = $$(".ms", rowsEl);

  /* ================= Geometry and zoom ================= */
  let zoom = 1, trackW = 800, labelW = 280;
  const PAD = 24;
  const tw = () => trackW * zoom;
  const ticksEl = $("#ticks");
  let tickLevel = "";
  const buildTicks = () => {
    const ppy = tw() / SPAN;
    const yStep = ppy >= 44 ? 1 : ppy >= 24 ? 2 : 5;
    const months = ppy >= 190 ? "label" : ppy >= 100 ? "line" : "";
    const level = yStep + months + (ppy >= 420);
    if (level === tickLevel) return;
    tickLevel = level;
    let h = "";
    for (let y = FROM; y <= TO; y++) {
      const lab = (y - FROM) % yStep === 0 || y === FROM;
      h += `<span class="tk yr${lab ? " lab" : ""}" style="--f:${frac(y)}">${lab && y < TO ? y : ""}</span>`;
      if (months && y < TO) for (let m = 1; m < 12; m++)
        h += `<span class="tk mo" style="--f:${frac(y + m / 12)}">${months === "label" ? (ppy >= 420 ? MONTHS[m].slice(0, 3) : MONTHS[m][0]) : ""}</span>`;
    }
    ticksEl.innerHTML = h;
  };
  const applyGeom = () => {
    inner.style.setProperty("--tw", tw() + "px");
    inner.style.setProperty("--lw", labelW + "px");
    buildTicks();
  };
  const measure = () => {
    labelW = chart.clientWidth < 560 ? 168 : chart.clientWidth < 900 ? 230 : 320;
    trackW = Math.max(240, chart.clientWidth - labelW - PAD);
    applyGeom();
  };

  const zoomBtns = $$(".seg button");
  const markZoom = () => zoomBtns.forEach((b) => b.setAttribute("aria-pressed", Math.abs(+b.dataset.zoom - zoom) < 0.05));
  // keep the date `anchor` at the same place on screen while the scale changes
  const zoomTo = (target, anchor = cursorT, animate = !reduced) => {
    target = Math.min(16, Math.max(1, target));
    const offX = labelW + frac(anchor) * tw() - chart.scrollLeft;
    const z0 = zoom, t0 = performance.now(), dur = animate ? 520 : 0;
    const step = (t) => {
      const k = dur ? Math.min((t - t0) / dur, 1) : 1;
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      zoom = z0 + (target - z0) * e;
      applyGeom();
      chart.scrollLeft = labelW + frac(anchor) * tw() - offX;
      if (k < 1) requestAnimationFrame(step); else markZoom();
    };
    requestAnimationFrame(step);
  };
  zoomBtns.forEach((b) => b.addEventListener("click", () => { stopIntro(); zoomTo(+b.dataset.zoom); }));
  chart.addEventListener("wheel", (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault(); stopIntro();
    const x = e.clientX - inner.getBoundingClientRect().left - labelW;
    const anchor = FROM + Math.min(1, Math.max(0, x / tw())) * SPAN;
    zoomTo(zoom * Math.exp(-e.deltaY * 0.0025), anchor, false);
  }, { passive: false });

  // drag empty chart space to pan (mouse)
  let pan = null;
  chart.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("button, .cursor-flag, .axis-row")) return;
    pan = { x: e.clientX, s: chart.scrollLeft, moved: false };
  });
  addEventListener("pointermove", (e) => {
    if (!pan) return;
    if (Math.abs(e.clientX - pan.x) > 3) { pan.moved = true; chart.classList.add("panning"); }
    chart.scrollLeft = pan.s - (e.clientX - pan.x);
  });
  addEventListener("pointerup", () => { pan = null; chart.classList.remove("panning"); });

  /* ================= Cursor (today line) ================= */
  let cursorT = NOW;
  const flag = $("#cursorFlag"), cLabel = $("#cursorLabel");
  const st = { date: $("#stDate"), role: $("#stRole"), line: $("#stLine"), years: $("#stYears"), certs: $("#stCerts"), team: $("#stTeam") };
  const rowEls = new Map($$(".row[data-id]", rowsEl).map((r) => [r.dataset.id, r]));

  const setCursor = (t, follow = false) => {
    t = Math.min(NOW, Math.max(FROM, t));
    cursorT = t;
    inner.style.setProperty("--cx", frac(t));
    const atNow = NOW - t < 1 / 24;
    cLabel.textContent = atNow ? "Today" : shortDate(t);
    flag.setAttribute("aria-valuenow", t.toFixed(3));
    flag.setAttribute("aria-valuetext", atNow ? "Today, " + longDate(t) : longDate(t));
    msEls.forEach((m) => m.classList.toggle("past", +m.dataset.ms <= t));
    all.forEach((it) => {
      const r = rowEls.get(it.id); if (!r) return;
      const on = it.type === "ms" ? Math.abs(it.m - t) < 0.25 : it.s !== undefined && it.s <= t && t < (it.live ? NOW + 1 : it.e);
      r.classList.toggle("now", on);
    });
    // status readout
    const role = roles.find((r) => r.s <= t && t < (r.live ? NOW + 1 : r.e));
    st.date.textContent = atNow ? "Today, " + longDate(t) : longDate(t);
    st.role.textContent = role ? `${role.label.charAt(0).toUpperCase() + role.label.slice(1)}, ${role.sub.split(",")[0]}` : "No role listed for this date";
    const astro = byId.get("astro"), launch = byId.get("astro-launch").m;
    let line = role ? role.status : t < START ? "The CV starts in 2003, at Eastman Kodak." : "Between Deloitte Belgium (to May 2012) and Global Kapital Group (from 2014).";
    if (t >= launch) line += " Astro live since April 2026: $12M through its first release.";
    else if (t >= MIG0) line += " Migrating 150K+ client records to Astro.";
    else if (t >= astro.s) line += " Leading the Astro programme.";
    st.line.textContent = line;
    st.years.textContent = Math.max(0, Math.floor(t - START));
    st.certs.textContent = certs.filter((c) => c.m <= t).length;
    st.team.textContent = role?.team ?? "–";
    if (follow) {
      const x = labelW + frac(t) * tw(), view = chart.clientWidth;
      if (x > chart.scrollLeft + view - 60) chart.scrollLeft = x - view + 120;
      else if (x < chart.scrollLeft + labelW + 20) chart.scrollLeft = x - labelW - 60;
    }
  };
  const dateAt = (clientX) => {
    const x = clientX - inner.getBoundingClientRect().left - labelW;
    const t = FROM + (x / tw()) * SPAN;
    return Math.round(t * 12) / 12; // snap to months
  };
  let drag = false;
  const startDrag = (e) => {
    if (e.button > 0) return;
    stopIntro(); drag = true; inner.classList.add("scrubbing");
    flag.setPointerCapture?.(e.pointerId);
    setCursor(dateAt(e.clientX)); e.preventDefault();
  };
  flag.addEventListener("pointerdown", startDrag);
  $(".axis-row").addEventListener("pointerdown", (e) => { if (!e.target.closest(".axis-corner")) startDrag(e); });
  addEventListener("pointermove", (e) => { if (drag) setCursor(dateAt(e.clientX), true); });
  addEventListener("pointerup", () => { drag = false; inner.classList.remove("scrubbing"); });
  flag.addEventListener("keydown", (e) => {
    const k = { ArrowLeft: -1 / 12, ArrowRight: 1 / 12, ArrowDown: -1 / 12, ArrowUp: 1 / 12, PageDown: -1, PageUp: 1 }[e.key];
    if (k !== undefined) { e.preventDefault(); stopIntro(); setCursor(Math.round((cursorT + (e.shiftKey ? k * 12 : k)) * 12) / 12, true); }
    else if (e.key === "Home") { e.preventDefault(); setCursor(FROM, true); }
    else if (e.key === "End") { e.preventDefault(); setCursor(NOW, true); }
  });
  $("#toToday").addEventListener("click", () => { stopIntro(); sweep(cursorT, NOW, 700); });

  /* ================= Open and close rows ================= */
  const setOpen = (it, open) => {
    it.open = open;
    $("#kids-" + it.id)?.classList.toggle("open", open);
    rowEls.get(it.id)?.querySelector(".tog")?.setAttribute("aria-expanded", open);
  };
  const openParents = (id) => { let p = parent.get(id); while (p) { setOpen(byId.get(p), true); p = parent.get(p); } };
  rowsEl.addEventListener("click", (e) => {
    const tog = e.target.closest(".tog");
    if (tog) { const it = byId.get(tog.closest(".row").dataset.id); setOpen(it, !it.open); return; }
    if (pan?.moved) return;
    const pick = e.target.closest(".pick, .lane[data-id]");
    if (pick) select(pick.dataset.id, true);
  });
  const expandBtn = $("#expandAll");
  expandBtn.addEventListener("click", () => {
    const open = expandBtn.getAttribute("aria-pressed") !== "true";
    all.filter((i) => i.kids).forEach((i) => setOpen(i, open));
    expandBtn.setAttribute("aria-pressed", open);
    expandBtn.textContent = open ? "Close all rows" : "Open all rows";
  });

  /* ================= Details panel ================= */
  const detail = $("#detail");
  let selected = null;
  const select = (id, fromChart = false) => {
    const it = byId.get(id); if (!it) return;
    selected = id;
    openParents(id);
    rowEls.forEach((r, k) => r.classList.toggle("sel", k === id));
    rowEls.forEach((r, k) => r.querySelector(".pick").setAttribute("aria-current", k === id ? "true" : "false"));
    const groupName = groups.find((g) => { let p = id; while (parent.get(p)) p = parent.get(p); return g.items.some((i) => i.id === p); }).name;
    const range = it.type === "ms" ? (it.year ? String(it.year) : when(it.m)) : it.type === "msgroup" ? it.sub : it.fade ? "In use now" : `${when(it.s)} to ${it.live ? "now" : when(it.e)}`;
    detail.innerHTML = `
      <p class="d-group">${groupName}</p>
      <h2 class="d-title">${it.label}</h2>
      <p class="d-meta">${it.sub}<br>${range}</p>
      ${it.note ? `<p class="d-note">${it.note}</p>` : ""}
      <ul class="d-list">${it.details.map((d) => `<li>${d}</li>`).join("")}</ul>
      ${it.kids ? `<div class="d-kids"><p>Contains</p><ul>${it.kids.map((k) => `<li><button type="button" data-go="${k.id}">${k.label}</button></li>`).join("")}</ul></div>` : ""}
      ${it.play ? `<details class="d-play"><summary>${it.play[0]}</summary>${it.play[1].map((p) => `<p>${p}</p>`).join("")}</details>` : ""}`;
    if (fromChart) showTab("detail");
    // bring the bar into horizontal view when zoomed
    const t0 = it.m ?? it.s, x = labelW + frac(t0 ?? cursorT) * tw();
    if (t0 !== undefined && (x < chart.scrollLeft + labelW || x > chart.scrollLeft + chart.clientWidth - 40))
      chart.scrollTo({ left: x - labelW - 40, behavior: reduced ? "auto" : "smooth" });
  };
  detail.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) { select(b.dataset.go); rowEls.get(b.dataset.go)?.querySelector(".pick").focus({ preventScroll: false }); } });

  /* ================= Tabs ================= */
  const tabs = $$(".tabs [role=tab]");
  const showTab = (name) => tabs.forEach((t) => {
    const on = t.id === "tab-" + name;
    t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
    $("#" + t.getAttribute("aria-controls")).hidden = !on;
  });
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => showTab(t.id.slice(4)));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); showTab(n.id.slice(4));
    });
  });

  /* ================= Ask and match ================= */
  const facts = [
    ["savings?|saved?|costs?|opex|400k|efficienc\\w*", "Operating savings", "Christophe delivered $400K in annual savings through tool consolidation, licence optimisation, vendor changes, resource allocation and AI automation. The CV gives no breakdown by initiative.", ["taurex-dir"]],
    ["pmo|portfolio|project management office|governance|leadership", "PMO leadership", "At Taurex he built the PMO, hired two project managers and two product owners, introduced OKRs and reports to the COO.", ["taurex-hpm", "taurex-dir"]],
    ["budget\\w*|financial management", "Budget ownership", "He manages a $500K annual PMO budget and around 10 concurrent projects.", ["taurex-dir"]],
    ["global|international|distributed|remote|cross.border", "International delivery", "He leads work across London, Dubai, Kuala Lumpur, Bogotá and Sofia from Belgium.", ["taurex"]],
    ["ai|copilot|rovo|claude|automation|artificial intelligence|agents?", "AI delivery", "He deployed Copilot for daily and weekly project reports, Rovo for internal support and Claude for prototyping, reporting queries and requirements checks.", ["ai-copilot", "ai-rovo", "ai-proto", "ai-data", "ai-po"]],
    ["migration\\w*|migrat\\w*|astro|transformation|programme|150k|records", "Astro", "As programme lead and product owner he led a $500K+ transformation and personally reconciled 150K+ records across a six-month migration with zero data loss.", ["astro", "astro-mig"]],
    ["launch|transactions?|12m", "Launch results", "After the first release in April 2026, Astro processed 10,000 transactions worth $12M. This is transaction volume, not revenue.", ["astro-launch"]],
    ["languages?|speak\\w*|turkish|english|french|german|dutch|flemish", "Languages", "Native Dutch, fluent English and Turkish, professional French and basic German.", []],
    ["90 days|first 90|establish|set up", "Playbook proposal", "Start by mapping decisions and owners. Pilot one-page charters in month two. Use month three to run a portfolio review and cut redundant reporting. The full note is attached to the head of project management row.", ["taurex-hpm"], true],
    ["pmp|project management professional", "PMP", null, []],
    ["prince2", "PRINCE2", null, []],
    ["agile|scrum|pspo|product owner", "Agile and product ownership", "He led the shift to Agile at Global Kapital Group and holds PSPO I.", ["gkg-pmo", "cert-pspo"]],
    ["fintech|brokerage|trading|forex|crm|payments?", "Online brokerage", "He delivered a CRM replacement, an FX/CFD risk platform, a partner portal and a MetaTrader 4 web interface.", ["gkg-po"]],
    ["team\\w*|hiring|people management|mentor\\w*", "People leadership", "In Istanbul he recruited, mentored and led about 15 QA specialists, business analysts and product owners.", ["gkg-pmo"]],
    ["risk|reporting|executive|stakeholders?", "Executive reporting", "At Taurex he reports weekly on delivery, monthly on risk and budget and quarterly on objectives.", ["taurex-dir"]],
    ["location|based|belgium|hybrid|contact|email", "Location and contact", "Meise, Belgium. Open to remote or hybrid roles. Email craeym@gmail.com.", []],
    ["career|background|experience|who|years|history", "Career", "He started as a technical engineer at Eastman Kodak in 2003, moved to IT support at Deloitte Belgium in 2007, into product and project delivery in 2014, and became PMO director in 2023.", ["kodak", "deloitte", "gkg-po", "gkg-pmo", "taurex"]],
    ["kodak|deloitte|support|repair\\w*|engineer\\w*|logistics|stock|spare parts?", "Early career", "Technical engineer at Eastman Kodak from 2003: repaired digital cameras, then managed spare-parts stock with cost reporting. From April 2007 to May 2012, front office IT officer at Deloitte Belgium: staff support, laptop repair, the Phoenix call-handling system and training new IT colleagues.", ["kodak", "deloitte"]],
    ["jira|confluence|okr\\w*", "Tools and objectives", "He implemented Jira and OKRs at Taurex and connected Confluence to his reporting assistant.", ["taurex-hpm", "ai-copilot"]],
    ["iso 27001|certifications?|certified", "Selected credentials", "PSPO I, Scrum Fundamentals Certified and ISO 27001 Foundation, among six certifications.", ["cert-pspo", "cert-sfc", "cert-iso"]],
    ["mba", "MBA", null, []],
  ];
  const find = (s) => facts.filter(([pattern]) => new RegExp("\\b(" + pattern + ")\\b", "i").test(s));
  const highlight = (ids) => {
    rowEls.forEach((r) => r.classList.remove("hit"));
    ids.forEach((id) => { openParents(id); rowEls.get(id)?.classList.add("hit"); });
  };
  const answerEl = (label, text, ids, tag) => {
    const d = document.createElement("div"); d.className = "ans";
    const h = document.createElement("p"); h.className = "ans-h"; h.textContent = (tag ? tag + ": " : "") + label;
    const p = document.createElement("p"); p.textContent = text;
    d.append(h, p);
    if (ids.length) {
      const b = document.createElement("button"); b.type = "button"; b.className = "ans-go";
      b.textContent = ids.length > 1 ? `Show the ${ids.length} rows on the chart` : "Show on the chart";
      b.addEventListener("click", () => { highlight(ids); select(ids[0], true); });
      d.append(b);
    }
    return d;
  };
  const reply = $("#reply");
  $("#samples").addEventListener("click", (e) => { if (e.target.tagName === "BUTTON") { $("#q").value = e.target.textContent; $("#ask").requestSubmit(); } });
  $("#ask").addEventListener("submit", (e) => {
    e.preventDefault();
    const hits = find($("#q").value.trim()).slice(0, 3);
    reply.replaceChildren();
    if (!hits.length) { reply.append(answerEl("Not in the CV", "This CV doesn't answer that. Please ask Christophe directly.", [])); highlight([]); return; }
    hits.forEach(([, label, text, ids]) => reply.append(answerEl(label, text || "Not listed in the CV.", ids)));
    highlight(hits.flatMap((h) => h[3]));
  });
  const matches = $("#matches");
  $("#sampleJob").addEventListener("click", () => { $("#job").value = "Build a PMO. Lead international teams. Own a budget. Deploy AI tools. PMP certification required."; $("#fit").requestSubmit(); });
  $("#fit").addEventListener("reset", () => { matches.replaceChildren(); highlight([]); });
  $("#fit").addEventListener("submit", (e) => {
    e.preventDefault();
    const lines = $("#job").value.split(/[•;\n]+|\.\s+/).map((s) => s.trim()).filter(Boolean);
    const seen = new Set(), out = [], ids = [];
    for (const s of lines) {
      const hits = find(s).filter((f) => !f[4]);
      if (!hits.length) out.push(answerEl(s, "No match in the CV. Review this one yourself.", [], "Review"));
      for (const [, label, text, fids] of hits) if (!seen.has(label)) {
        seen.add(label); ids.push(...fids);
        out.push(answerEl(label, text || "Not listed in the CV.", fids, text ? "Related experience" : "Not found"));
      }
    }
    matches.replaceChildren(...out);
    highlight(ids);
  });

  /* ================= Intro: the career plays itself ================= */
  let introRaf = 0;
  const stopIntro = () => { if (introRaf) { cancelAnimationFrame(introRaf); introRaf = 0; setCursor(NOW, true); inner.classList.remove("intro"); } };
  const sweep = (a, b, dur, done) => {
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min((t - t0) / dur, 1);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      setCursor(a + (b - a) * e, true);
      if (k < 1) introRaf = requestAnimationFrame(step); else { introRaf = 0; done && done(); }
    };
    introRaf = requestAnimationFrame(step);
  };

  /* ================= Start ================= */
  measure();
  if (chart.clientWidth < 560) { zoom = 2.5; applyGeom(); }
  markZoom();
  select("taurex-dir");
  addEventListener("resize", () => { measure(); setCursor(cursorT); });
  if (reduced) {
    setCursor(NOW, true);
  } else {
    inner.classList.add("intro");
    setCursor(FROM);
    chart.scrollLeft = 0;
    setTimeout(() => sweep(FROM, NOW, 2800, () => inner.classList.remove("intro")), 450);
  }
})();
