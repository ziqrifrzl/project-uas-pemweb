import { AppIcon } from "./AppIcon";

type CarouselControlsProps = {
  index: number;
  count: number;
  label: string;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
};

export function CarouselControls({
  index,
  count,
  label,
  onPrev,
  onNext,
  onSelect,
}: CarouselControlsProps) {
  return (
    <div className="mt-4 flex items-center justify-between gap-3">
      <div className="flex items-center gap-1.5">
        {Array.from({ length: count }).map((_, item) => (
          <button
            key={item}
            type="button"
            onClick={() => onSelect(item)}
            aria-label={`Tampilkan ${label} ${item + 1}`}
            aria-current={item === index}
            className={`h-2.5 rounded-full transition-all duration-200 ${
              item === index
                ? "w-7 bg-forest"
                : "w-2.5 bg-forest/20 hover:bg-forest/40"
            }`}
          />
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-forest/70">
          {index + 1} / {count}
        </span>
        <button
          type="button"
          onClick={onPrev}
          aria-label={`${label} sebelumnya`}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 bg-white/60 text-forest transition-colors duration-200 hover:bg-white"
        >
          <AppIcon name="chevron-left" className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label={`${label} berikutnya`}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 bg-white/60 text-forest transition-colors duration-200 hover:bg-white"
        >
          <AppIcon name="arrow-right" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
