"use client";

interface AmbientBackgroundProps {
  variant?: "warm" | "cool";
  className?: string;
}

/** 区块背景：缓慢漂移的光斑 */
export function AmbientBackground({
  variant = "warm",
  className = "",
}: AmbientBackgroundProps) {
  const warm = variant === "warm";

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div
        className={`ambient-orb ambient-orb-a absolute -left-[10%] top-[8%] h-[320px] w-[320px] rounded-full blur-3xl ${
          warm ? "bg-yuri-accent/10" : "bg-yuri-text/5"
        }`}
      />
      <div
        className={`ambient-orb ambient-orb-b absolute -right-[8%] bottom-[5%] h-[280px] w-[280px] rounded-full blur-3xl ${
          warm ? "bg-yuri-accent/8" : "bg-yuri-tan/40"
        }`}
      />
    </div>
  );
}
