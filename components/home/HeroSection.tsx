"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AppIcon } from "@/components/AppIcon";

export function HeroSection() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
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
    <section className="relative isolate w-full overflow-hidden">
      <div
        ref={sceneRef}
        className="hero-scene-parallax pointer-events-none absolute -inset-[4%]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FBF8F1" />
              <stop offset="55%" stopColor="#F2F5EA" />
              <stop offset="100%" stopColor="#E4EDDD" />
            </linearGradient>
            <linearGradient id="hero-hill-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DDE8D4" />
              <stop offset="100%" stopColor="#C3D5B7" />
            </linearGradient>
            <linearGradient id="hero-hill-mid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B9CE9F" />
              <stop offset="100%" stopColor="#93B185" />
            </linearGradient>
            <linearGradient id="hero-hill-near" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7FA274" />
              <stop offset="100%" stopColor="#4F7F5A" />
            </linearGradient>
            <radialGradient id="hero-sun-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F6E5BC" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F6E5BC" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="1440" height="820" fill="url(#hero-sky)" />

          <g className="hero-sun">
            <circle cx="1110" cy="190" r="150" fill="url(#hero-sun-glow)" />
            <circle cx="1110" cy="190" r="64" fill="#F4DFAE" />
          </g>

          <g className="hero-cloud hero-cloud--slow" fill="#FFFFFF" opacity="0.82">
            <path d="M130 190c0-30 24-54 54-54 20 0 38 11 47 28 9-5 19-8 30-8 31 0 56 24 56 54H130z" />
          </g>
          <g className="hero-cloud hero-cloud--slower" fill="#FFFFFF" opacity="0.68">
            <path d="M800 142c0-22 18-40 40-40 15 0 28 8 35 20 7-4 14-6 22-6 23 0 42 18 42 40H800z" />
          </g>
          <g className="hero-cloud" fill="#FFFFFF" opacity="0.55">
            <path d="M1250 276c0-17 14-31 31-31 11 0 21 6 27 15 5-3 11-5 17-5 18 0 33 14 33 31h-108z" />
          </g>

          <path
            d="M0 508C220 438 430 448 630 486C840 526 1050 452 1250 468C1340 475 1400 494 1440 484V820H0V508Z"
            fill="url(#hero-hill-far)"
          />
          <path
            d="M0 590C240 512 460 540 680 576C900 612 1110 536 1320 556C1380 562 1420 578 1440 572V820H0V590Z"
            fill="url(#hero-hill-mid)"
          />
          <ellipse cx="1040" cy="662" rx="430" ry="120" fill="#F0DDB5" opacity="0.26" />
          <path
            d="M0 696C250 636 500 662 740 696C960 728 1180 660 1440 678V820H0V696Z"
            fill="url(#hero-hill-near)"
          />
          <path
            d="M0 782C260 742 520 762 800 786C1040 806 1250 774 1440 782V820H0V782Z"
            fill="#3E7C59"
          />

          <g className="hero-leaf hero-leaf--slow" fill="#3E7C59" opacity="0.9">
            <path d="M86 820C82 762 60 720 22 692C58 702 94 738 110 790C118 748 142 714 180 692C158 736 144 780 144 820H86Z" />
            <path d="M190 820C194 778 214 746 246 728C230 760 220 790 220 820H190Z" fill="#2F6B4B" />
          </g>
          <g className="hero-leaf" fill="#3E7C59" opacity="0.9">
            <path d="M1352 820C1356 764 1378 722 1416 694C1380 704 1344 740 1328 792C1320 750 1296 716 1258 694C1280 738 1294 782 1294 820H1352Z" />
            <path d="M1240 820C1236 778 1216 748 1184 730C1200 762 1210 792 1210 820H1240Z" fill="#2F6B4B" />
          </g>
        </svg>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[600px] w-full max-w-6xl flex-col items-center justify-center px-4 pb-20 pt-14 text-center sm:min-h-[660px] sm:px-6 sm:pb-24 sm:pt-16 lg:min-h-[720px] lg:pb-28">
        <h1 className="max-w-5xl font-sans text-4xl font-semibold leading-[1.07] tracking-[-0.035em] text-forest sm:text-5xl lg:text-6xl">
          Pilah sampah dengan <span className="text-fox">yakin</span>, salurkan
          ke tempat yang tepat.
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-forest/75 sm:text-lg">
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
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-forest/10 bg-white px-7 text-sm font-semibold text-forest shadow-sm transition-colors duration-300 hover:bg-cream sm:w-auto"
          >
            Mulai Belajar
          </Link>
        </div>
      </div>
    </section>
  );
}
