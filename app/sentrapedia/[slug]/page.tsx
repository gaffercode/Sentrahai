// Architected and built by Drferdi.
// Sentrapedia — Static Programmatic Reference Page per SKDI 4A Condition
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ClipboardList,
  Pill,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import {
  DISEASES,
  getAdjacentDiseases,
  getCategoryName,
  getDiseaseBySlug,
  getDiseaseSlug,
  getRelatedDiseases,
} from '@/components/sentrapedia/data'
import { layoutGovernance, typeGovernance } from '@/lib/design-governance'
import { buildDiseaseJsonLd, buildPageMetadata } from '@/lib/seo'
import { cn } from '@/lib/utils'

export const dynamicParams = false

interface DiseasePageProps {
  params: Promise<{ slug: string }>
}

function buildMetaDescription(nama: string, kode: string, definisi: string): string {
  const prefix = `${nama} (ICD-10 ${kode}, SKDI 4A): `
  const maxTotal = 158
  const remaining = maxTotal - prefix.length
  if (definisi.length <= remaining) {
    return `${prefix}${definisi}`
  }
  const clipped = definisi.slice(0, Math.max(40, remaining - 1))
  const lastSpace = clipped.lastIndexOf(' ')
  const clean = lastSpace > 30 ? clipped.slice(0, lastSpace) : clipped
  return `${prefix}${clean.replace(/[.,;:\s]+$/, '')}…`
}

export async function generateStaticParams() {
  return DISEASES.map((disease) => ({
    slug: getDiseaseSlug(disease),
  }))
}

export async function generateMetadata({ params }: DiseasePageProps): Promise<Metadata> {
  const { slug } = await params
  const disease = getDiseaseBySlug(slug)
  if (!disease) return {}

  const title = `${disease.nama} (ICD-10 ${disease.kode}) — Sentrapedia`
  const description = buildMetaDescription(disease.nama, disease.kode, disease.definisi)

  return buildPageMetadata({
    title,
    description,
    path: `/sentrapedia/${slug}`,
    ogTitle: `${disease.nama} (ICD-10 ${disease.kode}) | Sentrapedia`,
    ogDescription: description,
    ogImage: '/sentrapedia/opengraph-image',
    ogImageAlt: `${disease.nama} — Referensi Klinis SKDI 4A Sentrapedia`,
    type: 'article',
  })
}

export default async function SentrapediaConditionPage({ params }: DiseasePageProps) {
  const { slug } = await params
  const disease = getDiseaseBySlug(slug)
  if (!disease) {
    notFound()
  }

  const categoryName = getCategoryName(disease.kategori)
  const related = getRelatedDiseases(disease, 6)
  const { prev, next } = getAdjacentDiseases(disease)
  const jsonLd = buildDiseaseJsonLd({
    disease,
    slug,
    categoryName,
  })

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-accent selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="flex-1 bg-background text-foreground">
        <div
          className={cn(
            layoutGovernance.container.reading,
            layoutGovernance.sectionX,
            'pt-32 pb-20 md:pt-36 md:pb-24'
          )}
        >
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted/70"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted/40" aria-hidden="true" />
            <Link href="/sentrapedia" className="hover:text-accent transition-colors">
              Sentrapedia
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted/40" aria-hidden="true" />
            <span className="text-foreground/90" aria-current="page">
              {disease.nama}
            </span>
          </nav>

          <article>
            {/* Header & Direct-Answer Summary */}
            <header className="border-b border-muted/20 pb-10">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
                  ICD-10: {disease.kode}
                </span>
                <span className="border border-muted/25 bg-foreground/[0.02] px-2.5 py-1 font-mono text-[11px] uppercase tracking-widest text-foreground/85">
                  SKDI 4A · Tuntas di FKTP
                </span>
                <span className="border border-muted/20 px-2.5 py-1 font-mono text-[11px] uppercase tracking-widest text-muted/80">
                  {categoryName}
                </span>
              </div>

              <h1
                className={cn(
                  typeGovernance.editorialDisplay,
                  'text-[36px] leading-[1.08] md:text-[56px] text-white text-balance'
                )}
              >
                {disease.nama}
              </h1>

              {/* Signature divider */}
              <div className="mt-6 flex max-w-[240px] items-center gap-4" aria-hidden="true">
                <span className="h-px flex-1 bg-accent/60" />
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="h-px flex-1 bg-accent/60" />
              </div>

              {/* Direct-answer definition block for clinicians & AI search */}
              <p className="mt-6 max-w-3xl font-inter text-base md:text-lg leading-relaxed text-foreground/90">
                {disease.definisi}
              </p>

              {/* Clinical curation attribution */}
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted/75">
                <span className="inline-flex items-center gap-1.5 text-accent">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Kurasi Medis: dr. Ferdi Iskandar
                </span>
                <span aria-hidden="true">·</span>
                <span>Entitas #{String(disease.id).padStart(3, '0')} dari 144 SKDI 4A</span>
                <span aria-hidden="true">·</span>
                <span>Diperbarui Desember 2026</span>
              </div>
            </header>

            {/* Clinical Reference Sections */}
            <div className="mt-10 grid gap-8 max-w-3xl">
              {/* 01 · Gejala Klinis */}
              <section className="border border-muted/20 bg-foreground/[0.015] p-6 md:p-8">
                <div className="flex items-center gap-2.5 mb-3">
                  <Stethoscope className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className={cn(typeGovernance.monoMeta, 'text-accent font-bold')}>
                    01 · Manifestasi Klinis
                  </span>
                </div>
                <h2
                  className={cn(
                    typeGovernance.editorialDisplay,
                    'text-2xl text-white text-balance mb-4'
                  )}
                >
                  Gejala Klinis {disease.nama}
                </h2>
                <ul className="space-y-2.5">
                  {disease.gejala.map((symptom) => (
                    <li
                      key={symptom}
                      className="flex items-start gap-3 font-inter text-sm md:text-base leading-relaxed text-foreground/90"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 02 · Kriteria Diagnosis */}
              <section className="border border-muted/20 bg-[#141311] p-6 md:p-8">
                <div className="flex items-center gap-2.5 mb-3">
                  <ClipboardList className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className={cn(typeGovernance.monoMeta, 'text-accent font-bold')}>
                    02 · Evaluasi & Penunjang
                  </span>
                </div>
                <h2
                  className={cn(
                    typeGovernance.editorialDisplay,
                    'text-2xl text-white text-balance mb-4'
                  )}
                >
                  Kriteria Diagnosis &amp; Pemeriksaan Penunjang
                </h2>
                <p className="font-inter text-sm md:text-base leading-relaxed text-foreground/90">
                  {disease.diagnosis}
                </p>
              </section>

              {/* 03 · Protokol Tatalaksana */}
              <section className="border border-muted/25 bg-[#111110] p-6 md:p-8">
                <div className="flex items-center gap-2.5 mb-3">
                  <Pill className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className={cn(typeGovernance.monoMeta, 'text-accent font-bold')}>
                    03 · Farmakoterapi & Edukasi
                  </span>
                </div>
                <h2
                  className={cn(
                    typeGovernance.editorialDisplay,
                    'text-2xl text-white text-balance mb-4'
                  )}
                >
                  Protokol Tatalaksana Lini Pertama
                </h2>
                <p className="font-inter text-sm md:text-base leading-relaxed text-foreground/95">
                  {disease.terapi}
                </p>
              </section>

              {/* 04 · Indikasi Rujukan (Red Flags) */}
              <section className="border border-[#e65a4c]/30 bg-[#e65a4c]/[0.05] p-6 md:p-8">
                <div className="flex items-center gap-2.5 mb-3">
                  <AlertTriangle className="h-4 w-4 text-[#e65a4c]" aria-hidden="true" />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#e65a4c]">
                    04 · Red Flags &amp; Eskalasi
                  </span>
                </div>
                <h2
                  className={cn(
                    typeGovernance.editorialDisplay,
                    'text-2xl text-white text-balance mb-4'
                  )}
                >
                  Indikasi Rujukan ke Faskes Lanjutan
                </h2>
                <p className="font-inter text-sm md:text-base leading-relaxed text-[#f5b4ad]">
                  {disease.rujukan}
                </p>
              </section>

              {/* 05 · Dasar Regulasi & Disclaimer Klinis */}
              <section className="border-t border-muted/20 pt-8">
                <h2
                  className={cn(
                    typeGovernance.editorialDisplay,
                    'text-xl text-white text-balance mb-4'
                  )}
                >
                  Dasar Regulasi &amp; Batasan Klinis
                </h2>
                <div className="flex flex-wrap gap-2 mb-5">
                  {[
                    'SKDI Tingkat Kemampuan 4A',
                    'Acuan PPK FKTP: KMK 1186/2022 jo. KMK 1936/2022',
                    `ICD-10 (WHO): ${disease.kode}`,
                  ].map((ref) => (
                    <span
                      key={ref}
                      className="border border-muted/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted/80"
                    >
                      {ref}
                    </span>
                  ))}
                </div>
                <p className="font-inter text-xs md:text-sm leading-relaxed text-muted/80">
                  Acuan umum ini tidak menunjukkan verifikasi klinis per kondisi. Sentrapedia merupakan
                  kompendium referensi pendukung keputusan klinis (Clinical
                  Decision Support System) dan bukan pengganti pemeriksaan medis langsung maupun
                  alat kesehatan terdaftar. Seluruh keputusan diagnosis, dosis farmakoterapi, dan
                  rujukan tetap menjadi tanggung jawab penuh dokter dan tenaga kesehatan berlisensi.
                </p>
              </section>
            </div>
          </article>

          {/* Related Conditions in Same Organ Domain */}
          {related.length > 0 && (
            <section className="mt-16 border-t border-muted/20 pt-12">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className={typeGovernance.monoMeta}>Domain Organ Terkait</p>
                  <h2 className={cn(typeGovernance.editorialDisplay, 'mt-1 text-2xl text-white')}>
                    Kondisi Lain dalam {categoryName}
                  </h2>
                </div>
                <Link
                  href="/sentrapedia"
                  className="font-mono text-xs uppercase tracking-widest text-accent hover:underline"
                >
                  Lihat Semua 144 Kondisi
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/sentrapedia/${getDiseaseSlug(item)}`}
                    className="group flex flex-col justify-between border border-muted/20 bg-foreground/[0.01] p-5 transition-colors hover:border-accent/50 hover:bg-foreground/[0.025]"
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                        ICD-10: {item.kode}
                      </span>
                      <h3 className="mt-2 font-jakarta text-base font-semibold text-white group-hover:text-accent transition-colors">
                        {item.nama}
                      </h3>
                      <p className="mt-2 line-clamp-2 font-inter text-xs leading-relaxed text-muted/80">
                        {item.definisi}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted/70 group-hover:text-accent">
                      Buka Referensi
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Adjacent Navigation */}
          <nav
            aria-label="Navigasi kondisi Sentrapedia"
            className="mt-12 grid grid-cols-1 gap-4 border-t border-muted/20 pt-8 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/sentrapedia/${getDiseaseSlug(prev)}`}
                className="group flex items-center gap-3 border border-muted/20 p-4 transition-colors hover:border-accent/50"
              >
                <ArrowLeft
                  className="h-4 w-4 shrink-0 text-muted group-hover:text-accent"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted/70">
                    Kondisi Sebelumnya
                  </span>
                  <span className="mt-1 block truncate font-jakarta text-sm font-semibold text-white group-hover:text-accent">
                    {prev.nama}
                  </span>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                href={`/sentrapedia/${getDiseaseSlug(next)}`}
                className="group flex items-center justify-end gap-3 border border-muted/20 p-4 text-right transition-colors hover:border-accent/50"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted/70">
                    Kondisi Berikutnya
                  </span>
                  <span className="mt-1 block truncate font-jakarta text-sm font-semibold text-white group-hover:text-accent">
                    {next.nama}
                  </span>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-muted group-hover:text-accent"
                  aria-hidden="true"
                />
              </Link>
            ) : (
              <div />
            )}
          </nav>
        </div>
      </main>

      <Footer />
    </div>
  )
}
