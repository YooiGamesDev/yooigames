import { useEffect } from 'react';
import { ROUTE_SEO, SITE_URL } from '../config/seo';
import type { AppRoute } from '../sections/Navbar';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setJsonLd(schemas: Record<string, unknown>[] | undefined) {
  document.head
    .querySelectorAll('script[data-seo-jsonld="true"]')
    .forEach((node) => node.remove());

  if (!schemas?.length) return;

  for (const schema of schemas) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.seoJsonld = 'true';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}

export function useSeo(route: AppRoute) {
  useEffect(() => {
    const cfg = ROUTE_SEO[route];
    const canonicalUrl = `${SITE_URL}${cfg.canonicalPath}`;

    document.title = cfg.title;
    setCanonical(canonicalUrl);

    setMeta('name', 'description', cfg.description);
    setMeta('name', 'robots', cfg.robots);

    // Open Graph
    setMeta('property', 'og:site_name', 'Yooi Games Studio');
    setMeta('property', 'og:type', cfg.ogType);
    setMeta('property', 'og:title', cfg.title);
    setMeta('property', 'og:description', cfg.description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', cfg.ogImage);
    setMeta('property', 'og:image:alt', cfg.ogImageAlt);

    // Twitter / X Cards
    setMeta('name', 'twitter:card', cfg.twitterCard);
    setMeta('name', 'twitter:site', '@YooiGamesDev');
    setMeta('name', 'twitter:creator', '@YooiGamesDev');
    setMeta('name', 'twitter:title', cfg.title);
    setMeta('name', 'twitter:description', cfg.description);
    setMeta('name', 'twitter:image', cfg.ogImage);
    setMeta('name', 'twitter:image:alt', cfg.ogImageAlt);

    setJsonLd(cfg.jsonLd);
  }, [route]);
}
