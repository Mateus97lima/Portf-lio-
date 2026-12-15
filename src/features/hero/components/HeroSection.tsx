"use client";

import { ArrowDown, Mail, Orbit, Rocket, Sparkles } from "lucide-react";
import { CosmicButton } from "@/shared/components/ui";
import { useMotionCapability } from "@/shared/hooks/useMotionCapability";
import { useScrollParallax } from "@/shared/hooks/useScrollParallax";
import type { OwnerProfile } from "@/shared/types/portfolio";
import styles from "./HeroSection.module.scss";

interface HeroSectionProps {
  profile: OwnerProfile;
}

/**
 * Seção inicial (Home) com apresentação pessoal, chamadas de ação,
 * astrolábio orbital futurista e efeito de parallax na rolagem.
 */
export function HeroSection({ profile }: HeroSectionProps) {
  const { prefersReducedMotion, isLowPower } = useMotionCapability();
  const scrollY = useScrollParallax(!isLowPower);

  const astrolabeShift =
    prefersReducedMotion || isLowPower ? 0 : Math.min(scrollY * 0.08, 48);

  return (
    <section
      id="inicio"
      aria-label="Início e apresentação pessoal"
      className="relative z-10 flex min-h-screen items-center px-4 pt-28 pb-16 sm:px-6 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10">
        {/* Coluna de apresentação */}
        <div className="flex flex-col items-start text-left">
          <div className="cosmic-surface inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-purple-100">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            <span>{profile.availabilityLabel}</span>
          </div>

          <p className="mt-7 font-[family-name:var(--font-mono)] text-xs tracking-[0.22em] text-sky-300/90 uppercase sm:text-sm">
            Setor 01 · Órbita Inicial
          </p>

          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            <span className="block text-slate-200">{profile.name}</span>
            <span className="cosmic-text-gradient mt-2 block leading-[1.08]">
              {profile.headline}
            </span>
          </h1>

          <p className="mt-4 inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-base font-semibold text-purple-200 sm:text-lg">
            <Sparkles className="h-4 w-4 shrink-0 text-pink-400" aria-hidden="true" />
            <span>{profile.role}</span>
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <CosmicButton href="#projetos" variant="primary" size="lg">
              <Rocket className="h-4 w-4" aria-hidden="true" />
              <span>Explorar Projetos</span>
            </CosmicButton>

            <CosmicButton href="#contato" variant="secondary" size="lg">
              <Mail className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span>Entrar em Contato</span>
            </CosmicButton>
          </div>

          <div className="mt-10 flex items-center gap-6">
            <a
              href="#sobre"
              className="group inline-flex items-center gap-2 text-xs font-medium tracking-wider text-slate-400 uppercase transition-colors hover:text-purple-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/50 transition-colors group-hover:border-purple-400/60">
                <ArrowDown
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
              <span>Iniciar travessia pela galáxia</span>
            </a>
          </div>
        </div>

        {/* Elemento visual orbital com foto de perfil */}
        <div
          className="relative flex items-center justify-center"
          style={
            astrolabeShift !== 0
              ? { transform: `translate3d(0, ${astrolabeShift}px, 0)` }
              : undefined
          }
        >
          <div className={styles.astrolabe}>
            <div className={styles.coreGlow} aria-hidden="true" />

            <div className={styles.ringOuter} aria-hidden="true">
              <span className={`${styles.satellite} ${styles.satelliteBlue}`} />
            </div>

            <div className={styles.ringMiddle} aria-hidden="true">
              <span className={`${styles.satellite} ${styles.satellitePink}`} />
            </div>

            <div className={styles.ringInner} aria-hidden="true">
              <span className={`${styles.satellite} ${styles.satelliteViolet}`} />
            </div>

            <div className={styles.coreCard}>
              {profile.avatarUrl ? (
                <div className={styles.avatarFrame}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={profile.avatarUrl}
                    alt={profile.avatarAlt ?? `Foto de perfil de ${profile.name}`}
                    className={styles.avatarImage}
                  />
                </div>
              ) : (
                <>
                  <Orbit className="h-8 w-8 text-sky-300" aria-hidden="true" />
                  <span className="mt-2 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] text-purple-200 uppercase">
                    Universo Digital
                  </span>
                  <span className="mt-1 text-xs font-medium text-slate-300">
                    5 Setores · 14 Tecnologias
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
