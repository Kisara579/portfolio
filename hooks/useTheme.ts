"use client";

import { type MouseEvent, useCallback, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

export type ThemeMode = "dark" | "light";

const THEME_EVENT = "portfolio-theme-change";

type ViewTransitionResult = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionResult;
};

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): ThemeMode {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): ThemeMode {
  return "light";
}

function applyThemeToDom(next: ThemeMode) {
  const root = document.documentElement;
  if (next === "light") {
    root.classList.remove("dark");
    root.classList.add("light");
  } else {
    root.classList.remove("light");
    root.classList.add("dark");
  }
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Ignore storage failures in restricted contexts
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", next === "light" ? "#F7F6F2" : "#0A0A0A");
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

function getRevealOrigin(event?: MouseEvent<HTMLElement>): { x: number; y: number } {
  if (event && event.clientX > 0 && event.clientY > 0) {
    return { x: event.clientX, y: event.clientY };
  }
  if (event?.currentTarget) {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }
  return { x: window.innerWidth - 48, y: 36 };
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = useCallback(
    (next: ThemeMode, event?: MouseEvent<HTMLElement>) => {
      if (next === getSnapshot()) return;

      const root = document.documentElement;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const doc = document as DocumentWithViewTransition;

      if (prefersReducedMotion || typeof doc.startViewTransition !== "function") {
        if (!prefersReducedMotion) {
          root.classList.add("theme-fallback-transition");
          window.setTimeout(() => {
            root.classList.remove("theme-fallback-transition");
          }, 420);
        }
        applyThemeToDom(next);
        return;
      }

      const { x, y } = getRevealOrigin(event);
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      root.classList.add("theme-transitioning");
      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          applyThemeToDom(next);
        });
      });

      transition.ready
        .then(() => {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 620,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {
          // Ignore aborted view transitions if user toggles rapidly
        });

      transition.finished.finally(() => {
        root.classList.remove("theme-transitioning");
      });
    },
    [],
  );

  const toggleTheme = useCallback(
    (event?: MouseEvent<HTMLElement>) => {
      setTheme(getSnapshot() === "dark" ? "light" : "dark", event);
    },
    [setTheme],
  );

  return { theme, setTheme, toggleTheme };
}
