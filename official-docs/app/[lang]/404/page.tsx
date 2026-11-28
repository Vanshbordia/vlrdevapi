import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LocaleNotFound } from '@/components/locale-not-found';
import { i18n, localeNotFoundCopy } from '@/lib/i18n';

export const dynamicParams = false;

export function generateStaticParams() {
  return i18n.languages
    .filter((lang) => lang !== i18n.defaultLanguage)
    .map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const copy = localeNotFoundCopy[lang];
  if (!copy) notFound();

  return {
    title: `404 - ${copy.title}`,
    robots: { index: false, follow: false },
  };
}

/**
 * Static 404 document for each translated locale.
 *
 * The static export writes `out/<locale>/404/index.html`. The postbuild step
 * copies it to `out/<locale>/404.html`, which is the filename Cloudflare Pages
 * looks for when a direct request to a missing localized URL has no match up
 * the directory tree. Without it such requests fall back to the root 404.
 */
export default async function Locale404Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!localeNotFoundCopy[lang] || lang === i18n.defaultLanguage) notFound();

  return <LocaleNotFound lang={lang} />;
}
