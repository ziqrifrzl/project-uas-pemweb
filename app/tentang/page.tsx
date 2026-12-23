import type { Metadata } from "next";
import Image from "next/image";
import { AppIcon } from "@/components/ui/AppIcon";
import { GlassPanel } from "@/components/ui/GlassPanel";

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
    <div className="page-container pb-10 pt-6 sm:pb-14 sm:pt-8 md:pt-10">
      <GlassPanel className="overflow-hidden p-6 sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              Tentang
            </p>
            <h1 className="mt-2 font-sans text-3xl leading-tight text-forest sm:text-4xl md:text-5xl">
              Sirkula
            </h1>
            <p className="mt-4 text-base leading-relaxed text-forest/80">
              Sirkula adalah panduan digital yang menyatukan edukasi pemilahan
              sampah, pencarian TPS dan bank sampah terdekat, tanya jawab
              singkat, serta tutorial daur ulang dalam satu tempat.
            </p>
          </div>
          <Image
            src="/mascot/rubah-senang.svg"
            alt="Maskot rubah Sirkula tersenyum"
            width={140}
            height={140}
            className="h-28 w-28 shrink-0 self-start sm:h-36 sm:w-36"
          />
        </div>
      </GlassPanel>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <GlassPanel className="p-6 sm:p-8">
          <h2 className="font-sans text-2xl text-forest">Latar Belakang</h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-forest/80">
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
        </GlassPanel>

        <GlassPanel className="p-6 sm:p-8">
          <h2 className="font-sans text-2xl text-forest">Kaitan dengan SDGs</h2>
          <div className="mt-4 space-y-4">
            {SDGS.map((sdg) => (
              <div
                key={sdg.number}
                className="rounded-2xl border border-forest/10 bg-cream/60 p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf">
                  {sdg.number}
                </p>
                <h3 className="mt-1 font-sans text-lg leading-snug text-forest">
                  {sdg.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-forest/75">
                  {sdg.description}
                </p>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>

      <GlassPanel className="mt-6 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-fox/15 text-[#9a4a12]">
            <AppIcon name="sparkles" className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-sans text-2xl text-forest">Pengembangan Selanjutnya</h2>
            <p className="mt-2 text-sm leading-relaxed text-forest/75">
              Fitur-fitur berikut belum tersedia di versi saat ini dan sedang
              direncanakan untuk pengembangan berikutnya.
            </p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {NEXT_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-dashed border-forest/20 bg-cream/50 p-4"
            >
              <h3 className="font-sans text-lg text-forest">{feature.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-forest/75">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs leading-relaxed text-forest/75">
          Data lokasi pada halaman peta masih berupa contoh dan perlu diganti
          dengan data riil sebelum digunakan untuk keperluan nyata.
        </p>
      </GlassPanel>
    </div>
  );
}
