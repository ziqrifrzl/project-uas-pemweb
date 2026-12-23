"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { GlassPanel } from "@/components/ui/GlassPanel";
import type { Tutorial } from "@/lib/data/types";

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
    <div className="pb-10 sm:pb-14">
      <section className="page-container pt-6 sm:pt-8 md:pt-10">
        <GlassPanel className="p-6 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                Galeri
              </p>
              <h1 className="mt-2 font-sans text-3xl leading-tight text-forest sm:text-4xl md:text-5xl">
                Ubah sampah rumah jadi karya yang berguna.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-forest/80">
                Pilih jenis sampah, cari tutorial yang cocok, lalu ikuti
                langkahnya satu per satu. Kamu bisa menandai langkah yang sudah
                selesai.
              </p>
            </div>
            <Image
              src="/mascot/rubah-senang.svg"
              alt="Maskot rubah Sirkula tersenyum"
              width={130}
              height={130}
              className="h-24 w-24 shrink-0 self-start sm:h-32 sm:w-32"
            />
          </div>
        </GlassPanel>
      </section>

      <section className="page-container mt-8 sm:mt-10" aria-label="Daftar tutorial">
        <GlassPanel className="p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="cari-tutorial" className="sr-only">
                Cari tutorial daur ulang
              </label>
              <AppIcon
                name="search"
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50"
              />
              <input
                id="cari-tutorial"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari tutorial, misalnya botol"
                className="min-h-12 w-full rounded-full border border-forest/10 bg-cream/70 pl-11 pr-4 text-sm text-forest placeholder:text-forest/60 focus:bg-white"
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
                    className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors duration-300 ${
                      active
                        ? "bg-forest text-cream"
                        : "border border-forest/10 bg-cream/70 text-forest/80 hover:bg-cream hover:text-forest"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>
        </GlassPanel>

        <p className="mt-4 text-xs text-forest/75">
          Menampilkan {filteredTutorials.length} dari {tutorials.length} tutorial.
        </p>

        {filteredTutorials.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTutorials.map((tutorial) => (
              <Link
                key={tutorial.id}
                href={`/galeri/${tutorial.id}`}
                className="group rounded-[1.75rem]"
              >
                <GlassPanel className="flex h-full flex-col overflow-hidden p-4 transition-transform duration-300 group-hover:-translate-y-1 sm:p-5">
                  <Image
                    src={
                      tutorial.image_url ||
                      tutorial.steps[0]?.image_url ||
                      "/tutorials/pot-botol.jpg"
                    }
                    alt={`Foto referensi tutorial ${tutorial.title}`}
                    width={400}
                    height={260}
                    className="aspect-[400/260] w-full rounded-2xl object-cover"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="inline-flex rounded-full bg-leaf/15 px-3 py-1 text-xs font-semibold text-leaf">
                      {tutorial.waste_type}
                    </span>
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        tutorial.difficulty === "MUDAH"
                          ? "bg-sage/30 text-forest"
                          : "bg-fox/15 text-[#8a4412]"
                      }`}
                    >
                      {tutorial.difficulty === "MUDAH" ? "Mudah" : "Sedang"}
                    </span>
                  </div>
                  <h2 className="mt-3 font-sans text-xl leading-snug text-forest">
                    {tutorial.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-forest/75">
                    {tutorial.steps.length} langkah · {tutorial.tools.length} alat
                    dan bahan
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf transition-transform duration-300 group-hover:translate-x-0.5">
                    Lihat tutorial
                    <AppIcon name="arrow-right" className="h-4 w-4" />
                  </span>
                </GlassPanel>
              </Link>
            ))}
          </div>
        ) : (
          <GlassPanel className="mt-4 flex flex-col items-center p-8 text-center sm:p-10">
            <Image
              src="/mascot/rubah-bingung.svg"
              alt=""
              width={110}
              height={110}
              className="h-24 w-24"
            />
            <h2 className="mt-3 font-sans text-xl text-forest">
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
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-fox-deep px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#964514]"
              >
                <AppIcon name="refresh" className="h-4 w-4" />
                Reset filter
              </button>
            ) : null}
          </GlassPanel>
        )}
      </section>
    </div>
  );
}
