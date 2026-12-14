import { Eye, Globe2, Timer, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const PRINCIPLES: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Globe2,
    title: 'Lokal di setiap tempat.',
    body: 'Kami tidak memaksa satu cara membayar untuk semua orang. Setiap market hadir dengan metode yang benar-benar dipakai penduduknya.',
  },
  {
    icon: Timer,
    title: 'Kecepatan sebagai standar.',
    body: 'Settlement T+0 dalam USDT bukan fitur premium. Itu titik awal. Modal Anda tidak seharusnya tertahan.',
  },
  {
    icon: Eye,
    title: 'Transparan sepenuhnya.',
    body: 'Biaya, limit, dan rekonsiliasi terbuka sejak hari pertama. Tidak ada biaya tersembunyi, tidak ada kejutan di akhir bulan.',
  },
]

export function AboutPrinciples() {
  return (
    <section aria-labelledby="prinsip-title" className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <p className="text-base font-semibold text-silver md:text-lg">Prinsip</p>
          <h2
            id="prinsip-title"
            className="font-display text-4xl font-semibold leading-tight tracking-[-0.03em] text-balance md:text-6xl"
          >
            Sederhana di permukaan.
            <br className="hidden md:block" />{' '}
            <span className="text-silver">Presisi di dalamnya.</span>
          </h2>
        </Reveal>
        <ul className="grid gap-4 md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={i * 110}
              className="flex min-h-80 flex-col justify-between gap-10 rounded-3xl bg-graphite p-8 md:p-10"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-link/15 text-link">
                <p.icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance">
                  {p.title}
                </h3>
                <p className="leading-relaxed text-silver">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
