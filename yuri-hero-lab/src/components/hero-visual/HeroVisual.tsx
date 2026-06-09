import { FluidCanvas } from "@/components/hero-visual/FluidCanvas";
import { StarSkeleton } from "@/components/hero-visual/StarSkeleton";
import { BG_COLOR } from "@/lib/star-skeleton";

interface HeroVisualProps {
  className?: string;
}

export function HeroVisual({ className = "" }: HeroVisualProps) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ backgroundColor: BG_COLOR }}
      aria-hidden
    >
      <StarSkeleton className="pointer-events-none absolute inset-0 h-full w-full" />
      <FluidCanvas className="pointer-events-none z-10" />
    </div>
  );
}
