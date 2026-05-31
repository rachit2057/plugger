/* ───────────────────────────────────────────────────────────
   Plugger — motion & interaction
   Vanilla JS. Recreates the Aceternity interactions that suit
   Wise's calm editorial tone. Respects prefers-reduced-motion.
   ─────────────────────────────────────────────────────────── */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  /* ── Sticky nav: solid + lifted after scroll ─────────────── */
  var nav = document.querySelector(".nav");
  if (nav) {
    var onScroll = function () { nav.classList.toggle("nav--scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ── Stagger: give each child of a [data-stagger] group an --i ── */
  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, i) {
      child.style.setProperty("--i", i);
    });
  });

  /* ── Scroll reveal (reveal / reveal-fade / reveal-group) ─── */
  var revealEls = document.querySelectorAll(".reveal, .reveal-fade, .reveal-group");
  if (reduce || !hasIO) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  }

  /* ── Number ticker (Aceternity: Number Ticker) ───────────── */
  function fmt(v, prefix, suffix) {
    return (prefix || "") + Math.round(v).toLocaleString("en-US") + (suffix || "");
  }
  var counters = document.querySelectorAll("[data-count]");
  counters.forEach(function (el) {
    el.textContent = reduce
      ? fmt(parseFloat(el.dataset.count), el.dataset.prefix, el.dataset.suffix)
      : fmt(0, el.dataset.prefix, el.dataset.suffix);
  });
  if (!reduce && hasIO) {
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        countIO.unobserve(el);
        var target = parseFloat(el.dataset.count);
        var prefix = el.dataset.prefix, suffix = el.dataset.suffix;
        var dur = 1300, t0 = performance.now();
        var ease = function (t) { return 1 - Math.pow(1 - t, 3); };
        (function tick(now) {
          var t = Math.min(1, (now - t0) / dur);
          el.textContent = fmt(target * ease(t), prefix, suffix);
          if (t < 1) requestAnimationFrame(tick);
          else el.textContent = fmt(target, prefix, suffix);
        })(t0);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countIO.observe(el); });
  }

  /* ── Hero extraction sequence: replays each time it enters ─ */
  var extract = document.querySelector(".extract");
  if (extract) {
    if (reduce || !hasIO) {
      extract.classList.add("extract--play");
    } else {
      var playIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            extract.classList.remove("extract--play");
            void extract.offsetWidth; // force reflow to restart transitions
            extract.classList.add("extract--play");
          } else {
            extract.classList.remove("extract--play");
          }
        });
      }, { threshold: 0.2 });
      playIO.observe(extract);
    }
  }

  /* Pointer-driven effects are skipped entirely under reduced motion */
  if (reduce) return;

  /* ── Card spotlight: cursor-follow lime glow (Aceternity) ── */
  document.querySelectorAll(".fcard").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  });

  /* ── 3D tilt on showcase cards (Aceternity: 3D Card Effect) ── */
  document.querySelectorAll("[data-tilt]").forEach(function (card) {
    var MAX = 5;
    card.style.transition = "transform .25s ease";
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform =
        "perspective(900px) rotateY(" + (px * MAX) + "deg) rotateX(" + (-py * MAX) + "deg)";
    });
    card.addEventListener("pointerleave", function () {
      card.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
  });

  /* ── Lamp glow on the closing CTA (Aceternity: Lamp Effect) ── */
  var cta = document.querySelector(".cta-final");
  if (cta && hasIO) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) cta.classList.add("cta-lit"); });
    }, { threshold: 0.3 }).observe(cta);
  }
})();
