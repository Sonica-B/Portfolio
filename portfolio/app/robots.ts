import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/content'

// Crawlers that keep an explicit allow, so a stricter default can never lock them out: traditional
// search engines, plus AI search/retrieval bots that surface this site when someone asks an assistant
// about Shreya (user-triggered fetches and AI-search indexing) rather than harvesting it for training.
const ALLOWED_CRAWLERS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'YouBot',
]

// AI/LLM training and bulk-scraping crawlers, opted out of the whole site. The allow list above keeps
// normal search and AI-assistant retrieval working, so the portfolio stays discoverable.
const AI_TRAINING_CRAWLERS = [
  'GPTBot',
  'Google-Extended',
  'Applebot-Extended',
  'ClaudeBot',
  'anthropic-ai',
  'Claude-Web',
  'CCBot',
  'Bytespider',
  'Amazonbot',
  'Meta-ExternalAgent',
  'cohere-ai',
  'Diffbot',
  'Omgilibot',
  'Timpibot',
  'ImagesiftBot',
]

// /_next/ is internal, but the static bundle and image optimizer stay reachable so
// crawlers can render pages and index images. The longest matching rule wins.
const ALLOW = ['/', '/_next/static/', '/_next/image']
const DISALLOW = ['/_next/']

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: ALLOW, disallow: DISALLOW },
      ...ALLOWED_CRAWLERS.map((userAgent) => ({ userAgent, allow: ALLOW, disallow: DISALLOW })),
      // AI training/scraping crawlers: opt out of the whole site.
      ...AI_TRAINING_CRAWLERS.map((userAgent) => ({ userAgent, disallow: ['/'] })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
