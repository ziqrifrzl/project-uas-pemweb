"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AppIcon } from "@/components/ui/AppIcon";

export function HeroSection() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      videoRef.current?.pause();
      return;
    }

    let frame = 0;

    const updateParallax = () => {
      frame = 0;
      const offset = Math.min(window.scrollY, 700) * 0.14;
      if (sceneRef.current) {
        sceneRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
    };

    const handleScroll = () => {
      if (frame) {
        return;
      }
      frame = window.requestAnimationFrame(updateParallax);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <section className="relative isolate w-full overflow-hidden bg-[#12261a]">
      <div
        ref={sceneRef}
        className="hero-scene-parallax pointer-events-none absolute -inset-[4%]"
        aria-hidden="true"
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/videos/hero-landfill.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(14,35,23,0.72)_0%,rgba(18,44,29,0.68)_45%,rgba(12,30,20,0.86)_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh_-_4rem)] w-full max-w-6xl flex-col items-center justify-center px-4 pb-20 pt-14 text-center sm:min-h-[660px] sm:px-6 sm:pb-24 sm:pt-16 lg:min-h-[720px] lg:pb-28">
        <h1 className="max-w-5xl font-sans text-4xl font-semibold leading-[1.07] tracking-[-0.035em] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)] sm:text-5xl lg:text-6xl">
          Pilah sampah dengan <span className="text-fox">yakin</span>, salurkan
          ke tempat yang tepat.
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          Sirkula membantu masyarakat kota memahami cara memilah sampah rumah
          tangga dan menemukan TPS atau bank sampah terdekat.
        </p>

        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/peta"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-fox-deep px-7 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(181,84,25,0.8)] transition-colors duration-300 hover:bg-[#964514] sm:w-auto"
          >
            Cari Bank Sampah
            <AppIcon name="arrow-right" className="h-4 w-4" />
          </Link>
          <Link
            href="/edukasi"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white px-7 text-sm font-semibold text-forest shadow-sm transition-colors duration-300 hover:bg-cream sm:w-auto"
          >
            Mulai Belajar
          </Link>
        </div>
      </div>
    </section>
  );
}
