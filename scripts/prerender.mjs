import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_ENTRY = path.join(ROOT_DIR, 'dist-ssr', 'entry-server.js');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHeadTags({
  title,
  description,
  canonicalUrl,
  ogType = 'website',
  ogImage,
  robots = 'index, follow',
  jsonLd,
}) {
  const lines = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="robots" content="${escapeHtml(robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
  ];

  if (jsonLd) {
    lines.push(
      `<script id="vm-nexora-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
    );
  }

  return lines.join('\n    ');
}

function generateSitemapXml(routes, buildCanonicalUrl) {
  const seen = new Set();
  const urlBlocks = [];

  for (const route of routes) {
    const loc = buildCanonicalUrl(route.path);
    if (seen.has(loc)) {
      throw new Error(`Duplicate canonical URL detected in sitemap: ${loc}`);
    }
    if (/\/(admin|portal|login|404|500|api)\b/i.test(route.path)) {
      throw new Error(`Disallowed private/error route in sitemap: ${route.path}`);
    }
    seen.add(loc);

    urlBlocks.push(
      [
        '  <url>',
        `    <loc>${escapeHtml(loc)}</loc>`,
        `    <lastmod>${route.lastmod}</lastmod>`,
        `    <changefreq>${route.changefreq}</changefreq>`,
        `    <priority>${route.priority}</priority>`,
        '  </url>',
      ].join('\n')
    );
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlBlocks,
    '</urlset>',
    '',
  ].join('\n');
}

function generateSitemapIndexXml(siteUrl, lastmod) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <sitemap>',
    `    <loc>${escapeHtml(`${siteUrl}/sitemap.xml`)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    '  </sitemap>',
    '</sitemapindex>',
    '',
  ].join('\n');
}

function generateRobotsTxt(siteUrl) {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${siteUrl}/sitemap-index.xml`,
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n');
}

async function main() {
  const mod = await import(pathToFileURL(SSR_ENTRY).href);
  const {
    render,
    ALL_INDEXABLE_SEO_ROUTES,
    DEFAULT_OG_IMAGE,
    SITE_URL,
    buildCanonicalUrl,
  } = mod;

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf-8');

  // 1. Prerender every indexable public route
  for (const route of ALL_INDEXABLE_SEO_ROUTES) {
    const appHtml = render(route.path);
    const headTags = buildHeadTags({
      title: route.title,
      description: route.description,
      canonicalUrl: buildCanonicalUrl(route.path),
      ogType: route.ogType ?? 'website',
      ogImage: DEFAULT_OG_IMAGE,
      robots: 'index, follow',
      jsonLd: route.jsonLd,
    });

    const finalHtml = template
      .replace('<!--app-head-->', headTags)
      .replace('<!--app-html-->', appHtml);

    const outPath =
      route.path === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.path.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalHtml, 'utf-8');
  }

  // 2. Prerender non-indexed routes (404.html, 500, and /portal preview)
  const nonIndexedRoutes = [
    {
      path: '/404',
      outFile: path.join(DIST_DIR, '404.html'),
      title: 'Page Not Found (404) | VM Nexora Solutions',
      description: 'The requested page could not be found on VM Nexora Solutions.',
      robots: 'noindex, follow',
    },
    {
      path: '/500',
      outFile: path.join(DIST_DIR, '500', 'index.html'),
      title: 'Temporary Service Error (500) | VM Nexora Solutions',
      description: 'An unexpected error occurred on VM Nexora Solutions.',
      robots: 'noindex, nofollow',
    },
    {
      path: '/portal',
      outFile: path.join(DIST_DIR, 'portal', 'index.html'),
      title: 'Client Delivery Portal Preview | VM Nexora Solutions',
      description: 'Interactive client delivery workspace preview.',
      robots: 'noindex, nofollow',
    },
  ];

  for (const err of nonIndexedRoutes) {
    const appHtml = render(err.path);
    const headTags = buildHeadTags({
      title: err.title,
      description: err.description,
      canonicalUrl: buildCanonicalUrl(err.path),
      ogImage: DEFAULT_OG_IMAGE,
      robots: err.robots,
    });
    const html = template
      .replace('<!--app-head-->', headTags)
      .replace('<!--app-html-->', appHtml);
    fs.mkdirSync(path.dirname(err.outFile), { recursive: true });
    fs.writeFileSync(err.outFile, html, 'utf-8');
  }

  // 3. Dynamically generate sitemap.xml, sitemap-index.xml & robots.txt
  const latestMod = ALL_INDEXABLE_SEO_ROUTES.reduce(
    (max, r) => (r.lastmod > max ? r.lastmod : max),
    '2026-12-06'
  );
  const sitemapXml = generateSitemapXml(ALL_INDEXABLE_SEO_ROUTES, buildCanonicalUrl);
  const sitemapIndexXml = generateSitemapIndexXml(SITE_URL, latestMod);
  const robotsTxt = generateRobotsTxt(SITE_URL);

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-index.xml'), sitemapIndexXml, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');

  // 4. Clean temporary SSR bundle directory
  fs.rmSync(path.join(ROOT_DIR, 'dist-ssr'), { recursive: true, force: true });

  console.log(
    `Prerendered ${ALL_INDEXABLE_SEO_ROUTES.length} public routes + 404/500 pages, and generated sitemap.xml, sitemap-index.xml, and robots.txt for ${SITE_URL}.`
  );
}

main().catch((err) => {
  console.error('[Prerender Error]', err);
  process.exit(1);
});
