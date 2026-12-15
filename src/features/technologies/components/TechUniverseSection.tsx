"use client";

import { useState, type CSSProperties } from "react";
import { LayoutGrid, Orbit, Sparkles } from "lucide-react";
import { RevealSection, SectionHeader } from "@/shared/components/ui";
import type {
  GalaxySectorNavItem,
  TechCategory,
  TechnologyItem,
} from "@/shared/types/portfolio";
import { TechIcon } from "./TechIcon";
import styles from "./TechUniverseSection.module.scss";

interface TechUniverseSectionProps {
  technologies: readonly TechnologyItem[];
  sector: GalaxySectorNavItem;
}

type CategoryFilter = "all" | TechCategory;
type ViewMode = "orbit" | "grid";

const CATEGORY_FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "Toda a Galáxia (14)" },
  { id: "frontend", label: "Front-end & Estilo" },
  { id: "backend", label: "Back-end & APIs" },
  { id: "database", label: "Bancos de Dados" },
  { id: "tooling", label: "Git & Fluxo" },
];

const CATEGORY_LABELS: Record<TechCategory, string> = {
  frontend: "Front-end & Estilo",
  backend: "Back-end & APIs",
  database: "Banco de Dados",
  tooling: "Versionamento & Colaboração",
};

const ORBIT_RADII_PCT: Record<1 | 2 | 3, number> = {
  1: 19,
  2: 33,
  3: 46,
};

function getOrbitPosition(ring: 1 | 2 | 3, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  const radius = ORBIT_RADII_PCT[ring];
  const left = (50 + radius * Math.cos(rad)).toFixed(2);
  const top = (50 + radius * Math.sin(rad)).toFixed(2);
  return { left: `${left}%`, top: `${top}%` };
}

/**
 * Seção interativa de Tecnologias em formato de constelação/sistema orbital
 * com inspeção ao passar o mouse/focar e filtros por categoria.
 */
export function TechUniverseSection({
  technologies,
  sector,
}: TechUniverseSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [activeTechId, setActiveTechId] = useState<string>(
    technologies[0]?.id ?? "javascript"
  );
  const [viewMode, setViewMode] = useState<ViewMode>("orbit");

  const activeTech =
    technologies.find((tech) => tech.id === activeTechId) ?? technologies[0];

  const visibleTechnologies =
    selectedCategory === "all"
      ? technologies
      : technologies.filter((tech) => tech.category === selectedCategory);

  const ringGroups: (1 | 2 | 3)[] = [1, 2, 3];

  const handleSelectTech = (tech: TechnologyItem) => {
    setActiveTechId(tech.id);
  };

  return (
    <section
      id={sector.id}
      aria-label={sector.label}
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24"
    >
      <RevealSection>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            sectorCode={sector.sectorCode}
            sectorLabel={sector.subtitle}
            title="Constelação de Tecnologias"
            description="Explore as linguagens, frameworks e ferramentas que utilizo — passe o mouse ou selecione cada estrela para inspecionar sua órbita."
          />

          {/* Alternador de visualização no desktop */}
          <div
            role="group"
            aria-label="Modo de visualização das tecnologias"
            className="hidden items-center gap-1 rounded-full border border-slate-700/70 bg-slate-950/70 p-1 lg:inline-flex"
          >
            <button
              type="button"
              onClick={() => setViewMode("orbit")}
              aria-pressed={viewMode === "orbit"}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === "orbit"
                  ? "bg-violet-600/80 text-white shadow-[0_0_18px_-4px_rgba(139,92,246,0.9)]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sistema Orbital</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === "grid"
                  ? "bg-violet-600/80 text-white shadow-[0_0_18px_-4px_rgba(139,92,246,0.9)]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Constelação em Grade</span>
            </button>
          </div>
        </div>
      </RevealSection>

      {/* Filtros por categoria */}
      <RevealSection delayMs={60}>
        <div
          role="group"
          aria-label="Filtrar tecnologias por categoria"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isSelected = selectedCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(filter.id)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:text-sm ${
                  isSelected
                    ? "border-purple-400/70 bg-purple-600/30 text-white shadow-[0_0_20px_-8px_rgba(168,85,247,0.8)]"
                    : "border-slate-700/60 bg-slate-900/50 text-slate-300 hover:border-purple-400/40 hover:text-white"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </RevealSection>

      {/* Sistema Orbital Interativo (visível no desktop quando viewMode === "orbit") */}
      {viewMode === "orbit" ? (
        <div className="mt-10 hidden items-center gap-10 lg:grid lg:grid-cols-[1.15fr_0.85fr]">
          <RevealSection delayMs={110}>
            <div className={styles.orbitStage}>
              <div className={`${styles.orbitTrack} ${styles.track1}`} />
              <div className={`${styles.orbitTrack} ${styles.track2}`} />
              <div className={`${styles.orbitTrack} ${styles.track3}`} />

              <div className={styles.centerStar}>
                <Sparkles className="h-6 w-6 text-pink-300" aria-hidden="true" />
                <span className="mt-1 font-[family-name:var(--font-mono)] text-[10px] tracking-widest text-purple-200 uppercase">
                  Núcleo
                </span>
                <span className="font-[family-name:var(--font-display)] text-xs font-bold text-white">
                  14 Estrelas
                </span>
              </div>

              {ringGroups.map((ring) => {
                const ringClass =
                  ring === 1
                    ? styles.orbitRing1
                    : ring === 2
                      ? styles.orbitRing2
                      : styles.orbitRing3;

                const ringTechs = technologies.filter(
                  (tech) => tech.orbitRing === ring
                );

                return (
                  <div
                    key={ring}
                    className={`${styles.orbitLayer} ${ringClass}`}
                  >
                    {ringTechs.map((tech) => {
                      const pos = getOrbitPosition(tech.orbitRing, tech.angleDeg);
                      const isActive = activeTech?.id === tech.id;
                      const matchesFilter =
                        selectedCategory === "all" ||
                        tech.category === selectedCategory;

                      return (
                        <div
                          key={tech.id}
                          style={{ left: pos.left, top: pos.top }}
                          className={styles.planetAnchor}
                        >
                          <div className={styles.planetKeepUpright}>
                            <button
                              type="button"
                              aria-label={`${tech.name} — ${CATEGORY_LABELS[tech.category]}`}
                              aria-pressed={isActive}
                              onMouseEnter={() => handleSelectTech(tech)}
                              onFocus={() => handleSelectTech(tech)}
                              onClick={() => handleSelectTech(tech)}
                              style={
                                {
                                  "--tech-glow": tech.glowColor,
                                  opacity: matchesFilter ? 1 : 0.28,
                                } as CSSProperties
                              }
                              className={`${styles.planetNode} ${
                                isActive ? styles.planetNodeActive : ""
                              }`}
                            >
                              <span style={{ color: tech.glowColor }}>
                                <TechIcon iconKey={tech.iconKey} className="h-5 w-5" />
                              </span>
                              <span className={styles.planetLabel}>{tech.name}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </RevealSection>

          {/* Painel de telemetria / inspeção da tecnologia selecionada */}
          <RevealSection delayMs={160}>
            {activeTech ? (
              <aside
                aria-live="polite"
                className={`${styles.telemetryPanel} cosmic-border-glow p-7`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-sky-300 uppercase">
                    Telemetria da Estrela
                  </span>
                  <span className="rounded-full border border-purple-400/30 bg-purple-950/50 px-3 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-purple-200">
                    Órbita 0{activeTech.orbitRing}
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-slate-950/80"
                    style={{
                      color: activeTech.glowColor,
                      boxShadow: `0 0 28px -8px ${activeTech.glowColor}`,
                    }}
                  >
                    <TechIcon iconKey={activeTech.iconKey} className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                      {activeTech.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium tracking-wide text-purple-200 uppercase">
                      {CATEGORY_LABELS[activeTech.category]}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-200">
                  {activeTech.summary}
                </p>

                <div className="mt-6 border-t border-slate-700/60 pt-5">
                  <p className="mb-3 font-[family-name:var(--font-mono)] text-[11px] tracking-wider text-slate-400 uppercase">
                    Acesso rápido às estrelas filtradas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {visibleTechnologies.map((tech) => {
                      const isCurrent = tech.id === activeTech.id;
                      return (
                        <button
                          key={tech.id}
                          type="button"
                          onMouseEnter={() => handleSelectTech(tech)}
                          onClick={() => handleSelectTech(tech)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                            isCurrent
                              ? "border-sky-400/70 bg-sky-500/20 text-white"
                              : "border-slate-700/60 bg-slate-900/50 text-slate-300 hover:border-purple-400/50 hover:text-white"
                          }`}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: tech.glowColor }}
                          />
                          <span>{tech.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </aside>
            ) : null}
          </RevealSection>
        </div>
      ) : null}

      {/* Grade Constelação Responsiva (sempre no mobile/tablet e opcional no desktop) */}
      <div
        className={`mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 ${
          viewMode === "orbit" ? "lg:hidden" : "lg:grid-cols-4"
        }`}
      >
        {visibleTechnologies.map((tech, index) => {
          const isSelected = activeTech?.id === tech.id;
          return (
            <RevealSection key={tech.id} delayMs={Math.min(index * 30, 240)}>
              <button
                type="button"
                onMouseEnter={() => handleSelectTech(tech)}
                onFocus={() => handleSelectTech(tech)}
                onClick={() => handleSelectTech(tech)}
                style={{ "--tech-glow": tech.glowColor } as CSSProperties}
                className={`${styles.techCard} flex h-full w-full flex-col items-start p-5 text-left ${
                  isSelected ? "border-purple-400/60" : ""
                }`}
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-950/80"
                    style={{
                      color: tech.glowColor,
                      boxShadow: `0 0 20px -8px ${tech.glowColor}`,
                    }}
                  >
                    <TechIcon iconKey={tech.iconKey} className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-slate-700/70 bg-slate-900/60 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-slate-300 uppercase">
                    {CATEGORY_LABELS[tech.category].split(" ")[0]}
                  </span>
                </div>

                <h3 className="mt-4 font-[family-name:var(--font-display)] text-base font-bold text-white">
                  {tech.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {tech.summary}
                </p>
              </button>
            </RevealSection>
          );
        })}
      </div>
    </section>
  );
}
