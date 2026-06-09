import { useEffect, useRef } from "react";
import {
  buildAllHairAndDust,
  CHAMPAGNE_BRIGHT,
  type HairStrand,
} from "@/components/hero-visual/fluid-fibers";
import { cubicAt } from "@/lib/star-skeleton";
import { createViewMap, toCanvas } from "@/components/hero-visual/path-utils";

type FluidCanvasProps = { className?: string };

function drawStrand(
  ctx: CanvasRenderingContext2D,
  s: HairStrand,
  map: ReturnType<typeof createViewMap>,
) {
  const steps = 16;
  for (let i = 0; i < steps; i++) {
    const t0 = i / steps;
    const t1 = (i + 1) / steps;
    const [x0, y0] = toCanvas(map, ...cubicAt(s.p0, s.p1, s.p2, s.p3, t0));
    const [x1, y1] = toCanvas(map, ...cubicAt(s.p0, s.p1, s.p2, s.p3, t1));
    const tm = (t0 + t1) / 2;
    const w = s.w0 + (s.w1 - s.w0) * tm;
    const alpha = (1 - tm) * (0.92 + s.glow * 0.08);

    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    if (tm < 0.2) {
      grad.addColorStop(0, `rgba(255,248,232,${alpha})`);
      grad.addColorStop(1, `rgba(213,178,120,${alpha * 0.9})`);
    } else {
      grad.addColorStop(0, `rgba(232,204,146,${alpha * 0.85})`);
      grad.addColorStop(1, `rgba(168,136,72,0)`);
    }

    ctx.strokeStyle = grad;
    ctx.lineWidth = w;
    if (tm < 0.25) {
      ctx.shadowBlur = s.glow * 2.2;
      ctx.shadowColor = CHAMPAGNE_BRIGHT;
    } else {
      ctx.shadowBlur = 0;
    }
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  }
  ctx.shadowBlur = 0;
}

export function FluidCanvas({ className = "" }: FluidCanvasProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const { strands, dust } = buildAllHairAndDust();

    const draw = () => {
      const { width, height } = root.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const map = createViewMap(width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (const s of strands) {
        drawStrand(ctx, s, map);
      }

      for (const p of dust) {
        const [x, y] = toCanvas(map, p.x, p.y);
        ctx.fillStyle = `rgba(245,230,200,${p.opacity})`;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0.28, p.r * 0.34), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    draw();
    requestAnimationFrame(() => requestAnimationFrame(draw));
    const ro = new ResizeObserver(draw);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={`absolute inset-0 ${className}`}>
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden />
    </div>
  );
}
