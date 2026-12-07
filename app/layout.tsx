// Architected and built by Drferdi.
// [APPROVED]
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'

import SiteAnalytics from '@/components/Analytics'
import { MotionProvider } from '@/components/MotionProvider'
import SmoothScrollProvider from '@/components/SmoothScrollProvider'
import { buildOrganizationGraph } from '@/lib/seo'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim()
const yandexVerification = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION?.trim()
const verificationOther: Record<string, string> = {}
if (bingVerification) verificationOther['msvalidate.01'] = bingVerification
if (yandexVerification) verificationOther['yandex-verification'] = yandexVerification

export const metadata: Metadata = {
  metadataBase: new URL('https://sentrahai.com'),
  title: {
    default: 'Sentra AI - Clinical Decision Support',
    template: '%s | Sentra Healthcare AI',
  },
  description:
    'Sentra AI transforms fragmented patient data into real-time diagnostic clarity. AI-powered clinical decision support reducing misdiagnosis by 40% in Indonesia.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Sentra AI - Clinical Decision Support for Healthcare',
    description:
      'AI-powered clinical decision support reducing misdiagnosis by 40%. Built by Indonesian physicians, for Indonesian healthcare.',
    url: 'https://sentrahai.com',
    siteName: 'Sentra Healthcare AI',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Sentra AI clinical decision support for Indonesian healthcare',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sentra AI - Clinical Decision Support for Healthcare',
    description:
      'AI-powered clinical decision support reducing misdiagnosis by 40%. Built by Indonesian physicians.',
    images: ['/opengraph-image'],
  },
  verification: {
    google: '_Ha7v-xuoFfZ-vq7kkYBy5MOO83iO0gWV7uisS89rFs',
    ...(Object.keys(verificationOther).length > 0 ? { other: verificationOther } : {}),
  },
}

// Cegah refresh landing di section tengah (mis. Blueprint): browser mencoba
// mengembalikan scrollY lama dari histori, padahal pin-spacer GSAP belum
// terukur ulang di titik ini, jadi offset lama itu jatuh di section yang
// salah. 'manual' + scrollTo(0,0) memaksa reload selalu mulai dari atas,
// kecuali URL memang membawa hash anchor (mis. /#contact).
const SCROLL_RESET_SCRIPT = `(function(){try{if('scrollRestoration' in history){history.scrollRestoration='manual';}if(!location.hash){window.scrollTo(0,0);}}catch(e){}})();`

const jsonLd = buildOrganizationGraph()

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCROLL_RESET_SCRIPT }} />
      </head>
      <body
        className={`${plusJakartaSans.variable} ${inter.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider />
        <MotionProvider>{children}</MotionProvider>
        <SiteAnalytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
