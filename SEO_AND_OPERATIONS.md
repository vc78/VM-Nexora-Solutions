# VM Nexora Solutions — SEO, Performance & Reliability Operations Guide

## 1. Canonical Domain & Environment Configuration
All canonical URLs, Open Graph tags, JSON-LD `@id` references, `sitemap.xml`, `sitemap-index.xml`, and `robots.txt` read from `VITE_SITE_URL` (defaulting to `https://vmnexora.in`).

Before deploying to your live custom domain on Vercel, set:
```
VITE_SITE_URL=https://your-verified-domain.com
```
Optionally, to enable Google Analytics 4 conversion tracking (`page_view`, `service_enquiry_prepared`, `consultation_slot_prepared`, `quotation_prepared`), set:
```
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```
Do not commit fabricated or placeholder tracking IDs.

---

## 2. Automatic Prerendering & Sitemap Maintenance
Running `npm run build` executes:
1. `tsc -b` — strict TypeScript verification.
2. `vite build` — route-based code-split client bundle into `dist/assets/`.
3. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` — compiles the SSR renderer.
4. `node scripts/prerender.mjs` — reads the single-source-of-truth route list in `src/data/seoRoutes.ts`, prerenders every public route into `dist/<route>/index.html` with unique metadata, canonical link, and JSON-LD schema, generates `dist/404.html` (`noindex, follow`) and `dist/500/index.html` (`noindex, nofollow`), and writes `dist/sitemap.xml`, `dist/sitemap-index.xml`, and `dist/robots.txt`.

Whenever a new service (`src/data/services.ts`), deployed project (`src/data/projects.ts`), or Knowledge Hub article (`src/data/resources.ts`) is added or updated, update its genuine `lastModified` / `isoModifiedDate` (`YYYY-MM-DD`) and rebuild—the sitemap and prerendered HTML update automatically.

---

## 3. Search Engine & Local SEO Submissions

### Google Search Console
1. Add your property in Google Search Console using **Domain verification** (recommended, via DNS `TXT` record) or URL-prefix verification.
2. Submit your sitemap index URL: `https://YOUR_PRODUCTION_DOMAIN/sitemap-index.xml` (and `https://YOUR_PRODUCTION_DOMAIN/sitemap.xml`).
3. Use **URL Inspection** on `/`, `/services`, `/services/web-development`, `/our-work`, and `/resources` to inspect live rendered HTML and canonical tags.
4. Monitor **Pages (Indexing)** and **Core Web Vitals** reports over time. (Note: submitting a sitemap aids discovery and does not guarantee indexing.)

### Bing Webmaster Tools
1. Sign in to Bing Webmaster Tools and verify site ownership (import from Google Search Console or add DNS/meta verification).
2. Submit `https://YOUR_PRODUCTION_DOMAIN/sitemap-index.xml` under **Sitemaps**.
3. Monitor crawl stats and index coverage reports.

### Google Business Profile (Hyderabad Local SEO)
- Ensure your Google Business Profile listing matches the verified identity on the website:
  - **Business Name**: VM Nexora Solutions
  - **Location**: Hyderabad, Telangana, India
  - **Primary Phone**: +91 9032306961 (consistent with website contact numbers)
  - **Website**: `https://YOUR_PRODUCTION_DOMAIN/`
  - **Categories**: Software Company / Website Designer / Educational Consultant (as applicable to your verified profile).

---

## 4. Schema Validation
After deploying to production, validate live URLs with:
- **Google Rich Results Test**: test `/`, `/services/web-development`, `/our-work/agvia`, and `/resources/complete-guide-to-rag`.
- **Schema Markup Validator** (`validator.schema.org`): verify `Organization`, `LocalBusiness`, `WebSite`, `WebPage`, `BreadcrumbList`, `Service`, `BlogPosting`, and `SoftwareApplication` graphs contain zero syntax errors.

---

## 5. Caching, Reliability & Rollback
- **Caching (`vercel.json`)**:
  - Hashed JS/CSS/WebP bundles under `/assets/*`: `public, max-age=31536000, immutable`.
  - Brand logo & favicon: `public, max-age=86400, stale-while-revalidate=604800`.
  - Sitemaps & robots.txt: `public, max-age=3600, stale-while-revalidate=86400`.
  - Duplicate `/projects` path performs a permanent **301 redirect** to `/our-work`.
- **Backend / API Posture**:
  - Enquiries, consultation booking requests, and quotations validate client-side with Zod and dispatch directly to WhatsApp (`wa.me/91...`), requiring no public API keys or database secrets in the frontend.
- **Error Handling & Uptime Monitoring**:
  - Global React `ErrorBoundary`, `/404`, and `/500` views are in place without logging personal user input.
  - Configure external uptime monitoring (e.g., Vercel Speed Insights / UptimeRobot / Better Stack) against `https://YOUR_PRODUCTION_DOMAIN/` and `https://YOUR_PRODUCTION_DOMAIN/services`.
- **Backups & Deployment Rollback**:
  - Source code, content modules, and assets are versioned in Git.
  - In Vercel Dashboard → **Deployments**, any prior verified deployment can be promoted back to Production immediately via **Instant Rollback** if an unexpected regression is observed.
