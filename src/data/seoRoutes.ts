import { SERVICE_LANDING_PAGES } from './services';
import { REAL_PORTFOLIO_PROJECTS } from './projects';
import { RESOURCE_ARTICLES } from './resources';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildServiceSchema,
  buildSoftwareApplicationSchema,
  buildWebPageSchema,
  buildWebSiteSchema,
  composeSchemaGraph,
  type BreadcrumbCrumb,
} from '../lib/schema';

export interface SeoRouteRecord {
  path: string;
  title: string;
  description: string;
  lastmod: string;
  priority: string;
  changefreq: 'weekly' | 'monthly';
  ogType?: 'website' | 'article';
  breadcrumbs: BreadcrumbCrumb[];
  jsonLd: Record<string, unknown>;
}

const CORE_ROUTES: SeoRouteRecord[] = [
  {
    path: '/',
    title: 'VM Nexora Solutions | IT Services & Digital Solutions Hyderabad',
    description:
      'VM Nexora Solutions in Hyderabad delivers custom web & e-commerce development, mobile apps, AI chatbots & RAG systems, digital marketing, custom software, and final-year academic projects.',
    lastmod: '2026-12-06',
    priority: '1.0',
    changefreq: 'weekly',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    jsonLd: composeSchemaGraph([
      buildOrganizationSchema(),
      buildLocalBusinessSchema(),
      buildWebSiteSchema(),
      buildWebPageSchema({
        path: '/',
        title: 'VM Nexora Solutions | IT Services & Digital Solutions Hyderabad',
        description:
          'VM Nexora Solutions in Hyderabad delivers custom web & e-commerce development, mobile apps, AI chatbots & RAG systems, digital marketing, custom software, and final-year academic projects.',
        dateModified: '2026-12-06',
      }),
    ]),
  },
  {
    path: '/services',
    title: 'IT Services in Hyderabad | Web, AI & Software Development',
    description:
      'Explore all six technology service divisions at VM Nexora Solutions Hyderabad: Academic Project Development, Web & E-commerce, Mobile Apps, AI & Automation, Digital Marketing, and Custom Software.',
    lastmod: '2026-12-06',
    priority: '0.9',
    changefreq: 'weekly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
    jsonLd: composeSchemaGraph([
      buildOrganizationSchema(),
      buildWebPageSchema({
        path: '/services',
        title: 'IT Services in Hyderabad | Web, AI & Software Development',
        description:
          'Explore all six technology service divisions at VM Nexora Solutions Hyderabad.',
        dateModified: '2026-12-06',
      }),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
      ]),
    ]),
  },
  {
    path: '/our-work',
    title: 'Our Projects & Digital Portfolio | VM Nexora Solutions',
    description:
      'Explore live deployed websites and platforms engineered by VM Nexora Solutions including AGVIA Fashion E-commerce, Sri Venkateswara Home Solutions, NEXION, and SIID Solutions.',
    lastmod: '2026-12-06',
    priority: '0.9',
    changefreq: 'weekly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Work', path: '/our-work' },
    ],
    jsonLd: composeSchemaGraph([
      buildOrganizationSchema(),
      buildWebPageSchema({
        path: '/our-work',
        title: 'Our Projects & Digital Portfolio | VM Nexora Solutions',
        description:
          'Explore live deployed websites and platforms engineered by VM Nexora Solutions.',
        dateModified: '2026-12-06',
      }),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Our Work', path: '/our-work' },
      ]),
    ]),
  },
  {
    path: '/industries',
    title: 'Industries We Serve in Hyderabad | VM Nexora Solutions',
    description:
      'Tailored software, web, e-commerce, mobile, and AI solutions for Education & Students, Retail & E-commerce, Fashion, Construction & Real Estate, Healthcare, Small Businesses, and Startups.',
    lastmod: '2026-12-06',
    priority: '0.8',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
    ],
    jsonLd: composeSchemaGraph([
      buildWebPageSchema({
        path: '/industries',
        title: 'Industries We Serve in Hyderabad | VM Nexora Solutions',
        description:
          'Tailored digital solutions across Education, Retail, Fashion, Construction, Healthcare, Small Businesses, and Startups.',
        dateModified: '2026-12-06',
      }),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries' },
      ]),
    ]),
  },
  {
    path: '/pricing',
    title: 'Pricing & Academic Project Packages | VM Nexora Solutions',
    description:
      'Transparent ₹9,999/- and ₹14,999/- packages exclusively for Academic Project Development, alongside custom-quoted commercial web, e-commerce, mobile, AI, and marketing solutions.',
    lastmod: '2026-12-06',
    priority: '0.8',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Pricing', path: '/pricing' },
    ],
    jsonLd: composeSchemaGraph([
      buildWebPageSchema({
        path: '/pricing',
        title: 'Pricing & Academic Project Packages | VM Nexora Solutions',
        description:
          'Fixed final-year academic packages and custom commercial software quotations.',
        dateModified: '2026-12-06',
      }),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Pricing', path: '/pricing' },
      ]),
    ]),
  },
  {
    path: '/how-it-works',
    title: 'Development Process | VM Nexora Solutions',
    description:
      'Discover our five-stage software and academic engineering process: Discovery, UI/UX & Architecture, Engineering, Cloud Deployment & Documentation, and Guided Handover.',
    lastmod: '2026-12-06',
    priority: '0.7',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'How It Works', path: '/how-it-works' },
    ],
    jsonLd: composeSchemaGraph([
      buildWebPageSchema({
        path: '/how-it-works',
        title: 'Development Process | VM Nexora Solutions',
        description: 'Our transparent five-stage delivery workflow.',
        dateModified: '2026-12-06',
      }),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'How It Works', path: '/how-it-works' },
      ]),
    ]),
  },
  {
    path: '/about',
    title: 'About VM Nexora Solutions | Hyderabad',
    description:
      'Learn about VM Nexora Solutions in Hyderabad—helping students, startups, and businesses transform ideas into websites, e-commerce stores, mobile apps, and AI-powered solutions.',
    lastmod: '2026-12-06',
    priority: '0.8',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
    jsonLd: composeSchemaGraph([
      buildOrganizationSchema(),
      buildLocalBusinessSchema(),
      buildWebPageSchema({
        path: '/about',
        title: 'About VM Nexora Solutions | Hyderabad',
        description:
          'Learn about VM Nexora Solutions in Hyderabad, Telangana, India.',
        dateModified: '2026-12-06',
      }),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
      ]),
    ]),
  },
  {
    path: '/contact',
    title: 'Contact VM Nexora Solutions | Hyderabad',
    description:
      'Contact VM Nexora Solutions in Hyderabad via phone or WhatsApp (Venkat, Manoj, Sai, Manoj Bandreddy) or submit your project brief directly online.',
    lastmod: '2026-12-06',
    priority: '0.9',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
    jsonLd: composeSchemaGraph([
      buildOrganizationSchema(),
      buildLocalBusinessSchema(),
      buildWebPageSchema({
        path: '/contact',
        title: 'Contact VM Nexora Solutions | Hyderabad',
        description:
          'Contact VM Nexora Solutions in Hyderabad via phone, WhatsApp, or enquiry form.',
        dateModified: '2026-12-06',
      }),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ]),
  },
  {
    path: '/resources',
    title: 'Technology Resources & Guides | VM Nexora Solutions',
    description:
      'Read practical guides on RAG & LLM architectures, React + Spring Boot e-commerce engineering, final-year student project ideas, technical SEO, and cloud deployment.',
    lastmod: '2026-12-06',
    priority: '0.8',
    changefreq: 'weekly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Resources', path: '/resources' },
    ],
    jsonLd: composeSchemaGraph([
      buildWebPageSchema({
        path: '/resources',
        title: 'Technology Resources & Guides | VM Nexora Solutions',
        description:
          'Technology articles, tutorials, guides, and student project resources.',
        dateModified: '2026-12-06',
      }),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Resources', path: '/resources' },
      ]),
    ]),
  },
  {
    path: '/book-consultation',
    title: 'Book a Technology Consultation | VM Nexora Solutions',
    description:
      'Schedule a free consultation slot in IST with VM Nexora Solutions in Hyderabad to plan your business website, e-commerce store, AI chatbot, mobile app, or academic project.',
    lastmod: '2026-12-06',
    priority: '0.9',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Book Consultation', path: '/book-consultation' },
    ],
    jsonLd: composeSchemaGraph([
      buildWebPageSchema({
        path: '/book-consultation',
        title: 'Book a Technology Consultation | VM Nexora Solutions',
        description:
          'Book a consultation slot with our Hyderabad technical leads.',
        dateModified: '2026-12-06',
      }),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Book Consultation', path: '/book-consultation' },
      ]),
    ]),
  },
  {
    path: '/get-a-quote',
    title: 'Get a Custom Project Quote | VM Nexora Solutions',
    description:
      'Use the interactive VM Nexora Solutions quotation builder to scope your web, e-commerce, mobile, AI, digital marketing, or final-year academic project.',
    lastmod: '2026-12-06',
    priority: '0.9',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Get a Quote', path: '/get-a-quote' },
    ],
    jsonLd: composeSchemaGraph([
      buildWebPageSchema({
        path: '/get-a-quote',
        title: 'Get a Custom Project Quote | VM Nexora Solutions',
        description: 'Interactive project quotation builder.',
        dateModified: '2026-12-06',
      }),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Get a Quote', path: '/get-a-quote' },
      ]),
    ]),
  },
];

const SERVICE_ROUTES: SeoRouteRecord[] = SERVICE_LANDING_PAGES.map((svc) => {
  const path = `/services/${svc.slug}`;
  const crumbs: BreadcrumbCrumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: svc.h1, path },
  ];
  return {
    path,
    title: svc.seoTitle,
    description: svc.seoDescription,
    lastmod: svc.lastModified,
    priority: '0.85',
    changefreq: 'monthly',
    breadcrumbs: crumbs,
    jsonLd: composeSchemaGraph([
      buildOrganizationSchema(),
      buildWebPageSchema({
        path,
        title: svc.seoTitle,
        description: svc.seoDescription,
        dateModified: svc.lastModified,
      }),
      buildServiceSchema({
        path,
        name: svc.h1,
        description: svc.seoDescription,
        serviceType: svc.serviceType,
      }),
      buildBreadcrumbSchema(crumbs),
    ]),
  };
});

const PROJECT_ROUTES: SeoRouteRecord[] = REAL_PORTFOLIO_PROJECTS.map((proj) => {
  const path = `/our-work/${proj.slug}`;
  const title = `${proj.title} — ${proj.industryCategory} Case Study | VM Nexora Solutions`;
  const crumbs: BreadcrumbCrumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Our Work', path: '/our-work' },
    { name: proj.title, path },
  ];

  const nodes: Array<Record<string, unknown>> = [
    buildWebPageSchema({
      path,
      title,
      description: proj.summary,
      dateModified: proj.lastModified,
    }),
    buildBreadcrumbSchema(crumbs),
  ];

  if (proj.id === 'agvia' || proj.id === 'siid-solutions') {
    nodes.push(
      buildSoftwareApplicationSchema({
        path,
        name: proj.title,
        description: proj.description,
        applicationCategory:
          proj.id === 'agvia' ? 'ShoppingApplication' : 'BusinessApplication',
      })
    );
  }

  return {
    path,
    title,
    description: proj.summary,
    lastmod: proj.lastModified,
    priority: '0.8',
    changefreq: 'monthly',
    breadcrumbs: crumbs,
    jsonLd: composeSchemaGraph(nodes),
  };
});

const ARTICLE_ROUTES: SeoRouteRecord[] = RESOURCE_ARTICLES.map((art) => {
  const path = `/resources/${art.slug}`;
  const title = `${art.title} | VM Nexora Solutions`;
  const crumbs: BreadcrumbCrumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Resources', path: '/resources' },
    { name: art.title, path },
  ];

  return {
    path,
    title,
    description: art.summary,
    lastmod: art.isoModifiedDate,
    priority: '0.75',
    changefreq: 'monthly',
    ogType: 'article',
    breadcrumbs: crumbs,
    jsonLd: composeSchemaGraph([
      buildWebPageSchema({
        path,
        title,
        description: art.summary,
        dateModified: art.isoModifiedDate,
      }),
      buildArticleSchema({
        path,
        headline: art.title,
        description: art.summary,
        datePublished: art.isoPublishedDate,
        dateModified: art.isoModifiedDate,
        keywords: art.tags,
      }),
      buildBreadcrumbSchema(crumbs),
    ]),
  };
});

export const ALL_INDEXABLE_SEO_ROUTES: SeoRouteRecord[] = [
  ...CORE_ROUTES,
  ...SERVICE_ROUTES,
  ...PROJECT_ROUTES,
  ...ARTICLE_ROUTES,
];

export function findSeoRoute(pathname: string): SeoRouteRecord | undefined {
  const normalized =
    pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname || '/';
  return ALL_INDEXABLE_SEO_ROUTES.find((r) => r.path === normalized);
}
