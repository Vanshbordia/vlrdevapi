import type { Metadata } from 'next';
import { LocaleNotFound } from '@/components/locale-not-found';

export const metadata: Metadata = {
  title: '404 - Page not found',
  robots: { index: false, follow: false },
};

/**
 * 404 for the translated root layout, rendered when a localized route calls
 * `notFound()` during rendering. Next does not pass route params to
 * `not-found.tsx`, so this boundary uses the English copy; the surrounding
 * `[lang]` layout still supplies the correct `<html lang>` for the locale.
 *
 * Direct requests for missing localized URLs are not rendered by any server
 * (`output: 'export'`). Cloudflare Pages serves `/<locale>/404.html` for those,
 * generated from the static `/<locale>/404` page by
 * `scripts/localize-static-404.mjs`.
 */
export default function LocaleNotFoundPage() {
  return <LocaleNotFound lang="en" />;
}
