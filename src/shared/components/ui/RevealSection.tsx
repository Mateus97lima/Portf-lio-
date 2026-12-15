"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useMotionCapability } from "@/shared/hooks/useMotionCapability";

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Aplica transição suave de entrada quando o bloco entra na área visível,
 * mantendo exibição imediata quando prefers-reduced-motion está ativo
 * e estado inicial idêntico entre SSR e hidratação no cliente.
 */
export function RevealSection({
  children,
  className = "",
  delayMs = 0,
}: RevealSectionProps) {
  const { prefersReducedMotion } = useMotionCapability();
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const fallbackTimer = window.setTimeout(() => setIsVisible(true), 0);
      return () => window.clearTimeout(fallbackTimer);
    }

    const node = ref.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const revealed = prefersReducedMotion || isVisible;

  return (
    <div
      ref={ref}
      style={
        prefersReducedMotion
          ? undefined
          : { transitionDelay: `${delayMs}ms` }
      }
      className={`${
        prefersReducedMotion
          ? ""
          : "transition-all duration-700 ease-out will-change-transform"
      } ${
        revealed
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0"
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
