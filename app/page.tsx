import Link from "next/link";
import { HeroSection } from "@/components/home/HeroSection";
import { AppIcon } from "@/components/ui/AppIcon";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { NavIcon } from "@/components/ui/NavIcon";
import type { NavIconName } from "@/lib/config/navigation";

const FEATURES: {
  href: string;
  title: string;
  description: string;
  icon: NavIconName;
}[] = [
  {
    href: "/peta",
    title: "Peta TPS & Bank Sampah",
    description:
      "Temukan titik penyaluran terdekat, lihat detail, lalu buka rutenya.",
    icon: "peta",
  },
  {
    href: "/edukasi",
    title: "Edukasi",
    description:
      "Baca artikel singkat, fakta interaktif, dan coba kalkulator timbulan sampah.",
    icon: "edukasi",
  },
  {
    href: "/chat",
    title: "Tanya Sirkula",
    description:
      "Tanyakan jenis sampah yang membuatmu ragu dan dapatkan jawaban singkat.",
    icon: "chat",
  },
  {
    href: "/galeri",
    title: "Galeri & Tutorial",
    description:
      "Ikuti langkah daur ulang sederhana dari sampah rumah tangga sehari-hari.",
    icon: "galeri",
  },
];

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
    <div className="pb-10 sm:pb-14">
      <HeroSection />

      <section className="page-container mt-12 sm:mt-16" aria-labelledby="fitur-heading">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
            Satu tempat untuk semua langkah
          </p>
          <h2
            id="fitur-heading"
            className="mt-2 font-sans text-2xl leading-tight text-forest sm:text-3xl md:text-4xl"
          >
            Dari memahami cara memilah sampai menemukan titik penyaluran.
          </h2>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <Link key={feature.href} href={feature.href} className="group rounded-[1.75rem]">
              <GlassPanel className="flex h-full flex-col p-5 transition-transform duration-300 group-hover:-translate-y-1 sm:p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-leaf/15 text-leaf">
                  <NavIcon name={feature.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-sans text-xl leading-snug text-forest">
                  {feature.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-forest/75">
                  {feature.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf transition-transform duration-300 group-hover:translate-x-0.5">
                  Buka
                  <AppIcon name="arrow-right" className="h-4 w-4" />
                </span>
              </GlassPanel>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-container mt-12 sm:mt-16" aria-labelledby="statistik-heading">
        <GlassPanel className="p-6 sm:p-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              Kenapa Sirkula hadir
            </p>
            <h2
              id="statistik-heading"
              className="mt-2 font-sans text-2xl leading-tight text-forest sm:text-3xl"
            >
              Masalahnya besar, tetapi langkah pertama selalu bisa dimulai dari rumah.
            </h2>
          </div>
          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.value}
                className="rounded-2xl border border-forest/10 bg-cream/60 p-4 sm:p-5"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <p className="font-sans text-3xl leading-none text-forest">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-forest/80">
                    {stat.label}
                  </p>
                  <p
                    className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-[11px] font-medium ${
                      stat.highlight
                        ? "bg-fox/15 text-[#8a4412]"
                        : "bg-cream/70 text-forest/75"
                    }`}
                  >
                    {stat.note}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs leading-relaxed text-forest/75">
            Angka statistik di atas berasal dari literatur dan survei awal tim.
            Verifikasi kembali sumber resminya sebelum ditampilkan sebagai data
            final.
          </p>
        </GlassPanel>
      </section>
    </div>
  );
}
