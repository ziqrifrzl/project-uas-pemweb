"use client";

import Link from "next/link";
import { AppIcon, type AppIconName } from "@/components/ui/AppIcon";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { CarouselControls } from "@/components/ui/CarouselControls";
import { useCarousel } from "@/hooks/use-carousel";
import type { Article, ArticleCategory } from "@/lib/data/types";

type SlideStyle = {
  panel: string;
  title: string;
  body: string;
  stat: string;
  cta: string;
  art: string;
  badgeTone: "light" | "dark";
  icon: AppIconName;
};

const SLIDE_STYLES: Record<ArticleCategory, SlideStyle> = {
  ORGANIK: {
    panel: "bg-sage/45 text-forest",
    title: "text-forest",
    body: "text-forest/80",
    stat: "bg-cream/70 text-forest",
    cta: "bg-forest text-cream hover:bg-ink",
    art: "bg-white/55 text-leaf",
    badgeTone: "light",
    icon: "leaf",
  },
  ANORGANIK: {
    panel: "border border-forest/10 bg-paper text-forest",
    title: "text-forest",
    body: "text-forest/80",
    stat: "bg-sage/35 text-forest",
    cta: "bg-forest text-cream hover:bg-ink",
    art: "bg-sage/35 text-leaf",
    badgeTone: "light",
    icon: "recycle",
  },
  B3: {
    panel: "bg-fox/20 text-forest",
    title: "text-forest",
    body: "text-forest/80",
    stat: "bg-cream/70 text-forest",
    cta: "bg-fox-deep text-white hover:bg-[#964514]",
    art: "bg-white/60 text-fox-deep",
    badgeTone: "light",
    icon: "alert",
  },
};

export function ArticleCarousel({ articles }: { articles: Article[] }) {
  const slides = articles.slice(0, 5);
  const { index, go, pauseProps } = useCarousel(slides.length);

  if (slides.length === 0) {
    return null;
  }

  const article = slides[index];
  const style = SLIDE_STYLES[article.category];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Sorotan artikel edukasi"
      {...pauseProps}
    >
      <div
        key={index}
        className={`carousel-slide-enter rounded-[1.75rem] p-6 sm:p-8 lg:p-10 ${style.panel}`}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <CategoryBadge category={article.category} tone={style.badgeTone} />
            <h3
              className={`mt-4 text-balance font-display text-2xl font-bold leading-[1.12] tracking-[-0.03em] sm:text-4xl ${style.title}`}
            >
              {article.title}
            </h3>
            <p className={`mt-3 text-sm leading-relaxed sm:text-base ${style.body}`}>
              {article.summary}
            </p>
            {article.key_stat ? (
              <p
                className={`mt-4 inline-flex items-start gap-2 rounded-2xl px-4 py-3 text-xs font-medium leading-relaxed sm:text-sm ${style.stat}`}
              >
                <AppIcon name="sparkles" className="mt-0.5 h-4 w-4 shrink-0" />
                {article.key_stat}
              </p>
            ) : null}
            <div className="mt-5">
              <Link
                href={`/edukasi/${article.id}`}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-[background-color,transform] duration-200 ease-out active:translate-y-px ${style.cta}`}
              >
                Baca artikel
                <AppIcon name="arrow-right" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div
            className={`hidden h-36 w-36 shrink-0 items-center justify-center rounded-[2rem] lg:flex xl:h-44 xl:w-44 ${style.art}`}
            aria-hidden="true"
          >
            <AppIcon name={style.icon} className="h-16 w-16 xl:h-20 xl:w-20" />
          </div>
        </div>
      </div>

      <CarouselControls
        index={index}
        count={slides.length}
        label="artikel"
        onPrev={() => go(index - 1)}
        onNext={() => go(index + 1)}
        onSelect={go}
      />
    </div>
  );
}
