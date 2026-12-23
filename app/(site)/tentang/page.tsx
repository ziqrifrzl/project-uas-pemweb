import type { Metadata } from "next";
import Image from "next/image";
import { AppIcon } from "@/components/ui/AppIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Tentang Sirkula",
};

const SDGS = [
  {
    number: "SDG 11",
    title: "Kota dan Permukiman yang Berkelanjutan",
    description:
      "Mengurangi sampah yang berakhir di TPA dan mendorong pengelolaan sampah dari sumbernya.",
  },
  {
    number: "SDG 12",
    title: "Konsumsi dan Produksi yang Bertanggung Jawab",
    description:
      "Mendorong pemilahan, daur ulang, dan pemanfaatan kembali barang agar bernilai guna.",
  },
];

const NEXT_FEATURES = [
  {
    title: "Scan Sampah",
    description:
      "Identifikasi jenis sampah lewat kamera dan rekomendasi pengelolaan instan.",
  },
  {
    title: "Lapak Belanja",
    description:
      "Wadah jual beli produk daur ulang dan ekonomi kreatif berbasis sampah.",
  },
  {
    title: "Poin, Level, dan Leaderboard",
    description:
      "Sistem motivasi untuk menjaga konsistensi kebiasaan memilah sampah.",
  },
  {
    title: "Notifikasi Pengingat",
    description:
      "Pengingat jadwal dan aktivitas pengelolaan sampah agar kebiasaan tetap terjaga.",
  },
];

export default function TentangPage() {
  return (
    <div className="pb-12 sm:pb-16">
      <section className="page-container pt-6 sm:pt-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="max-w-3xl">
            <h1 className="text-balance font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-forest sm:text-5xl lg:text-6xl">
              Mengapa Sirkula ada.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-forest/75 sm:text-lg">
              Sirkula adalah panduan digital yang menyatukan edukasi pemilahan
              sampah, pencarian TPS dan bank sampah terdekat, tanya jawab
              singkat, serta tutorial daur ulang dalam satu tempat.
            </p>
          </div>
          <Image
            src="/mascot/rubah-senang.svg"
            alt=""
            width={160}
            height={160}
            priority
            className="hidden h-32 w-32 justify-self-end lg:block xl:h-40 xl:w-40"
          />
        </div>
      </section>

      <div className="page-container mt-8 space-y-12 sm:mt-10 sm:space-y-16">
        <section
          className="grid gap-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-12"
          aria-labelledby="latar-heading"
        >
          <SectionHeading id="latar-heading" title="Latar belakang." />
          <div className="space-y-4 text-base leading-relaxed text-forest/80">
            <p>
              Banyak orang peduli pada lingkungan, tetapi ragu saat memilah
              sampah karena takut salah. Informasi yang tersedia pun tersebar,
              tidak kontekstual, dan sering berhenti pada tahap memberi tahu.
            </p>
            <p>
              Sirkula dirancang untuk menemani dua kebutuhan utama: membantu
              Ardi, mahasiswa yang ingin mulai memilah tanpa membaca teori
              panjang, dan Rina, ibu rumah tangga yang membutuhkan panduan
              praktis serta lokasi penyaluran sampah yang bernilai.
            </p>
            <p>
              Setiap fitur diarahkan pada satu alur sederhana: pahami jenis
              sampah, lakukan langkah nyata, lalu salurkan ke tempat yang tepat.
            </p>
          </div>
        </section>

        <section
          className="rounded-[2rem] bg-sage/35 p-6 text-forest sm:p-10"
          aria-labelledby="sdg-heading"
        >
          <div className="max-w-2xl">
            <h2
              id="sdg-heading"
              className="text-balance font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-forest sm:text-4xl"
            >
              Kaitan dengan SDGs
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-forest/75 sm:text-base">
              Dua tujuan pembangunan berkelanjutan yang paling dekat dengan
              cara kerja Sirkula.
            </p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {SDGS.map((sdg) => (
              <article
                key={sdg.number}
                className="rounded-[1.5rem] border border-forest/10 bg-paper p-5 sm:p-6"
              >
                <p className="font-display text-2xl font-bold text-fox-deep">
                  {sdg.number}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug text-forest">
                  {sdg.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-forest/75">
                  {sdg.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="card-panel rounded-[2rem] p-6 sm:p-10"
          aria-labelledby="next-heading"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-fox/15 text-fox-deep">
              <AppIcon name="sparkles" className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="next-heading"
                className="text-balance font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-forest sm:text-4xl"
              >
                Pengembangan selanjutnya
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-forest/75 sm:text-base">
                Fitur-fitur berikut belum tersedia di versi saat ini dan sedang
                direncanakan untuk pengembangan berikutnya.
              </p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {NEXT_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-[1.5rem] border border-dashed border-forest/20 bg-cream/50 p-5"
              >
                <h3 className="font-display text-xl font-semibold leading-snug text-forest">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-forest/75">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-forest/75">
            Data lokasi pada halaman peta masih berupa contoh dan perlu diganti
            dengan data riil sebelum digunakan untuk keperluan nyata.
          </p>
        </section>
      </div>
    </div>
  );
}
