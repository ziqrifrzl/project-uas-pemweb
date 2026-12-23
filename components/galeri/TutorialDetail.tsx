"use client";

import Image from "next/image";
import Link from "next/link";
import { AppIcon } from "@/components/ui/AppIcon";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useTutorialProgress } from "@/hooks/use-tutorial-progress";
import type { Tutorial } from "@/lib/data/types";

export function TutorialDetail({ tutorial }: { tutorial: Tutorial }) {
  const { completedSteps, toggleStep, resetProgress } = useTutorialProgress(
    tutorial.id
  );

  const sortedSteps = [...tutorial.steps].sort((a, b) => a.order - b.order);
  const isComplete =
    sortedSteps.length > 0 && completedSteps.length === sortedSteps.length;
  const progressPercent = sortedSteps.length
    ? Math.round((completedSteps.length / sortedSteps.length) * 100)
    : 0;

  return (
    <div className="page-container pb-12 pt-6 sm:pb-16 sm:pt-8">
      <Link
        href="/galeri"
        className="inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold text-leaf transition-colors duration-200 hover:text-forest"
      >
        <AppIcon name="chevron-left" className="h-4 w-4" />
        Kembali ke Galeri
      </Link>

      <GlassPanel className="mt-4 overflow-hidden p-6 sm:p-10">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-center">
          <div>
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
                Tingkat kesulitan:{" "}
                {tutorial.difficulty === "MUDAH" ? "Mudah" : "Sedang"}
              </span>
            </div>
            <h1 className="mt-3 text-balance font-display text-3xl font-semibold leading-[1.03] tracking-[-0.03em] text-forest sm:text-4xl">
              {tutorial.title}
            </h1>
            <div className="mt-5">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-forest">
                <AppIcon name="tools" className="h-4 w-4 text-leaf" />
                Alat dan Bahan
              </h2>
              <ul className="mt-2 grid gap-1.5 text-sm leading-relaxed text-forest/80 sm:grid-cols-2">
                {tutorial.tools.map((tool) => (
                  <li key={tool} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf"
                    />
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <Image
              src={
                tutorial.image_url ||
                sortedSteps[0]?.image_url ||
                "/tutorials/pot-botol.jpg"
              }
              alt={`Foto referensi ${tutorial.title}`}
              width={400}
              height={260}
              priority
              className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
            {tutorial.source_note ? (
              <p className="mt-2 text-xs text-forest/65">
                {tutorial.source_note}
              </p>
            ) : null}
          </div>
        </div>
      </GlassPanel>

      <section className="mt-8" aria-labelledby="langkah-heading">
        <SectionHeading
          id="langkah-heading"
          title="Langkah demi langkah"
          action={
            <div className="flex items-center gap-3">
              <p className="text-sm font-medium text-forest/75" aria-live="polite">
                {completedSteps.length} dari {sortedSteps.length} langkah selesai
              </p>
              {completedSteps.length > 0 ? (
                <button
                  type="button"
                  onClick={resetProgress}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-forest/15 bg-white/60 px-4 text-xs font-semibold text-forest transition-colors duration-200 hover:bg-white"
                >
                  <AppIcon name="refresh" className="h-3.5 w-3.5" />
                  Ulangi
                </button>
              ) : null}
            </div>
          }
        />

        <div
          className="mt-4 h-2 w-full overflow-hidden rounded-full bg-forest/10"
          role="progressbar"
          aria-label="Progres langkah tutorial"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
        >
          <div
            className="h-full rounded-full bg-leaf transition-[width] duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {isComplete ? (
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-leaf/25 bg-leaf/10 px-4 py-3 text-sm font-medium text-forest">
            <AppIcon name="check" className="h-5 w-5 text-leaf" />
            Semua langkah selesai. Bagus, karyamu sudah jadi.
          </div>
        ) : null}

        <ol className="mt-5 space-y-4">
          {sortedSteps.map((step) => {
            const done = completedSteps.includes(step.order);
            return (
              <li key={step.order}>
                <GlassPanel
                  className={`p-4 transition-colors duration-300 sm:p-5 ${
                    done ? "bg-leaf/10" : ""
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <Image
                      src={step.image_url}
                      alt={`Foto langkah ${step.order}: ${tutorial.title}`}
                      width={400}
                      height={260}
                      className="aspect-[4/3] w-full rounded-[1.25rem] object-cover sm:w-56 sm:shrink-0"
                      sizes="(min-width: 640px) 224px, 100vw"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest font-display text-sm font-semibold text-cream">
                          {step.order}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
                          Langkah {step.order}
                        </span>
                      </div>
                      <p className="mt-2 text-base leading-relaxed text-forest/85">
                        {step.text}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleStep(step.order)}
                        aria-pressed={done}
                        className={`mt-3 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-[background-color,transform] duration-200 ease-out active:translate-y-px ${
                          done
                            ? "bg-forest text-cream"
                            : "border border-forest/15 bg-white/60 text-forest hover:bg-white"
                        }`}
                      >
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
                            done
                              ? "border-cream/60 bg-cream/20"
                              : "border-forest/30"
                          }`}
                        >
                          {done ? (
                            <AppIcon name="check" className="h-3 w-3" />
                          ) : null}
                        </span>
                        {done ? "Selesai" : "Tandai selesai"}
                      </button>
                    </div>
                  </div>
                </GlassPanel>
              </li>
            );
          })}
        </ol>
      </section>

      {tutorial.tips ? (
        <GlassPanel className="mt-8 p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <Image
              src="/mascot/rubah-sapa.svg"
              alt=""
              width={64}
              height={64}
              className="h-14 w-14 shrink-0"
            />
            <div>
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-forest">
                <AppIcon name="lightbulb" className="h-5 w-5 text-fox" />
                Tips dari Sirkula
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-forest/80">
                {tutorial.tips}
              </p>
            </div>
          </div>
        </GlassPanel>
      ) : null}
    </div>
  );
}
