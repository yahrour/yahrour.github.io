# Portfolio

My personal portfolio site: a React app presenting who I am, the projects I've built, my skills, and how to reach me.

Live at **[yahrour.github.io](https://yahrour.github.io/)**

## About

I'm Youssef Ahrour, a backend developer studying at 1337 (42 Network). This site is where I collect the projects I've built and what I've learned from them.

## Tech stack

- **React 19** with **TypeScript**
- **Vite** for the build and dev server
- **Tailwind CSS v4** for styling
- **React Router** for routing
- **lucide-react** for icons

## Features

- Home, Projects, Skills, and Contact pages, plus a 404 route that keeps the site header.
- Light and dark themes, with the choice persisted in `localStorage` and applied before first paint to avoid a flash.
- A sticky header that stays visible while scrolling.
- Project cards ordered by impact, most linking to their source.
- Open Graph and Twitter metadata with a generated preview image, so shared links render a proper card.
- Responsive layout down to small phones.

## Getting started

Requires Node.js.

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

## Project structure

```
src/
├── components/     # Layout, navigation, project card, and shared UI
├── constants/      # Projects, skills, and social links data
├── pages/          # Home, Projects, Skills, Contact
├── index.css       # Tailwind entry and global styles
└── main.tsx        # App entry and routes
public/
└── og-image.png    # Social preview image (1200x630), served as-is
assets/
└── og-image.svg    # Editable source for the preview image
```

## Deployment

Pushes to `main` deploy automatically to GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`).

## Regenerating the social preview image

The preview image is generated from `assets/og-image.svg`:

```bash
rsvg-convert -w 1200 -h 630 assets/og-image.svg -o public/og-image.png
```
