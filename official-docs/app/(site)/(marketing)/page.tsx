import type { Metadata } from 'next';
import { localeRootAlternates } from '@/lib/seo-i18n';
import { canonicalUrl } from '@/lib/shared';
import { Faq } from '@/components/landing/faq';
import { ModuleShowcase } from '@/components/landing/module-showcase';
import { Hero } from '@/components/landing/home/hero';
import { Features } from '@/components/landing/home/features';
import { McpSection } from '@/components/landing/home/mcp-section';
import { Integrations } from '@/components/landing/home/integrations';
import { LatestPosts } from '@/components/landing/home/latest-posts';
import { FinalCta } from '@/components/landing/home/final-cta';

export const metadata: Metadata = {
  // Keep the canonical URL and add the return hreflang links so the translated
  // home pages' `en` alternates are reciprocal (Google requires both sides).
  alternates: { canonical: canonicalUrl('/'), ...localeRootAlternates() },
};

export default function LandingPage() {
  return (
    <>
      <main id="main" tabIndex={-1} className="flex-1 bg-fd-canvas text-white">
        <Hero />
        <Features />

        {/* Model Context Protocol (AI & Agents) */}
        <McpSection />

        {/* Namespace showcase */}
        <section className="border-b border-white/10">
          <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
            <ModuleShowcase />
          </div>
        </section>

        <Integrations />
        <LatestPosts />

        {/* FAQ */}
        <section className="border-b border-white/10">
          <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
            <Faq />
          </div>
        </section>

        <FinalCta />
      </main>
    </>
  );
}
