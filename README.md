# Portfolio

Personal portfolio for **Saba Barbakadze** — frontend developer focused on data-rich React applications and production statistical portals.

**Live site:** [sbarbakadze.dev](https://sbarbakadze.dev/)

## Structure

```
index.html    — page markup (sections & about copy)
data.js       — projects and skills data
main.js       — rendering, scroll, animations, interactions
styles.css    — layout and visual styles
images/       — project screenshot thumbnails
```

## Highlights

- Production portals for Geostat (environment, disability, demographics, energy, census, and more)
- Bilingual dashboards, charts, maps, and accessible UI patterns
- Single-page portfolio with scroll-snap sections, particle background, and responsive layout

## Tech stack

- HTML, CSS, JavaScript (no framework on the portfolio itself)
- Google Fonts (Syne, DM Sans)
- Vercel hosting and Analytics

## Project assets

Add a new entry to `PROJECTS` in `data.js`, place its screenshot in `images/`, and reload — cards render automatically.

## CV (PDF)

Source: `cv.html` — edit content there, then regenerate the PDF:

```bash
npm install puppeteer@23.11.1 --no-save
node scripts/generate-cv-pdf.mjs
```

Output: `../SabaBarbakadze.pdf` on your Desktop.

## Contact

- Email: [s.barbakadze95@gmail.com](mailto:s.barbakadze95@gmail.com)
- GitHub: [@saba-bar95](https://github.com/saba-bar95)
