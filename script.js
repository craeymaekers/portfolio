(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Reveal on scroll (with sibling stagger) ---------- */
  const groups = new Map();
  $$(".reveal").forEach((el) => {
    const p = el.parentElement;
    const i = groups.get(p) || 0;
    el.style.setProperty("--d", `${Math.min(i, 6) * 0.07}s`);
    groups.set(p, i + 1);
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      e.target.dispatchEvent(new CustomEvent("revealed"));
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- Count-up numbers ---------- */
  const animate = (dur, fn, done) => {
    if (reduced) { fn(1); done && done(); return; }
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min((t - t0) / dur, 1);
      fn(1 - Math.pow(1 - k, 4));
      k < 1 ? requestAnimationFrame(tick) : done && done();
    };
    requestAnimationFrame(tick);
  };
  $$(".count").forEach((el) => {
    const to = +el.dataset.to;
    el.closest(".reveal").addEventListener("revealed", () =>
      animate(1800, (k) => (el.textContent = Math.round(to * k))), { once: true });
  });

  /* ---------- Role rotator ---------- */
  const roles = ["PMO Director", "Programme Director", "Head of Transformation", "AI-enabled delivery lead", "Product Owner", "builder of PMOs from scratch"];
  const rot = $("#rotator");
  if (!reduced) {
    let r = 0, c = roles[0].length, del = true;
    const step = () => {
      const word = roles[r];
      c += del ? -1 : 1;
      rot.textContent = word.slice(0, c);
      let wait = del ? 35 : 70;
      if (!del && c === word.length) { del = true; wait = 2200; }
      else if (del && c === 0) { del = false; r = (r + 1) % roles.length; wait = 300; }
      setTimeout(step, wait);
    };
    setTimeout(step, 2600);
  }

  /* ---------- 30-second version ---------- */
  const tldrBtn = $("#tldrBtn"), tldr = $("#tldr");
  tldrBtn.addEventListener("click", () => {
    const open = tldr.hidden;
    tldr.hidden = !open;
    tldrBtn.setAttribute("aria-expanded", open);
    tldrBtn.textContent = open ? "Hide summary" : "30-second version";
  });

  /* ---------- Pointer effects ---------- */
  if (fine && !reduced) {
    const root = document.documentElement;
    addEventListener("pointermove", (e) => {
      root.style.setProperty("--mx", e.clientX + "px");
      root.style.setProperty("--my", e.clientY + "px");
    }, { passive: true });

    $$("[data-tilt]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--lx", x * 100 + "%");
        el.style.setProperty("--ly", y * 100 + "%");
        const max = el.classList.contains("hero-card") ? 8 : 4;
        el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)";
        el.style.transform = "";
        setTimeout(() => (el.style.transition = ""), 600);
      });
    });
  }

  /* ---------- Scroll progress, active nav, timeline fill ---------- */
  const bar = $(".progress span");
  const navLinks = $$(".nav nav a");
  const sections = navLinks.map((a) => $(a.getAttribute("href")));
  const timeline = $(".timeline"), tlFill = $("#tlFill");
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.setProperty("--p", h.scrollTop / (h.scrollHeight - h.clientHeight || 1));
    let cur = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
    navLinks.forEach((a, i) => a.classList.toggle("active", i === cur));
    const r = timeline.getBoundingClientRect();
    const k = Math.min(Math.max((innerHeight * 0.6 - r.top) / r.height, 0), 1);
    tlFill.style.height = k * 100 + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Live clocks ---------- */
  const clocks = $$("#clocks li").map((li) => ({
    el: $(".time", li),
    fmt: new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: li.dataset.tz }),
  }));
  const tickClocks = () => clocks.forEach((c) => (c.el.textContent = c.fmt.format(new Date())));
  tickClocks();
  setInterval(tickClocks, 15000);

  /* ---------- Terminal ---------- */
  const term = $("#term");
  const script = [
    ["p", "$ "], ["", "claude \"prototype the new funding flow\"\n"],
    ["c", "  reading back-office schema…\n"],
    ["c", "  generating interactive prototype…\n"],
    ["g", "  ✓ prototype ready "], ["v", "(4 min)\n\n"],
    ["p", "$ "], ["", "rovo resolve --queue support\n"],
    ["g", "  ✓ 12 tickets answered · 3 KB articles written\n\n"],
    ["p", "$ "], ["", "copilot report --weekly\n"],
    ["g", "  ✓ portfolio status sent to COO\n"],
    ["v", "  ⚠ 2 risks flagged · 1 decision outstanding\n"],
  ];
  const runTerm = () => {
    term.innerHTML = "";
    if (reduced) {
      script.forEach(([cls, txt]) => { const s = document.createElement("span"); s.className = cls; s.textContent = txt; term.append(s); });
      return;
    }
    let i = 0;
    const next = () => {
      if (i >= script.length) { setTimeout(runTerm, 6000); return; }
      const [cls, txt] = script[i++];
      const s = document.createElement("span");
      s.className = cls; term.append(s);
      const typed = cls === "";
      let j = 0;
      const type = () => {
        s.textContent = txt.slice(0, ++j);
        if (j < txt.length) setTimeout(type, typed ? 28 : 6);
        else setTimeout(next, typed ? 350 : 220);
      };
      type();
    };
    next();
  };
  $(".ai-terminal").addEventListener("revealed", runTerm, { once: true });

  /* ---------- Migration bar ---------- */
  const migFill = $("#migFill"), migCount = $("#migCount");
  $(".astro-scope").addEventListener("revealed", () =>
    animate(3200, (k) => {
      migFill.style.width = k * 100 + "%";
      migCount.textContent = Math.round(150000 * k).toLocaleString("en-US") + (k === 1 ? "+ records" : " records");
    }), { once: true });

  /* ---------- Skills ---------- */
  const skills = {
    lead: ["PMO Leadership", "Portfolio Management", "Programme Management", "Project Management", "Governance Framework", "Steering Committees", "Executive Reporting", "Stage-Gate Reviews", "Project Charters", "SOPs"],
    strat: ["Digital Transformation", "Business Transformation", "Change Management", "Product Strategy", "Product Ownership", "Roadmap Planning", "OKRs", "KPIs", "Process Improvement", "Process Automation", "BPMN"],
    ai: ["Generative AI", "AI Agents", "Microsoft Copilot", "Atlassian Rovo", "Claude", "Claude Code", "Prompt Engineering", "AI-Assisted Prototyping", "Natural-Language Querying", "Knowledge Management", "Workflow Automation"],
    del: ["Agile", "Scrum", "Waterfall", "SDLC", "Backlog Prioritisation", "Release Management", "UAT", "Data Migration", "CRM Implementation", "System Integration"],
    fin: ["Budget Management", "Cost Reduction", "OPEX Optimisation", "Resource Planning", "Capacity Planning", "Vendor Management", "Stakeholder Management", "Risk Management", "Team Leadership", "Coaching", "Performance Management"],
    dom: ["Fintech", "Online Brokerage", "Forex (FX)", "CFD Trading", "Trading Platforms", "MetaTrader 4", "Back-Office Systems", "Payment Providers", "Regulatory Compliance", "ISO 27001", "Data Retention"],
    tool: ["Jira", "Confluence", "Asana", "Microsoft Teams", "Slack", "Microsoft 365", "Visio", "Balsamiq", "UXPin", "SQL", "UML"],
  };
  const list = $("#skillList");
  Object.entries(skills).forEach(([cat, items]) =>
    items.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name; li.dataset.cat = cat;
      list.append(li);
    }));
  $$(".filters button").forEach((b) =>
    b.addEventListener("click", () => {
      $$(".filters button").forEach((x) => x.setAttribute("aria-selected", x === b));
      const f = b.dataset.filter;
      $$("li", list).forEach((li) => li.classList.toggle("dim", f !== "all" && li.dataset.cat !== f));
    }));

  /* ---------- Copy email ---------- */
  const toast = $("#toast");
  const showToast = (msg) => {
    toast.textContent = msg; toast.classList.add("show");
    clearTimeout(showToast.t); showToast.t = setTimeout(() => toast.classList.remove("show"), 2200);
  };
  const copyEmail = async () => {
    const email = $("#copyEmail").dataset.email;
    try { await navigator.clipboard.writeText(email); showToast("Email copied ✓"); }
    catch { location.href = "mailto:" + email; }
  };
  $("#copyEmail").addEventListener("click", copyEmail);

  /* ---------- Command palette ---------- */
  const cmd = $("#cmd"), input = $("#cmdInput"), cmdList = $("#cmdList");
  const go = (sel) => () => $(sel).scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  const actions = [
    { label: "Impact & key numbers", hint: "section", run: go("#impact") },
    { label: "AI agents & assistants", hint: "section", run: go("#ai") },
    { label: "Astro flagship programme", hint: "section", run: go("#astro") },
    { label: "Career journey", hint: "section", run: go("#journey") },
    { label: "Skills, certifications & languages", hint: "section", run: go("#skills") },
    { label: "Copy email address", hint: "action", run: copyEmail },
    { label: "Open LinkedIn", hint: "link", run: () => open("https://www.linkedin.com/in/chris-raeymaekers", "_blank", "noopener") },
    { label: "Show 30-second summary", hint: "action", run: () => { go("#top")(); if (tldr.hidden) tldrBtn.click(); } },
    { label: "Back to top", hint: "section", run: go("#top") },
  ];
  let filtered = actions, sel = 0;
  const render = () => {
    cmdList.innerHTML = "";
    filtered.forEach((a, i) => {
      const li = document.createElement("li");
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", i === sel);
      li.innerHTML = `<span></span><small>${a.hint}</small>`;
      li.firstChild.textContent = a.label;
      li.addEventListener("click", () => exec(a));
      li.addEventListener("pointermove", () => { if (sel !== i) { sel = i; render(); } });
      cmdList.append(li);
    });
  };
  const openCmd = () => { cmd.hidden = false; input.value = ""; filtered = actions; sel = 0; render(); input.focus(); };
  const closeCmd = () => { cmd.hidden = true; };
  const exec = (a) => { closeCmd(); a.run(); };
  $("#cmdOpen").addEventListener("click", openCmd);
  cmd.addEventListener("click", (e) => { if (e.target === cmd) closeCmd(); });
  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    filtered = actions.filter((a) => a.label.toLowerCase().includes(q));
    sel = 0; render();
  });
  addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); cmd.hidden ? openCmd() : closeCmd(); return; }
    if (cmd.hidden) return;
    if (e.key === "Escape") closeCmd();
    else if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % (filtered.length || 1); render(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + filtered.length) % (filtered.length || 1); render(); }
    else if (e.key === "Enter" && filtered[sel]) exec(filtered[sel]);
  });
})();
