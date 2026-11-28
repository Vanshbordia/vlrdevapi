import type { Metadata } from 'next';
import { i18n, localeMetadata } from './i18n';
import { siteUrl } from './shared';
import {
  project,
  projectAuthor,
  projectKeywords,
  projectSameAs,
} from './project';

/**
 * Site-wide metadata shared by both root layouts.
 *
 * Next shallowly merges metadata objects, so every root layout must restate
 * the same defaults. Locale-dependent fields (Open Graph locale, WebSite
 * JSON-LD language) are derived from the active locale.
 */
export function createRootMetadata(lang: string = i18n.defaultLanguage): Metadata {
  const meta = localeMetadata[lang] ?? localeMetadata[i18n.defaultLanguage];

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: 'VLRdevAPI - Python SDK for Valorant Esports Data',
      template: '%s | VLRdevAPI',
    },
    description:
      'A type-safe Python SDK for Valorant esports data from VLR.gg. Fetch live match results, player stats, team rosters, and tournament brackets through a fully typed Python interface with no API key.',
    applicationName: project.name,
    authors: [{ name: project.author, url: project.githubProfileUrl }],
    creator: project.author,
    publisher: project.name,
    keywords: projectKeywords,
    openGraph: {
      type: 'website',
      siteName: project.name,
      locale: meta.ogLocale,
      url: `${siteUrl}/`,
      title: 'VLRdevAPI - Python SDK for Valorant Esports Data',
      description:
        'Fetch live and historical Valorant esports data from VLR.gg with a clean, type-safe Python interface. Matches, players, teams, brackets, and round stats with zero API keys required.',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'VLRdevAPI - Python SDK for Valorant Esports Data',
      description:
        'Fetch live and historical Valorant esports data from VLR.gg with a clean, type-safe Python interface.',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: 'yVaBi-Tr3-OH7NnWQ8GPL1vbkqC_FOXAEQPlbSLKdsE',
      other: {
        'msvalidate.01': 'C5DF5211F5F3C14452F41EFC044D7E89',
      },
    },
  };
}

/** WebSite entity with a locale-aware `inLanguage`. */
export function websiteJsonLd(lang: string) {
  const meta = localeMetadata[lang] ?? localeMetadata[i18n.defaultLanguage];

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: project.name,
    alternateName: ['VLR.gg Python API', 'vlr api', 'VLRdevAPI SDK'],
    url: siteUrl,
    description: project.description,
    inLanguage: meta.htmlLang,
    publisher: { '@id': `${siteUrl}/#organization` },
    author: projectAuthor,
    sameAs: projectSameAs,
  };
}
