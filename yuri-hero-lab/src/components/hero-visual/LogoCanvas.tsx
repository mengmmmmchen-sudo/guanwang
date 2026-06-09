import { useEffect, useRef } from "react";
import {
  buildAllFibers,
  buildAllVertexRays,
} from "@/components/hero-visual/logo-layers";
import {
  createViewMap,
  toCanvas,
} from "@/components/hero-visual/path-utils";

type LogoCanvasProps = { className?: string };

/** Canvas：外散光纤 + 顶点放射（logo 本体由 SVG 实心填充） */
export function LogoCanvas({ className = "" }: LogoCanvasProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const fibers = buildAllFibers();
    const rays = buildAllVertexRays();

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

      // 顶点放射
      for (const r of rays) {
        const [x1, y1] = toCanvas(map, r.x1, r.y1);
        const [x2, y2] = toCanvas(map, r.x2, r.y2);
        ctx.strokeStyle = `rgba(212,169,106,${r.opacity})`;
        ctx.lineWidth = 0.28;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // 外散光纤（仅向外，不两侧对称）
      for (const f of fibers) {
        const [x1, y1] = toCanvas(map, f.x1, f.y1);
        const [x2, y2] = toCanvas(map, f.x2, f.y2);
        const inner = f.color.slice(4, -1);
        ctx.strokeStyle = `rgba(${inner},${f.opacity})`;
        ctx.lineWidth = Math.max(0.18, f.strokeWidth * map.scale * 0.22);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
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
