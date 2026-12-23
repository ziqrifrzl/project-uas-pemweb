"use client";

import { FormEvent, useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import {
  calculateWaste,
  formatKg,
  validateCalculatorInput,
  type WasteEstimate,
} from "@/lib/utils/calculator";

export function WasteCalculator() {
  const [householdSize, setHouseholdSize] = useState("4");
  const [kgPerPerson, setKgPerPerson] = useState("0.8");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    estimate: WasteEstimate;
    householdSize: number;
    kgPerPersonPerDay: number;
  } | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateCalculatorInput(householdSize, kgPerPerson);
    if (!validation.ok) {
      setError(validation.error);
      setResult(null);
      return;
    }

    setError(null);
    setResult({
      estimate: calculateWaste(
        validation.householdSize,
        validation.kgPerPersonPerDay
      ),
      householdSize: validation.householdSize,
      kgPerPersonPerDay: validation.kgPerPersonPerDay,
    });
  };

  return (
    <section className="page-container mt-12 sm:mt-16" aria-labelledby="kalkulator-heading">
      <div className="card-panel rounded-[1.75rem] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-leaf/15 text-leaf">
            <AppIcon name="calculator" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              Simulasi
            </p>
            <h2
              id="kalkulator-heading"
              className="mt-1 font-sans text-2xl leading-tight text-forest sm:text-3xl"
            >
              Kalkulator Timbulan Sampah
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-forest/75">
              Perkirakan berapa banyak sampah rumah tanggamu setiap minggu,
              bulan, dan tahun. Hasilnya membantu melihat seberapa besar
              potensi pengurangan jika sampah dipilah.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="household-size"
                className="block text-sm font-semibold text-forest"
              >
                Jumlah anggota rumah tangga
              </label>
              <input
                id="household-size"
                name="householdSize"
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                value={householdSize}
                onChange={(event) => setHouseholdSize(event.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "calculator-error" : undefined}
                className="mt-1.5 min-h-12 w-full rounded-2xl border border-forest/10 bg-cream/70 px-4 text-base text-forest placeholder:text-forest/60 focus:bg-white"
                placeholder="Contoh: 4"
              />
            </div>

            <div>
              <label
                htmlFor="kg-per-person"
                className="block text-sm font-semibold text-forest"
              >
                Estimasi sampah per orang per hari (kg)
              </label>
              <input
                id="kg-per-person"
                name="kgPerPerson"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.1"
                value={kgPerPerson}
                onChange={(event) => setKgPerPerson(event.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={
                  error ? "calculator-error" : "kg-per-person-help"
                }
                className="mt-1.5 min-h-12 w-full rounded-2xl border border-forest/10 bg-cream/70 px-4 text-base text-forest placeholder:text-forest/60 focus:bg-white"
                placeholder="Contoh: 0.8"
              />
              <p id="kg-per-person-help" className="mt-1.5 text-xs text-forest/75">
                Gunakan titik untuk desimal, misalnya 0.8 kg.
              </p>
            </div>

            {error ? (
              <p
                id="calculator-error"
                role="alert"
                className="rounded-2xl border border-fox/30 bg-fox/10 px-4 py-3 text-sm font-medium text-[#8a4412]"
              >
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-fox-deep px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#964514] sm:w-auto"
            >
              Hitung estimasi
              <AppIcon name="arrow-right" className="h-4 w-4" />
            </button>
          </form>

          <div
            className="rounded-2xl border border-forest/10 bg-cream/60 p-4 sm:p-5"
            aria-live="polite"
          >
            {result ? (
              <>
                <p className="text-sm leading-relaxed text-forest/80">
                  Estimasi untuk{" "}
                  <strong className="font-semibold text-forest">
                    {result.householdSize} anggota
                  </strong>{" "}
                  dengan{" "}
                  <strong className="font-semibold text-forest">
                    {result.kgPerPersonPerDay.toLocaleString("id-ID")} kg/orang/hari
                  </strong>
                  :
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-cream/70 p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-forest/75">
                      Per minggu
                    </p>
                    <p className="mt-1 font-sans text-2xl text-forest">
                      {formatKg(result.estimate.weeklyKg)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-cream/70 p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-forest/75">
                      Per bulan
                    </p>
                    <p className="mt-1 font-sans text-2xl text-forest">
                      {formatKg(result.estimate.monthlyKg)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-cream/70 p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-forest/75">
                      Per tahun
                    </p>
                    <p className="mt-1 font-sans text-2xl text-forest">
                      {formatKg(result.estimate.yearlyKg)}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-forest/80">
                  Total harian sekitar{" "}
                  <strong className="font-semibold text-forest">
                    {formatKg(result.estimate.dailyKg)}
                  </strong>
                  . Memilah sampah organik untuk kompos dan menyalurkan
                  anorganik ke bank sampah dapat mengurangi bagian yang berakhir
                  di TPA.
                </p>
                <p className="mt-2 text-xs text-forest/75">
                  Perhitungan memakai 30 hari per bulan dan 365 hari per tahun.
                </p>
              </>
            ) : (
              <div className="flex h-full min-h-[180px] flex-col items-center justify-center text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cream/70 text-leaf">
                  <AppIcon name="calculator" className="h-5 w-5" />
                </span>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-forest/70">
                  Isi kedua kolom lalu tekan &quot;Hitung estimasi&quot; untuk
                  melihat perkiraan sampah rumah tanggamu.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
