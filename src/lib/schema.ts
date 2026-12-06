import { COMPANY_SEO_IDENTITY, DEFAULT_OG_IMAGE, SITE_URL, buildCanonicalUrl } from './seoConfig';

export interface BreadcrumbCrumb {
  name: string;
  path: string;
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY_SEO_IDENTITY.name,
    alternateName: COMPANY_SEO_IDENTITY.alternateName,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: DEFAULT_OG_IMAGE,
    },
    description: COMPANY_SEO_IDENTITY.description,
    areaServed: COMPANY_SEO_IDENTITY.areaServed.map((area) => ({
      '@type': 'Place',
      name: area,
    })),
    contactPoint: COMPANY_SEO_IDENTITY.contacts.map((c) => ({
      '@type': 'ContactPoint',
      contactType: 'customer support',
      name: c.name,
      telephone: c.telephone,
      areaServed: 'IN',
      availableLanguage: ['English', 'Telugu', 'Hindi'],
    })),
  };
}

export function buildLocalBusinessSchema() {
  return {
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: COMPANY_SEO_IDENTITY.name,
    url: `${SITE_URL}/`,
    image: DEFAULT_OG_IMAGE,
    telephone: COMPANY_SEO_IDENTITY.contacts[0].telephone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: COMPANY_SEO_IDENTITY.locationLocality,
      addressRegion: COMPANY_SEO_IDENTITY.locationRegion,
      addressCountry: COMPANY_SEO_IDENTITY.locationCountry,
    },
    areaServed: {
      '@type': 'City',
      name: 'Hyderabad',
    },
    parentOrganization: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: COMPANY_SEO_IDENTITY.name,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en-IN',
  };
}

export function buildWebPageSchema(params: {
  path: string;
  title: string;
  description: string;
  dateModified?: string;
}) {
  const url = buildCanonicalUrl(params.path);
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: params.title,
    description: params.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-IN',
    ...(params.dateModified ? { dateModified: params.dateModified } : {}),
  };
}

export function buildBreadcrumbSchema(crumbs: BreadcrumbCrumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: buildCanonicalUrl(crumb.path),
    })),
  };
}

export function buildServiceSchema(params: {
  path: string;
  name: string;
  description: string;
  serviceType: string;
}) {
  return {
    '@type': 'Service',
    '@id': `${buildCanonicalUrl(params.path)}#service`,
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: {
      '@type': 'Place',
      name: 'Hyderabad, Telangana, India',
    },
    url: buildCanonicalUrl(params.path),
  };
}

export function buildArticleSchema(params: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  keywords: string[];
}) {
  const url = buildCanonicalUrl(params.path);
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    headline: params.headline,
    description: params.description,
    image: DEFAULT_OG_IMAGE,
    author: {
      '@type': 'Organization',
      name: COMPANY_SEO_IDENTITY.name,
      url: `${SITE_URL}/`,
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    keywords: params.keywords.join(', '),
    inLanguage: 'en-IN',
  };
}

export function buildSoftwareApplicationSchema(params: {
  path: string;
  name: string;
  description: string;
  applicationCategory: string;
  operatingSystem?: string;
}) {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${buildCanonicalUrl(params.path)}#software`,
    name: params.name,
    description: params.description,
    applicationCategory: params.applicationCategory,
    operatingSystem: params.operatingSystem ?? 'Web Browser',
    creator: { '@id': `${SITE_URL}/#organization` },
    url: buildCanonicalUrl(params.path),
  };
}

export function composeSchemaGraph(nodes: Array<Record<string, unknown>>) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
