"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useMemo, useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { GlassPanel } from "@/components/ui/GlassPanel";
import type { LocationType, WasteLocation } from "@/lib/data/types";
import { formatDistance, haversineDistanceKm } from "@/lib/utils/haversine";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#dce8d8]/70 text-sm text-forest/70">
      Memuat peta...
    </div>
  ),
});

const JAKARTA_CENTER = { lat: -6.2, lng: 106.816666 };

type TypeFilter = "SEMUA" | LocationType;
type GeoStatus = "idle" | "loading" | "success" | "failure";

type LocationWithDistance = WasteLocation & { distanceKm: number };

function routeUrl(location: WasteLocation): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${location.lat},${location.lng}`;
}

export function PetaClient({ locations }: { locations: WasteLocation[] }) {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("SEMUA");
  const [wasteFilter, setWasteFilter] = useState("SEMUA");
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [geoStatus, setGeoStatus] = useState<GeoStatus>("idle");
  const [geoMessage, setGeoMessage] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const wasteTypes = useMemo(() => {
    const unique = new Set<string>();
    locations.forEach((location) => {
      location.accepted_waste.forEach((waste) => unique.add(waste));
    });
    return ["SEMUA", ...Array.from(unique).sort()];
  }, [locations]);

  const referencePoint = userLocation ?? JAKARTA_CENTER;

  const filteredLocations = useMemo<LocationWithDistance[]>(() => {
    return locations
      .filter((location) => {
        const matchesType =
          typeFilter === "SEMUA" || location.type === typeFilter;
        const matchesWaste =
          wasteFilter === "SEMUA" ||
          location.accepted_waste.includes(wasteFilter);
        return matchesType && matchesWaste;
      })
      .map((location) => ({
        ...location,
        distanceKm: haversineDistanceKm(
          referencePoint.lat,
          referencePoint.lng,
          location.lat,
          location.lng
        ),
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [locations, referencePoint, typeFilter, wasteFilter]);

  const hasActiveFilter = typeFilter !== "SEMUA" || wasteFilter !== "SEMUA";

  const handleLocate = () => {
    if (!("geolocation" in navigator)) {
      setGeoStatus("failure");
      setGeoMessage(
        "Browser ini tidak mendukung akses lokasi. Peta menampilkan area Jakarta sebagai default."
      );
      return;
    }

    setGeoStatus("loading");
    setGeoMessage("Mencari lokasi kamu...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setGeoStatus("success");
        setGeoMessage(
          "Lokasi ditemukan. Daftar lokasi diurutkan dari titik terdekat denganmu."
        );
      },
      (error) => {
        setUserLocation(null);
        setGeoStatus("failure");
        setGeoMessage(
          error.code === error.PERMISSION_DENIED
            ? "Izin lokasi ditolak. Peta menampilkan area Jakarta sebagai default."
            : "Lokasi tidak dapat diakses. Peta menampilkan area Jakarta sebagai default."
        );
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
  };

  const resetFilters = () => {
    setTypeFilter("SEMUA");
    setWasteFilter("SEMUA");
  };

  const typeOptions: { value: TypeFilter; label: string }[] = [
    { value: "SEMUA", label: "Semua" },
    { value: "TPS", label: "TPS" },
    { value: "BANK_SAMPAH", label: "Bank Sampah" },
  ];

  const tpsCount = locations.filter(
    (location) => location.type === "TPS"
  ).length;
  const bankCount = locations.length - tpsCount;

  return (
    <div className="pb-12 sm:pb-16">
      <section className="page-container pt-6 sm:pt-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-3xl">
            <h1 className="text-balance font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-forest sm:text-5xl lg:text-6xl">
              Temukan TPS dan bank sampah terdekat.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-forest/75 sm:text-lg">
              Izinkan akses lokasi untuk melihat urutan dari titik terdekat,
              atau tetap gunakan area Jakarta sebagai titik awal. Ketuk lokasi
              untuk melihat detail dan membuka rute.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 rounded-2xl bg-forest px-5 py-3 text-cream">
                <span className="font-display text-3xl font-bold leading-none">
                  {tpsCount}
                </span>
                <span className="text-xs font-medium leading-tight text-cream/75">
                  TPS
                  <br />
                  contoh
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-leaf/10 px-5 py-3 text-forest">
                <span className="font-display text-3xl font-bold leading-none">
                  {bankCount}
                </span>
                <span className="text-xs font-medium leading-tight text-forest/75">
                  Bank sampah
                  <br />
                  contoh
                </span>
              </div>
            </div>
            <p className="mt-4 inline-flex max-w-2xl items-start gap-2 rounded-2xl bg-fox/10 px-4 py-3 text-sm leading-relaxed text-[#8a4412]">
              <AppIcon name="info" className="mt-0.5 h-4 w-4 shrink-0" />
              Data lokasi pada versi ini masih berupa contoh. Ganti dengan data
              riil sebelum demo atau penggunaan nyata.
            </p>
          </div>
          <Image
            src="/mascot/rubah-sapa.svg"
            alt=""
            width={160}
            height={160}
            priority
            className="hidden h-32 w-32 justify-self-end lg:block xl:h-40 xl:w-40"
          />
        </div>
      </section>

      <section className="page-container mt-8 sm:mt-10">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div className="relative">
            <GlassPanel className="relative z-[1100] mb-3 p-4 sm:p-5 lg:absolute lg:left-4 lg:right-4 lg:top-4 lg:mb-0">
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                  <fieldset className="flex-1">
                    <legend className="text-xs font-semibold text-forest/70">
                      Tipe lokasi
                    </legend>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {typeOptions.map((option) => {
                        const active = typeFilter === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setTypeFilter(option.value)}
                            className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors duration-200 ${
                              active
                                ? "bg-forest text-cream"
                                : "border border-forest/15 bg-white/60 text-forest/80 hover:bg-white hover:text-forest"
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="sm:w-48">
                    <label
                      htmlFor="filter-jenis-sampah"
                      className="block text-xs font-semibold text-forest/70"
                    >
                      Jenis sampah diterima
                    </label>
                    <select
                      id="filter-jenis-sampah"
                      value={wasteFilter}
                      onChange={(event) => setWasteFilter(event.target.value)}
                      className="mt-1.5 min-h-11 w-full rounded-full border border-forest/15 bg-white/70 px-4 text-sm text-forest focus:bg-white"
                    >
                      {wasteTypes.map((waste) => (
                        <option key={waste} value={waste}>
                          {waste === "SEMUA" ? "Semua jenis" : waste}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={handleLocate}
                    disabled={geoStatus === "loading"}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-fox-deep px-5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 ease-out hover:bg-[#964514] active:translate-y-px disabled:cursor-wait disabled:opacity-70"
                  >
                    <AppIcon name="location-arrow" className="h-4 w-4" />
                    {geoStatus === "loading" ? "Mencari lokasi..." : "Lokasi Saya"}
                  </button>
                  {hasActiveFilter ? (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-forest/15 bg-white/60 px-4 text-xs font-semibold text-forest transition-colors duration-200 hover:bg-white"
                    >
                      <AppIcon name="refresh" className="h-3.5 w-3.5" />
                      Reset filter
                    </button>
                  ) : null}
                </div>

                {geoMessage ? (
                  <p
                    role="status"
                    className={`rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                      geoStatus === "failure"
                        ? "bg-fox/10 text-[#8a4412]"
                        : "bg-leaf/10 text-forest/80"
                    }`}
                  >
                    {geoMessage}
                  </p>
                ) : null}
              </div>
            </GlassPanel>

            <div className="relative h-[380px] overflow-hidden rounded-[1.75rem] border border-forest/12 shadow-[var(--glass-shadow)] sm:h-[460px] lg:h-[640px]">
              <MapView
                locations={filteredLocations}
                selectedId={selectedId}
                onSelect={setSelectedId}
                userLocation={userLocation}
              />
            </div>
          </div>

          <GlassPanel className="flex flex-col p-4 sm:p-5 lg:max-h-[640px]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-forest">
                  Lokasi terdekat
                </h2>
                <p className="mt-0.5 text-xs text-forest/75">
                  {userLocation
                    ? "Diurutkan dari lokasi kamu."
                    : "Diurutkan dari pusat Jakarta (default)."}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-forest/[0.08] px-3 py-1 text-xs font-semibold text-forest/75">
                {filteredLocations.length} lokasi
              </span>
            </div>

            <div className="relative mt-3 min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
              {filteredLocations.length > 0 ? (
                filteredLocations.map((location) => {
                  const selected = selectedId === location.id;
                  const typeLabel =
                    location.type === "BANK_SAMPAH" ? "Bank Sampah" : "TPS";

                  return (
                    <article
                      key={location.id}
                      className={`rounded-2xl border p-4 transition-colors duration-200 ${
                        selected
                          ? "border-leaf/40 bg-leaf/10"
                          : "border-forest/12 bg-cream/50"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedId(location.id)}
                        className="block w-full rounded-xl text-left"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex rounded-full bg-leaf/15 px-2.5 py-1 text-[11px] font-semibold text-leaf">
                            {typeLabel}
                          </span>
                          {location.is_sample ? (
                            <span className="inline-flex rounded-full bg-fox/15 px-2.5 py-1 text-[11px] font-semibold text-[#8a4412]">
                              Data contoh
                            </span>
                          ) : null}
                          <span className="ml-auto text-xs font-semibold text-forest/70">
                            {formatDistance(location.distanceKm)}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-forest">
                          {location.name}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-forest/75">
                          {location.address}
                        </p>
                      </button>

                      <dl className="mt-3 space-y-1.5 text-xs leading-relaxed text-forest/75">
                        {location.opening_hours ? (
                          <div className="flex items-start gap-2">
                            <dt className="sr-only">Jam buka</dt>
                            <AppIcon
                              name="clock"
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf"
                            />
                            <dd>{location.opening_hours}</dd>
                          </div>
                        ) : null}
                        {location.accepted_waste.length > 0 ? (
                          <div>
                            <dt className="sr-only">Jenis sampah diterima</dt>
                            <dd className="flex flex-wrap gap-1.5 pt-1">
                              {location.accepted_waste.map((waste) => (
                                <span
                                  key={waste}
                                  className="rounded-full bg-cream/70 px-2 py-0.5 text-[11px] font-medium text-forest/75"
                                >
                                  {waste}
                                </span>
                              ))}
                            </dd>
                          </div>
                        ) : null}
                        {location.contact ? (
                          <div className="flex items-start gap-2">
                            <dt className="sr-only">Kontak</dt>
                            <AppIcon
                              name="info"
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf"
                            />
                            <dd>{location.contact}</dd>
                          </div>
                        ) : null}
                      </dl>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedId(location.id)}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-xs font-semibold text-leaf hover:text-forest"
                        >
                          <AppIcon name="pin" className="h-3.5 w-3.5" />
                          Lihat di peta
                        </button>
                        <a
                          href={routeUrl(location)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-fox-deep px-4 text-xs font-semibold text-white transition-[background-color,transform] duration-200 ease-out hover:bg-[#964514] active:translate-y-px"
                        >
                          <AppIcon name="route" className="h-3.5 w-3.5" />
                          Buka rute
                        </a>
                      </div>
                    </article>
                  );
                })
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                  <Image
                    src="/mascot/rubah-bingung.svg"
                    alt=""
                    width={104}
                    height={104}
                    className="h-20 w-20"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-forest/75">
                    Belum ada lokasi yang cocok dengan filter ini.
                  </p>
                  {hasActiveFilter ? (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-fox-deep px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#964514]"
                    >
                      <AppIcon name="refresh" className="h-4 w-4" />
                      Reset filter
                    </button>
                  ) : null}
                </div>
              )}
            </div>
          </GlassPanel>
        </div>
      </section>
    </div>
  );
}
