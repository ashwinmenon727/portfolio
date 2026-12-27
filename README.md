# Ashwin Menon — Developer Portfolio

Personal portfolio built with React 19, Vite and Framer Motion, deployed to GitHub Pages.

Live site: https://ashwinmenon727.github.io/portfolio/

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173/portfolio/
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages.

## Editing content

- Profile, contact links, stats, skills, services, experience: `src/data/developer.js`
- Projects (add a `demo` URL to show the "Live Demo" button): `src/data/projects.js`
- Resume PDF: `public/Ashwin_Menon_ATS_Optimized_Resume.pdf`
