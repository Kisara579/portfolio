"use client";

import { useEffect, useRef } from "react";

type CellShape = "circle" | "square" | "triangle";

type WaveCell = {
  x: number;
  y: number;
  baseSize: number;
  baseAngle: number;
  shape: CellShape;
  energy: number;
  ringEnergy: number;
  offsetX: number;
  offsetY: number;
  vx: number;
  vy: number;
};

type WaveRing = {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  bandWidth: number;
  speed: number;
  strength: number;
  alpha: number;
};

export type CursorWaveBackgroundProps = {
  className?: string;
  spacing?: number;
  swellRadius?: number;
  maxCells?: number;
};

// Warm editorial palette matching tailwind.config.js
const BASE_RGB: [number, number, number] = [194, 189, 178]; // #C2BDB2
const ACCENT_RGB: [number, number, number] = [240, 100, 50]; // #F06432
const DEEP_ACCENT_RGB: [number, number, number] = [200, 77, 32]; // #C84D20

function lerpChannel(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  half: number,
  side: number,
  radius: number,
) {
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(-half, -half, side, side, radius);
    return;
  }
  const r = Math.min(radius, half);
  ctx.moveTo(-half + r, -half);
  ctx.lineTo(half - r, -half);
  ctx.quadraticCurveTo(half, -half, half, -half + r);
  ctx.lineTo(half, half - r);
  ctx.quadraticCurveTo(half, half, half - r, half);
  ctx.lineTo(-half + r, half);
  ctx.quadraticCurveTo(-half, half, -half, half - r);
  ctx.lineTo(-half, -half + r);
  ctx.quadraticCurveTo(-half, -half, -half + r, -half);
}

function drawShape(
  ctx: CanvasRenderingContext2D,
  shape: CellShape,
  x: number,
  y: number,
  size: number,
  angle: number,
) {
  ctx.save();
  ctx.translate(x, y);
  if (angle !== 0) ctx.rotate(angle);

  if (shape === "circle") {
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fill();
  } else if (shape === "square") {
    const side = size * 1.72;
    const r = side * 0.24;
    const half = side / 2;
    ctx.beginPath();
    drawRoundedRect(ctx, half, side, r);
    ctx.fill();
  } else {
    const r = size * 1.24;
    ctx.beginPath();
    for (let i = 0; i < 3; i += 1) {
      const theta = -Math.PI / 2 + (i * Math.PI * 2) / 3;
      const px = Math.cos(theta) * r;
      const py = Math.sin(theta) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Custom interactive Cursor Wave background:
 * A responsive canvas grid of geometric shapes that swells, displaces along
 * traveling wave fronts, rotates, and shifts into theme orange on hover and click.
 */
export default function CursorWaveBackground({
  className = "",
  spacing = 34,
  swellRadius = 155,
  maxCells = 2400,
}: CursorWaveBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    let prefersReducedMotion = reducedMotionQuery.matches;
    let supportsHover = hoverQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cells: WaveCell[] = [];
    let rings: WaveRing[] = [];
    let rafId = 0;
    let lastTime = performance.now();

    let pointerX = -9999;
    let pointerY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    let lastEmitX = -9999;
    let lastEmitY = -9999;
    let lastEmitTime = 0;
    let pointerInside = false;

    const shapes: CellShape[] = ["circle", "square", "triangle"];

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      let effectiveSpacing = spacing;
      let cols = Math.max(1, Math.ceil(width / effectiveSpacing));
      let rows = Math.max(1, Math.ceil(height / effectiveSpacing));

      if (cols * rows > maxCells) {
        effectiveSpacing *= Math.sqrt((cols * rows) / maxCells);
        cols = Math.max(1, Math.ceil(width / effectiveSpacing));
        rows = Math.max(1, Math.ceil(height / effectiveSpacing));
      }

      const stepX = width / cols;
      const stepY = height / rows;
      cells = [];

      for (let r = 0; r < rows; r += 1) {
        const y = (r + 0.5) * stepY;
        for (let c = 0; c < cols; c += 1) {
          const x = (c + 0.5) * stepX;
          const shape = shapes[(r * 3 + c) % shapes.length];
          cells.push({
            x,
            y,
            baseSize: 1.95,
            baseAngle: ((r * 17 + c * 31) % 360) * (Math.PI / 180),
            shape,
            energy: 0,
            ringEnergy: 0,
            offsetX: 0,
            offsetY: 0,
            vx: 0,
            vy: 0,
          });
        }
      }

      renderFrame(false, 0);
    };

    const renderFrame = (updateSimulation: boolean, dt: number) => {
      ctx.clearRect(0, 0, width, height);
      let stillAnimating = false;

      if (updateSimulation) {
        if (pointerInside) {
          const follow = 1 - Math.exp(-16 * dt);
          smoothX += (pointerX - smoothX) * follow;
          smoothY += (pointerY - smoothY) * follow;
        }

        for (let i = rings.length - 1; i >= 0; i -= 1) {
          const ring = rings[i];
          ring.radius += ring.speed * dt;
          const progress = ring.radius / ring.maxRadius;
          ring.alpha = Math.max(0, 1 - progress * progress);
          if (ring.radius >= ring.maxRadius) {
            rings.splice(i, 1);
          } else {
            stillAnimating = true;
          }
        }
      }

      const springK = 140;
      const damping = 18;

      for (const cell of cells) {
        if (updateSimulation) {
          let targetEnergy = 0;
          let forceX = 0;
          let forceY = 0;

          if (pointerInside && supportsHover) {
            const dx = cell.x - smoothX;
            const dy = cell.y - smoothY;
            const dist = Math.hypot(dx, dy);
            if (dist < swellRadius) {
              const norm = 1 - dist / swellRadius;
              targetEnergy = Math.pow(norm, 1.45) * 0.72;
              if (dist > 1) {
                const push = Math.pow(norm, 1.7) * 52;
                forceX += (dx / dist) * push;
                forceY += (dy / dist) * push;
              }
            }
          }

          let targetRing = 0;
          for (const ring of rings) {
            const dx = cell.x - ring.x;
            const dy = cell.y - ring.y;
            const d = Math.hypot(dx, dy);
            const band = Math.abs(d - ring.radius);
            if (band < ring.bandWidth) {
              const wave =
                Math.cos((band / ring.bandWidth) * (Math.PI / 2)) *
                ring.alpha *
                ring.strength;
              if (wave > targetRing) targetRing = wave;
              if (d > 1) {
                const radialPush = wave * 88;
                forceX += (dx / d) * radialPush;
                forceY += (dy / d) * radialPush;
              }
            }
          }

          if (targetEnergy > cell.energy) {
            cell.energy += (targetEnergy - cell.energy) * Math.min(1, dt * 14);
          } else {
            cell.energy *= Math.pow(0.9, dt * 60);
          }

          if (targetRing > cell.ringEnergy) {
            cell.ringEnergy +=
              (targetRing - cell.ringEnergy) * Math.min(1, dt * 20);
          } else {
            cell.ringEnergy *= Math.pow(0.87, dt * 60);
          }

          // Spring displacement back to rest grid coordinates
          const ax = forceX - springK * cell.offsetX - damping * cell.vx;
          const ay = forceY - springK * cell.offsetY - damping * cell.vy;
          cell.vx += ax * dt;
          cell.vy += ay * dt;
          cell.offsetX += cell.vx * dt;
          cell.offsetY += cell.vy * dt;

          if (cell.energy < 0.003) cell.energy = 0;
          if (cell.ringEnergy < 0.003) cell.ringEnergy = 0;

          if (
            Math.abs(cell.offsetX) < 0.03 &&
            Math.abs(cell.offsetY) < 0.03 &&
            Math.abs(cell.vx) < 0.08 &&
            Math.abs(cell.vy) < 0.08
          ) {
            cell.offsetX = 0;
            cell.offsetY = 0;
            cell.vx = 0;
            cell.vy = 0;
          } else {
            stillAnimating = true;
          }

          if (cell.energy > 0 || cell.ringEnergy > 0) {
            stillAnimating = true;
          }
        }

        const level = Math.min(1, cell.energy + cell.ringEnergy);
        const accentMix = Math.min(1, level * 1.15);
        const r =
          level > 0.72
            ? lerpChannel(ACCENT_RGB[0], DEEP_ACCENT_RGB[0], (level - 0.72) / 0.28)
            : lerpChannel(BASE_RGB[0], ACCENT_RGB[0], accentMix);
        const g =
          level > 0.72
            ? lerpChannel(ACCENT_RGB[1], DEEP_ACCENT_RGB[1], (level - 0.72) / 0.28)
            : lerpChannel(BASE_RGB[1], ACCENT_RGB[1], accentMix);
        const b =
          level > 0.72
            ? lerpChannel(ACCENT_RGB[2], DEEP_ACCENT_RGB[2], (level - 0.72) / 0.28)
            : lerpChannel(BASE_RGB[2], ACCENT_RGB[2], accentMix);

        const alpha = 0.28 + level * 0.36;
        const size = cell.baseSize * (1 + level * 1.35);
        const angle = cell.baseAngle + level * 1.05;

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        drawShape(
          ctx,
          cell.shape,
          cell.x + cell.offsetX,
          cell.y + cell.offsetY,
          size,
          angle,
        );
      }

      return stillAnimating || (pointerInside && supportsHover);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (document.hidden || prefersReducedMotion) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const keepGoing = renderFrame(true, dt);
      if (keepGoing) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!rafId && !prefersReducedMotion && !document.hidden) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const pushRing = (ring: WaveRing) => {
      if (rings.length >= 10) rings.shift();
      rings.push(ring);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || e.pointerType === "touch" || !supportsHover) {
        return;
      }

      if (!pointerInside) {
        smoothX = e.clientX;
        smoothY = e.clientY;
        lastEmitX = e.clientX;
        lastEmitY = e.clientY;
      }

      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerInside = true;

      const now = performance.now();
      const travel = Math.hypot(e.clientX - lastEmitX, e.clientY - lastEmitY);
      if (travel > 42 && now - lastEmitTime > 48) {
        const speedFactor = Math.min(1, travel / 140);
        pushRing({
          x: e.clientX,
          y: e.clientY,
          radius: 8,
          maxRadius: 170 + speedFactor * 90,
          bandWidth: 44,
          speed: 440,
          strength: 0.35 + speedFactor * 0.3,
          alpha: 1,
        });
        lastEmitX = e.clientX;
        lastEmitY = e.clientY;
        lastEmitTime = now;
      }

      schedule();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      pushRing({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        maxRadius: 340,
        bandWidth: 56,
        speed: 620,
        strength: 0.95,
        alpha: 1,
      });
      schedule();
    };

    const handlePointerLeave = () => {
      pointerInside = false;
      schedule();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pointerInside = false;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        schedule();
      }
    };

    const handleMediaChange = () => {
      prefersReducedMotion = reducedMotionQuery.matches;
      supportsHover = hoverQuery.matches;
      if (prefersReducedMotion) {
        pointerInside = false;
        rings = [];
        for (const cell of cells) {
          cell.energy = 0;
          cell.ringEnergy = 0;
          cell.offsetX = 0;
          cell.offsetY = 0;
          cell.vx = 0;
          cell.vy = 0;
        }
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        renderFrame(false, 0);
      }
    };

    buildGrid();
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => buildGrid())
        : null;
    resizeObserver?.observe(canvas);

    window.addEventListener("resize", buildGrid);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("blur", handlePointerLeave);
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener("change", handleMediaChange);
    hoverQuery.addEventListener("change", handleMediaChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", buildGrid);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("blur", handlePointerLeave);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener("change", handleMediaChange);
      hoverQuery.removeEventListener("change", handleMediaChange);
    };
  }, [maxCells, spacing, swellRadius]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 h-full w-full ${className}`}
    />
  );
}
