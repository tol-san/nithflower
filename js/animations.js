/* ==========================================================================
   Native Poppy - Scroll Reveal & Header Scroll Effects
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Header shadow on scroll
    const headerWrapper = document.querySelector(".header-wrapper");
    if (headerWrapper) {
      const toggleHeaderShadow = () => {
        if (window.scrollY > 24) {
          headerWrapper.classList.add("is-scrolled");
        } else {
          headerWrapper.classList.remove("is-scrolled");
        }
      };
      window.addEventListener("scroll", toggleHeaderShadow, { passive: true });
      toggleHeaderShadow();
    }

    if (prefersReducedMotion) return;

    // 2. Collect elements to reveal on scroll
    const targets = document.querySelectorAll(
      ".rich-text__blocks, .collage__item, .multicolumn-list__item, .slideshow, .newsletter__wrapper"
    );

    // Apply stagger delays within grids
    document.querySelectorAll(".collage, .multicolumn-list").forEach((container) => {
      const items = container.querySelectorAll(".collage__item, .multicolumn-list__item");
      items.forEach((item, index) => {
        item.style.setProperty("--stagger-delay", `${Math.min(index * 90, 450)}ms`);
      });
    });

    if (!("IntersectionObserver" in window)) {
      return;
    }

    targets.forEach((el) => {
      el.classList.add("reveal-on-scroll");
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    targets.forEach((el) => observer.observe(el));
  });
})();
