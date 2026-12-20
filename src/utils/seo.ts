import { useEffect } from 'react';
import type { FaqCategory, FaqItem, ResumeGuide } from '../data/seoContent';

export function filterFaqItems(
  items: FaqItem[],
  query: string,
  category: FaqCategory | 'All',
): FaqItem[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    if (!q) return true;
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });
}

export function buildWebAppSchema(canonicalUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'FolioDraft',
    url: canonicalUrl,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    description:
      'Create ATS-friendly resumes and CVs with 25 distinct A4 templates, live preview, AI-ready formatting tips, and instant PDF export in FolioDraft.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

export function buildFaqSchema(items: FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildGuideSchema(
  guide: ResumeGuide,
  canonicalUrl: string,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    url: canonicalUrl,
    author: {
      '@type': 'Organization',
      name: 'FolioDraft',
    },
    publisher: {
      '@type': 'Organization',
      name: 'FolioDraft',
    },
    articleSection: guide.category,
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonical(url: string): void {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(data: Record<string, unknown>): void {
  const id = 'foliodraft-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export interface PageSeoConfig {
  title: string;
  description: string;
  pathQuery?: string;
  jsonLd: Record<string, unknown>;
  enabled?: boolean;
}

export function usePageSeo({
  title,
  description,
  pathQuery = '',
  jsonLd,
  enabled = true,
}: PageSeoConfig): void {
  useEffect(() => {
    if (!enabled) return;
    const baseUrl = window.location.origin + window.location.pathname;
    const canonical = pathQuery ? `${baseUrl}${pathQuery}` : baseUrl;

    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonical);
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setCanonical(canonical);
    setJsonLd(jsonLd);
  }, [title, description, pathQuery, jsonLd, enabled]);
}
