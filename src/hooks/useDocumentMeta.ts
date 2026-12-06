import { useEffect } from 'react';
import { DEFAULT_OG_IMAGE, buildCanonicalUrl } from '../lib/seoConfig';
import { trackPageView } from '../lib/analytics';

export interface DocumentMetaOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  robots?: string;
  jsonLd?: Record<string, unknown>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(schema?: Record<string, unknown>) {
  const existing = document.getElementById('vm-nexora-jsonld');
  if (!schema) {
    existing?.remove();
    return;
  }
  const script = existing ?? document.createElement('script');
  script.id = 'vm-nexora-jsonld';
  script.setAttribute('type', 'application/ld+json');
  script.textContent = JSON.stringify(schema);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function useDocumentMeta({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  robots = 'index, follow',
  jsonLd,
}: DocumentMetaOptions) {
  const resolvedCanonical = buildCanonicalUrl(
    canonicalPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  useEffect(() => {
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);

    upsertCanonical(resolvedCanonical);

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', resolvedCanonical);
    upsertMeta('property', 'og:image', ogImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);

    upsertJsonLd(jsonLd);
    trackPageView(canonicalPath ?? window.location.pathname, title);
  }, [title, description, resolvedCanonical, ogType, ogImage, robots, jsonLd, canonicalPath]);
}
