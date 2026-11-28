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

/** Escape a locale code before using it in a regular expression. */
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Does the source file carry the suffix Fumadocs uses for `lang`? */
function hasLocaleFileSuffix(file: string, lang: string): boolean {
  return new RegExp(`\\.${escapeRegExp(lang)}\\.[^.]+$`).test(file);
}

/**
 * Check whether a page resolved for `lang` really has content in that locale.
 *
 * Fumadocs' loader inherits `defaultLanguage` files into every locale because
 * `fallbackLanguage` is omitted in `lib/i18n.ts`. A successful
 * `getPage(slugs, lang)` therefore isn't proof of a translation: an English-only
 * page is returned as if it were Spanish/Portuguese/Chinese. `page.path` is
 * locale-neutral in the loader's virtual file system, so use the original
 * source filename (`absolutePath`) instead. `$` files are authored once for
 * every locale and count as translated.
 */
function isTranslationFor(
  page: { absolutePath?: string; path: string },
  lang: string,
): boolean {
  const file = (page.absolutePath ?? page.path).split(/[\\/]/).pop() ?? '';

  if (hasLocaleFileSuffix(file, '$')) return true;

  if (lang === i18n.defaultLanguage) {
    // English is the un-suffixed file (`page.mdx`); an explicit `.en.` file
    // is valid too, but another locale's file is not.
    return !i18n.languages.some(
      (other) => other !== lang && hasLocaleFileSuffix(file, other),
    );
  }

  return hasLocaleFileSuffix(file, lang);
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
    if (!page || !isTranslationFor(page, lang)) continue;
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
