"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { AppIcon } from "@/components/ui/AppIcon";
import { GlassPanel } from "@/components/ui/GlassPanel";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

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
        <h1 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-forest sm:text-4xl">
          Ada kendala saat memuat halaman
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-forest/75">
          Coba muat ulang sebentar lagi. Kalau masih terjadi, kembali ke beranda
          atau buka halaman lain.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-fox-deep px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#964514]"
          >
            <AppIcon name="refresh" className="h-4 w-4" />
            Coba lagi
          </button>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-forest/15 bg-cream/70 px-6 text-sm font-semibold text-forest transition-colors duration-300 hover:bg-cream"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </GlassPanel>
      </div>
    </SiteFrame>
  );
}
