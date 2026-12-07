// Architected and built by Drferdi.
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import { layoutGovernance, typeGovernance } from '@/lib/design-governance'
import { cn } from '@/lib/utils'

const RECOVERY_LINKS = [
  {
    href: '/',
    label: 'Beranda',
    description: 'Gambaran umum Sentra AI, simulasi klinis, dan hasil validasi pilot.',
  },
  {
    href: '/sentrapedia',
    label: 'Sentrapedia',
    description: 'Kompendium 144 kondisi klinis SKDI 4A dan pemetaan ICD-10 layanan primer.',
  },
  {
    href: '/ekosistem',
    label: 'Ekosistem',
    description: 'Direktori modul klinis Sentra — AADI, Audrey, Dashboard, dan ReferraLink.',
  },
  {
    href: '/story',
    label: 'Our Story',
    description: 'Kisah pendirian Sentra, tim klinis, dan validasi di RSIA Melinda DHAI.',
  },
  {
    href: '/insights',
    label: 'Insights',
    description: 'Publikasi ilmiah dan hipotesis trajektori klinis oleh dr. Ferdi Iskandar.',
  },
] as const

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground font-inter">
      <Navbar />

      <main className="flex flex-1 items-center border-b border-muted/20 pt-32 pb-24">
        <div className={cn(layoutGovernance.container.body, layoutGovernance.sectionX, 'w-full')}>
          <div className="max-w-2xl">
            <p className={cn(typeGovernance.eyebrow, 'tabular-nums')}>
              Error 404 — Halaman Tidak Ditemukan
            </p>

            <h1 className="mt-4 font-jakarta text-4xl font-bold leading-[1.08] tracking-tight text-foreground text-balance md:text-6xl">
              Rute yang Anda cari tidak tersedia di{' '}
              <span className="text-accent">Sentraverse</span>.
            </h1>

            <div className="mt-6 flex max-w-[260px] items-center gap-4" aria-hidden="true">
              <span className="h-px flex-1 bg-accent/60" />
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="h-px flex-1 bg-accent/60" />
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted text-pretty md:text-lg">
              Tautan mungkin telah dipindahkan, kedaluwarsa, atau terdapat kesalahan penulisan alamat.
              Silakan kembali ke beranda atau lanjutkan ke salah satu halaman utama Sentra
              Healthcare AI di bawah ini.
            </p>

            <div className="mt-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-accent bg-accent px-5 py-2.5 font-jakarta text-sm font-semibold text-white transition-colors hover:bg-accent/90"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Kembali ke Beranda
              </Link>
            </div>
          </div>

          <section aria-labelledby="recovery-heading" className="mt-14 border-t border-muted/20 pt-10">
            <h2
              id="recovery-heading"
              className="font-jakarta text-xs font-bold uppercase tracking-[0.18em] text-muted"
            >
              Navigasi Pemulihan
            </h2>

            <nav aria-label="Halaman utama Sentra" className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RECOVERY_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col justify-between rounded-xl border border-muted/20 bg-background p-5 transition-colors hover:border-accent/60 hover:bg-foreground/[0.02]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-jakarta text-base font-semibold text-foreground transition-colors group-hover:text-accent">
                        {item.label}
                      </span>
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="shrink-0 text-muted transition-colors group-hover:text-accent"
                      />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted text-pretty">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-4 font-mono text-xs text-muted/70">{item.href}</span>
                </Link>
              ))}
            </nav>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
