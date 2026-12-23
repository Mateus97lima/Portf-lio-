"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useMotionCapability } from "@/shared/hooks/useMotionCapability";
import {
  generateBurstStars,
  generateIntroParticles,
  generateIntroStars,
  getIntroShootingStars,
} from "../utils/nebulaField";
import styles from "./NebulaIntro.module.scss";

export interface NebulaIntroProps {
  /** Callback acionado quando a transição final de encerramento termina. */
  onComplete?: () => void;
  /** Nome exibido no clímax da nebulosa. */
  name?: string;
  /** Título profissional exibido logo abaixo do nome. */
  role?: string;
  /** Duração total aproximada da introdução em milissegundos (padrão ~7000ms). */
  durationMs?: number;
  /** Permite pular a introdução pelo botão ou pela tecla Escape. */
  skippable?: boolean;
}

const EXIT_TRANSITION_MS = 820;
const REDUCED_MOTION_DURATION_MS = 1800;

/**
 * Abertura cinematográfica "Nebula Intro":
 * 1. Nascimento do espaço com estrelas em profundidade;
 * 2. Formação gradual da nebulosa em SCSS puro (múltiplos radial-gradients) com onda de choque e estrelas da explosão;
 * 3. Intensificação luminosa, partículas e estrelas cadentes;
 * 4. Apresentação do desenvolvedor;
 * 5. Transição suave de saída informando o componente pai via onComplete.
 */
export function NebulaIntro({
  onComplete,
  name = "Mateus Lima",
  role = "Full Stack Developer",
  durationMs = 7000,
  skippable = true,
}: NebulaIntroProps) {
  const { prefersReducedMotion, isLowPower } = useMotionCapability();
  const [isExiting, setIsExiting] = useState(false);

  const completedRef = useRef(false);
  const exitStartedRef = useRef(false);
  const skipTimerRef = useRef<number | null>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const starCount = prefersReducedMotion ? 28 : isLowPower ? 30 : 48;
  const particleCount = prefersReducedMotion ? 0 : isLowPower ? 8 : 16;
  const burstStarCount = prefersReducedMotion ? 0 : isLowPower ? 14 : 26;

  const stars = useMemo(() => generateIntroStars(starCount), [starCount]);
  const particles = useMemo(
    () => generateIntroParticles(particleCount),
    [particleCount]
  );
  const burstStars = useMemo(
    () => generateBurstStars(burstStarCount),
    [burstStarCount]
  );
  const shootingStars = useMemo(
    () => (prefersReducedMotion ? [] : getIntroShootingStars()),
    [prefersReducedMotion]
  );

  const finishIntro = useCallback(() => {
    if (completedRef.current) {
      return;
    }
    completedRef.current = true;
    onCompleteRef.current?.();
  }, []);

  const triggerExit = useCallback(() => {
    if (exitStartedRef.current || completedRef.current) {
      return;
    }
    exitStartedRef.current = true;
    setIsExiting(true);

    const exitDuration = prefersReducedMotion ? 260 : EXIT_TRANSITION_MS;
    skipTimerRef.current = window.setTimeout(finishIntro, exitDuration);
  }, [finishIntro, prefersReducedMotion]);

  // Limpeza garantida do timer de skip caso o componente desmonte antes do término
  useEffect(() => {
    return () => {
      if (skipTimerRef.current !== null) {
        window.clearTimeout(skipTimerRef.current);
      }
    };
  }, []);

  // Bloqueio temporário da rolagem enquanto a introdução ocupa a tela
  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Cronograma principal (~7s) e encerramento limpo
  useEffect(() => {
    const totalDuration = prefersReducedMotion
      ? Math.min(durationMs, REDUCED_MOTION_DURATION_MS)
      : durationMs;
    const exitDelay = prefersReducedMotion ? 260 : EXIT_TRANSITION_MS;
    const startExitAt = Math.max(0, totalDuration - exitDelay);

    let finishTimer = 0;
    const exitTimer = window.setTimeout(() => {
      if (exitStartedRef.current || completedRef.current) {
        return;
      }
      exitStartedRef.current = true;
      setIsExiting(true);
      finishTimer = window.setTimeout(finishIntro, exitDelay);
    }, startExitAt);

    return () => {
      window.clearTimeout(exitTimer);
      if (finishTimer !== 0) {
        window.clearTimeout(finishTimer);
      }
    };
  }, [durationMs, finishIntro, prefersReducedMotion]);

  // Atalho de teclado (Escape) para pular a introdução
  useEffect(() => {
    if (!skippable || typeof window === "undefined") {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        triggerExit();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [skippable, triggerExit]);

  return (
    <section
      aria-label={`Introdução animada de ${name}`}
      aria-roledescription="Animação de abertura"
      className={`${styles.introViewport} ${isExiting ? styles.introExiting : ""}`}
    >
      <div className={styles.deepSpaceGlow} aria-hidden="true" />

      {/* 1. O nascimento do espaço: camadas estelares */}
      <div className={styles.starField} aria-hidden="true">
        {stars.map((star) => {
          const layerClass =
            star.layer === "far"
              ? styles.starFar
              : star.layer === "mid"
                ? styles.starMid
                : styles.starNear;

          return (
            <span
              key={star.id}
              className={`${styles.star} ${layerClass}`}
              style={
                {
                  left: `${star.xPct}%`,
                  top: `${star.yPct}%`,
                  width: `${star.sizePx}px`,
                  height: `${star.sizePx}px`,
                  backgroundColor: star.color,
                  "--star-opacity": star.baseOpacity,
                  "--appear-delay": `${star.appearDelayMs}ms`,
                  "--twinkle-duration": `${star.twinkleDurationMs}ms`,
                  "--twinkle-delay": `${star.twinkleDelayMs}ms`,
                } as CSSProperties
              }
            />
          );
        })}
      </div>

      {/* 2 e 3. Formação, explosão e intensificação da nebulosa */}
      <div className={styles.nebulaStage} aria-hidden="true">
        <div className={styles.nebulaSeed} />
        <div className={styles.nebulaShockwave} />
        <div className={styles.nebulaCloudViolet} />
        <div className={styles.nebulaCloudBlue} />
        <div className={styles.nebulaCloudPrimary} />
        <div className={styles.nebulaCloudPink} />
        <div className={styles.nebulaDustVeil} />
        <div className={styles.nebulaCoreFlare} />
      </div>

      {/* Estrelas projetadas radialmente na explosão da nebulosa */}
      {burstStars.length > 0 ? (
        <div
          className={styles.burstLayer}
          data-testid="nebula-burst-stars"
          aria-hidden="true"
        >
          {burstStars.map((burstStar) => (
            <span
              key={burstStar.id}
              className={`${styles.burstStar} ${
                burstStar.hasFlare ? styles.burstStarFlare : ""
              }`}
              style={
                {
                  width: `${burstStar.sizePx}px`,
                  height: `${burstStar.sizePx}px`,
                  color: burstStar.color,
                  backgroundColor: burstStar.color,
                  "--burst-x": burstStar.endX,
                  "--burst-y": burstStar.endY,
                  "--burst-delay": `${burstStar.delayMs}ms`,
                  "--burst-duration": `${burstStar.durationMs}ms`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      ) : null}

      {/* Partículas luminosas ao redor da nebulosa */}
      {particles.length > 0 ? (
        <div className={styles.particleLayer} aria-hidden="true">
          {particles.map((particle) => (
            <span
              key={particle.id}
              className={styles.particle}
              style={
                {
                  left: `${particle.xPct}%`,
                  top: `${particle.yPct}%`,
                  width: `${particle.sizePx}px`,
                  height: `${particle.sizePx}px`,
                  color: particle.color,
                  backgroundColor: particle.color,
                  "--drift-x": `${particle.driftX}px`,
                  "--drift-y": `${particle.driftY}px`,
                  "--particle-delay": `${particle.delayMs}ms`,
                  "--particle-duration": `${particle.durationMs}ms`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      ) : null}

      {/* Estrelas cadentes na intensificação visual */}
      {shootingStars.length > 0 ? (
        <div className={styles.shootingLayer} aria-hidden="true">
          {shootingStars.map((shoot) => (
            <span
              key={shoot.id}
              className={styles.shootingStar}
              style={
                {
                  top: `${shoot.topPct}%`,
                  left: `${shoot.leftPct}%`,
                  width: `${shoot.lengthPx}px`,
                  "--shoot-angle": `${shoot.angleDeg}deg`,
                  "--shoot-delay": `${shoot.delayMs}ms`,
                  "--shoot-duration": `${shoot.durationMs}ms`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      ) : null}

      {/* 4. Apresentação do desenvolvedor */}
      <div className={styles.identityStage}>
        <h1 className={styles.devName}>{name}</h1>
        <div className={styles.horizonLine} aria-hidden="true" />
        <p className={styles.devRole}>{role}</p>
      </div>

      {/* 5. Ação para pular a introdução */}
      {skippable ? (
        <button
          type="button"
          onClick={triggerExit}
          className={styles.skipButton}
          aria-label="Pular introdução animada"
        >
          <span>Pular introdução</span>
          <span aria-hidden="true">→</span>
        </button>
      ) : null}
    </section>
  );
}
