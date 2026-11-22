import { useEffect, useRef } from "react";

const GRID_STEP = 48;
const SPOTLIGHT_RADIUS = 260;

export default function ArchitecturalGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;

    const pointer = {
      targetX: -1000,
      targetY: -1000,
      currentX: -1000,
      currentY: -1000,
      active: false,
      intensity: 0,
    };

    const drawStaticGrid = () => {
      ctx.clearRect(0, 0, width, height);

      // Base low-opacity architectural coordinate lines
      ctx.beginPath();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.042)";
      ctx.lineWidth = 1;

      for (let x = 0.5; x < width; x += GRID_STEP) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0.5; y < height; y += GRID_STEP) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Quiet intersection ticks every 2 cells
      ctx.fillStyle = "rgba(148, 163, 184, 0.095)";
      const majorStep = GRID_STEP * 2;
      for (let x = majorStep; x < width; x += majorStep) {
        for (let y = majorStep; y < height; y += majorStep) {
          ctx.fillRect(x - 0.5, y - 0.5, 2, 2);
        }
      }
    };

    const drawFrame = () => {
      drawStaticGrid();

      if (reducedMotion || pointer.intensity < 0.005) {
        return;
      }

      const cx = pointer.currentX;
      const cy = pointer.currentY;
      const radius = SPOTLIGHT_RADIUS;
      const alpha = pointer.intensity;

      // Soft radial illumination field
      const radial = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      radial.addColorStop(0, `rgba(96, 165, 250, ${0.065 * alpha})`);
      radial.addColorStop(0.55, `rgba(96, 165, 250, ${0.022 * alpha})`);
      radial.addColorStop(1, "rgba(96, 165, 250, 0)");

      ctx.fillStyle = radial;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // Illuminate nearby grid intersections and micro-crosshairs
      const startX = Math.max(0, Math.floor((cx - radius) / GRID_STEP) * GRID_STEP);
      const endX = Math.min(width, Math.ceil((cx + radius) / GRID_STEP) * GRID_STEP);
      const startY = Math.max(0, Math.floor((cy - radius) / GRID_STEP) * GRID_STEP);
      const endY = Math.min(height, Math.ceil((cy + radius) / GRID_STEP) * GRID_STEP);

      // Illuminated hairline segments near cursor
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      ctx.beginPath();
      ctx.strokeStyle = `rgba(96, 165, 250, ${0.14 * alpha})`;
      ctx.lineWidth = 1;
      for (let x = startX; x <= endX; x += GRID_STEP) {
        ctx.moveTo(x + 0.5, startY);
        ctx.lineTo(x + 0.5, endY);
      }
      for (let y = startY; y <= endY; y += GRID_STEP) {
        ctx.moveTo(startX, y + 0.5);
        ctx.lineTo(endX, y + 0.5);
      }
      ctx.stroke();
      ctx.restore();

      // Highlighted coordinate intersections
      for (let x = startX; x <= endX; x += GRID_STEP) {
        for (let y = startY; y <= endY; y += GRID_STEP) {
          const dist = Math.hypot(x - cx, y - cy);
          if (dist > radius) continue;

          const falloff = Math.pow(1 - dist / radius, 1.8) * alpha;
          if (falloff < 0.04) continue;

          ctx.fillStyle = `rgba(147, 197, 253, ${0.42 * falloff})`;
          ctx.fillRect(x - 1, y - 1, 2.5, 2.5);

          // Subtle architectural crosshair on closest major intersections
          if (x % (GRID_STEP * 2) === 0 && y % (GRID_STEP * 2) === 0 && falloff > 0.2) {
            ctx.strokeStyle = `rgba(96, 165, 250, ${0.35 * falloff})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x - 4.5, y + 0.5);
            ctx.lineTo(x + 5.5, y + 0.5);
            ctx.moveTo(x + 0.5, y - 4.5);
            ctx.lineTo(x + 0.5, y + 5.5);
            ctx.stroke();
          }
        }
      }
    };

    const tick = () => {
      rafId = null;
      if (reducedMotion || document.hidden) return;

      const targetIntensity = pointer.active ? 1 : 0;
      pointer.intensity += (targetIntensity - pointer.intensity) * 0.1;
      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.14;
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.14;

      drawFrame();

      const dx = Math.abs(pointer.targetX - pointer.currentX);
      const dy = Math.abs(pointer.targetY - pointer.currentY);
      const di = Math.abs(targetIntensity - pointer.intensity);

      if (dx > 0.25 || dy > 0.25 || di > 0.004) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        pointer.currentX = pointer.targetX;
        pointer.currentY = pointer.targetY;
        pointer.intensity = targetIntensity;
        drawFrame();
      }
    };

    const schedule = () => {
      if (reducedMotion || document.hidden || rafId !== null) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      drawFrame();
    };

    const onPointerMove = (event) => {
      if (reducedMotion || event.pointerType === "touch") return;
      if (!pointer.active) {
        pointer.currentX = event.clientX;
        pointer.currentY = event.clientY;
      }
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.active = true;
      schedule();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      schedule();
    };

    const onVisibilityChange = () => {
      if (document.hidden && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden) {
        drawFrame();
      }
    };

    const onMotionChange = (event) => {
      reducedMotion = event.matches;
      if (reducedMotion && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      pointer.active = false;
      pointer.intensity = 0;
      drawFrame();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave, {
      passive: true,
    });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
