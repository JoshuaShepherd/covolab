(function () {
  var SECTIONS = [
    {
      title: "Marketing",
      links: [
        { href: "/", label: "CovoLab — Home" },
        { href: "/co-vocational.html", label: "CoVocational story" },
        { href: "/landing-aventine.html", label: "Aventine variant landing" },
      ],
    },
    {
      title: "Learn",
      links: [
        { href: "/how-it-works.html", label: "How it works" },
        { href: "/learning-path.html", label: "Learning path" },
        { href: "/module-1-foundations.html", label: "Module 1 — Foundations" },
        { href: "/lesson.html", label: "Lesson experience" },
        { href: "/faq.html", label: "FAQ" },
      ],
    },
    {
      title: "Tools & planning",
      links: [
        { href: "/tools.html", label: "Educational tools" },
        { href: "/rhythm-planner.html", label: "Rhythm planner" },
        { href: "/ai-hub.html", label: "AI hub" },
        { href: "/team-map.html", label: "Team map (APEST)" },
      ],
    },
    {
      title: "Resources & community",
      links: [
        { href: "/resources.html", label: "Resources" },
        { href: "/library.html", label: "Resource library" },
        { href: "/community.html", label: "Community hub" },
      ],
    },
    {
      title: "Account & access",
      links: [
        { href: "/dashboard.html", label: "Dashboard" },
        { href: "/account-settings.html", label: "Account settings" },
        { href: "/access.html", label: "Access gate" },
        { href: "/assessment.html", label: "Assessment wizard" },
      ],
    },
  ];

  function normalizePath() {
    var p = window.location.pathname || "/";
    if (p.endsWith("/") && p.length > 1) p = p.slice(0, -1);
    if (p === "/" || p === "") return "/";
    return p;
  }

  function isCurrent(href) {
    var cur = normalizePath();
    if (href === "/") return cur === "/" || cur === "/index.html";
    return cur === href || cur.endsWith(href.replace(/^\//, ""));
  }

  function build() {
    var root = document.createElement("div");
    root.id = "covolab-site-nav-root";

    var toggle = document.createElement("button");
    toggle.id = "covolab-site-nav-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-haspopup", "dialog");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "covolab-site-nav-panel");
    toggle.innerHTML =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg> Site map';

    var panel = document.createElement("div");
    panel.id = "covolab-site-nav-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-labelledby", "covolab-site-nav-title");
    panel.setAttribute("aria-hidden", "true");

    var wrap = document.createElement("div");
    wrap.id = "covolab-site-nav-dialog-wrap";

    var closeBtn = document.createElement("button");
    closeBtn.id = "covolab-site-nav-close";
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close site map");
    closeBtn.innerHTML = "\u00d7";

    var dialog = document.createElement("div");
    dialog.id = "covolab-site-nav-dialog";

    var h2 = document.createElement("h2");
    h2.id = "covolab-site-nav-title";
    h2.textContent = "CovoLab pages";

    var sub = document.createElement("p");
    sub.textContent =
      "All static screens from the design export, grouped for browsing.";

    dialog.appendChild(h2);
    dialog.appendChild(sub);

    SECTIONS.forEach(function (sec) {
      var block = document.createElement("div");
      block.className = "covolab-nav-section";
      var h3 = document.createElement("h3");
      h3.textContent = sec.title;
      var list = document.createElement("div");
      list.className = "covolab-nav-links";
      sec.links.forEach(function (item) {
        var a = document.createElement("a");
        a.href = item.href;
        a.textContent = item.label;
        if (isCurrent(item.href)) a.setAttribute("aria-current", "page");
        list.appendChild(a);
      });
      block.appendChild(h3);
      block.appendChild(list);
      dialog.appendChild(block);
    });

    wrap.appendChild(closeBtn);
    wrap.appendChild(dialog);
    panel.appendChild(wrap);
    root.appendChild(toggle);
    root.appendChild(panel);
    document.body.appendChild(root);

    function openNav() {
      panel.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      closeBtn.focus();
    }

    function closeNav() {
      panel.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }

    toggle.addEventListener("click", function () {
      if (panel.getAttribute("aria-hidden") === "false") closeNav();
      else openNav();
    });
    closeBtn.addEventListener("click", closeNav);
    panel.addEventListener("click", function (e) {
      if (e.target === panel) closeNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.getAttribute("aria-hidden") === "false") {
        e.preventDefault();
        closeNav();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
