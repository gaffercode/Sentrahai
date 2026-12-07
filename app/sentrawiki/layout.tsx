import type { Metadata } from 'next'

import { buildPageMetadata, buildSentraWikiJsonLd } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'SentraWiki — Kepatuhan & Arsitektur Medis',
  description:
    'Dokumentasi komprehensif arsitektur teknologi, kepatuhan HIPAA/Zero PHI, dan sistem rekam jejak audit trail klinis Sentra AI.',
  path: '/sentrawiki',
  ogImage: '/sentrawiki/opengraph-image',
  type: 'article',
})

const jsonLd = buildSentraWikiJsonLd()

export default function SentraWikiLayout({ children }: { children: React.ReactNode }) {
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
