"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type LetterState = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  restUntil: number;
};

export type TextScatterProps = {
  text: string;
  className?: string;
  letterClassName?: string;
  velocity?: number;
  rotation?: number;
  duration?: number;
  bounce?: number;
  returnAfter?: number;
  scale?: number;
  shadow?: number;
  tint?: boolean;
  hoverScatter?: boolean;
  clickBurst?: boolean;
  interactive?: boolean;
  colors?: string[];
  radius?: number;
};

function splitGraphemes(input: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    return Array.from(segmenter.segment(input), (item) => item.segment);
  }
  return Array.from(input);
}

/**
 * Interactive physics-based typography: characters scatter away from pointer
 * proximity or click bursts with bounce spring physics, then settle back home.
 */
export default function TextScatter({
  text,
  className = "",
  letterClassName = "",
  velocity = 200,
  rotation = 90,
  duration = 2.0,
  bounce = 0.7,
  returnAfter = 1.0,
  scale = 1.0,
  shadow = 0.5,
  tint = true,
  hoverScatter = true,
  clickBurst = true,
  interactive = true,
  colors = ["#F06432", "#C84D20", "#A83B16"],
  radius = 125,
}: TextScatterProps) {
  const graphemes = useMemo(() => splitGraphemes(text), [text]);
  const containerRef = useRef<HTMLSpanElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const statesRef = useRef<LetterState[]>([]);
  const animRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    statesRef.current = graphemes.map(() => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: 0,
      vrot: 0,
      restUntil: 0,
    }));
  }, [graphemes]);

  const applyTransforms = useCallback(() => {
    const states = statesRef.current;
    for (let i = 0; i < states.length; i += 1) {
      const el = letterRefs.current[i];
      if (!el) continue;
      const s = states[i];
      const disp = Math.hypot(s.x, s.y);
      const liftRatio = Math.min(1, disp / Math.max(40, velocity * 0.65));
      const dynamicScale = scale === 1 ? 1 + liftRatio * 0.04 : scale;

      el.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) rotate(${s.rot.toFixed(2)}deg) scale(${dynamicScale.toFixed(3)})`;

      if (shadow > 0 && disp > 1.5) {
        const offsetY = (4 + liftRatio * 14).toFixed(1);
        const blur = (8 + liftRatio * 18).toFixed(1);
        const alpha = (liftRatio * 0.28 * shadow).toFixed(3);
        el.style.textShadow = `0 ${offsetY}px ${blur}px rgba(23, 23, 23, ${alpha})`;
      } else {
        el.style.textShadow = "";
      }

      if (tint && disp > 3 && colors.length > 0) {
        el.style.color = colors[i % colors.length];
      } else {
        el.style.color = "";
      }
    }
  }, [colors, scale, shadow, tint, velocity]);

  useEffect(() => {
    if (interactive && !reducedMotion) return;
    if (animRef.current) {
      window.cancelAnimationFrame(animRef.current);
      animRef.current = 0;
    }
    lastPointerRef.current = null;
    statesRef.current = graphemes.map(() => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: 0,
      vrot: 0,
      restUntil: 0,
    }));
    applyTransforms();
  }, [applyTransforms, graphemes, interactive, reducedMotion]);

  const startLoop = useCallback(() => {
    if (animRef.current || reducedMotion || !interactive) return;
    lastTimeRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.04);
      lastTimeRef.current = now;

      // Map duration & bounce to spring stiffness and damping for lively overshoot
      const stiffness = Math.max(45, 220 / Math.max(0.5, duration * 0.65));
      const dampingRatio = Math.max(0.18, 0.78 - bounce * 0.68);
      const damping = 2 * dampingRatio * Math.sqrt(stiffness);

      let active = false;
      const states = statesRef.current;

      for (let i = 0; i < states.length; i += 1) {
        const s = states[i];
        const isResting = now < s.restUntil;

        if (isResting) {
          // Coast with smooth air drag so velocity ~= travel distance before springing back
          const drag = Math.pow(0.08, dt);
          s.vx *= drag;
          s.vy *= drag;
          s.vrot *= drag;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.rot += s.vrot * dt;
          active = true;
        } else {
          // Spring back to origin (0, 0, 0deg)
          const ax = -stiffness * s.x - damping * s.vx;
          const ay = -stiffness * s.y - damping * s.vy;
          const arot = -stiffness * s.rot - damping * s.vrot;

          s.vx += ax * dt;
          s.vy += ay * dt;
          s.vrot += arot * dt;

          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.rot += s.vrot * dt;

          const moving =
            Math.abs(s.x) > 0.15 ||
            Math.abs(s.y) > 0.15 ||
            Math.abs(s.rot) > 0.15 ||
            Math.abs(s.vx) > 0.5 ||
            Math.abs(s.vy) > 0.5;

          if (moving) {
            active = true;
          } else {
            s.x = 0;
            s.y = 0;
            s.rot = 0;
            s.vx = 0;
            s.vy = 0;
            s.vrot = 0;
          }
        }
      }

      applyTransforms();

      if (active) {
        animRef.current = window.requestAnimationFrame(step);
      } else {
        animRef.current = 0;
      }
    };

    animRef.current = window.requestAnimationFrame(step);
  }, [applyTransforms, bounce, duration, interactive, reducedMotion]);

  useEffect(() => {
    return () => {
      if (animRef.current) {
        window.cancelAnimationFrame(animRef.current);
      }
    };
  }, []);

  const impulseFromPoint = useCallback(
    (
      clientX: number,
      clientY: number,
      multiplier: number,
      burstAll: boolean,
    ) => {
      if (reducedMotion || !interactive) return;
      const now = performance.now();
      const states = statesRef.current;

      for (let i = 0; i < graphemes.length; i += 1) {
        if (graphemes[i] === " ") continue;
        const el = letterRefs.current[i];
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - clientX;
        const dy = cy - clientY;
        const dist = Math.hypot(dx, dy);

        const effectiveRadius = burstAll ? radius * 2.8 : radius;
        if (dist > effectiveRadius) continue;

        const falloff = 1 - dist / effectiveRadius;
        const angle =
          dist > 1 ? Math.atan2(dy, dx) : (Math.random() - 0.5) * Math.PI * 2;
        const jitter = (Math.random() - 0.5) * 0.45;
        // Scale by drag constant (~2.52) so `velocity` maps cleanly to pixel flight distance
        const speed = velocity * 2.2 * multiplier * (0.45 + falloff * 0.8);

        const s = states[i];
        s.vx += Math.cos(angle + jitter) * speed;
        s.vy += Math.sin(angle + jitter) * speed;
        s.vrot +=
          (Math.random() > 0.5 ? 1 : -1) *
          rotation *
          2.1 *
          multiplier *
          (0.55 + falloff * 0.75);
        s.restUntil = now + returnAfter * (burstAll ? 1000 : 650);
      }

      startLoop();
    },
    [
      graphemes,
      interactive,
      radius,
      reducedMotion,
      returnAfter,
      rotation,
      startLoop,
      velocity,
    ],
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!hoverScatter || e.pointerType === "touch") return;
    const prev = lastPointerRef.current;
    const moved = prev
      ? Math.hypot(e.clientX - prev.x, e.clientY - prev.y)
      : 14;
    if (moved < 6) return;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    impulseFromPoint(e.clientX, e.clientY, 0.55, false);
  };

  const handlePointerLeave = () => {
    lastPointerRef.current = null;
  };

  const handleClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (!clickBurst) return;
    impulseFromPoint(e.clientX, e.clientY, 1.15, true);
  };

  return (
    <span
      ref={containerRef}
      aria-label={text}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className={`inline-flex flex-wrap select-none ${
        interactive && (hoverScatter || clickBurst) && !reducedMotion
          ? "cursor-pointer"
          : ""
      } ${className}`}
    >
      <span className="sr-only">{text}</span>
      {graphemes.map((char, idx) =>
        char === " " ? (
          <span
            key={`space-${idx}`}
            aria-hidden="true"
            className="inline-block w-[0.28em]"
          >
            {"\u00A0"}
          </span>
        ) : (
          <span
            key={`${char}-${idx}`}
            ref={(node) => {
              letterRefs.current[idx] = node;
            }}
            aria-hidden="true"
            className={`inline-block will-change-transform transition-colors duration-200 ${letterClassName}`}
          >
            {char}
          </span>
        ),
      )}
    </span>
  );
}
