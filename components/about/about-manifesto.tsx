import { Reveal } from '@/components/reveal'

export function AboutManifesto() {
  return (
    <section aria-labelledby="misi-title" className="border-t border-border">
      <div className="mx-auto flex max-w-4xl flex-col gap-10 px-6 py-28 md:py-44">
        <Reveal>
          <h2 id="misi-title" className="text-base font-semibold text-silver md:text-lg">
            Misi kami
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-balance md:text-5xl md:leading-[1.1]">
            Kami percaya setiap bisnis yang sah berhak menerima pembayaran.{' '}
            <span className="text-silver">
              Di mana pun pelanggannya berada. Apa pun sektornya. Dengan cara yang mereka pilih.
            </span>
          </p>
        </Reveal>
        <Reveal delay={200} className="grid gap-8 pt-6 md:grid-cols-2 md:gap-12">
          <p className="leading-relaxed text-silver">
            Sistem pembayaran tradisional dibangun untuk dunia yang lebih kecil. Mereka menolak
            sektor yang dianggap berisiko, memperlambat settlement berhari-hari, dan memaksa
            pelanggan memakai metode yang tidak mereka gunakan.
          </p>
          <p className="leading-relaxed text-silver">
            CODA dibangun untuk membalik itu. Satu integrasi membuka akses ke e-wallet, transfer
            bank, QR, dan kanal lokal lainnya — dengan settlement T+0 dalam USDT dan tata kelola
            setara enterprise.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
