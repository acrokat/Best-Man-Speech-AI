import type { MetadataRoute } from 'next'
import { lastModifiedFor } from '@/lib/content-dates'

const BASE_URL = 'https://www.bestmanspeechai.com'

/**
 * Every indexable route, with its priority relative to the rest of the site.
 *
 * `lastModified` comes from lib/content-dates.ts rather than `new Date()`.
 * Stamping build time on every URL tells crawlers the whole site changed today,
 * every deploy — including deploys that only touched CSS. That is a freshness
 * claim we cannot back, and once a crawler learns the dates are meaningless it
 * stops using them to schedule recrawls of the pages that genuinely did change.
 */
const ROUTES: { path: string; priority: number; changeFrequency: 'monthly' | 'yearly' }[] = [
  { path: '/', priority: 1.0, changeFrequency: 'monthly' },
  { path: '/best-man-speech-generator', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/creator', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/how-to-write-a-speech', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/bachelor-party-speech', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/best-man-speech-for-brother', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/best-man-speech-for-best-friend', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/funny-best-man-speech', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/short-best-man-speech', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/best-man-speech-for-cousin', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/tips', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/twogrooms', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: path === '/' ? `${BASE_URL}/` : `${BASE_URL}${path}`,
    lastModified: lastModifiedFor(path),
    changeFrequency,
    priority,
  }))
}
