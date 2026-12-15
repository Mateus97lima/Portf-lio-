"use client";

import { useSyncExternalStore } from "react";

export type PerformanceTier = "reduced" | "low" | "medium" | "high";

export interface MotionCapability {
  prefersReducedMotion: boolean;
  isLowPower: boolean;
  tier: PerformanceTier;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot(): boolean {
  return false;
}

function subscribeViewport(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

function getLowPowerSnapshot(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false;
  }
  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const isSmallScreen = window.innerWidth < 768;
  return cores <= 4 || memory <= 4 || isSmallScreen;
}

function getLowPowerServerSnapshot(): boolean {
  return false;
}

/**
 * Avalia preferência do usuário por redução de movimento e capacidade aproximada do dispositivo
 * para ajustar densidade de partículas e efeitos visuais sem comprometer a fluidez.
 */
export function useMotionCapability(): MotionCapability {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerSnapshot
  );

  const isLowPower = useSyncExternalStore(
    subscribeViewport,
    getLowPowerSnapshot,
    getLowPowerServerSnapshot
  );

  if (prefersReducedMotion) {
    return {
      prefersReducedMotion: true,
      isLowPower,
      tier: "reduced",
    };
  }

  if (isLowPower) {
    return {
      prefersReducedMotion: false,
      isLowPower: true,
      tier: "low",
    };
  }

  return {
    prefersReducedMotion: false,
    isLowPower: false,
    tier: "high",
  };
}
