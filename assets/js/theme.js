(function () {
  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "light";
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }

  // Highlight active section nav link while scrolling on the homepage
  var sections = Array.prototype.slice.call(document.querySelectorAll("section[id='blog'], section[id='news'], section[id='research']"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav .nav-link"));

  if (sections.length > 0 && "IntersectionObserver" in window) {
    var setActive = function (id) {
      navLinks.forEach(function (link) {
        var href = link.getAttribute("href") || "";
        link.classList.toggle("is-active", id !== null && href.endsWith("#" + id));
      });
    };

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });

    window.addEventListener(
      "scroll",
      function () {
        if (window.scrollY < 160) {
          setActive(null);
        }
      },
      { passive: true }
    );
  }
  // Open all external links in a new tab while keeping internal links in the same tab
  var links = document.querySelectorAll("a[href]");
  for (var i = 0; i < links.length; i++) {
    var link = links[i];
    if (
      (link.protocol === "http:" || link.protocol === "https:") &&
      link.hostname &&
      link.hostname !== window.location.hostname
    ) {
      link.setAttribute("target", "_blank");
      var rel = (link.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
      if (rel.indexOf("noopener") === -1) rel.push("noopener");
      if (rel.indexOf("noreferrer") === -1) rel.push("noreferrer");
      link.setAttribute("rel", rel.join(" "));
    }
  }
})();
