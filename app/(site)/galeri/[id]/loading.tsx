import { GlassPanel } from "@/components/ui/GlassPanel";

export default function TutorialLoading() {
  return (
    <div className="page-container pb-10 pt-6 sm:pb-14 sm:pt-8" aria-label="Memuat tutorial">
      <GlassPanel className="p-6 sm:p-10">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <div className="h-6 w-32 animate-pulse rounded-full bg-forest/10" />
            <div className="mt-4 h-10 w-4/5 animate-pulse rounded-2xl bg-forest/10" />
            <div className="mt-5 h-4 w-full animate-pulse rounded-full bg-forest/10" />
            <div className="mt-2 h-4 w-3/4 animate-pulse rounded-full bg-forest/10" />
          </div>
          <div className="aspect-[400/260] w-full animate-pulse rounded-2xl bg-forest/10" />
        </div>
      </GlassPanel>
    </div>
  );
}
