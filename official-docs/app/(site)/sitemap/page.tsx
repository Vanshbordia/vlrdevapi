import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingShell } from '@/components/marketing/marketing-shell';
import { getBlogEntries, getGuideEntries, source } from '@/lib/source';
import { MARKETING_ROUTES } from '@/lib/sitemap-data';
import { i18n, localeMetadata } from '@/lib/i18n';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Sitemap',
  description:
    'Browse every page of the VLRdevAPI documentation, guides, blog posts and product pages in one place.',
  path: '/sitemap/',
});

interface SitemapLink {
  href: string;
  label: string;
}

interface SitemapSection {
  title: string;
  links: SitemapLink[];
}

function docSection(lang: string): SitemapSection {
  const meta = localeMetadata[lang] ?? localeMetadata[i18n.defaultLanguage];
  return {
    title: `Documentation — ${meta.label}`,
    links: source.getPages(lang).map((page) => ({
      href: page.url,
      label: page.data.title,
    })),
  };
}

/** HTML companion to `sitemap.xml`, built from the same content sources. */
export default function SitemapPage() {
  const sections: SitemapSection[] = [
    {
      title: 'Overview',
      links: [
        { href: '/', label: 'Home' },
        { href: '/docs/', label: 'Documentation' },
        { href: '/sitemap/', label: 'Sitemap' },
        { href: '/changelog/', label: 'Changelog' },
        { href: '/faq/', label: 'FAQ' },
        { href: '/blog/', label: 'Blog' },
        { href: '/guides/', label: 'Guides' },
      ],
    },
    {
      title: 'Languages',
      links: [
        { href: '/', label: 'English' },
        ...i18n.languages
          .filter((lang) => lang !== i18n.defaultLanguage)
          .map((lang) => ({
            href: `/${lang}/`,
            label: localeMetadata[lang]?.label ?? lang,
          })),
      ],
    },
    ...i18n.languages.map(docSection),
    {
      title: 'Guides',
      links: getGuideEntries().map((guide) => ({
        href: guide.url,
        label: guide.title,
      })),
    },
    {
      title: 'Blog',
      links: getBlogEntries().map((post) => ({
        href: post.url,
        label: post.title,
      })),
    },
    {
      title: 'Products',
      links: MARKETING_ROUTES.filter((route) =>
        ['/vlr-gg-api/', '/valorant-esports-api/', '/valorant-api-python/', '/valorant-stats-api/'].includes(route.path),
      ).map((route) => ({
        href: route.path,
        label: route.path
          .replace(/^\//, '')
          .replace(/\/$/, '')
          .split('-')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' '),
      })),
    },
  ];

  return (
    <MarketingShell>
      <main id="main" tabIndex={-1} className="flex-1">
        <section className="border-b border-white/10">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
            <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-fd-primary">
              VLRdevAPI
            </p>
            <h1 className="mt-5 text-4xl font-medium tracking-tight text-white sm:text-5xl">
              Sitemap
            </h1>
            <p className="mt-5 max-w-2xl text-white/50">
              Every page on this site, grouped by section and language. For a machine-readable
              index, see <Link className="text-fd-primary hover:underline" href="/sitemap.xml">sitemap.xml</Link>.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-mono text-[12px] uppercase tracking-[0.18em] text-fd-muted">
                  {section.title}
                </h2>
                <ul className="mt-5 space-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[14px] text-white/70 transition-colors hover:text-fd-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </MarketingShell>
  );
}
