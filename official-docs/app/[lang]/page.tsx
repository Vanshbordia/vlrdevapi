import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { i18n, localeLandingCopy, localeMetadata } from '@/lib/i18n';
import { createPageMetadata } from '@/lib/seo';
import { localeRootAlternates } from '@/lib/seo-i18n';
import { canonicalUrl } from '@/lib/shared';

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
  const copy = localeLandingCopy[lang];
  const meta = localeMetadata[lang];
  if (!copy || !meta) notFound();

  return {
    ...createPageMetadata({
      title: copy.title,
      description: copy.description,
      path: `/${lang}/`,
      openGraph: { locale: meta.ogLocale },
    }),
    alternates: {
      canonical: canonicalUrl(`/${lang}/`),
      ...localeRootAlternates(),
    },
  };
}

/**
 * A small static landing page for each translated locale.
 *
 * Without it `/es/`, `/pt-br/` and `/zh-cn/` have no HTML file and render as
 * directory listings (or 404 on Cloudflare Pages). It also gives crawlers and
 * the language switcher a real entry point for each language.
 */
export default async function LocaleHome({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const copy = localeLandingCopy[lang];
  if (!copy) notFound();

  return (
    <main id="main" tabIndex={-1} className="flex-1">
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_82%_-10%,rgba(255,70,85,0.14),transparent_70%)]"
        />
        <div className="relative mx-auto w-full max-w-5xl px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-fd-primary">
            {copy.eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl text-[2.5rem] font-medium leading-[1.02] tracking-[-0.045em] text-white sm:text-[3.6rem]">
            {copy.title}
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/50 sm:text-base">
            {copy.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/${lang}/docs/`}
              className="inline-flex h-11 items-center border border-white bg-white px-6 text-sm font-medium text-black transition-colors hover:border-fd-primary hover:bg-fd-primary hover:text-white"
            >
              {copy.docs}
            </Link>
            <Link
              href={`/${lang}/docs/reference/`}
              className="inline-flex h-11 items-center border border-white/15 px-6 text-sm font-medium text-white/70 transition-colors hover:border-white/30 hover:text-white"
            >
              {copy.reference}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
