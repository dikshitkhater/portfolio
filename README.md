# Dikshit Khater — Developer Portfolio (`dikshitkhater.github.io`)

Dark-mode developer portfolio with an interactive 3D SQLite architecture visualization showcasing all 5 open-source pull requests (`F1-0098` through `F5-0098`) on **`nst-org/exercism-sqlite`**, plus a dedicated print-ready / PDF-exportable resume (`resume.html`).

## Files

- `index.html` — Main dark-mode portfolio website with interactive 3D canvas, PR showcase cards, filter tabs, native `<dialog>` inspector, and Resume/PDF links in the navbar and hero.
- `styles.css` — Responsive dark-mode design system and animation styles.
- `app.js` — Zero-dependency interactive 3D Canvas engine + PR dataset + inspector modal + hover/node sync.
- `resume.html` — Clean, ATS-friendly, single-page printable/PDF-exportable resume (`Print / Save as PDF` button + Light/Dark screen preview toggle).
- `resume.css` — Resume sheet layout and surgical `@media print` rules for clean A4/Letter PDF export.
- `.nojekyll` — Disables Jekyll processing on GitHub Pages for direct static serving.

## Deploy to GitHub Pages (`https://dikshitkhater.github.io`)

1. Create a public GitHub repository named `dikshitkhater.github.io`.
2. Push these static files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Launch dark-mode 3D portfolio and printable resume"
   git branch -M main
   git remote add origin https://github.com/dikshitkhater/dikshitkhater.github.io.git
   git push -u origin main
   ```
3. In GitHub **Settings → Pages**, verify source is set to `Deploy from a branch` (`main` / `/ (root)`). Your site will be live at `https://dikshitkhater.github.io` and your resume at `https://dikshitkhater.github.io/resume.html`.
