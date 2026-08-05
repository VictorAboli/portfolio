# Victor A. Boli — Portfolio

A React + Vite portfolio site: SQL project case studies, a Tableau dashboard
spotlight, certifications, and contact info.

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
index.html
public/
  hero-bg.svg      ← abstract background graphic used behind the hero
  favicon.svg
src/
  main.jsx         ← React entry point
  App.jsx          ← the whole site (all sections)
  index.css        ← all styling
```

## Connecting your live Tableau dashboard

Your uploaded workbook (`Online_retail_sales.twb`) is a Tableau *source
file* — it only becomes a live, embeddable dashboard once it's published
somewhere Tableau can serve it from (Tableau Public, since this is a
portfolio site). Here's how:

1. Open the workbook in **Tableau Desktop** or **Tableau Public Desktop**
   (free): https://public.tableau.com/app/discover
2. If it isn't a proper dashboard yet, combine your 4 sheets onto a
   **Dashboard** (Dashboard → New Dashboard), and arrange the views.
3. Click **File → Save to Tableau Public As…** and sign in / create a free
   Tableau Public account.
4. Once published, open your profile on Tableau Public, open the viz, and
   click **Share** to get the embed link — it looks like:
   `https://public.tableau.com/views/YourWorkbook/YourDashboard`
5. Open `src/App.jsx`, find this line near the top:
   ```js
   const TABLEAU_PUBLIC_EMBED_URL = "";
   ```
   and paste your URL in, adding the embed query params:
   ```js
   const TABLEAU_PUBLIC_EMBED_URL =
     "https://public.tableau.com/views/YourWorkbook/YourDashboard?:embed=y&:showVizHome=no";
   ```
6. Save and reload — the Dashboard section will now show your live,
   interactive Tableau viz instead of the placeholder.

## Things to double-check before publishing

- **Netflix & Pizza Sales GitHub links** — I used best-guess repo URLs
  (`Netflix-SQL-Analysis`, `Pizza-Sales-SQL-Analysis`) since exact links
  weren't provided for those two. Confirm they match your actual repos in
  `src/App.jsx` under `sqlProjects`.
- **Certification links** — currently set to `#`; add your Forage
  verification links if you'd like them clickable.
- **Resume** — there's no résumé button by request; contact is via the
  "Get in touch" button and email/LinkedIn/GitHub in the footer.
