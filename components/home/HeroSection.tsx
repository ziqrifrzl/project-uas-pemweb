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
    <section className="relative isolate w-full overflow-hidden bg-[#0d2218]">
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
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(9,26,18,0.5)_0%,rgba(13,34,24,0.46)_42%,rgba(9,24,16,0.93)_100%)]"
        aria-hidden="true"
      />

      <div className="page-container relative z-10 flex min-h-[calc(100svh_-_4rem)] flex-col justify-end pb-14 pt-20 sm:pb-20 lg:pb-24">
        <div className="auth-rise max-w-4xl">
          <h1 className="text-balance font-display text-5xl font-semibold leading-[0.98] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            Pilah sampah dengan <span className="text-fox">yakin</span>, salurkan
            ke tempat yang tepat.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
            Sirkula membantu masyarakat kota memahami cara memilah sampah rumah
            tangga dan menemukan TPS atau bank sampah terdekat.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/peta"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-fox-deep px-7 text-sm font-semibold text-white shadow-[0_16px_34px_-18px_rgba(180,83,22,0.9)] transition-[background-color,transform] duration-200 ease-out hover:bg-[#964514] active:translate-y-px sm:w-auto"
            >
              Cari Bank Sampah
              <AppIcon name="arrow-right" className="h-4 w-4" />
            </Link>
            <Link
              href="/edukasi"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-cream px-7 text-sm font-semibold text-forest transition-[background-color,transform] duration-200 ease-out hover:bg-white active:translate-y-px sm:w-auto"
            >
              Mulai Belajar
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
