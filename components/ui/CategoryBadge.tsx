import type { ArticleCategory } from "@/lib/data/types";
import { AppIcon, type AppIconName } from "./AppIcon";

const CATEGORY_CONFIG: Record<
  ArticleCategory,
  { label: string; icon: AppIconName; className: string; darkClassName: string }
> = {
  ORGANIK: {
    label: "Organik",
    icon: "leaf",
    className: "border-leaf/20 bg-leaf/15 text-leaf",
    darkClassName: "border-cream/20 bg-cream/10 text-cream",
  },
  ANORGANIK: {
    label: "Anorganik",
    icon: "recycle",
    className: "border-sage/50 bg-sage/30 text-forest",
    darkClassName: "border-cream/20 bg-cream/10 text-cream",
  },
  B3: {
    label: "B3",
    icon: "alert",
    className: "border-fox/25 bg-fox/15 text-fox-deep",
    darkClassName: "border-fox/40 bg-fox/20 text-fox",
  },
};

export function CategoryBadge({
  category,
  tone = "light",
}: {
  category: ArticleCategory;
  tone?: "light" | "dark";
}) {
  const config = CATEGORY_CONFIG[category];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
        tone === "dark" ? config.darkClassName : config.className
      }`}
    >
      <AppIcon name={config.icon} className="h-3.5 w-3.5" />
      {config.label}
    </span>
  );
}

export function getCategoryLabel(category: ArticleCategory): string {
  return CATEGORY_CONFIG[category].label;
}
