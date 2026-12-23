"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { Brand } from "@/components/layout/Brand";

const POINTS = [
  "Progres tutorial tersimpan",
  "Riwayat chat ikut tersimpan",
  "Bisa dilanjutkan dari perangkat lain",
];

export function AuthVisual({ mode }: { mode: "masuk" | "daftar" }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const sync = () => setShowVideo(desktop.matches);
    sync();
    desktop.addEventListener("change", sync);
    return () => desktop.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      video.pause();
      return;
    }
    void video.play().catch(() => {});
  }, [showVideo]);

  return (
    <aside className="relative hidden overflow-hidden bg-forest lg:flex lg:w-[52%] xl:w-[55%]">
      {showVideo ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src="/videos/hero-landfill.mp4"
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : null}

      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,35,23,0.72)_0%,rgba(18,44,29,0.58)_45%,rgba(12,30,20,0.9)_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full flex-col justify-between p-10 xl:p-14">
        <Brand onDark />

        <div className="auth-rise max-w-xl">
          <Image
            src="/mascot/rubah-sapa.svg"
            alt=""
            width={64}
            height={64}
            className="h-14 w-14 sm:h-16 sm:w-16"
          />
          <h2 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-white xl:text-5xl">
            Pilah sampah dengan yakin.
          </h2>
          <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-cream/80">
            {mode === "daftar"
              ? "Simpan progres tutorial dan riwayat tanya Sirkula dalam satu akun."
              : "Masuk untuk melanjutkan progres tutorial dan riwayat tanya Sirkula."}
          </p>
        </div>

        <ul className="auth-rise auth-rise-delay flex flex-col gap-2 text-sm text-cream/80">
          {POINTS.map((point) => (
            <li key={point} className="inline-flex items-center gap-2.5">
              <AppIcon name="check" className="h-4 w-4 shrink-0 text-fox" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
