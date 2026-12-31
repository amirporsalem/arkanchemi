// Arkan Shimi Jonoub — clone interactions (vanilla, no dependencies)
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Reveal on scroll (elements shipped with inline opacity:0) ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[style*="opacity:0"], [style*="opacity: 0"]'));
  revealEls.forEach(function (el, i) {
    el.classList.add("clone-reveal");
    if (el.closest("#top")) el.style.transitionDelay = (0.15 + i * 0.085) + "s";
  });
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
    // Hero entrance immediately
    requestAnimationFrame(function () {
      revealEls.forEach(function (el) { if (el.closest("#top")) el.classList.add("is-visible"); });
    });
  }

  /* ---------- Header state + scroll progress ---------- */
  var header = document.querySelector("header");
  var progress = header ? header.querySelector(":scope > div:last-child") : null;
  function swap(el, from, to) { if (el) { el.classList.remove(from); el.classList.add(to); } }
  function setHeader(scrolled) {
    if (!header || header.dataset.state === String(scrolled)) return;
    header.dataset.state = String(scrolled);
    header.className = header.className
      .replace(scrolled ? "border-transparent bg-transparent" : "border-brand-soil/10 bg-brand-bone/85 backdrop-blur-xl",
               scrolled ? "border-brand-soil/10 bg-brand-bone/85 backdrop-blur-xl" : "border-transparent bg-transparent");
    header.querySelectorAll("a, button, span").forEach(function (el) {
      var c = el.className;
      if (typeof c !== "string") return;
      if (scrolled) {
        el.className = c.replace("text-brand-bone/70 hover:text-brand-bone", "text-brand-soil/65 hover:text-brand-soil")
          .replace("text-brand-bone/75 hover:text-brand-bone", "text-brand-soil/70 hover:text-brand-green")
          .replace("text-brand-bone/55", "text-brand-soil/45")
          .replace("border-brand-bone/25 text-brand-bone", "border-brand-soil/15 text-brand-soil")
          .replace(/(^| )text-brand-bone( |$)/, "$1text-brand-soil$2");
      } else {
        el.className = c.replace("text-brand-soil/65 hover:text-brand-soil", "text-brand-bone/70 hover:text-brand-bone")
          .replace("text-brand-soil/70 hover:text-brand-green", "text-brand-bone/75 hover:text-brand-bone")
          .replace("text-brand-soil/45", "text-brand-bone/55")
          .replace("border-brand-soil/15 text-brand-soil", "border-brand-bone/25 text-brand-bone")
          .replace(/(^| )text-brand-soil( |$)/, "$1text-brand-bone$2");
      }
    });
  }
  function onScroll() {
    var y = window.scrollY;
    setHeader(y > 24);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    }
    // Hero parallax
    var hero = document.getElementById("top");
    if (hero && !reduced && y < window.innerHeight * 1.2) {
      var bg = hero.querySelector(":scope > div");
      var content = hero.querySelector(":scope > div.relative");
      var p = y / window.innerHeight;
      if (bg) bg.style.transform = "translateY(" + p * 16 + "%) scale(" + (1 + p * 0.12) + ")";
      if (content) { content.style.transform = "translateY(" + p * 80 + "px)"; content.style.opacity = String(Math.max(0, 1 - p / 0.75)); }
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Toast (EN button) ---------- */
  function toast(msg) {
    var t = document.createElement("div");
    t.className = "clone-toast"; t.textContent = msg; t.setAttribute("role", "status");
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add("show"); });
    setTimeout(function () { t.classList.remove("show"); setTimeout(function () { t.remove(); }, 400); }, 2600);
  }
  document.querySelectorAll("button").forEach(function (b) {
    if (b.textContent.trim() === "EN") b.addEventListener("click", function () { toast("نسخه انگلیسی در حال آماده‌سازی است"); });
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector('button[aria-label="باز کردن منو"]');
  if (menuBtn) {
    var overlay = document.createElement("div");
    overlay.className = "clone-menu";
    overlay.innerHTML =
      '<div class="grain pointer-events-none absolute inset-0"></div>' +
      '<div class="relative flex h-[76px] items-center justify-between px-6">' +
      '<span class="font-display text-[9px] tracking-[0.3em] text-brand-bone/40">ARKAN SHIMI JONOUB</span>' +
      '<button type="button" aria-label="بستن منو" class="flex h-11 w-11 items-center justify-center rounded-full border border-brand-bone/25 text-brand-bone">' +
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-5 w-5"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>' +
      '<nav class="relative flex flex-1 flex-col justify-center gap-1 px-6"></nav>' +
      '<div class="relative px-6 pb-10 pt-6"><p class="font-heading text-xs text-brand-bone/50">منطقه ویژه اقتصادی بوشهر</p></div>';
    var nav = overlay.querySelector("nav");
    [["درباره شرکت", "#about"], ["محصولات", "#products"], ["خط تولید", "#production"], ["تاریخچه", "#achievements"]]
      .forEach(function (item, i) {
        var a = document.createElement("a");
        a.href = item[1];
        a.className = "group flex items-baseline justify-between border-b border-brand-bone/10 py-5 clone-menu-link";
        a.style.transitionDelay = (0.08 + i * 0.07) + "s";
        a.innerHTML = '<span class="font-heading text-2xl font-bold text-brand-bone">' + item[0] + '</span>' +
          '<span class="font-display text-[10px] text-brand-gold/70">0' + (i + 1) + "</span>";
        a.addEventListener("click", closeMenu);
        nav.appendChild(a);
      });
    document.body.appendChild(overlay);
    function openMenu() { overlay.classList.add("open"); document.body.style.overflow = "hidden"; }
    function closeMenu() { overlay.classList.remove("open"); document.body.style.overflow = ""; }
    menuBtn.addEventListener("click", openMenu);
    overlay.querySelector('button[aria-label="بستن منو"]').addEventListener("click", closeMenu);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
  }

  })();
