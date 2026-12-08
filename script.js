// Fast Express — small page behaviours: sticky header, active menu link, phone menu, pause button for the client logos.
(function () {
  "use strict";

  var header = document.getElementById("site-header");
  var toggle = document.getElementById("menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var sections = navLinks
    .map(function (link) {
      return { link: link, el: document.getElementById(link.getAttribute("href").slice(1)) };
    })
    .filter(function (item) { return item.el; });

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);

    // The active link is the section whose top most recently passed under the header.
    var current = sections[0];
    var best = -Infinity;
    sections.forEach(function (item) {
      var top = item.el.getBoundingClientRect().top;
      if (top <= 140 && top > best) {
        best = top;
        current = item;
      }
    });
    navLinks.forEach(function (link) {
      var active = current && link === current.link;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function setMenu(open) {
    mobileMenu.hidden = !open;
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", function () {
    setMenu(mobileMenu.hidden);
  });
  mobileMenu.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 1024) setMenu(false);
  });
  // Pause / play button for the moving client logos.
  var clientsToggle = document.getElementById("clients-toggle");
  var clientsTrack = document.getElementById("clients-track");
  clientsToggle.addEventListener("click", function () {
    var paused = clientsTrack.classList.toggle("is-paused");
    clientsToggle.classList.toggle("is-paused", paused);
    clientsToggle.setAttribute("aria-label", paused ? "Play client logos" : "Pause client logos");
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
