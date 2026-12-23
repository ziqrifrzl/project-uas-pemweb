import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({
  id,
  title,
  description,
  action,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-4 ${
        action ? "sm:flex-row sm:items-end sm:justify-between" : ""
      } ${className}`}
    >
      <div className="max-w-3xl">
        <h2
          id={id}
          className="text-balance font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-forest sm:text-4xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-forest/75 sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
