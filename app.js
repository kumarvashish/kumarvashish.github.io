/* Keeps the page in sync with data.js and runs the project filter. No dependencies. */
(function () {
  "use strict";

  var data = window.SITE_DATA || {};
  var R = window.SiteRender;
  var CATEGORIES = ["All", "Architecture", "Data/Streaming", "AI", "Automation"];

  // index.html already contains this content (prerendered by tools/build.js).
  // Re-render from data.js so the page is current even if the build wasn't re-run.
  function fill(id, html) {
    var node = document.getElementById(id);
    if (node && node.innerHTML.trim() !== html.trim()) node.innerHTML = html;
  }
  fill("timeline", R.experience(data));
  fill("education-list", R.education(data));
  fill("project-grid", R.projects(data));
  fill("skill-groups", R.skills(data));

  /* ---------- Project filter ---------- */
  var cards = Array.prototype.slice.call(document.querySelectorAll("#project-grid .card"));
  var filters = document.getElementById("filters");
  var status = document.getElementById("filter-status");

  function applyFilter(category) {
    var shown = 0;
    cards.forEach(function (card) {
      var cats = (card.getAttribute("data-categories") || "").split("|");
      var match = category === "All" || cats.indexOf(category) !== -1;
      card.hidden = !match;
      if (match) shown++;
    });
    Array.prototype.forEach.call(filters.children, function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-category") === category));
    });
    status.textContent = "Showing " + shown + " project" + (shown === 1 ? "" : "s") +
      (category === "All" ? "" : " in " + category);
  }

  CATEGORIES.forEach(function (cat) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-btn";
    btn.textContent = cat;
    btn.setAttribute("data-category", cat);
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", function () { applyFilter(cat); });
    filters.appendChild(btn);
  });
  applyFilter("All");

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
