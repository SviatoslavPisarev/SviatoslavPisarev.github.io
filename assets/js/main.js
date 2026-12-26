/* Sviatoslav Pisarev, personal site. No build step, no dependencies. */
(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || {};
  var LINKS = CFG.links || {};
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function fmt(n) { return Number(n).toLocaleString("en-US"); }

  /* ---------- Year ---------- */
  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();

  /* ---------- Theme ---------- */
  $("#theme-btn").addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    store("theme", next);
    document.dispatchEvent(new Event("themechange"));
  });

  /* ---------- Mobile menu ---------- */
  var nav = $("#nav"), menuBtn = $("#menu-btn");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }); });

  /* ---------- Header border + active section ---------- */
  var bar = $("#bar");
  window.addEventListener("scroll", function () { bar.classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });
  if ("IntersectionObserver" in window) {
    var navLinks = {};
    $$("#nav a").forEach(function (a) { navLinks[a.getAttribute("href").slice(1)] = a; });
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && navLinks[e.target.id]) {
          $$("#nav a").forEach(function (a) { a.classList.remove("active"); });
          navLinks[e.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("section.block").forEach(function (s) { secObs.observe(s); });
  }

  /* ---------- Count-up numbers ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count")), dec = +(el.getAttribute("data-dec") || 0);
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduce) { el.textContent = (dec ? target.toFixed(dec) : fmt(target)) + suffix; return; }
    var t0 = null, dur = 1300;
    function tick(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3), v = target * e;
      el.textContent = (dec ? v.toFixed(dec) : fmt(Math.round(v))) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Reveal on scroll ---------- */
  function onReveal(el) {
    el.classList.remove("wait");
    $$("[data-count]", el).forEach(countUp);
  }
  /* Content is visible by default. Only what is still below the screen is hidden here, so the page stays readable if
     this script never runs. */
  if ("IntersectionObserver" in window && !reduce) {
    var rObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { onReveal(e.target); rObs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    $$(".reveal").forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) { onReveal(el); return; }
      el.classList.add("wait"); rObs.observe(el);
    });
  } else {
    $$(".reveal").forEach(onReveal);
  }

  /* ---------- Links from config ---------- */
  function setLink(key, url) {
    $$('[data-link="' + key + '"]').forEach(function (a) {
      if (url) { a.href = url; a.hidden = false; } else if (key !== "linkedin" && key !== "lab" && key !== "gcProfile") a.hidden = true;
    });
  }
  ["linkedin", "lab", "gcProfile", "orcid", "scholar"].forEach(function (k) { if (k in LINKS) setLink(k, LINKS[k]); });
  if (LINKS.cv) { var cv = $("#cv-btn"); cv.href = LINKS.cv; cv.hidden = false; }

  /* ---------- Poster viewer ---------- */
  (function () {
    var dlg = $("#poster-dialog"), scroll = $("#poster-scroll"), zoom = $("#poster-zoom"), big = $("#poster-big");
    $("#poster-open").addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;   // let the browser open a new tab or window
      e.preventDefault();
      if (!big.src) big.src = "assets/img/poster-rereir2ge4.jpg";
      scroll.classList.remove("zoomed"); zoom.textContent = "Zoom in";
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    });
    $("#poster-close").addEventListener("click", function () { dlg.close(); });
    zoom.addEventListener("click", function () { var z = scroll.classList.toggle("zoomed"); zoom.textContent = z ? "Zoom out" : "Zoom in"; });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  })();

  /* ---------- GitHub links ---------- */
  var ghUser = ((CFG.github || {}).username || "").trim();
  if (ghUser) setLink("github", "https://github.com/" + encodeURIComponent(ghUser));

  /* ---------- Hero: research-journey animation (assets/js/journey.js) ---------- */
  var heroFig = $("#journey");
  if (heroFig && window.ResearchJourney) window.ResearchJourney.mount(heroFig, { cells: !!(CFG.hero && CFG.hero.cells) });
})();
