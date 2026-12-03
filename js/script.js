/* =========================================================
   Plumb-Tech Plumbing and Gas — Homepage interactions
   Vanilla JS, no dependencies.
   ========================================================= */
(function () {
  "use strict";

  var doc = document;
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile navigation ---------- */
  var toggle = doc.getElementById("nav-toggle");
  var menu = doc.getElementById("nav-menu");

  function closeMenu() {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    // Close when a menu link is chosen
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });

    // Close on Escape
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        closeMenu();
        toggle.focus();
      }
    });

    // Reset state when resizing up to desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900 && menu.classList.contains("open")) closeMenu();
    });

    // Close if tapping outside the header on mobile
    doc.addEventListener("click", function (e) {
      if (
        menu.classList.contains("open") &&
        !e.target.closest(".navbar") &&
        !e.target.closest(".nav-menu")
      ) {
        closeMenu();
      }
    });
  }

  /* ---------- Back-to-top floating button ---------- */
  var fabTop = doc.getElementById("fab-top");
  if (fabTop) {
    var onScroll = function () {
      fabTop.classList.toggle("show", window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    fabTop.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      if (history.replaceState) history.replaceState(null, "", "#top");
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll(".reveal"));
  var revealCounters = [];

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ---------- Active nav link on scroll ---------- */
  var sections = Array.prototype.slice.call(doc.querySelectorAll("main section[id]"));
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll(".nav-link"));

  function setActiveLink() {
    var fromTop = window.scrollY + 140;
    var currentId = "";
    sections.forEach(function (sec) {
      if (sec.offsetTop <= fromTop) currentId = sec.id;
    });
    navLinks.forEach(function (link) {
      var isCurrent = link.getAttribute("href") === "#" + currentId;
      link.classList.toggle("active", isCurrent);
    });
  }
  if (sections.length && navLinks.length) {
    window.addEventListener("scroll", setActiveLink, { passive: true });
    setActiveLink();
  }

  /* ---------- FAQ: allow only one open accordion ---------- */
  var faqItems = Array.prototype.slice.call(doc.querySelectorAll(".faq-item"));
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------- Footer year ---------- */
  var yearEl = doc.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
