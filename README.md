# askverma.com

Personal portfolio of Ashish Kumar Verma, served by GitHub Pages at https://askverma.com.

Plain HTML, CSS and vanilla JavaScript: no frameworks, and GitHub Pages serves the files directly.

| File | Purpose |
|---|---|
| `index.html` | Page layout, static copy (hero, about, contact), SEO tags. Sections between `<!-- build:... -->` markers are generated. |
| `data.js` | **Content**: profile, experience, projects, skills. Edit this to add projects. |
| `render.js` | Turns `data.js` into HTML and JSON-LD structured data (used by both app.js and tools/build.js) |
| `app.js` | Keeps the page in sync with `data.js`; project filter |
| `tools/build.js` | Bakes `data.js` into `index.html` and refreshes `sitemap.xml` |
| `styles.css` | Styles, including automatic light/dark mode |
| `404.html` | Not-found page |
| `robots.txt`, `sitemap.xml` | Search engine crawling |
| `og-image.png` | Preview image for LinkedIn, Slack, WhatsApp and X |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-*.png`, `site.webmanifest` | Icons |
| `resume.pdf` | Resume linked by the Download button |
| `CNAME` | Custom domain (`askverma.com`). Do not edit. |

## After editing data.js

```sh
node tools/build.js
```

This writes your changes into `index.html` so search engines and link previews see them
(browsers show them either way), and updates the sitemap date. Commit both files.

## Adding a project

Add an object to `projects` in `data.js`:

```js
{
  title: "Project name",
  context: "Short label",
  categories: ["Architecture"],          // Architecture | Data/Streaming | AI | Automation
  problem: "One-line problem statement.",
  details: ["What you built", "How it works"],
  stack: ["Java", "Kafka"],
  role: "Your role",
  outcome: "Result",
  links: ["https://github.com/..."]
}
```

Any value starting with `TODO` is hidden on the page until you replace it.

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.
