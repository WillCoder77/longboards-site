# Longboards Wraps & Bowls (Astro redesign)

Static Astro site: Home, Menu, Locations, Catering, About, Careers, Contact, Shop, Accessibility, 404.
All content is in typed data files in `src/data/` (`menu.ts`, `locations.ts`, `catering.ts`, `site.ts`).

## Run

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs ./dist
npm run preview
```

## Deploy on Vercel

Import the repo in Vercel (framework preset: Astro, build `npm run build`, output `dist`). Set `SITE_URL`
(e.g. `https://longboardswrapsandbowls.com`) for canonical URLs, sitemap and robots.txt; it defaults to that domain.

## Contact and Careers forms

Set `PUBLIC_FORM_ENDPOINT` (build-time env var, see `.env.example`) to a form service URL (Formspree, Basin, etc.).
The forms POST there. If unset, the pages show a tap-to-call list of every store instead.

## Editing

- Menu items/photos: `src/data/menu.ts` and `src/assets/menu/`.
- Hours, phones, ordering links: `src/data/locations.ts`. Map links are generated from each address.
