// SEO: Dynamic robots.txt generation via Next.js App Router convention
import type { MetadataRoute } from 'next'

const SEARCH_AND_CITABILITY_BOTS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Applebot',
] as const

const LLM_GROUNDING_BOTS = [
  'GPTBot',
  'ClaudeBot',
  'Google-Extended',
  'Applebot-Extended',
] as const

const BLOCKED_BULK_SCRAPERS = ['CCBot', 'Bytespider'] as const

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      ...SEARCH_AND_CITABILITY_BOTS.map((bot) => ({
        userAgent: bot,
        allow: '/',
        disallow: ['/api/'],
      })),
      ...LLM_GROUNDING_BOTS.map((bot) => ({
        userAgent: bot,
        allow: '/',
        disallow: ['/api/'],
      })),
      ...BLOCKED_BULK_SCRAPERS.map((bot) => ({
        userAgent: bot,
        disallow: '/',
      })),
    ],
    sitemap: 'https://sentrahai.com/sitemap.xml',
  }
}
