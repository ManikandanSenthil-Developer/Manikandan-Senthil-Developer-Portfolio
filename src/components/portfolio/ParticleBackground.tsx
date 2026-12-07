import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  isCobalt: boolean;
  isSquare: boolean;
}

/**
 * Subtle Swiss-minimalist particle network canvas rendered behind page content.
 * Respects prefers-reduced-motion and pauses when the browser tab is hidden.
 */
export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationId = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    let particles: Particle[] = [];

    const createParticles = () => {
      const targetCount = Math.min(70, Math.max(24, Math.floor((width * height) / 24000)));
      particles = Array.from({ length: targetCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        size: i % 4 === 0 ? 2.4 : 1.7,
        isCobalt: i % 5 === 0,
        isSquare: i % 3 === 0,
      }));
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
      createParticles();
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const linkDistance = 128;
      const pointerDistance = 155;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animate) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0) p.x = width;
          else if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          else if (p.y > height) p.y = 0;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 1 && distSq < pointerDistance * pointerDistance) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / pointerDistance) * 0.018;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          // Clamp velocity so drift stays calm and consistent
          const speed = Math.hypot(p.vx, p.vy);
          if (speed > 0.55) {
            p.vx = (p.vx / speed) * 0.55;
            p.vy = (p.vy / speed) * 0.55;
          }
        }

        // Pairwise hairline edges
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistance * linkDistance) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / linkDistance) * (p.isCobalt || q.isCobalt ? 0.16 : 0.11);
            ctx.strokeStyle =
              p.isCobalt || q.isCobalt
                ? `rgba(49, 87, 213, ${alpha.toFixed(3)})`
                : `rgba(23, 23, 23, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // Cursor proximity line
        if (animate && pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < pointerDistance * pointerDistance) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / pointerDistance) * 0.22;
            ctx.strokeStyle = `rgba(49, 87, 213, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        // Particle node
        ctx.fillStyle = p.isCobalt ? "rgba(49, 87, 213, 0.34)" : "rgba(23, 23, 23, 0.22)";
        if (p.isSquare) {
          ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = () => {
      if (!document.hidden) {
        drawFrame(true);
      }
      animationId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize);

    if (prefersReducedMotion) {
      drawFrame(false);
    } else {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave);
      animationId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
