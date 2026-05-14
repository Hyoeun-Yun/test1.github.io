(function () {
  "use strict";

  var navLinks = document.querySelectorAll(".site-nav a");
  var sections = [];
  navLinks.forEach(function (a) {
    var id = a.getAttribute("href");
    if (id && id.charAt(0) === "#") {
      var el = document.querySelector(id);
      if (el) sections.push({ link: a, el: el });
    }
  });

  function setActiveNav() {
    var scrollY = window.scrollY;
    var offset = 120;
    var active = null;
    for (var i = sections.length - 1; i >= 0; i--) {
      var top = sections[i].el.getBoundingClientRect().top + scrollY;
      if (scrollY + offset >= top) {
        active = sections[i].link;
        break;
      }
    }
    navLinks.forEach(function (l) {
      l.classList.toggle("is-active", l === active);
    });
  }

  var ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        setActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("load", setActiveNav);

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  document.querySelectorAll("[data-reveal]").forEach(function (el) {
    observer.observe(el);
  });

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".article-block").forEach(function (block) {
    var children = block.querySelectorAll(".prose p, .bullet-list li, .card");
    if (!reduceMotion) {
      children.forEach(function (child, i) {
        child.style.opacity = "0";
        child.style.transform = "translateY(8px)";
        child.style.transition =
          "opacity 0.55s ease " + Math.min(i * 0.06, 0.35) + "s, transform 0.55s ease " + Math.min(i * 0.06, 0.35) + "s";
      });
    }
    var blockObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".prose p, .bullet-list li, .card").forEach(function (child) {
              child.style.opacity = "1";
              child.style.transform = "translateY(0)";
            });
            blockObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );
    blockObs.observe(block);
  });

  var toTop = document.getElementById("toTop");
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
