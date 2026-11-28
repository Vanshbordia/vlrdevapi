import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '../global.css';
import { SiteRoot } from '@/components/site-root';
import { createRootMetadata } from '@/lib/site-metadata';
import { i18n } from '@/lib/i18n';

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
  return createRootMetadata(lang);
}

/**
 * Root layout for translated routes. It is intentionally a separate root
 * layout (no `app/layout.tsx` above it) so `<html lang>` matches the route's
 * locale in the static HTML — middleware is not available in a static export.
 */
export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!(i18n.languages as readonly string[]).includes(lang) || lang === i18n.defaultLanguage) {
    notFound();
  }

  return <SiteRoot lang={lang}>{children}</SiteRoot>;
}
