import type { Metadata } from 'next'

import { PRODUCTS } from '@/components/ekosistem/data'
import { buildEkosistemJsonLd, buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Ekosistem Modul & Produk',
  description:
    'Jelajahi platform kecerdasan klinis modular Sentra AI. Temukan modul pendukung keputusan klinis, rekam medis terintegrasi, dan asisten keputusan medis di Indonesia.',
  path: '/ekosistem',
  ogImage: '/ekosistem/opengraph-image',
})

const jsonLd = buildEkosistemJsonLd(PRODUCTS)

export default function EkosistemLayout({ children }: { children: React.ReactNode }) {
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
