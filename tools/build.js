#!/usr/bin/env node
/*
 * Prerenders data.js into index.html and refreshes sitemap.xml.
 *
 * Run after editing data.js:   node tools/build.js
 *
 * The site still works without running this (app.js renders data.js in the
 * browser), but search engines and link previews read the baked-in HTML.
 * No dependencies; GitHub Pages serves the output directly.
 */
"use strict";

const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const data = require(path.join(root, "data.js"));
const R = require(path.join(root, "render.js"));

const indexPath = path.join(root, "index.html");
let html = fs.readFileSync(indexPath, "utf8");

function inject(name, content) {
  const re = new RegExp("(<!-- build:" + name + " -->)[\\s\\S]*?(<!-- /build:" + name + " -->)");
  if (!re.test(html)) throw new Error("Marker build:" + name + " not found in index.html");
  html = html.replace(re, (_, open, close) => open + "\n" + content + "\n" + close);
}

inject("jsonld", '<script type="application/ld+json">\n' + R.jsonLd(data) + "\n</script>");
inject("experience", R.experience(data));
inject("education", R.education(data));
inject("projects", R.projects(data));
inject("skills", R.skills(data));

fs.writeFileSync(indexPath, html);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${data.profile.url}</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`;
fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap);

console.log("Updated index.html and sitemap.xml (lastmod " + today + ")");
