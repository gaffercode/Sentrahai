// Architected and built by Drferdi.
import type { Metadata } from 'next'

export const SITE_URL = 'https://sentrahai.com'
export const SITE_NAME = 'Sentra Healthcare AI'
export const ORG_ID = 'https://sentrahai.com/#organization'
export const FOUNDER_ID = 'https://sentrahai.com/#founder'
export const WEBSITE_ID = 'https://sentrahai.com/#website'
export const SOFTWARE_ID = 'https://sentrahai.com/#software'

export function slugifyDiseaseName(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const DEFAULT_OG_IMAGE = '/opengraph-image'

function toAbsoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path
  }
  const normalized = path.startsWith('/') ? path : `/${path}`
  return normalized === '/' ? SITE_URL : `${SITE_URL}${normalized}`
}

function buildBreadcrumbListNode(items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  }
}

export function buildPageMetadata(input: {
  title: string
  description: string
  path: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  ogImageAlt?: string
  type?: 'website' | 'article'
  noIndex?: boolean
}): Metadata {
  const ogTitle =
    input.ogTitle ?? (input.title.includes('Sentra') ? input.title : `${input.title} | ${SITE_NAME}`)
  const ogDescription = input.ogDescription ?? input.description
  const ogImage = input.ogImage ?? DEFAULT_OG_IMAGE
  const ogImageAlt = input.ogImageAlt ?? ogTitle
  const canonicalUrl = toAbsoluteUrl(input.path)

  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical: input.path,
    },
    ...(input.noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'id_ID',
      type: input.type ?? 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
  }
}

export function buildOrganizationGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'MedicalOrganization'],
        '@id': ORG_ID,
        name: 'Sentra Healthcare Solutions',
        alternateName: ['Sentra AI', SITE_NAME, 'Sentraverse'],
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/icon.png`,
        },
        description:
          'AI-powered Clinical Decision Support transforming healthcare diagnostics in Indonesia. Reducing misdiagnosis by 40% through real-time clinical intelligence.',
        foundingDate: '2025-03',
        founder: { '@id': FOUNDER_ID },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Laboratorium Technology RSIA Melinda DHAI',
          addressLocality: 'Kediri',
          addressRegion: 'Jawa Timur',
          addressCountry: 'ID',
        },
        email: 'drferdiiskandar@sentrahai.com',
        contactPoint: {
          '@type': 'ContactPoint',
          email: 'drferdiiskandar@sentrahai.com',
          contactType: 'clinical partnerships',
          areaServed: 'ID',
          availableLanguage: ['Indonesian', 'English'],
        },
        sameAs: [
          'https://linkedin.com/company/sentra-ai',
          'https://github.com/sentraai',
          'https://github.com/gaffercode/Sentrahai',
          'https://x.com/sentraai',
          'https://instagram.com/sentraai',
        ],
        knowsAbout: [
          'Clinical Decision Support',
          'Healthcare AI',
          'Medical Diagnostics',
          'Patient Safety',
          'Primary-care clinical reference',
        ],
      },
      {
        '@type': 'Person',
        '@id': FOUNDER_ID,
        name: 'dr. Ferdi Iskandar',
        alternateName: 'Dr. Ferdi Iskandar, S.H., M.Kn., CMDC, CLM',
        honorificPrefix: 'dr.',
        jobTitle: 'Founder, CEO & Clinical Steward',
        description:
          'Licensed physician with 15+ years of clinical experience. Former hospital CEO for 10+ years. Civil law expert specializing in medical malpractice analysis.',
        url: 'https://ferdiiskandar.com',
        worksFor: { '@id': ORG_ID },
        sameAs: [
          'https://ferdiiskandar.com',
          'https://www.linkedin.com/in/dr-ferdi-iskandar-1b620a3b5',
          'https://orcid.org/0009-0003-3788-1307',
          'https://medium.com/@drferdiiskandar',
          'https://drferdiiskandar.substack.com',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: { '@id': ORG_ID },
        inLanguage: 'id-ID',
      },
      {
        '@type': 'SoftwareApplication',
        '@id': SOFTWARE_ID,
        name: 'Sentra Clinical Decision Support',
        url: SITE_URL,
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Web',
        description:
          'AI-powered diagnostic engine with 7 clinical protocols: NLP synthesis, Bayesian algorithms, trajectory analysis, OCR, pharmaceutical guidance, referral automation, and prognostic modeling.',
        provider: { '@id': ORG_ID },
        creator: { '@id': FOUNDER_ID },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'IDR',
          availability: 'https://schema.org/OnlineOnly',
        },
        featureList: [
          'Real-time Clinical Decision Support',
          'Audrey AI Voice Assistant',
          'Clinical Trajectory Analysis',
          'Prognosis Intelligence',
          'Patient Risk Scoring',
          'EMR Integration',
          'Immutable Audit Trail',
        ],
      },
    ],
  }
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    ...buildBreadcrumbListNode(items),
  }
}

export function buildWebPageJsonLd(input: {
  path: string
  name: string
  description: string
  type?: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'MedicalWebPage'
  dateModified?: string
}) {
  const url = toAbsoluteUrl(input.path)
  return {
    '@context': 'https://schema.org',
    '@type': input.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: 'id-ID',
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    about: { '@id': ORG_ID },
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
  }
}

export function buildAboutPageJsonLd() {
  const url = toAbsoluteUrl('/story')
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Our Story — Sentra Healthcare AI',
        description:
          'Kisah pendirian Sentra Healthcare AI oleh dr. Ferdi Iskandar bersama tim klinis di RSIA Melinda DHAI dan Puskesmas Balowerti Kota Kediri.',
        inLanguage: 'id-ID',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        mainEntity: { '@id': FOUNDER_ID },
        author: { '@id': FOUNDER_ID },
        publisher: { '@id': ORG_ID },
      },
      buildBreadcrumbListNode([
        { name: 'Beranda', path: '/' },
        { name: 'Our Story', path: '/story' },
      ]),
    ],
  }
}

export function buildSentrapediaJsonLd(stats: { diseaseCount: number; categoryCount: number }) {
  const url = toAbsoluteUrl('/sentrapedia')
  const datasetId = `${url}#dataset`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Sentrapedia — Kompendium Klinis Layanan Primer Indonesia',
        description: `Basis pengetahuan klinis terbuka mencakup ${stats.diseaseCount} topik klinis dalam ${stats.categoryCount} domain spesialisasi organ untuk layanan primer Indonesia.`,
        inLanguage: 'id-ID',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        author: { '@id': FOUNDER_ID },
        publisher: { '@id': ORG_ID },
        mainEntity: { '@id': datasetId },
      },
      {
        '@type': 'Dataset',
        '@id': datasetId,
        name: 'Sentrapedia Primary-Care Clinical Knowledge Dataset',
        description: `Kompendium klinis terstruktur berisi ${stats.diseaseCount} topik klinis pada ${stats.categoryCount} domain organ (ICD-10, manifestasi gejala, kriteria diagnosis, terapi lini pertama, dan kriteria rujukan). Disusun sebagai referensi alat bantu keputusan klinis (non-medical-device CDSS), bukan pengganti penilaian medis profesional.`,
        url,
        inLanguage: 'id-ID',
        creator: { '@id': FOUNDER_ID },
        publisher: { '@id': ORG_ID },
        license: toAbsoluteUrl('/terms'),
        usageInfo:
          'Alat bantu referensi klinis (Clinical Decision Support). Bukan pengganti penilaian medis profesional dan belum terdaftar sebagai alat kesehatan resmi.',
        variableMeasured: [
          'ICD-10 classification code',
          'Clinical definition',
          'Symptoms',
          'Diagnostic criteria',
          'First-line pharmacotherapy',
          'Referral red flags',
        ],
        keywords: [
          'Referensi layanan primer',
          'ICD-10',
          'FKTP',
          'Puskesmas',
          'Clinical Decision Support',
          'Indonesian Primary Care',
        ],
      },
      buildBreadcrumbListNode([
        { name: 'Beranda', path: '/' },
        { name: 'Sentrapedia', path: '/sentrapedia' },
      ]),
    ],
  }
}

export function buildSentraWikiJsonLd() {
  const url = toAbsoluteUrl('/sentrawiki')
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        headline: 'Abyss Monorepo — SentraWiki',
        description:
          'Dokumentasi arsitektur AI-native, engine Crown Jewel, tata kelola AGENTS.md, Zero PHI in Logs, dan postur kepatuhan platform Sentra Healthcare AI.',
        url,
        mainEntityOfPage: url,
        inLanguage: 'id-ID',
        isPartOf: { '@id': WEBSITE_ID },
        author: { '@id': FOUNDER_ID },
        publisher: { '@id': ORG_ID },
      },
      buildBreadcrumbListNode([
        { name: 'Beranda', path: '/' },
        { name: 'SentraWiki', path: '/sentrawiki' },
      ]),
    ],
  }
}

export function buildEkosistemJsonLd(
  products: Array<{ name: string; domain: string; desc: string }>
) {
  const url = toAbsoluteUrl('/ekosistem')
  const listId = `${url}#itemlist`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Ekosistem Modul & Produk — Sentra Healthcare AI',
        description:
          'Direktori platform kecerdasan klinis modular Sentra Healthcare AI — mulai dari mesin diagnostik AADI, asisten suara Audrey, hingga dashboard operasi klinis.',
        inLanguage: 'id-ID',
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORG_ID },
        mainEntity: { '@id': listId },
      },
      {
        '@type': 'ItemList',
        '@id': listId,
        name: 'Ekosistem Produk Sentra Healthcare AI',
        numberOfItems: products.length,
        itemListElement: products.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: product.name,
            applicationCategory: 'HealthApplication',
            applicationSubCategory: product.domain,
            operatingSystem: 'Web',
            description: product.desc,
            provider: { '@id': ORG_ID },
          },
        })),
      },
      buildBreadcrumbListNode([
        { name: 'Beranda', path: '/' },
        { name: 'Ekosistem', path: '/ekosistem' },
      ]),
    ],
  }
}

export function buildInsightsJsonLd(
  items: Array<{
    title: string
    description: string
    date: string
    href: string
    image: string
    category: string
  }>
) {
  const url = toAbsoluteUrl('/insights')
  const listId = `${url}#itemlist`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Sentra Insights — Publikasi & Hipotesis Klinis',
        description:
          'Daftar publikasi orisinal dr. Ferdi Iskandar tentang clinical trajectory modeling, diagnostic course correction, dan kecerdasan buatan medis.',
        inLanguage: 'id-ID',
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORG_ID },
        mainEntity: { '@id': listId },
      },
      {
        '@type': 'ItemList',
        '@id': listId,
        name: 'Publikasi Sentra Insights',
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Article',
            headline: item.title,
            description: item.description,
            datePublished: item.date,
            url: item.href,
            image: item.image,
            articleSection: item.category,
            author: { '@id': FOUNDER_ID },
            publisher: { '@id': ORG_ID },
          },
        })),
      },
      buildBreadcrumbListNode([
        { name: 'Beranda', path: '/' },
        { name: 'Insights', path: '/insights' },
      ]),
    ],
  }
}

export function buildDiseaseJsonLd(input: {
  disease: {
    id: number
    nama: string
    kategori: string
    kode: string
    definisi: string
    gejala: string[]
    diagnosis: string
    terapi: string
    rujukan: string
  }
  slug: string
  categoryName: string
  lastReviewed?: string
  dateModified?: string
}) {
  const path = `/sentrapedia/${input.slug}`
  const url = toAbsoluteUrl(path)
  const conditionId = `${url}#condition`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${url}#webpage`,
        url,
        name: `${input.disease.nama} (ICD-10 ${input.disease.kode}) — Sentrapedia`,
        description: input.disease.definisi,
        inLanguage: 'id-ID',
        ...(input.lastReviewed ? { lastReviewed: input.lastReviewed } : {}),
        ...(input.dateModified ? { dateModified: input.dateModified } : {}),
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': conditionId },
        mainEntity: { '@id': conditionId },
        author: { '@id': FOUNDER_ID },
        publisher: { '@id': ORG_ID },
        medicalAudience: {
          '@type': 'MedicalAudience',
          audienceType: 'Clinician',
        },
      },
      {
        '@type': 'MedicalCondition',
        '@id': conditionId,
        name: input.disease.nama,
        description: input.disease.definisi,
        url,
        code: {
          '@type': 'MedicalCode',
          codeValue: input.disease.kode,
          codingSystem: 'ICD-10',
        },
        signOrSymptom: input.disease.gejala.map((symptom) => ({
          '@type': 'MedicalSymptom',
          name: symptom,
        })),
        typicalTest: {
          '@type': 'MedicalTest',
          name: `Kriteria Diagnosis ${input.disease.nama}`,
          description: input.disease.diagnosis,
        },
        possibleTreatment: {
          '@type': 'MedicalTherapy',
          name: `Protokol Tatalaksana Lini Pertama ${input.disease.nama}`,
          description: input.disease.terapi,
        },
        relevantSpecialty: {
          '@type': 'MedicalSpecialty',
          name: input.categoryName,
        },
      },
      buildBreadcrumbListNode([
        { name: 'Beranda', path: '/' },
        { name: 'Sentrapedia', path: '/sentrapedia' },
        { name: input.disease.nama, path },
      ]),
    ],
  }
}
