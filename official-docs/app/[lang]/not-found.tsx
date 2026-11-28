import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingShell } from '@/components/marketing/marketing-shell';

export const metadata: Metadata = {
  title: '404 - Page not found',
  robots: { index: false, follow: false },
};

/**
 * 404 for the translated root layout. Next does not pass route params to
 * `not-found.tsx`, so the copy is language-neutral; the surrounding `[lang]`
 * layout still supplies the correct `<html lang>` for the requested locale.
 */
export default function LocaleNotFound() {
  return (
    <MarketingShell>
      <main id="main" tabIndex={-1} className="flex-1 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-2xl">
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-fd-primary">
            HTTP 404
          </p>
          <h1 className="mt-5 text-4xl font-medium tracking-tight text-white">
            404 — Page not found
          </h1>
          <p className="mt-5 text-white/50">
            The page you are looking for does not exist in this language.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="inline-flex h-11 items-center border border-white bg-white px-6 text-sm font-medium text-black">
              Back to home
            </Link>
            <Link href="/docs/" className="inline-flex h-11 items-center border border-white/15 px-6 text-sm font-medium text-white/70">
              Browse the docs
            </Link>
          </div>
        </div>
      </main>
    </MarketingShell>
  );
}
