/* PPD Screening — document reader.
   Shared chrome, section index and small interactions for all subpages.
   Degrades to static content. */

(() => {
  "use strict";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const DOCS = [
    { id: "contents", file: "contents.html", num: "00", title: "Contents", group: "Front matter", desc: "Every document, and where it lives." },
    { id: "plan", file: "plan.html", num: "01", title: "Master plan", group: "Plan", desc: "The thesis, the decisions, the money." },
    { id: "sprint", file: "sprint.html", num: "02", title: "The first 90 days", group: "Plan", desc: "Thirteen weeks, one task at a time." },
    { id: "charter", file: "charter.html", num: "03", title: "Project charter", group: "Plan", desc: "Mission, principles and what we refuse to build." },
    { id: "protocol", file: "protocol.html", num: "04", title: "Clinical protocol", group: "Protocol", desc: "Who is in, what is measured, and against what." },
    { id: "evaluation", file: "evaluation.html", num: "05", title: "Experiment plan", group: "Protocol", desc: "The estimand, the ablations, the falsification tests." },
    { id: "architecture", file: "architecture.html", num: "06", title: "System design", group: "Protocol", desc: "Two stages, one safety layer, no giant transformer." },
    { id: "data", file: "data.html", num: "07", title: "Data dictionary", group: "Protocol", desc: "Every variable, every coding rule, three locked fields." },
    { id: "evidence", file: "evidence.html", num: "08", title: "Evidence library", group: "Evidence", desc: "Eleven memos, one uncomfortable verdict each." },
    { id: "field", file: "field.html", num: "09", title: "Field instruments", group: "Evidence", desc: "Six ways to ask before we build." },
    { id: "safety", file: "safety.html", num: "10", title: "Safety & escalation", group: "Safety", desc: "The clocks, the phone tree, the words to use." },
    { id: "consent", file: "consent.html", num: "11", title: "Consent kit", group: "Safety", desc: "Separate ticks, plain language, no promises of anonymity." },
    { id: "questions", file: "questions.html", num: "12", title: "Question register", group: "Reference", desc: "Thirty-nine questions, and what the evidence answered." },
    { id: "glossary", file: "glossary.html", num: "13", title: "Glossary", group: "Reference", desc: "For clinicians reading the code, engineers reading the clinic." }
  ];

  const currentId = document.body.dataset.doc || "";
  const current = DOCS.find((d) => d.id === currentId);

  /* ---------------- contents overlay ---------------- */

  const menu = $("#menu");
  const menuBtn = $("#menuBtn");
  const menuClose = $("#menuClose");
  const cat = $("[data-catalogue]");
  let lastFocus = null;

  if (cat) {
    const groups = [];
    DOCS.forEach((doc) => {
      let g = groups.find((x) => x.name === doc.group);
      if (!g) { g = { name: doc.group, docs: [] }; groups.push(g); }
      g.docs.push(doc);
    });
    cat.innerHTML = groups.map((g) => `
      <div class="cat-group">
        <p class="cat-label">${g.name}</p>
        ${g.docs.map((d) => `
          <a class="cat-link${d.id === currentId ? " is-current" : ""}" href="${d.file}">
            <em>${d.num}</em><span>${d.title}</span><i aria-hidden="true">→</i>
          </a>`).join("")}
      </div>`).join("");
  }

  function setMenu(open) {
    if (!menu || !menuBtn) return;
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    if (open) {
      lastFocus = document.activeElement;
      window.setTimeout(() => menuClose && menuClose.focus(), 220);
    } else if (lastFocus) {
      lastFocus.focus();
    }
  }

  if (menuBtn) menuBtn.addEventListener("click", () => setMenu(true));
  if (menuClose) menuClose.addEventListener("click", () => setMenu(false));
  if (menu) $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu && menu.classList.contains("is-open")) setMenu(false);
    if (e.key !== "Tab" || !menu || !menu.classList.contains("is-open")) return;
    const focusables = $$("a, button", menu).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------------- pager ---------------- */

  const pager = $("[data-pager]");
  if (pager && current) {
    const i = DOCS.indexOf(current);
    const prev = i > 0 ? DOCS[i - 1] : null;
    const next = i < DOCS.length - 1 ? DOCS[i + 1] : null;
    pager.innerHTML = `
      ${prev ? `<a class="pager-link" href="${prev.file}">
        <span class="pager-label">← ${prev.num} · Previous</span>
        <span class="pager-title">${prev.title}</span>
      </a>` : `<div class="pager-empty" aria-hidden="true"></div>`}
      ${next ? `<a class="pager-link next" href="${next.file}">
        <span class="pager-label">${next.num} · Next →</span>
        <span class="pager-title">${next.title}</span>
      </a>` : `<div class="pager-empty" aria-hidden="true"></div>`}
    `;
  }

  /* ---------------- section index ---------------- */

  const chapters = $$(".chapter[id]");
  const indexNav = $("[data-section-index]");
  if (indexNav && chapters.length) {
    indexNav.innerHTML = chapters.map((ch, i) => {
      const title = ch.dataset.title || $("h2", ch)?.textContent || `Section ${i + 1}`;
      const short = ch.dataset.short || title;
      return `<a href="#${ch.id}"><em>${String(i + 1).padStart(2, "0")}</em><span>${short}</span></a>`;
    }).join("");

    const links = $$("a", indexNav);
    const secObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
        });
      },
      { rootMargin: "-30% 0px -58% 0px", threshold: 0 }
    );
    chapters.forEach((ch) => secObserver.observe(ch));
  }

  /* ---------------- progress + masthead shadow ---------------- */

  const bar = $("#progressBar");
  const masthead = $("#masthead");
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1) : 0})`;
      if (masthead) masthead.classList.toggle("is-scrolled", y > 12);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------------- reveal ---------------- */

  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        reveal.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
  );
  $$("[data-reveal], .chapter, .figure, .phase, .stat-strip, .bar-chart").forEach((el) => reveal.observe(el));

  /* ---------------- count-up ---------------- */

  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        $$("[data-count]", entry.target).forEach((n) => countUp(n));
        countObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.3 }
  );
  $$(".stat-strip").forEach((el) => countObserver.observe(el));

  function countUp(el) {
    const target = parseFloat(el.dataset.count || "0");
    const dec = parseInt(el.dataset.dec || "0", 10);
    if (reduce || target === 0) {
      el.textContent = dec ? target.toFixed(dec) : String(target);
      return;
    }
    const start = performance.now();
    const dur = 1300;
    const step = (now) => {
      const p = clamp((now - start) / dur, 0, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = dec ? (target * eased).toFixed(dec) : String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------- tabs ---------------- */

  $$("[data-tabs]").forEach((set) => {
    const buttons = $$("[data-tab]", set);
    const panels = $$("[data-panel]", set);
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.tab;
        buttons.forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", String(on));
        });
        panels.forEach((p) => p.classList.toggle("is-active", p.dataset.panel === key));
      });
    });
  });

  /* ---------------- generic filters ---------------- */

  const qChips = $$("[data-qfilter]");
  const qRows = $$("[data-status]");
  if (qChips.length && qRows.length) {
    qChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const f = chip.dataset.qfilter;
        qChips.forEach((c) => {
          const on = c === chip;
          c.classList.toggle("is-active", on);
          c.setAttribute("aria-pressed", String(on));
        });
        qRows.forEach((row) => {
          row.hidden = f !== "all" && row.dataset.status !== f;
        });
      });
    });
  }

  /* ---------------- memo / instrument filters ---------------- */

  function wireChips(attr, items) {
    const chips = $$(`[data-${attr}]`);
    if (!chips.length || !items.length) return;
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const f = chip.dataset[attr];
        chips.forEach((c) => {
          const on = c === chip;
          c.classList.toggle("is-active", on);
          c.setAttribute("aria-pressed", String(on));
        });
        items.forEach((item) => {
          item.hidden = f !== "all" && item.dataset.group !== f;
        });
      });
    });
  }
  wireChips("mfilter", $$(".memo"));
  wireChips("ifilter", $$(".instrument"));

  /* ---------------- glossary search ---------------- */

  const search = $("#glossSearch");
  const terms = $$(".term");
  const empty = $("#glossEmpty");
  const gChips = $$("[data-gfilter]");
  let gCat = "all";
  if (search && terms.length) {
    const apply = () => {
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      terms.forEach((t) => {
        const catOk = gCat === "all" || t.dataset.cat === gCat;
        const textOk = !q || t.textContent.toLowerCase().includes(q);
        t.hidden = !(catOk && textOk);
        if (!t.hidden) shown++;
      });
      if (empty) empty.classList.toggle("is-on", shown === 0);
    };
    search.addEventListener("input", apply);
    gChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        gCat = chip.dataset.gfilter;
        gChips.forEach((c) => {
          const on = c === chip;
          c.classList.toggle("is-active", on);
          c.setAttribute("aria-pressed", String(on));
        });
        apply();
      });
    });
  }

  onScroll();
})();
