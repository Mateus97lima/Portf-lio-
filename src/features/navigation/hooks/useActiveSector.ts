"use client";

import { useEffect, useState } from "react";
import type { GalaxySectorId } from "@/shared/types/portfolio";

/**
 * Observa as seções visíveis na viewport para destacar o setor atual da galáxia na navegação.
 */
export function useActiveSector(
  sectorIds: readonly GalaxySectorId[],
  defaultSector: GalaxySectorId = "inicio"
): GalaxySectorId {
  const [activeSector, setActiveSector] = useState<GalaxySectorId>(defaultSector);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return;
    }

    const elements = sectorIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const ratios = new Map<GalaxySectorId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as GalaxySectorId;
          ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId: GalaxySectorId | null = null;
        let bestRatio = 0;

        for (const id of sectorIds) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId && bestRatio > 0.12) {
          setActiveSector(bestId);
        }
      },
      {
        rootMargin: "-20% 0px -35% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [sectorIds]);

  return activeSector;
}
