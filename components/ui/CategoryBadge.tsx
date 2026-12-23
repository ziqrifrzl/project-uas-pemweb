import type { ArticleCategory } from "@/lib/data/types";
import { AppIcon, type AppIconName } from "./AppIcon";

const CATEGORY_CONFIG: Record<
  ArticleCategory,
  { label: string; icon: AppIconName; className: string }
> = {
  ORGANIK: {
    label: "Organik",
    icon: "leaf",
    className: "border-leaf/20 bg-leaf/15 text-leaf",
  },
  ANORGANIK: {
    label: "Anorganik",
    icon: "recycle",
    className: "border-sage/50 bg-sage/30 text-forest",
  },
  B3: {
    label: "B3",
    icon: "alert",
    className: "border-fox/25 bg-fox/15 text-[#9a4a12]",
  },
};

export function CategoryBadge({ category }: { category: ArticleCategory }) {
  const config = CATEGORY_CONFIG[category];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${config.className}`}
    >
      <AppIcon name={config.icon} className="h-3.5 w-3.5" />
      {config.label}
    </span>
  );
}

export function getCategoryLabel(category: ArticleCategory): string {
  return CATEGORY_CONFIG[category].label;
}
