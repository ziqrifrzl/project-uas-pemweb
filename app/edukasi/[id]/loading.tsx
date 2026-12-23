import { GlassPanel } from "@/components/ui/GlassPanel";

export default function ArtikelLoading() {
  return (
    <div className="page-container pb-10 pt-6 sm:pb-14 sm:pt-8" aria-label="Memuat artikel">
      <GlassPanel className="p-6 sm:p-10">
        <div className="h-6 w-28 animate-pulse rounded-full bg-forest/10" />
        <div className="mt-4 h-10 w-4/5 animate-pulse rounded-2xl bg-forest/10" />
        <div className="mt-4 h-4 w-full max-w-xl animate-pulse rounded-full bg-forest/10" />
      </GlassPanel>
      <GlassPanel className="mt-4 p-6 sm:p-10">
        <div className="space-y-3">
          <div className="h-4 w-full animate-pulse rounded-full bg-forest/10" />
          <div className="h-4 w-11/12 animate-pulse rounded-full bg-forest/10" />
          <div className="h-4 w-4/5 animate-pulse rounded-full bg-forest/10" />
        </div>
      </GlassPanel>
    </div>
  );
}
