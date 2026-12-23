"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AppIcon, type AppIconName } from "@/components/ui/AppIcon";
import { CategoryBadge, getCategoryLabel } from "@/components/ui/CategoryBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Article, ArticleCategory } from "@/lib/data/types";
import { ArticleCarousel } from "./ArticleCarousel";
import { WasteCalculator } from "./WasteCalculator";

type CategoryFilter = "SEMUA" | ArticleCategory;

const FILTERS: { value: CategoryFilter; label: string }[] = [
  { value: "SEMUA", label: "Semua" },
  { value: "ORGANIK", label: "Organik" },
  { value: "ANORGANIK", label: "Anorganik" },
  { value: "B3", label: "B3" },
];

const CATEGORY_BAND: Record<ArticleCategory, string> = {
  ORGANIK: "bg-leaf/10",
  ANORGANIK: "bg-sage/35",
  B3: "bg-fox/15",
};

const CATEGORY_ICON: Record<ArticleCategory, AppIconName> = {
  ORGANIK: "leaf",
  ANORGANIK: "recycle",
  B3: "alert",
};

const FACTS = [
  {
    id: "fact-60",
    value: "60%",
    title: "Sampah rumah tangga belum dipilah",
    detail:
      "Lebih dari 60% sampah rumah tangga di Indonesia tidak dipilah sejak dari sumbernya sehingga berakhir tercampur di TPA.",
    source: "KLHK — klaim perlu diverifikasi",
    highlight: true,
  },
  {
    id: "fact-plastik",
    value: "3,2 juta ton",
    title: "Sampah plastik per tahun",
    detail:
      "World Bank melaporkan Indonesia menghasilkan sekitar 3,2 juta ton sampah plastik per tahun, dengan sekitar 620 ribu ton berpotensi mencemari laut.",
    source: "World Bank, 2021",
    highlight: false,
  },
  {
    id: "fact-78",
    value: "78%",
    title: "Responden tidak memilah",
    detail:
      "Survei tim terhadap mahasiswa dan masyarakat lain menunjukkan 78% responden tidak melakukan pemilahan sampah di rumah.",
    source: "Survei tim Sirkula",
    highlight: false,
  },
  {
    id: "fact-84",
    value: "84%",
    title: "Kesulitan mendaur ulang",
    detail:
      "84% responden mengalami kesulitan menemukan cara mendaur ulang sampah rumah tangga yang praktis dan sesuai konteks.",
    source: "Survei tim Sirkula",
    highlight: false,
  },
];

export function EdukasiClient({ articles }: { articles: Article[] }) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("SEMUA");
  const [openFactId, setOpenFactId] = useState<string | null>("fact-60");

  const filteredArticles =
    activeCategory === "SEMUA"
      ? articles
      : articles.filter((article) => article.category === activeCategory);

  return (
    <div className="pb-12 sm:pb-16">
      <section className="page-container pt-6 sm:pt-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-3xl">
            <h1 className="text-balance font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-forest sm:text-5xl lg:text-6xl">
              Kenali sampahmu sebelum memilah.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-forest/75 sm:text-lg">
              Baca fakta singkat dan artikel praktis tentang sampah organik,
              anorganik, dan B3. Pilih kartu untuk membuka detail, lalu coba
              kalkulator timbulan sampah di bawahnya.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="#sorotan-heading"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-leaf"
              >
                <AppIcon name="sparkles" className="h-4 w-4" />
                Sorotan artikel
              </a>
              <a
                href="#fakta-heading"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-forest/15 bg-white/60 px-5 text-sm font-semibold text-forest transition-colors duration-200 hover:bg-white"
              >
                Fakta interaktif
              </a>
              <a
                href="#kalkulator-heading"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-forest/15 bg-white/60 px-5 text-sm font-semibold text-forest transition-colors duration-200 hover:bg-white"
              >
                <AppIcon name="calculator" className="h-4 w-4" />
                Kalkulator sampah
              </a>
            </div>
          </div>
          <Image
            src="/mascot/rubah-berpikir.svg"
            alt=""
            width={160}
            height={160}
            priority
            className="hidden h-32 w-32 justify-self-end lg:block xl:h-40 xl:w-40"
          />
        </div>
      </section>

      <section
        className="page-container mt-8 sm:mt-10"
        aria-labelledby="sorotan-heading"
      >
        <SectionHeading
          id="sorotan-heading"
          title="Kabar & artikel pilihan."
          description="Geser, klik titik, atau biarkan bergulir untuk melihat pembahasan lain."
        />
        <div className="mt-5">
          <ArticleCarousel articles={articles} />
        </div>
      </section>

      <section
        className="page-container mt-10 sm:mt-14"
        aria-labelledby="fakta-heading"
      >
        <SectionHeading
          id="fakta-heading"
          title="Angka yang perlu kita ketahui bersama."
          description="Ketuk kartu untuk membuka konteks dan sumbernya."
        />
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FACTS.map((fact, index) => {
            const isOpen = openFactId === fact.id;
            const featured = index === 0;
            return (
              <button
                key={fact.id}
                type="button"
                onClick={() => setOpenFactId(isOpen ? null : fact.id)}
                aria-expanded={isOpen}
                className={`group col-span-1 flex flex-col rounded-[1.75rem] p-5 text-left transition-[transform,background-color] duration-300 hover:-translate-y-0.5 sm:p-6 ${
                  featured
                    ? "bg-forest text-cream sm:col-span-2 lg:col-span-2"
                    : "card-panel text-forest"
                }`}
              >
                <p
                  className={`font-display text-4xl font-semibold leading-none tracking-[-0.03em] sm:text-5xl ${
                    featured ? "text-fox" : "text-forest"
                  }`}
                >
                  {fact.value}
                </p>
                <h3
                  className={`mt-3 text-base font-semibold leading-snug ${
                    featured ? "text-cream" : "text-forest"
                  }`}
                >
                  {fact.title}
                </h3>
                {isOpen ? (
                  <>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        featured ? "text-cream/80" : "text-forest/75"
                      }`}
                    >
                      {fact.detail}
                    </p>
                    <p
                      className={`mt-3 inline-flex w-fit rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        featured
                          ? fact.highlight
                            ? "bg-fox/20 text-fox"
                            : "bg-cream/10 text-cream/75"
                          : fact.highlight
                            ? "bg-fox/15 text-fox-deep"
                            : "bg-cream/70 text-forest/75"
                      }`}
                    >
                      {fact.source}
                    </p>
                  </>
                ) : (
                  <span
                    className={`mt-4 inline-flex items-center gap-1.5 text-xs font-semibold ${
                      featured ? "text-fox" : "text-leaf"
                    }`}
                  >
                    Lihat fakta
                    <AppIcon
                      name="arrow-right"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section
        className="page-container mt-14 sm:mt-16"
        aria-labelledby="artikel-heading"
      >
        <SectionHeading
          id="artikel-heading"
          title="Panduan singkat sesuai jenis sampah."
          action={
            <div
              role="group"
              aria-label="Filter kategori artikel"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((filter) => {
                const active = activeCategory === filter.value;
                return (
                  <button
                    key={filter.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveCategory(filter.value)}
                    className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors duration-200 ${
                      active
                        ? "bg-forest text-cream"
                        : "border border-forest/15 bg-white/60 text-forest/80 hover:bg-white hover:text-forest"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          }
        />

        <p className="mt-3 text-xs text-forest/75">
          Menampilkan {filteredArticles.length} artikel
          {activeCategory === "SEMUA"
            ? " dari semua kategori."
            : ` kategori ${getCategoryLabel(activeCategory)}.`}
        </p>

        {filteredArticles.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <Link key={article.id} href={`/edukasi/${article.id}`} className="group h-full">
                <article className="card-panel flex h-full flex-col overflow-hidden rounded-[1.75rem] transition-transform duration-300 group-hover:-translate-y-1">
                  <div
                    className={`flex items-center justify-between px-5 py-4 sm:px-6 ${CATEGORY_BAND[article.category]}`}
                  >
                    <CategoryBadge category={article.category} />
                    <AppIcon
                      name={CATEGORY_ICON[article.category]}
                      className="h-5 w-5 text-forest/25 transition-colors duration-300 group-hover:text-forest/50"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-forest sm:text-2xl">
                      {article.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-forest/75">
                      {article.summary}
                    </p>
                    {article.key_stat ? (
                      <p className="mt-4 flex items-start gap-2 rounded-2xl bg-cream/60 p-3 text-xs leading-relaxed text-forest/80">
                        <AppIcon
                          name="sparkles"
                          className="mt-0.5 h-4 w-4 shrink-0 text-leaf"
                        />
                        {article.key_stat}
                      </p>
                    ) : null}
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf transition-transform duration-300 group-hover:translate-x-0.5">
                      Baca artikel
                      <AppIcon name="arrow-right" className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="card-panel mt-5 flex flex-col items-center rounded-[1.75rem] p-8 text-center">
            <Image
              src="/mascot/rubah-bingung.svg"
              alt=""
              width={96}
              height={96}
              className="h-20 w-20"
            />
            <p className="mt-3 text-sm text-forest/75">
              Belum ada artikel untuk kategori ini.
            </p>
          </div>
        )}
      </section>

      <WasteCalculator />
    </div>
  );
}
