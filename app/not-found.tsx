import Image from "next/image";
import Link from "next/link";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { AppIcon } from "@/components/ui/AppIcon";
import { GlassPanel } from "@/components/ui/GlassPanel";

export default function NotFound() {
  return (
    <SiteFrame>
      <div className="page-container flex min-h-[70vh] items-center py-10">
      <GlassPanel className="mx-auto w-full max-w-xl p-6 text-center sm:p-10">
        <Image
          src="/mascot/rubah-bingung.svg"
          alt="Maskot rubah Sirkula tampak bingung"
          width={120}
          height={120}
          className="mx-auto h-24 w-24 sm:h-28 sm:w-28"
        />
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
          Halaman tidak ditemukan
        </p>
        <h1 className="mt-2 font-sans text-2xl leading-tight text-forest sm:text-3xl">
          Sepertinya kamu tersesat di luar jalur.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-forest/75">
          Halaman yang kamu cari tidak tersedia. Mari kembali ke beranda atau
          cari lokasi bank sampah terdekat.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-fox-deep px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#964514]"
          >
            Kembali ke Beranda
            <AppIcon name="arrow-right" className="h-4 w-4" />
          </Link>
          <Link
            href="/peta"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-forest/15 bg-cream/70 px-6 text-sm font-semibold text-forest transition-colors duration-300 hover:bg-cream"
          >
            Buka Peta
          </Link>
        </div>
      </GlassPanel>
      </div>
    </SiteFrame>
  );
}
