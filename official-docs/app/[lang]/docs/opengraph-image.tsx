import { ImageResponse } from 'next/og';
import { OGTemplate } from '@/components/og-template';
import { i18n, localeOgCopy } from '@/lib/i18n';

export const alt = 'VLRdevAPI Documentation';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';

/**
 * One localized social card for the whole `/<locale>/docs` tree.
 *
 * A catch-all page cannot own an `opengraph-image` file, so the card lives one
 * level up and is inherited by every translated documentation page.
 */
export function generateStaticParams() {
  return i18n.languages
    .filter((lang) => lang !== i18n.defaultLanguage)
    .map((lang) => ({ lang }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const copy = localeOgCopy[lang] ?? localeOgCopy[i18n.defaultLanguage];

  return new ImageResponse(
    <OGTemplate title={copy.title} description={copy.description} eyebrow={copy.eyebrow} />,
    { ...size },
  );
}
