import type { ReactNode } from 'react';
import { Geist, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@/components/analytics';
import { JsonLd } from '@/components/json-ld';
import { Provider } from '@/components/provider';
import { i18n, localeMetadata } from '@/lib/i18n';
import { siteUrl } from '@/lib/shared';
import { websiteJsonLd } from '@/lib/site-metadata';
import { projectPublisher } from '@/lib/project';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});

// `next/font` reserves `--font-mono` internally for fallback metric
// adjustments, so the family is exposed under a distinct name and mapped
// into the `--font-mono` theme key in `app/global.css`.
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const jsonLdOrganization = {
  '@context': 'https://schema.org',
  '@id': `${siteUrl}/#organization`,
  ...projectPublisher,
};

/**
 * Shared markup for both root layouts.
 *
 * `<html lang>` has to be set by the root layout, so the default-site layout
 * passes `en` and the `[lang]` layout passes the active route locale. This is
 * a purely static solution: no middleware/proxy is involved, which is required
 * for `output: 'export'` on Cloudflare Pages.
 */
export function SiteRoot({
  lang,
  children,
}: {
  lang: string;
  children: ReactNode;
}) {
  const htmlLang = localeMetadata[lang]?.htmlLang ?? localeMetadata[i18n.defaultLanguage].htmlLang;

  return (
    <html
      lang={htmlLang}
      className={`${geist.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen">
        <JsonLd data={jsonLdOrganization} />
        <JsonLd data={websiteJsonLd(lang)} />
        <Provider>{children}</Provider>
        <Analytics />
      </body>
    </html>
  );
}
