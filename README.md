# Portfolio

Personal portfolio for **Saba Barbakadze** — web developer in Tbilisi. Production Geostat portals and fullstack products such as COSTI, BiteRate, and Linden.

**Live site:** [sbarbakadze.dev](https://sbarbakadze.dev/)

## Structure

```
index.html                     - page markup (sections & about copy)
data.js                        - project cards data
main.js                        - rendering, scroll, animations, interactions
styles.css                     - layout and visual styles
images/                        - project screenshots (WebP for core work)
favicon.svg                    - site icon
cv.html                        - one-page CV (source)
scripts/generate-cv-pdf.mjs    - prints cv.html to PDF
```

The generated CV (`SabaBarbakadze.pdf`) is local only - not in this repo.

## Highlights

- Core work on the public grid: [COSTI](https://github.com/saba-bar95/costi), [BiteRate](https://github.com/saba-bar95/BiteRate), [Linden](https://github.com/saba-bar95/Linden), and selected Geostat portals (environment, interactive GIS, demographics, disability, energy)
- Practice / learning apps live in `data.js` with `learning: true` and show under the work toggle; set `hidden: true` to keep a project in data without showing it at all
- Bilingual English / Georgian dashboards, charts, maps
- Single-page site with scroll-snap sections, about/skills toggle, and responsive type

## Tech stack

- HTML, CSS, JavaScript (no framework on the portfolio itself)
- Google Fonts (Fraunces, Schibsted Grotesk, Plus Jakarta Sans, IBM Plex Mono)
- Vercel hosting and Analytics

## Project assets

Add a new entry to `PROJECTS` in `data.js`, place its screenshot in `images/`, and reload - cards render automatically.

- Featured (core work): no `learning` / no `hidden`
- Practice toggle: `learning: true`
- Fully omitted from the UI: `hidden: true`

## CV (PDF)

Source: `cv.html`. Generate a local PDF (gitignored):

```bash
npm install puppeteer@23.11.1 --no-save
npm run cv
```

Output: `SabaBarbakadze.pdf` in this folder. Pass a path as the first argument to write somewhere else.

## Contact

- Email: [s.barbakadze95@gmail.com](mailto:s.barbakadze95@gmail.com)
- GitHub: [@saba-bar95](https://github.com/saba-bar95)
