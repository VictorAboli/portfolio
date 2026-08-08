# Victor A. Boli — Portfolio

A React + Vite portfolio site: a data-driven "Portfolio Analytics" hero,
4 SQL project case studies, 3 certifications (with viewable certificate
images), a full skills breakdown, and contact info.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
```

This outputs a static `dist/` folder you can deploy to Netlify, Vercel,
GitHub Pages, or any static host.

## Project structure

```
package.json
vite.config.js
index.html            ← GA4 tracking snippet lives here
src/
  main.jsx            ← React entry point
  App.jsx             ← the whole site (all sections)
  index.css           ← all styling
  analytics.js         ← trackEvent() helper used for click tracking
public/
  hero-bg.svg          ← background graphic behind the hero
  favicon.svg
  certificates/        ← your 3 certificate images (PNG)
```

## Tracking visits and clicks (who visited, who clicked what)

A static site has no server of its own, so "how many people visited"
and "who clicked which project" can only be answered by a real
analytics service — client-side counters that just live in the
browser reset every time someone reloads the page, so they can't
actually tell you this.

This build wires in **Google Analytics 4 (GA4)**, which is free:

1. Create a property at https://analytics.google.com and grab your
   **Measurement ID** (`G-XXXXXXXXXX`).
2. Open `index.html` and replace both placeholder `G-XXXXXXXXXX`
   values with your real ID.
3. Deploy the site. From then on:
   - **Reports → Realtime** shows who's on the site right now.
   - **Reports → Engagement → Events** shows total visits (`page_view`),
     plus custom events already wired up in `src/App.jsx`:
     - `project_click` — fired when someone opens a project's GitHub
       repo, with which project as a parameter
     - `certificate_view` — fired when someone opens a certificate image
     - `social_click` — fired on GitHub/LinkedIn clicks, with which one
       and where on the page
   - Click into any event and add the `project` (or `certificate`,
     `platform`) parameter as a report dimension to see a breakdown
     per project/certificate/link.

If you'd rather not use Google, **Plausible** and **Simple Analytics**
are privacy-focused paid alternatives with a similar drop-in script —
swap the script tag in `index.html` and the `trackEvent` calls for
their event-tracking API.

## Things to double-check before publishing

- **Netflix & Pizza Sales GitHub links** are now set to the URLs you
  confirmed (`SQL_Netflix_project-`, `SQL_Pizza_sales`) — spot-check
  them once more after you push, since GitHub 404s if a repo is private
  or the name doesn't match exactly.
- **Certificate images** — `public/certificates/*.png` were generated
  from the PDFs you uploaded. If you re-issue or add certificates,
  drop the new image in that folder and add an entry to the
  `certifications` array in `src/App.jsx`.
- **GA4 measurement ID** — tracking won't record anything until you
  swap in your real ID (see above).
