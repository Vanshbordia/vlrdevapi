/**
 * Marketing routes that are not part of a content collection.
 *
 * Shared by the XML sitemap and the HTML `/sitemap/` page so both stay in
 * sync with the header and footer.
 */
export interface MarketingRoute {
  path: string
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly'
  priority: number
}

export const MARKETING_ROUTES: MarketingRoute[] = [
  { path: '/blog/', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/guides/', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/vlr-gg-api/', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/valorant-esports-api/', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/valorant-api-python/', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/valorant-stats-api/', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/changelog/', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/faq/', changeFrequency: 'monthly', priority: 0.6 },
]
