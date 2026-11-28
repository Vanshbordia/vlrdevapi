import type { MetadataRoute } from 'next'
import { getBlogEntries, getGuideEntries, source } from '@/lib/source'
import { canonicalUrl } from '@/lib/shared'
import { docLanguageMap, localeRootLanguageMap } from '@/lib/seo-i18n'
import { i18n } from '@/lib/i18n'
import { latestChangelogDate } from '@/lib/changelog'
import { MARKETING_ROUTES } from '@/lib/sitemap-data'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const docUrls = source.getPages().map((page) => ({
    url: canonicalUrl(page.url),
    lastModified: page.data.lastModified,
    changeFrequency: 'weekly' as const,
    priority: page.url.endsWith('/docs') || page.url.endsWith('/docs/') ? 1 : 0.8,
    alternates: { languages: docLanguageMap(page.slugs) },
  }))

  const blogUrls = getBlogEntries().map((post) => ({
    url: canonicalUrl(post.url),
    lastModified: post.lastModified ?? new Date(post.date),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  const guideUrls = getGuideEntries().map((guide) => ({
    url: canonicalUrl(guide.url),
    lastModified: guide.lastModified ?? new Date(guide.date),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  const localeRootUrls = i18n.languages
    .filter((lang) => lang !== i18n.defaultLanguage)
    .map((lang) => ({
      url: canonicalUrl(`/${lang}/`),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: localeRootLanguageMap() },
    }));

  const marketingUrls = MARKETING_ROUTES.map((route) => ({
    url: canonicalUrl(route.path),
    // The changelog carries a real release date; every other marketing page is
    // static, so it deliberately has no `lastModified` (a build timestamp
    // would make the sitemap churn on every deploy).
    lastModified: route.path === '/changelog/' || route.path === '/changelog' ? latestChangelogDate : undefined,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))

  return [
    {
      url: canonicalUrl('/'),
      changeFrequency: 'weekly' as const,
      priority: 1,
      // The locale landing pages already carry this map; the English root
      // needs the same links so the hreflang cluster is reciprocal.
      alternates: { languages: localeRootLanguageMap() },
    },
    {
      url: canonicalUrl('/sitemap/'),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    ...marketingUrls,
    ...localeRootUrls,
    ...blogUrls,
    ...guideUrls,
    ...docUrls,
  ]
}
