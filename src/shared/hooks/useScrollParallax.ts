"use client";

import { useEffect, useState } from "react";
import { useMotionCapability } from "./useMotionCapability";

/**
 * Retorna a posição vertical normalizada de rolagem (em px) usando requestAnimationFrame
 * para parallax suave, retornando 0 quando o usuário prefere movimento reduzido.
 */
export function useScrollParallax(enabled = true): number {
  const { prefersReducedMotion, isLowPower } = useMotionCapability();
  const [scrollY, setScrollY] = useState(0);

  const shouldAnimate = enabled && !prefersReducedMotion && !isLowPower;

  useEffect(() => {
    if (!shouldAnimate || typeof window === "undefined") {
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      setScrollY(window.scrollY);
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    rafId = window.requestAnimationFrame(update);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [shouldAnimate]);

  return shouldAnimate ? scrollY : 0;
}
