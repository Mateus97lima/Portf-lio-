"use client";

import { useEffect, useState } from "react";
import { useMotionCapability } from "@/shared/hooks/useMotionCapability";
import { useScrollParallax } from "@/shared/hooks/useScrollParallax";
import { StarfieldCanvas } from "./StarfieldCanvas";
import styles from "./CosmicBackdrop.module.scss";

/**
 * Cenário espacial completo: nebulosas animadas em múltiplas camadas
 * (deriva, respiração, vórtice e faixa interestelar) com parallax suave,
 * além de canvas de estrelas, partículas e estrelas cadentes.
 */
export function CosmicBackdrop() {
  const { prefersReducedMotion, isLowPower } = useMotionCapability();
  const scrollY = useScrollParallax(!isLowPower);
  const [pointerShift, setPointerShift] = useState({ x: 0, y: 0 });

  const enableParallax = !prefersReducedMotion && !isLowPower;

  useEffect(() => {
    if (!enableParallax || typeof window === "undefined") {
      return;
    }

    let rafId = 0;
    let nextX = 0;
    let nextY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      const normX = (event.clientX / window.innerWidth - 0.5) * 2;
      const normY = (event.clientY / window.innerHeight - 0.5) * 2;
      nextX = Number((normX * 14).toFixed(2));
      nextY = Number((normY * 10).toFixed(2));

      if (rafId === 0) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          setPointerShift({ x: nextX, y: nextY });
        });
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [enableParallax]);

  const slowDrift = enableParallax ? Math.min(scrollY * 0.045, 95) : 0;
  const deepDrift = enableParallax ? Math.min(scrollY * 0.085, 150) : 0;
  const px = enableParallax ? pointerShift.x : 0;
  const py = enableParallax ? pointerShift.y : 0;

  return (
    <>
      <div className={styles.backdrop} aria-hidden="true">
        <div
          className={styles.nebulaField}
          style={
            enableParallax
              ? {
                  transform: `translate3d(${px * 0.65}px, ${-slowDrift + py * 0.65}px, 0)`,
                }
              : undefined
          }
        >
          <div className={`${styles.nebulaCloud} ${styles.nebulaViolet}`} />
          <div className={`${styles.nebulaCloud} ${styles.nebulaPink}`} />
          <div className={styles.nebulaRibbon} />
        </div>

        <div
          className={styles.nebulaField}
          style={
            enableParallax
              ? {
                  transform: `translate3d(${-px}px, ${-deepDrift - py}px, 0)`,
                }
              : undefined
          }
        >
          <div className={`${styles.nebulaCloud} ${styles.nebulaBlue}`} />
          <div className={`absolute ${styles.nebulaSwirl}`} />
          <div className={`absolute ${styles.nebulaCorePulse}`} />
        </div>

        <div className={styles.cosmicGrid} />
        <div className={styles.vignette} />
      </div>

      <StarfieldCanvas />
    </>
  );
}
