(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const now = new Date();
  $("#year").textContent = now.getFullYear();

  /* ---------- Plan: today line, live bars, row selection ---------- */
  const gantt = $("#gantt");
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const yearFrac = now.getFullYear() + (now - startOfYear) / (365.25 * 864e5);
  gantt.style.setProperty("--now", yearFrac.toFixed(3));
  $$(".bar[data-live]", gantt).forEach((b) => b.closest(".row").style.setProperty("--e", yearFrac.toFixed(3)));
  $$(".row", gantt).forEach((r, i) => r.style.setProperty("--i", i));

  const rowBtns = $$(".row-btn", gantt);
  const select = (btn) => {
    rowBtns.forEach((b) => {
      const on = b === btn;
      b.setAttribute("aria-expanded", on);
      $("#" + b.getAttribute("aria-controls")).hidden = !on;
    });
  };
  rowBtns.forEach((b, i) => {
    b.addEventListener("click", () => select(b));
    b.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      rowBtns[(i + d + rowBtns.length) % rowBtns.length].focus();
    });
  });

  /* ---------- Active section in the top bar ---------- */
  const navLinks = $$(".top nav a");
  const sections = navLinks.map((a) => $(a.getAttribute("href")));
  const onScroll = () => {
    let cur = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.35) cur = i; });
    navLinks.forEach((a, i) => a.classList.toggle("active", i === cur));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Terminal ---------- */
  const term = $("#term");
  const lines = [
    ["p", "$ "], ["", "claude \"prototype the new funding flow\"\n"],
    ["c", "  reading back-office schema…\n"],
    ["c", "  generating interactive prototype…\n"],
    ["g", "  ✓ prototype ready "], ["c", "(4 min)\n\n"],
    ["p", "$ "], ["", "rovo resolve --queue support\n"],
    ["g", "  ✓ 12 tickets answered, 3 KB articles written\n\n"],
    ["p", "$ "], ["", "copilot report --weekly\n"],
    ["g", "  ✓ portfolio status sent to COO\n"],
    ["v", "  ! 2 risks flagged, 1 decision outstanding\n"],
  ];
  const paint = () => lines.forEach(([cls, txt]) => {
    const s = document.createElement("span"); s.className = cls; s.textContent = txt; term.append(s);
  });
  const runTerm = () => {
    term.textContent = "";
    if (reduced) { paint(); return; }
    let i = 0;
    const next = () => {
      if (i >= lines.length) { setTimeout(runTerm, 7000); return; }
      const [cls, txt] = lines[i++];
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
  const tio = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) { tio.disconnect(); runTerm(); }
  }, { threshold: 0.3 });
  tio.observe(term);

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
  const filterBtns = $$(".filters button");
  filterBtns.forEach((b) =>
    b.addEventListener("click", () => {
      filterBtns.forEach((x) => x.setAttribute("aria-pressed", x === b));
      const f = b.dataset.filter;
      $$("li", list).forEach((li) => (li.hidden = f !== "all" && li.dataset.cat !== f));
    }));

  /* ---------- Copy email ---------- */
  const copyBtn = $("#copyEmail"), copied = $("#copied");
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copied.textContent = "Email address copied to the clipboard.";
      copyBtn.textContent = "Copied";
      clearTimeout(copyBtn.t);
      copyBtn.t = setTimeout(() => { copyBtn.textContent = "Copy email"; copied.textContent = ""; }, 3000);
    } catch {
      location.href = "mailto:" + email;
    }
  });
})();
