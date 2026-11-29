# askverma.com

Personal portfolio of Ashish Kumar Verma, served by GitHub Pages at https://askverma.com.

Plain HTML, CSS and vanilla JavaScript: no build step, no frameworks.

| File | Purpose |
|---|---|
| `index.html` | Page layout and static copy (hero, about, contact) |
| `data.js` | **Content**: experience, projects, skills. Edit this to add projects. |
| `app.js` | Renders `data.js` into the page; project filter |
| `styles.css` | Styles, including automatic light/dark mode |
| `404.html` | Not-found page |
| `favicon.svg` | "AV" icon |
| `resume.pdf` | Resume linked by the Download button |
| `CNAME` | Custom domain (`askverma.com`). Do not edit. |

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
