import type { ReactNode } from "react";

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
};

export function GlassPanel({ children, className = "" }: GlassPanelProps) {
  return (
    <div className={`card-panel rounded-[1.75rem] ${className}`}>
      {children}
    </div>
  );
}
