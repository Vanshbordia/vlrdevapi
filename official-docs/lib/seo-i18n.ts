import type { Metadata } from 'next';
import { i18n, localeMetadata } from './i18n';
import { canonicalUrl } from './shared';
import { source } from './source';

export interface LanguageVariant {
  lang: string;
  hreflang: string;
  label: string;
  href: string;
}

/**
 * Resolve the real URL of every translation of a docs page.
 *
 * Alternates are only emitted for pages that actually exist, so hreflang
 * annotations are always reciprocal. The English URL is also emitted as
 * `x-default` — the unprefixed `/docs/...` route is the fallback for
 * unmatched languages.
 */
export function getDocLanguageVariants(slugs: string[]): LanguageVariant[] {
  const variants: LanguageVariant[] = [];

  for (const lang of i18n.languages) {
    const page = source.getPage(slugs, lang);
    if (!page) continue;
    const meta = localeMetadata[lang];
    if (!meta) continue;

    variants.push({
      lang,
      hreflang: meta.hreflang,
      label: meta.label,
      href: canonicalUrl(page.url),
    });
  }

  return variants;
}

/** Plain URL map, usable by both metadata and the sitemap file convention. */
export function docLanguageMap(slugs: string[]): Record<string, string> {
  const variants = getDocLanguageVariants(slugs);
  const languages: Record<string, string> = {};

  for (const variant of variants) {
    languages[variant.hreflang] = variant.href;
  }

  const english = variants.find((variant) => variant.lang === i18n.defaultLanguage);
  if (english) languages['x-default'] = english.href;

  return languages;
}

/** `alternates.languages` map for a docs page, including `x-default`. */
export function docAlternates(slugs: string[]): NonNullable<Metadata['alternates']> {
  return { languages: docLanguageMap(slugs) };
}

/**
 * Alternates for a locale landing page. English maps to the unprefixed home
 * page, translations to `/<locale>/`.
 */
export function localeRootLanguageMap(): Record<string, string> {
  const languages: Record<string, string> = {
    en: canonicalUrl('/'),
    'x-default': canonicalUrl('/'),
  };

  for (const lang of i18n.languages) {
    if (lang === i18n.defaultLanguage) continue;
    const meta = localeMetadata[lang];
    if (meta) languages[meta.hreflang] = canonicalUrl(`/${lang}/`);
  }

  return languages;
}

export function localeRootAlternates(): NonNullable<Metadata['alternates']> {
  return { languages: localeRootLanguageMap() };
}
