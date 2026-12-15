"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ExternalLink, Eye, FolderGit2, X } from "lucide-react";
import { CosmicButton, RevealSection, SectionHeader } from "@/shared/components/ui";
import { useMotionCapability } from "@/shared/hooks/useMotionCapability";
import type { GalaxySectorNavItem, ProjectItem } from "@/shared/types/portfolio";
import { ProjectPreviewVisual } from "./ProjectPreviewVisual";
import styles from "./ProjectsSection.module.scss";

interface ProjectsSectionProps {
  projects: readonly ProjectItem[];
  sector: GalaxySectorNavItem;
}

/**
 * Seção de Projetos com cards iluminados, tags de tecnologias,
 * links para demonstração/GitHub e modal de prévia detalhada.
 */
export function ProjectsSection({ projects, sector }: ProjectsSectionProps) {
  const { prefersReducedMotion } = useMotionCapability();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const openModal = (project: ProjectItem) => {
    lastTriggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
    lastTriggerRef.current?.focus();
    lastTriggerRef.current = null;
  };

  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const handleCardMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = `${event.clientX - rect.left}px`;
    const y = `${event.clientY - rect.top}px`;
    event.currentTarget.style.setProperty("--spot-x", x);
    event.currentTarget.style.setProperty("--spot-y", y);
  };

  return (
    <section
      id={sector.id}
      aria-label={sector.label}
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24"
    >
      <RevealSection>
        <SectionHeader
          sectorCode={sector.sectorCode}
          sectorLabel={sector.subtitle}
          title="Sistemas e Projetos"
          description="Cada projeto representa um ponto mapeado na galáxia — arquitetura, interface e código colocados em órbita."
        />
      </RevealSection>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <RevealSection key={project.id} delayMs={index * 70}>
            <article
              onMouseMove={handleCardMouseMove}
              className={`${styles.projectCard} group flex h-full flex-col`}
            >
              <div className={styles.previewFrame}>
                <ProjectPreviewVisual project={project} />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-wider text-sky-300 uppercase">
                      {project.subtitle}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <ul
                  aria-label={`Tecnologias utilizadas em ${project.title}`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-purple-400/25 bg-purple-950/40 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] text-purple-100"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                  {project.demoUrl ? (
                    <CosmicButton
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="sm"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Prévia</span>
                    </CosmicButton>
                  ) : (
                    <CosmicButton
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={() => openModal(project)}
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ver Prévia</span>
                    </CosmicButton>
                  )}

                  {project.githubUrl ? (
                    <CosmicButton
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="sm"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </CosmicButton>
                  ) : (
                    <CosmicButton
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => openModal(project)}
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </CosmicButton>
                  )}
                </div>
              </div>
            </article>
          </RevealSection>
        ))}
      </div>

      {/* Modal de prévia/detalhes quando URLs ainda são modelo ou para inspeção rápida */}
      {selectedProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-projeto-titulo"
          className={`${styles.modalOverlay} fixed inset-0 z-50 flex items-center justify-center p-4`}
          onClick={closeModal}
        >
          <div
            className={`${styles.modalCard} relative w-full max-w-xl p-6 sm:p-8`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeModal}
              aria-label="Fechar prévia do projeto"
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-600/60 bg-slate-900/70 text-slate-200 transition-colors hover:border-purple-400 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="font-[family-name:var(--font-mono)] text-xs tracking-wider text-sky-300 uppercase">
              {selectedProject.subtitle}
            </p>
            <h3
              id="modal-projeto-titulo"
              className="mt-1 pr-10 font-[family-name:var(--font-display)] text-2xl font-bold text-white"
            >
              {selectedProject.title}
            </h3>

            <div className="mt-4 overflow-hidden rounded-xl border border-slate-700/60">
              <div className="aspect-video">
                <ProjectPreviewVisual project={selectedProject} />
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-200">
              {selectedProject.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {selectedProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-purple-400/30 bg-purple-950/40 px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-purple-100"
                >
                  {tech}
                </span>
              ))}
            </div>

            {selectedProject.isTemplate ? (
              <div className="mt-6 rounded-xl border border-sky-400/25 bg-sky-950/25 p-4 text-xs leading-relaxed text-sky-100">

                <code className="font-[family-name:var(--font-mono)] text-sky-300">
                  demoUrl
                </code>
                ,{" "}
                <code className="font-[family-name:var(--font-mono)] text-sky-300">
                  githubUrl
                </code>{" "}
                e{" "}
                <code className="font-[family-name:var(--font-mono)] text-sky-300">
                  previewImage
                </code>{"https://lnkd.in/eFR62fGS"}
                no arquivo{" "}
                <code className="font-[family-name:var(--font-mono)] text-sky-300">
                  src/data/portfolio.ts
                </code>
                .
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
