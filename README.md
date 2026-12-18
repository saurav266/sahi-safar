# Sahi Safar: Vite + React

Premium car rental website for **sahisafar.in**. React 18, React Router 6 and Vite 5, with every page **pre-rendered to static HTML** for SEO.

## Run it
```bash
npm install
npm run dev        # development at http://localhost:5173
npm run build      # production build + pre-rendering into dist/
npm run preview    # test the production build locally
```
Upload the contents of `dist/` to your host (Netlify, Cloudflare Pages, Vercel, cPanel, any static host). `dist/404.html` is the not-found page.

## Where things are
| Path | What it is |
|---|---|
| `src/config.js` | **Phone, email, domain, per-km rates, driver allowance, night halt, minimum km.** Edit here. |
| `src/data.js` | Cars, destinations, features, FAQs, terms, tips |
| `src/seo.js` | Title, description, JSON-LD for every page. Also builds the `<head>` at pre-render time |
| `src/pages/` | Home, Cars, Places (destinations), Pricing, About, Book, NotFound |
| `src/components/` | Header, Footer, Hero, Showroom, Layout (page transition, cursor, reveal), UI helpers |
| `src/styles.css` | All styling (navy and gold theme, light and dark mode, animations) |
| `public/` | Images (WebP), favicons, `robots.txt`, `sitemap.xml`, `site.webmanifest` |
| `scripts/prerender.mjs` | Renders each route to `dist/<route>/index.html` after the build |

## Add a new page
1. Create `src/pages/MyPage.jsx` and add a `<Route>` in `src/App.jsx`.
2. Add its title, description and schema to `META` in `src/seo.js`.
3. Add the URL to `routes` in `scripts/prerender.mjs` and to `public/sitemap.xml`.
4. Link to it with `<TLink to="/my-page/">` (keeps the curtain transition and real `<a href>` for Google).

## Notes
- WhatsApp booking uses the number in `src/config.js`. The booking form and fare estimator pass their data through the URL (`/book/?car=2&dest=Hundru%20Falls&est=5400`).
- The rates are sample values. Replace them before launch.
- The address is not in the schema yet. Add it to `biz` in `src/seo.js` once you have it.
- See the separate SEO pack README for the Search Console and Google Business Profile checklist.
