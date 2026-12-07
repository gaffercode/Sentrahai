import type { Metadata } from 'next'

import { CATEGORIES, DISEASES } from '@/components/sentrapedia/data'
import { buildPageMetadata, buildSentrapediaJsonLd } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Sentrapedia — Indeks Protokol & Penyakit Medis',
  description:
    'Kamus referensi penyakit klinis dan panduan pemetaan ICD-10 yang digunakan oleh algoritma asisten keputusan medis Sentra AI.',
  path: '/sentrapedia',
  ogImage: '/sentrapedia/opengraph-image',
})

const jsonLd = buildSentrapediaJsonLd({
  diseaseCount: DISEASES.length,
  categoryCount: CATEGORIES.length,
})

export default function SentrapediaLayout({ children }: { children: React.ReactNode }) {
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
