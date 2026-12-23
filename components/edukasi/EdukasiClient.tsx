"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { CategoryBadge, getCategoryLabel } from "@/components/ui/CategoryBadge";
import { GlassPanel } from "@/components/ui/GlassPanel";
import type { Article, ArticleCategory } from "@/lib/data/types";
import { WasteCalculator } from "./WasteCalculator";

type CategoryFilter = "SEMUA" | ArticleCategory;

const FILTERS: { value: CategoryFilter; label: string }[] = [
  { value: "SEMUA", label: "Semua" },
  { value: "ORGANIK", label: "Organik" },
  { value: "ANORGANIK", label: "Anorganik" },
  { value: "B3", label: "B3" },
];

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
    <div className="pb-10 sm:pb-14">
      <section className="page-container pt-6 sm:pt-8 md:pt-10">
        <GlassPanel className="p-6 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                Edukasi
              </p>
              <h1 className="mt-2 font-sans text-3xl leading-tight text-forest sm:text-4xl md:text-5xl">
                Kenali sampahmu sebelum memilah.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-forest/80">
                Baca fakta singkat dan artikel praktis tentang sampah organik,
                anorganik, dan B3. Pilih kartu untuk membuka detail, lalu coba
                kalkulator timbulan sampah di bawahnya.
              </p>
            </div>
            <Image
              src="/mascot/rubah-berpikir.svg"
              alt="Maskot rubah Sirkula sedang berpikir"
              width={130}
              height={130}
              className="h-24 w-24 shrink-0 self-start sm:h-32 sm:w-32"
            />
          </div>
        </GlassPanel>
      </section>

      <section className="page-container mt-10 sm:mt-14" aria-labelledby="fakta-heading">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
            Fakta interaktif
          </p>
          <h2
            id="fakta-heading"
            className="mt-2 font-sans text-2xl leading-tight text-forest sm:text-3xl"
          >
            Angka yang perlu kita ketahui bersama.
          </h2>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((fact) => {
            const isOpen = openFactId === fact.id;
            return (
              <button
                key={fact.id}
                type="button"
                onClick={() => setOpenFactId(isOpen ? null : fact.id)}
                aria-expanded={isOpen}
                className="card-panel rounded-[1.75rem] p-5 text-left transition-transform duration-300 hover:-translate-y-0.5"
              >
                <p className="font-sans text-3xl leading-none text-forest">
                  {fact.value}
                </p>
                <h3 className="mt-2 text-sm font-semibold leading-snug text-forest">
                  {fact.title}
                </h3>
                {isOpen ? (
                  <>
                    <p className="mt-2 text-sm leading-relaxed text-forest/80">
                      {fact.detail}
                    </p>
                    <p
                      className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        fact.highlight
                          ? "bg-fox/15 text-[#8a4412]"
                          : "bg-cream/70 text-forest/75"
                      }`}
                    >
                      {fact.source}
                    </p>
                  </>
                ) : (
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-leaf">
                    Lihat fakta
                    <AppIcon name="arrow-right" className="h-3.5 w-3.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="page-container mt-12 sm:mt-16" aria-labelledby="artikel-heading">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              Artikel edukasi
            </p>
            <h2
              id="artikel-heading"
              className="mt-2 font-sans text-2xl leading-tight text-forest sm:text-3xl"
            >
              Panduan singkat sesuai jenis sampah.
            </h2>
          </div>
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
                  className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors duration-300 ${
                    active
                      ? "bg-forest text-cream"
                      : "card-panel text-forest/80 hover:text-forest"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-3 text-xs text-forest/75">
          Menampilkan {filteredArticles.length} artikel
          {activeCategory === "SEMUA"
            ? " dari semua kategori."
            : ` kategori ${getCategoryLabel(activeCategory)}.`}
        </p>

        {filteredArticles.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <Link
                key={article.id}
                href={`/edukasi/${article.id}`}
                className="group rounded-[1.75rem]"
              >
                <GlassPanel className="flex h-full flex-col p-5 transition-transform duration-300 group-hover:-translate-y-1 sm:p-6">
                  <CategoryBadge category={article.category} />
                  <h3 className="mt-3 font-sans text-xl leading-snug text-forest">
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
                </GlassPanel>
              </Link>
            ))}
          </div>
        ) : (
          <GlassPanel className="mt-5 flex flex-col items-center p-8 text-center">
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
          </GlassPanel>
        )}
      </section>

      <WasteCalculator />
    </div>
  );
}
