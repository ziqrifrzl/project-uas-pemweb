import { GlassPanel } from "@/components/ui/GlassPanel";

export default function PetaLoading() {
  return (
    <div className="page-container pb-10 pt-6 sm:pb-14 sm:pt-8" aria-label="Memuat peta">
      <GlassPanel className="p-6 sm:p-8">
        <div className="h-4 w-16 animate-pulse rounded-full bg-forest/10" />
        <div className="mt-4 h-10 w-3/4 animate-pulse rounded-2xl bg-forest/10" />
        <div className="mt-4 h-4 w-full max-w-xl animate-pulse rounded-full bg-forest/10" />
      </GlassPanel>
      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="h-[380px] animate-pulse rounded-[1.75rem] bg-forest/10 sm:h-[460px] lg:h-[640px]" />
        <GlassPanel className="h-80 p-5">
          <div className="h-6 w-40 animate-pulse rounded-xl bg-forest/10" />
          <div className="mt-4 h-28 animate-pulse rounded-2xl bg-forest/10" />
        </GlassPanel>
      </div>
    </div>
  );
}
