"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Tutorial } from "@/lib/data/types";
import { TutorialCarousel } from "./TutorialCarousel";

const WASTE_TYPES = [
  "Semua",
  "Plastik",
  "Kertas",
  "Kaca",
  "Logam",
  "Organik",
  "Elektronik",
];

export function GaleriClient({ tutorials }: { tutorials: Tutorial[] }) {
  const [activeType, setActiveType] = useState("Semua");
  const [query, setQuery] = useState("");

  const filteredTutorials = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return tutorials.filter((tutorial) => {
      const matchesType =
        activeType === "Semua" || tutorial.waste_type === activeType;

      if (!matchesType) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const searchable = [
        tutorial.title,
        tutorial.waste_type,
        tutorial.difficulty,
        tutorial.tools.join(" "),
        tutorial.tips ?? "",
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(normalizedQuery);
    });
  }, [activeType, query, tutorials]);

  const hasActiveFilter = activeType !== "Semua" || query.trim().length > 0;

  return (
    <div className="pb-12 sm:pb-16">
      <section className="page-container pt-6 sm:pt-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-3xl">
            <h1 className="text-balance font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-forest sm:text-5xl lg:text-6xl">
              Ubah sampah rumah jadi karya yang berguna.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-forest/75 sm:text-lg">
              Pilih jenis sampah, cari tutorial yang cocok, lalu ikuti
              langkahnya satu per satu. Kamu bisa menandai langkah yang sudah
              selesai.
            </p>
          </div>
          <Image
            src="/mascot/rubah-senang.svg"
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
        aria-labelledby="unggulan-heading"
      >
        <SectionHeading
          id="unggulan-heading"
          title="Tutorial unggulan."
          description="Pilih tutorial yang paling pas dengan sampah di rumahmu."
        />
        <div className="mt-5">
          <TutorialCarousel tutorials={tutorials} />
        </div>
      </section>

      <section
        className="page-container mt-10 sm:mt-14"
        aria-label="Daftar tutorial"
      >
        <div className="card-panel rounded-[1.5rem] p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="cari-tutorial" className="sr-only">
                Cari tutorial daur ulang
              </label>
              <AppIcon
                name="search"
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/45"
              />
              <input
                id="cari-tutorial"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari tutorial, misalnya botol"
                className="min-h-12 w-full rounded-full border border-forest/15 bg-white/75 pl-11 pr-4 text-sm text-forest placeholder:text-forest/60 focus:bg-white"
              />
            </div>

            <div
              role="group"
              aria-label="Filter jenis sampah"
              className="flex flex-wrap gap-2"
            >
              {WASTE_TYPES.map((type) => {
                const active = activeType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveType(type)}
                    className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors duration-200 ${
                      active
                        ? "bg-forest text-cream"
                        : "border border-forest/15 bg-white/60 text-forest/80 hover:bg-white hover:text-forest"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs text-forest/75">
          Menampilkan {filteredTutorials.length} dari {tutorials.length} tutorial.
        </p>

        {filteredTutorials.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTutorials.map((tutorial) => (
              <Link
                key={tutorial.id}
                href={`/galeri/${tutorial.id}`}
                className="group h-full"
              >
                <article className="card-panel flex h-full flex-col overflow-hidden rounded-[1.75rem] transition-transform duration-300 group-hover:-translate-y-1">
                  <Image
                    src={
                      tutorial.image_url ||
                      tutorial.steps[0]?.image_url ||
                      "/tutorials/pot-botol.jpg"
                    }
                    alt={`Foto referensi tutorial ${tutorial.title}`}
                    width={400}
                    height={260}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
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
                    <h2 className="mt-3 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-forest">
                      {tutorial.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-forest/75">
                      {tutorial.steps.length} langkah · {tutorial.tools.length}{" "}
                      alat dan bahan
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf transition-transform duration-300 group-hover:translate-x-0.5">
                      Lihat tutorial
                      <AppIcon name="arrow-right" className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="card-panel mt-4 flex flex-col items-center rounded-[1.75rem] p-8 text-center sm:p-10">
            <Image
              src="/mascot/rubah-bingung.svg"
              alt=""
              width={110}
              height={110}
              className="h-24 w-24"
            />
            <h2 className="mt-3 font-display text-2xl font-semibold text-forest">
              Tutorial belum ditemukan
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-forest/75">
              Coba kata kunci lain atau pilih jenis sampah yang berbeda.
            </p>
            {hasActiveFilter ? (
              <button
                type="button"
                onClick={() => {
                  setActiveType("Semua");
                  setQuery("");
                }}
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-fox-deep px-5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 ease-out hover:bg-[#964514] active:translate-y-px"
              >
                <AppIcon name="refresh" className="h-4 w-4" />
                Reset filter
              </button>
            ) : null}
          </div>
        )}
      </section>
    </div>
  );
}
