import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import '../global.css';
import { SiteRoot } from '@/components/site-root';
import { createRootMetadata } from '@/lib/site-metadata';
import { i18n } from '@/lib/i18n';

export const metadata: Metadata = createRootMetadata(i18n.defaultLanguage);

/**
 * Root layout for the unprefixed (English) routes: marketing pages and
 * `/docs/...`. The translated routes have their own root layout under
 * `app/[lang]`, so each tree can emit its own `<html lang>`.
 */
export default function Layout({ children }: { children: ReactNode }) {
  return <SiteRoot lang={i18n.defaultLanguage}>{children}</SiteRoot>;
}
