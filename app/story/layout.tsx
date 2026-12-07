import type { Metadata } from 'next'

import { buildAboutPageJsonLd, buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Our Story — Transforming Indonesian Healthcare with AI',
  description:
    "Built by Dr. Ferdi Iskandar — a practicing physician with 15+ years in healthcare leadership. Sentra AI addresses Indonesia's maternal mortality crisis through clinical intelligence.",
  path: '/story',
  ogImage: '/story/opengraph-image',
  ogTitle: 'Our Story — Sentra Healthcare AI',
  ogDescription:
    'Built by physicians, for physicians. Sentra addresses 4,100+ annual maternal deaths through AI-powered clinical decision support.',
})

const jsonLd = buildAboutPageJsonLd()

export default function StoryLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  )
}
