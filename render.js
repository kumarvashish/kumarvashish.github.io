/*
 * Turns data.js into HTML strings. Shared by:
 *   - app.js in the browser (keeps the page in sync with data.js), and
 *   - tools/build.js in Node (bakes the same HTML into index.html so search
 *     engines and link previews see the full content without JavaScript).
 */
(function (root) {
  "use strict";

  // Strings beginning with "TODO" are placeholders: kept in data.js, hidden on the page.
  function filled(value) {
    return typeof value === "string" && value.trim() !== "" && !/^TODO/i.test(value.trim());
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function list(items, cls) {
    return '<ul' + (cls ? ' class="' + cls + '"' : '') + '>' +
      items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
  }

  function linkLabel(url) {
    if (/github\.com/i.test(url)) return "GitHub";
    if (/linkedin\.com/i.test(url)) return "LinkedIn";
    return "Link";
  }

  function experience(data) {
    return (data.experience || []).map(function (job) {
      return '<li class="timeline-item">' +
        '<p class="dates">' + esc(job.start + " – " + job.end) + "</p>" +
        "<h3>" + esc(job.role) + "</h3>" +
        '<p class="company">' + esc(job.company) + "</p>" +
        list((job.bullets || []).filter(filled), "bullets") +
        "</li>";
    }).join("\n");
  }

  function education(data) {
    return (data.education || []).map(function (e) {
      return "<li>" + esc(e.degree + ", " + e.school) + "</li>";
    }).join("\n");
  }

  function projects(data) {
    return (data.projects || []).map(function (p) {
      var details = (p.details || []).filter(filled);
      var links = (p.links || []).filter(filled);
      var meta = "";
      if (filled(p.role)) meta += "<dt>Role</dt><dd>" + esc(p.role) + "</dd>";
      if (filled(p.outcome)) meta += "<dt>Outcome</dt><dd>" + esc(p.outcome) + "</dd>";

      return '<li class="card" data-categories="' + esc((p.categories || []).join("|")) + '">' +
        (filled(p.context) ? '<p class="card-context">' + esc(p.context) + "</p>" : "") +
        "<h3>" + esc(p.title) + "</h3>" +
        '<p class="problem">' + esc(p.problem) + "</p>" +
        (details.length ? list(details, "bullets small") : "") +
        (meta ? '<dl class="meta">' + meta + "</dl>" : "") +
        '<ul class="tags" aria-label="Tech stack">' +
          (p.stack || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
        (links.length ? '<p class="card-links">' + links.map(function (u) {
          return '<a href="' + esc(u) + '" rel="noopener" target="_blank">' + esc(linkLabel(u)) +
            ' ↗<span class="sr-only"> (opens in new tab)</span></a>';
        }).join("") + "</p>" : "") +
        "</li>";
    }).join("\n");
  }

  function skills(data) {
    return (data.skills || []).map(function (g) {
      return '<div class="skill-group"><h3>' + esc(g.group) + "</h3>" + list(g.items, "tags") + "</div>";
    }).join("\n");
  }

  // schema.org structured data: tells search engines who this page is about.
  function jsonLd(data) {
    var p = data.profile || {};
    var current = (data.experience || []).filter(function (j) { return /present/i.test(j.end); })[0];
    var knowsAbout = [];
    (data.skills || []).forEach(function (g) {
      if (!/leadership/i.test(g.group)) knowsAbout = knowsAbout.concat(g.items);
    });

    var person = {
      "@type": "Person",
      "@id": p.url + "#person",
      name: p.name,
      alternateName: p.alternateNames,
      jobTitle: p.jobTitle,
      description: p.description,
      url: p.url,
      email: "mailto:" + p.email,
      image: p.image,
      sameAs: p.sameAs,
      knowsAbout: knowsAbout,
      alumniOf: (data.education || []).map(function (e) {
        return { "@type": "CollegeOrUniversity", name: e.school.split(",")[0] };
      })
    };
    if (current) {
      person.worksFor = { "@type": "Organization", name: current.company };
      person.hasOccupation = { "@type": "Occupation", name: current.role };
    }

    var graph = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ProfilePage",
          "@id": p.url + "#profilepage",
          url: p.url,
          name: p.name + " | " + p.jobTitle,
          inLanguage: "en",
          mainEntity: { "@id": p.url + "#person" }
        },
        person,
        {
          "@type": "WebSite",
          "@id": p.url + "#website",
          url: p.url,
          name: p.name,
          publisher: { "@id": p.url + "#person" }
        }
      ]
    };
    // Escape "<" so the JSON can never close the surrounding <script> tag.
    return JSON.stringify(graph, null, 2).replace(/</g, "\\u003c");
  }

  var api = { experience: experience, education: education, projects: projects, skills: skills, jsonLd: jsonLd };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SiteRender = api;
})(this);
