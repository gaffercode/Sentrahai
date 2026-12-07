import type { Metadata } from 'next'

import { buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Sentrapedia — Indeks Protokol & Penyakit Medis',
  description:
    'Kamus referensi penyakit klinis dan panduan pemetaan ICD-10 yang digunakan oleh algoritma asisten keputusan medis Sentra AI.',
  path: '/sentrapedia',
  ogImage: '/sentrapedia/opengraph-image',
})

export default function SentrapediaLayout({ children }: { children: React.ReactNode }) {
  return children
}
