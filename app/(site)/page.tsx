import Image from "next/image";
import Link from "next/link";
import { HeroSection } from "@/components/home/HeroSection";
import { AppIcon } from "@/components/ui/AppIcon";
import { NavIcon } from "@/components/ui/NavIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STATS = [
  {
    value: "60%",
    label:
      "sampah rumah tangga di Indonesia tidak dipilah sejak dari sumbernya (KLHK).",
    note: "Klaim perlu diverifikasi",
    highlight: true,
  },
  {
    value: "3,2 juta ton",
    label: "sampah plastik dihasilkan Indonesia per tahun (World Bank, 2021).",
    note: "World Bank, 2021",
    highlight: false,
  },
  {
    value: "78%",
    label: "responden survei tim tidak melakukan pemilahan sampah di rumah.",
    note: "Survei tim Sirkula",
    highlight: false,
  },
  {
    value: "84%",
    label: "responden kesulitan menemukan cara mendaur ulang sampah rumah tangga.",
    note: "Survei tim Sirkula",
    highlight: false,
  },
];

export default function HomePage() {
  return (
    <div className="pb-12 sm:pb-16">
      <HeroSection />

      <section
        className="page-container mt-14 sm:mt-20"
        aria-labelledby="fitur-heading"
      >
        <SectionHeading
          id="fitur-heading"
          title="Satu tempat untuk semua langkah."
          description="Dari memahami cara memilah sampai menemukan titik penyaluran terdekat."
        />

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12">
          <Link href="/peta" className="group h-full md:col-span-7">
            <article className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-forest p-6 text-cream transition-transform duration-300 group-hover:-translate-y-1 sm:p-8">
              <div className="flex items-start justify-between gap-6">
                <div className="max-w-md">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cream/10 text-fox">
                    <NavIcon name="peta" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-balance font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-4xl">
                    Peta TPS &amp; Bank Sampah
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base">
                    Temukan titik penyaluran terdekat, lihat detail, lalu buka
                    rutenya.
                  </p>
                </div>
                <span
                  className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-full border border-cream/15 sm:inline-flex md:h-32 md:w-32"
                  aria-hidden="true"
                >
                  <NavIcon name="peta" className="h-14 w-14 text-fox" />
                </span>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-fox transition-transform duration-300 group-hover:translate-x-1">
                Cari lokasi
                <AppIcon name="arrow-right" className="h-4 w-4" />
              </span>
            </article>
          </Link>

          <Link href="/edukasi" className="group h-full md:col-span-5">
            <article className="card-panel flex h-full min-h-[230px] flex-col rounded-[1.75rem] p-6 transition-transform duration-300 group-hover:-translate-y-1 sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf/10 text-leaf">
                <NavIcon name="edukasi" className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-forest sm:text-3xl">
                Edukasi
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-forest/75 sm:text-base">
                Baca artikel singkat, fakta interaktif, dan coba kalkulator
                timbulan sampah.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-leaf/10 px-3 py-1 text-xs font-semibold text-leaf">
                  Organik
                </span>
                <span className="rounded-full bg-sage/40 px-3 py-1 text-xs font-semibold text-forest">
                  Anorganik
                </span>
                <span className="rounded-full bg-fox/15 px-3 py-1 text-xs font-semibold text-fox-deep">
                  B3
                </span>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-leaf transition-transform duration-300 group-hover:translate-x-1">
                Mulai belajar
                <AppIcon name="arrow-right" className="h-4 w-4" />
              </span>
            </article>
          </Link>

          <Link href="/galeri" className="group h-full md:col-span-5">
            <article className="relative flex h-full min-h-[250px] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-forest p-6 text-cream sm:p-8">
              <Image
                src="/tutorials/pot-botol.jpg"
                alt=""
                fill
                sizes="(min-width: 768px) 42vw, 100vw"
                className="object-cover opacity-60 transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,34,24,0.12)_0%,rgba(13,34,24,0.9)_100%)]"
                aria-hidden="true"
              />
              <div className="relative">
                <span className="inline-flex items-center rounded-full bg-cream/15 px-3 py-1 text-xs font-semibold text-cream">
                  Tutorial daur ulang
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-3xl">
                  Galeri &amp; Tutorial
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/80">
                  Ikuti langkah daur ulang sederhana dari sampah rumah tangga
                  sehari-hari.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-fox transition-transform duration-300 group-hover:translate-x-1">
                  Lihat tutorial
                  <AppIcon name="arrow-right" className="h-4 w-4" />
                </span>
              </div>
            </article>
          </Link>

          <Link href="/chat" className="group h-full md:col-span-7">
            <article className="card-panel flex h-full min-h-[250px] flex-col justify-between gap-5 rounded-[1.75rem] p-6 sm:flex-row sm:items-end sm:p-8">
              <div className="max-w-md">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-fox/15 text-fox-deep">
                  <NavIcon name="chat" className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-forest sm:text-3xl">
                  Tanya Sirkula
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-forest/75 sm:text-base">
                  Tanyakan jenis sampah yang membuatmu ragu dan dapatkan
                  jawaban singkat.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-leaf transition-transform duration-300 group-hover:translate-x-1">
                  Mulai bertanya
                  <AppIcon name="arrow-right" className="h-4 w-4" />
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-cream/70 px-4 py-3 sm:max-w-[220px]">
                <Image
                  src="/mascot/rubah-sapa.svg"
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0"
                />
                <p className="text-sm font-medium leading-snug text-forest">
                  &ldquo;Kulit telur masuk sampah apa?&rdquo;
                </p>
              </div>
            </article>
          </Link>
        </div>
      </section>

      <section
        className="mt-16 bg-sage/30 py-14 sm:mt-20 sm:py-20"
        aria-labelledby="statistik-heading"
      >
        <div className="page-container">
          <div className="max-w-3xl">
            <h2
              id="statistik-heading"
              className="text-balance font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-forest sm:text-4xl"
            >
              Masalahnya besar, tetapi langkah pertama selalu bisa dimulai dari
              rumah.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-forest/75 sm:text-base">
              Beberapa angka yang perlu kita ketahui bersama.
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.value} className="border-t border-forest/15 pt-4">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <p
                    className={`font-display text-4xl font-bold leading-none tracking-[-0.03em] sm:text-5xl ${
                      stat.highlight ? "text-fox-deep" : "text-forest"
                    }`}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-forest/75">
                    {stat.label}
                  </p>
                  <p
                    className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      stat.highlight
                        ? "bg-fox/20 text-fox-deep"
                        : "bg-cream/70 text-forest/70"
                    }`}
                  >
                    {stat.note}
                  </p>
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-forest/65">
            Angka statistik di atas berasal dari literatur dan survei awal tim.
            Verifikasi kembali sumber resminya sebelum ditampilkan sebagai data
            final.
          </p>
        </div>
      </section>

      <section className="page-container mt-14 sm:mt-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-fox px-6 py-10 text-ink sm:px-12 sm:py-14">
          <div className="relative max-w-2xl">
            <h2 className="text-balance font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-4xl">
              Mulai dari satu langkah kecil hari ini.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/85 sm:text-base">
              Pilah satu jenis sampah dulu, atau tanyakan yang masih ragu ke
              Sirkula.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/chat"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest px-6 text-sm font-semibold text-cream transition-[background-color,transform] duration-200 ease-out hover:bg-ink active:translate-y-px"
              >
                Tanya Sirkula
                <AppIcon name="arrow-right" className="h-4 w-4" />
              </Link>
              <Link
                href="/peta"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/30 px-6 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-ink/10"
              >
                Cari bank sampah
              </Link>
            </div>
          </div>
          <Image
            src="/mascot/rubah-sapa.svg"
            alt=""
            width={180}
            height={180}
            className="pointer-events-none absolute -bottom-4 right-6 hidden h-36 w-36 sm:block md:h-44 md:w-44"
          />
        </div>
      </section>
    </div>
  );
}
