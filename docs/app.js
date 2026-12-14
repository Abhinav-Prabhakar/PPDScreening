/* PPD Screening — interaction layer.
   No dependencies. Everything degrades to static content. */

(() => {
  "use strict";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------------- hero waveform ---------------- */

  const wave = $("#wave");
  if (wave) {
    const n = 64;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const env = Math.pow(Math.sin(Math.PI * t), 0.7);
      const h = 8 + 80 * env * (0.3 + 0.7 * Math.abs(Math.sin(i * 0.8 + 1.1)));
      const bar = document.createElement("i");
      bar.style.setProperty("--h", h.toFixed(1));
      bar.style.setProperty("--dur", (2.1 + (0.5 + 0.5 * Math.sin(i * 1.3)) * 2.6).toFixed(2) + "s");
      bar.style.setProperty("--delay", (-(i % 19) * 0.14).toFixed(2) + "s");
      wave.appendChild(bar);
    }
  }

  /* ---------------- progress + masthead ---------------- */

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
      updateQuestion();
      ticking = false;
    });
  }

  /* ---------------- question scrollytelling ---------------- */

  const quote = $("#bigQuote");
  const qSection = $("#question");
  const qRule = $("#qRule");
  const qFoot = $("#qFoot");
  let words = [];

  if (quote) {
    const raw = quote.textContent.trim().split(/\s+/);
    quote.innerHTML = raw.map((w) => `<span class="w">${w}</span>`).join(" ");
    words = $$(".w", quote);
  }

  let shown = -1;
  function updateQuestion() {
    if (!qSection || !words.length) return;
    const total = qSection.offsetHeight - window.innerHeight;
    if (total <= 0) return;
    const p = clamp(-qSection.getBoundingClientRect().top / total, 0, 1);

    if (reduce) {
      words.forEach((w) => w.classList.add("on"));
      if (qFoot) qFoot.classList.add("is-on");
      if (qRule) qRule.style.transform = "scaleX(1)";
      return;
    }

    const count = Math.floor(clamp(p / 0.8, 0, 1) * words.length);
    if (count !== shown) {
      shown = count;
      words.forEach((w, i) => w.classList.toggle("on", i < count));
    }
    if (qRule) qRule.style.transform = `scaleX(${p.toFixed(3)})`;
    if (qFoot) qFoot.classList.toggle("is-on", p > 0.74);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------------- reveal ---------------- */

  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          reveal.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  $$("[data-reveal]").forEach((el) => reveal.observe(el));

  const findingObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          findingObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );
  $$(".finding").forEach((el) => findingObserver.observe(el));

  /* ---------------- gantt + track tabs ---------------- */

  const gantt = $(".gantt");
  const ganttCard = $(".gantt-card");
  if (gantt && ganttCard) {
    const ganttObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gantt.classList.add("in");
            ganttObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    ganttObserver.observe(ganttCard);
  }

  const TRACKS = {
    all: {
      kicker: "Overview",
      title: "Two tracks, one question.",
      n: "120–150, then 550–750",
      label: "EPDS, then blinded interview",
      window: "M4–12 · M12–24",
      out: "Feasibility, then accuracy",
    },
    a: {
      kicker: "Track A · Feasibility",
      title: "Can we recruit, record and label?",
      n: "120–150 women",
      label: "EPDS ≥13 · MINI on a subsample",
      window: "M4–12 · two sites",
      out: "Feasibility paper + go / no-go",
    },
    b: {
      kicker: "Track B · Validation",
      title: "Does any modality add value?",
      n: "550–750 women · ~100 cases",
      label: "Blinded MINI-Plus / SCID-5-RV",
      window: "M12–24 · one site held out",
      out: "Diagnostic accuracy + calibration",
    },
  };

  const tabs = $$(".tab");
  const spec = $("#spec");
  let swapTimer = null;

  function setTrack(key) {
    const data = TRACKS[key];
    if (!data || !spec) return;
    tabs.forEach((t) => {
      const on = t.dataset.track === key;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-pressed", String(on));
    });
    $$(".g-row", gantt || document).forEach((row) => {
      const track = row.dataset.track;
      const dim = key !== "all" && track !== "all" && track !== key;
      row.classList.toggle("is-dim", dim);
    });
    spec.classList.add("is-swapping");
    clearTimeout(swapTimer);
    swapTimer = setTimeout(() => {
      $("#specKicker").textContent = data.kicker;
      $("#specTitle").textContent = data.title;
      $("#specN").textContent = data.n;
      $("#specLabel").textContent = data.label;
      $("#specWindow").textContent = data.window;
      $("#specOut").textContent = data.out;
      spec.classList.remove("is-swapping");
    }, 190);
  }

  tabs.forEach((tab) => tab.addEventListener("click", () => setTrack(tab.dataset.track)));

  /* ---------------- session player + pipeline ---------------- */

  const playBtn = $("#playBtn");
  const session = $("#session");
  const pipeline = $("#pipeline");
  const timecode = $("#timecode");
  const promptEl = $("#sessionPrompt");
  const tasks = $$(".task");
  const DURATIONS = [90, 90, 60, 60, 30];
  const TOTAL = DURATIONS.reduce((a, b) => a + b, 0);
  const COMPRESSED = 11000;
  const PROMPTS = [
    "“Tell me about the last two weeks.”",
    "“Tell me about the birth, if you want to.”",
    "“What is happening in this picture?”",
    "“Please read this passage aloud.”",
    "“Hold ‘ah’, then count to twenty.”",
  ];
  const STAGES = ["clinical", "audio", "text", "fusion", "output", "clinician", "safety"];
  let raf = null;
  let playing = false;
  let stageTimers = [];
  let lastIndex = -1;

  const fmt = (s) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  function resetPipeline() {
    stageTimers.forEach(clearTimeout);
    stageTimers = [];
    STAGES.forEach((stage) => {
      const el = $(`[data-stage="${stage}"]`, pipeline || document);
      if (el) el.classList.remove("is-on");
    });
  }

  function resetSession() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    playing = false;
    lastIndex = -1;
    if (timecode) timecode.textContent = "00:00";
    tasks.forEach((t) => {
      const fill = $(".t-bar i", t);
      if (fill) fill.style.width = "0%";
      t.classList.remove("is-active");
    });
    if (promptEl) promptEl.textContent = "Press play to walk the six-minute protocol.";
    if (playBtn) {
      playBtn.setAttribute("aria-pressed", "false");
      $(".play-label", playBtn).textContent = "Play the session";
    }
    resetPipeline();
  }

  function runStages() {
    STAGES.forEach((stage, i) => {
      const el = $(`[data-stage="${stage}"]`, pipeline || document);
      if (!el) return;
      stageTimers.push(
        setTimeout(() => el.classList.add("is-on"), 120 + i * 380)
      );
    });
  }

  function finish() {
    playing = false;
    if (playBtn) {
      playBtn.setAttribute("aria-pressed", "false");
      $(".play-label", playBtn).textContent = "Replay the session";
    }
    if (timecode) timecode.textContent = fmt(TOTAL);
    tasks.forEach((t) => {
      const fill = $(".t-bar i", t);
      if (fill) fill.style.width = "100%";
      t.classList.remove("is-active");
    });
    runStages();
  }

  function tick(now) {
    if (!playing) return;
    const elapsed = now - tick.start;
    const p = clamp(elapsed / COMPRESSED, 0, 1);
    const seconds = p * TOTAL;

    if (timecode) timecode.textContent = fmt(seconds);

    let cumulative = 0;
    let active = 0;
    tasks.forEach((task, i) => {
      const start = cumulative;
      const end = cumulative + DURATIONS[i];
      cumulative = end;
      const local = clamp((seconds - start) / DURATIONS[i], 0, 1);
      const fill = $(".t-bar i", task);
      if (fill) fill.style.width = `${(local * 100).toFixed(1)}%`;
      task.classList.toggle("is-active", seconds >= start && seconds < end);
      if (seconds >= start && seconds < end) active = i;
    });

    if (active !== lastIndex && promptEl) {
      lastIndex = active;
      promptEl.textContent = PROMPTS[active];
    }

    if (p >= 1) {
      raf = null;
      finish();
      return;
    }
    raf = requestAnimationFrame(tick);
  }

  if (playBtn && session) {
    playBtn.addEventListener("click", () => {
      if (playing) return;
      resetSession();
      playing = true;
      playBtn.setAttribute("aria-pressed", "true");
      $(".play-label", playBtn).textContent = "Playing…";

      if (reduce) {
        timecode.textContent = fmt(TOTAL);
        tasks.forEach((t) => {
          const fill = $(".t-bar i", t);
          if (fill) fill.style.width = "100%";
        });
        promptEl.textContent = PROMPTS[PROMPTS.length - 1];
        playing = false;
        playBtn.setAttribute("aria-pressed", "false");
        $(".play-label", playBtn).textContent = "Replay the session";
        runStages();
        return;
      }

      tick.start = performance.now();
      raf = requestAnimationFrame(tick);
    });
  }

  /* ---------------- stats ---------------- */

  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        $$("[data-count]", el).forEach((n) => countUp(n));
        countObserver.unobserve(el);
      });
    },
    { threshold: 0.35 }
  );
  $$(".stat").forEach((el) => countObserver.observe(el));

  function countUp(el) {
    const target = parseFloat(el.dataset.count || "0");
    const dec = parseInt(el.dataset.dec || "0", 10);
    if (reduce || target === 0) {
      el.textContent = dec ? target.toFixed(dec) : String(target);
      return;
    }
    const start = performance.now();
    const dur = 1500;
    const step = (now) => {
      const p = clamp((now - start) / dur, 0, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = dec
        ? (target * eased).toFixed(dec)
        : String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------- dossier filters ---------------- */

  const chips = $$(".chip");
  const cards = $$(".doc-card");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      let shownCount = 0;
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.cat === filter;
        card.hidden = !show;
        if (show) {
          card.style.animation = "none";
          card.style.animationDelay = `${shownCount * 35}ms`;
          void card.offsetWidth;
          card.style.animation = "cardIn .5s var(--ease) both";
          shownCount++;
        }
      });
    });
  });

  /* ---------------- menu ---------------- */

  const menu = $("#menu");
  const menuBtn = $("#menuBtn");
  const menuClose = $("#menuClose");
  let lastFocus = null;

  $$(".menu-nav a").forEach((a, i) => a.style.setProperty("--i", i));

  function setMenu(open) {
    if (!menu || !menuBtn) return;
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    if (open) {
      lastFocus = document.activeElement;
      setTimeout(() => menuClose && menuClose.focus(), 250);
    } else if (lastFocus) {
      lastFocus.focus();
    }
  }

  if (menuBtn) menuBtn.addEventListener("click", () => setMenu(true));
  if (menuClose) menuClose.addEventListener("click", () => setMenu(false));
  if (menu) {
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu && menu.classList.contains("is-open")) setMenu(false);
    if (e.key !== "Tab" || !menu || !menu.classList.contains("is-open")) return;
    const focusables = $$("a, button", menu).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* ---------------- active nav ---------------- */

  const navLinks = $$(".nav a");
  const sections = navLinks
    .map((a) => $(a.getAttribute("href")))
    .filter(Boolean);
  if (sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((a) =>
            a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`)
          );
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ---------------- init ---------------- */

  onScroll();
})();
