"use client";

import Image from "next/image";
import Link from "next/link";
import { AppIcon } from "@/components/ui/AppIcon";
import { CarouselControls } from "@/components/ui/CarouselControls";
import { useCarousel } from "@/hooks/use-carousel";
import type { Tutorial } from "@/lib/data/types";

export function TutorialCarousel({ tutorials }: { tutorials: Tutorial[] }) {
  const slides = tutorials.slice(0, 5);
  const { index, go, pauseProps } = useCarousel(slides.length);

  if (slides.length === 0) {
    return null;
  }

  const tutorial = slides[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Tutorial unggulan"
      {...pauseProps}
    >
      <div
        key={index}
        className="carousel-slide-enter card-panel overflow-hidden rounded-[1.75rem]"
      >
        <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[340px]">
            <Image
              src={
                tutorial.image_url ||
                tutorial.steps[0]?.image_url ||
                "/tutorials/pot-botol.jpg"
              }
              alt={`Foto referensi tutorial ${tutorial.title}`}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full bg-leaf/10 px-3 py-1 text-xs font-semibold text-leaf">
                {tutorial.waste_type}
              </span>
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                  tutorial.difficulty === "MUDAH"
                    ? "bg-sage/35 text-forest"
                    : "bg-fox/15 text-fox-deep"
                }`}
              >
                {tutorial.difficulty === "MUDAH" ? "Mudah" : "Sedang"}
              </span>
            </div>
            <h3 className="mt-4 text-balance font-display text-2xl font-bold leading-[1.12] tracking-[-0.03em] text-forest sm:text-3xl">
              {tutorial.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-forest/75">
              {tutorial.steps.length} langkah · {tutorial.tools.length} alat dan
              bahan
            </p>
            {tutorial.tips ? (
              <p className="mt-3 text-sm leading-relaxed text-forest/70">
                Tips: {tutorial.tips}
              </p>
            ) : null}
            <div className="mt-5">
              <Link
                href={`/galeri/${tutorial.id}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-sm font-semibold text-cream transition-[background-color,transform] duration-200 ease-out hover:bg-leaf active:translate-y-px"
              >
                Lihat tutorial
                <AppIcon name="arrow-right" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <CarouselControls
        index={index}
        count={slides.length}
        label="tutorial"
        onPrev={() => go(index - 1)}
        onNext={() => go(index + 1)}
        onSelect={go}
      />
    </div>
  );
}
