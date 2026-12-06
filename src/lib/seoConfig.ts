const nodeProcessEnv = (
  globalThis as { process?: { env?: Record<string, string | undefined> } }
).process?.env;

const envSiteUrl =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) ||
  nodeProcessEnv?.VITE_SITE_URL ||
  'https://vmnexora.in';

export const SITE_URL = String(envSiteUrl).replace(/\/+$/, '');
export const DEFAULT_OG_IMAGE = `${SITE_URL}/Logo.png`;

export const COMPANY_SEO_IDENTITY = {
  name: 'VM Nexora Solutions',
  alternateName: 'VM Nexora',
  description:
    'A technology solutions company in Hyderabad delivering web & e-commerce development, mobile apps, AI chatbots & RAG systems, digital marketing, custom software, and final-year academic project engineering.',
  locationLocality: 'Hyderabad',
  locationRegion: 'Telangana',
  locationCountry: 'IN',
  areaServed: ['Hyderabad', 'Telangana', 'India'],
  contacts: [
    { name: 'Venkat', telephone: '+91-9032306961' },
    { name: 'Manoj', telephone: '+91-6305520976' },
    { name: 'Sai', telephone: '+91-9573353019' },
    { name: 'Manoj Bandreddy', telephone: '+91-7075834783' },
  ],
} as const;

export function buildCanonicalUrl(path: string): string {
  if (!path || path === '/') return `${SITE_URL}/`;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean.replace(/\/+$/, '')}`;
}
