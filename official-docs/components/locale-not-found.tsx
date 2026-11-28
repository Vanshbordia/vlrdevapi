import Link from 'next/link';
import { MarketingShell } from '@/components/marketing/marketing-shell';
import { localeNotFoundCopy } from '@/lib/i18n';

/**
 * Localized 404 UI shared by the `[lang]` not-found boundary and the static
 * `/<locale>/404` document. The latter is copied to `/<locale>/404.html` after
 * the build (see `scripts/localize-static-404.mjs`), which is the file
 * Cloudflare Pages serves for a direct request to a missing localized URL.
 *
 * Next does not pass route params to `not-found.tsx`, so the boundary renders
 * the English copy; the static document receives the active locale.
 */
export function LocaleNotFound({ lang }: { lang: string }) {
  const copy = localeNotFoundCopy[lang] ?? localeNotFoundCopy.en;
  const homeHref = lang === 'en' ? '/' : `/${lang}/`;
  const docsHref = lang === 'en' ? '/docs/' : `/${lang}/docs/`;

  return (
    <MarketingShell>
      <main id="main" tabIndex={-1} className="flex-1 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-2xl">
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-fd-primary">
            {copy.eyebrow}
          </p>
          <h1 className="mt-5 text-4xl font-medium tracking-tight text-white">
            {copy.title}
          </h1>
          <p className="mt-5 text-white/50">{copy.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={homeHref}
              className="inline-flex h-11 items-center border border-white bg-white px-6 text-sm font-medium text-black"
            >
              {copy.home}
            </Link>
            <Link
              href={docsHref}
              className="inline-flex h-11 items-center border border-white/15 px-6 text-sm font-medium text-white/70"
            >
              {copy.docs}
            </Link>
          </div>
        </div>
      </main>
    </MarketingShell>
  );
}
