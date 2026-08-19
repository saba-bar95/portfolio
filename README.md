# Portfolio

Personal portfolio for **Saba Barbakadze** — web developer. Production statistical portals at Geostat, plus fullstack work such as Stockline.

**Live site:** [sbarbakadze.dev](https://sbarbakadze.dev/)

## Structure

```
index.html                     — page markup (sections & about copy)
data.js                        — projects and skills data
main.js                        — rendering, scroll, animations, interactions
styles.css                     — layout and visual styles
images/                        — project screenshot thumbnails
favicon.svg                    — site icon
cv.html                        — one-page CV (source)
scripts/generate-cv-pdf.mjs    — prints cv.html to PDF
```

The generated CV (`SabaBarbakadze.pdf`) is local only — not in this repo.

## Highlights

- Core work on the public grid: [Stockline](https://github.com/saba-bar95/stockline) and selected Geostat portals (environment, interactive GIS, demographics, disability, energy)
- Early Odin Project / learning apps stay in `data.js` with `hidden: true`; they are public on GitHub, not on the grid
- Bilingual EN/KA dashboards, charts, maps, and accessible UI patterns
- Single-page site with scroll-snap sections, about/skills toggle, and a layout that holds from phone to desktop

## Tech stack

- HTML, CSS, JavaScript (no framework on the portfolio itself)
- Google Fonts (Syne, DM Sans)
- Vercel hosting and Analytics

## Project assets

Add a new entry to `PROJECTS` in `data.js`, place its screenshot in `images/`, and reload — cards render automatically. Set `hidden: true` to keep a project in data without showing it on the grid.

## CV (PDF)

Source: `cv.html`. Generate a local PDF (gitignored):

```bash
npm install puppeteer@23.11.1 --no-save
node scripts/generate-cv-pdf.mjs
```

Output: `SabaBarbakadze.pdf` in this folder. Pass a path as the first argument to write somewhere else.

## Contact

- Email: [s.barbakadze95@gmail.com](mailto:s.barbakadze95@gmail.com)
- GitHub: [@saba-bar95](https://github.com/saba-bar95)
