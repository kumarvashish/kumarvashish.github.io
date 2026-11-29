/* Renders content from data.js into the page. No dependencies. */
(function () {
  "use strict";

  var data = window.SITE_DATA || {};
  var CATEGORIES = ["All", "Architecture", "Data/Streaming", "AI", "Automation"];

  // Strings beginning with "TODO" are placeholders: keep them in data.js, hide them on the page.
  function filled(value) {
    return typeof value === "string" && value.trim() !== "" && !/^TODO/i.test(value.trim());
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (key === "text") node.textContent = attrs[key];
        else node.setAttribute(key, attrs[key]);
      });
    }
    (children || []).forEach(function (child) {
      if (child) node.appendChild(child);
    });
    return node;
  }

  function linkLabel(url) {
    if (/github\.com/i.test(url)) return "GitHub";
    if (/linkedin\.com/i.test(url)) return "LinkedIn";
    return "Link";
  }

  /* ---------- Experience ---------- */
  var timeline = document.getElementById("timeline");
  (data.experience || []).forEach(function (job) {
    var bullets = el("ul", { class: "bullets" },
      (job.bullets || []).filter(filled).map(function (b) { return el("li", { text: b }); }));
    timeline.appendChild(el("li", { class: "timeline-item" }, [
      el("p", { class: "dates", text: job.start + " – " + job.end }),
      el("h3", { text: job.role }),
      el("p", { class: "company", text: job.company }),
      bullets
    ]));
  });

  var eduList = document.getElementById("education-list");
  (data.education || []).forEach(function (e) {
    eduList.appendChild(el("li", { text: e.degree + ", " + e.school }));
  });

  /* ---------- Projects ---------- */
  var grid = document.getElementById("project-grid");
  var cards = [];

  (data.projects || []).forEach(function (p) {
    var meta = el("dl", { class: "meta" });
    if (filled(p.role)) {
      meta.appendChild(el("dt", { text: "Role" }));
      meta.appendChild(el("dd", { text: p.role }));
    }
    if (filled(p.outcome)) {
      meta.appendChild(el("dt", { text: "Outcome" }));
      meta.appendChild(el("dd", { text: p.outcome }));
    }

    var details = (p.details || []).filter(filled);
    var links = (p.links || []).filter(filled);

    var card = el("li", { class: "card" }, [
      filled(p.context) ? el("p", { class: "card-context", text: p.context }) : null,
      el("h3", { text: p.title }),
      el("p", { class: "problem", text: p.problem }),
      details.length ? el("ul", { class: "bullets small" },
        details.map(function (d) { return el("li", { text: d }); })) : null,
      meta.childNodes.length ? meta : null,
      el("ul", { class: "tags", "aria-label": "Tech stack" },
        (p.stack || []).map(function (t) { return el("li", { text: t }); })),
      links.length ? el("p", { class: "card-links" }, links.map(function (url) {
        return el("a", { href: url, rel: "noopener", target: "_blank", text: linkLabel(url) + " ↗" });
      })) : null
    ]);
    card.dataset.categories = (p.categories || []).join("|");
    cards.push(card);
    grid.appendChild(card);
  });

  var filters = document.getElementById("filters");
  var status = document.getElementById("filter-status");

  function applyFilter(category) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = category === "All" || card.dataset.categories.split("|").indexOf(category) !== -1;
      card.hidden = !match;
      if (match) shown++;
    });
    Array.prototype.forEach.call(filters.children, function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.category === category));
    });
    status.textContent = "Showing " + shown + " project" + (shown === 1 ? "" : "s") +
      (category === "All" ? "" : " in " + category);
  }

  CATEGORIES.forEach(function (cat) {
    var btn = el("button", { type: "button", class: "chip-btn", "aria-pressed": "false", text: cat });
    btn.dataset.category = cat;
    btn.addEventListener("click", function () { applyFilter(cat); });
    filters.appendChild(btn);
  });
  applyFilter("All");

  /* ---------- Skills ---------- */
  var skillGroups = document.getElementById("skill-groups");
  (data.skills || []).forEach(function (g) {
    skillGroups.appendChild(el("div", { class: "skill-group" }, [
      el("h3", { text: g.group }),
      el("ul", { class: "tags" }, g.items.map(function (s) { return el("li", { text: s }); }))
    ]));
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
