# Vero. — Jekyll Lorem Ipsum Website

Editorial Jekyll website using pure **Lorem Ipsum** copy and local high-resolution stock-style photography (`assets/images/`).

## Structure

- `_config.yml` — Site metadata, collections & GitHub Pages plugins
- `_data/` — Navigation, metrics, services, timeline & gallery items
- `_layouts/` & `_includes/` — Editorial templates, Light/Dark mode & Lightbox
- `_projects/` — Portfolio entries (`/ipsum/`)
- `_posts/` — Journal articles (`/dolor/`)
- `assets/images/` — 9 local editorial photographs + SVG favicon
- `assets/css/style.css` — Responsive design system (warm alabaster & botanical slate-green)
- `assets/js/main.js` — Theme toggle, mobile menu, category/search filters, Lightbox & demo form

## Pages

- `/` — Home
- `/lorem/` — About / Timeline
- `/ipsum/` — Portfolio (filterable)
- `/dolor/` — Blog / Journal (searchable & filterable)
- `/sit/` — Photo Gallery (filterable, keyboard-accessible Lightbox)
- `/amet/` — Contact (demo form)
- `/impressum/`, `/datenschutz/`, `/404.html`

## Deployment

Pushing to `main` triggers [`.github/workflows/jekyll-gh-pages.yml`](.github/workflows/jekyll-gh-pages.yml), which builds with Jekyll and deploys `_site/` via `lftp` (FTPS).
