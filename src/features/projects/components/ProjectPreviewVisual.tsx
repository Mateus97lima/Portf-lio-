import { Code2, Layers } from "lucide-react";
import type { ProjectItem } from "@/shared/types/portfolio";
import styles from "./ProjectsSection.module.scss";

const ACCENT_CLASS_MAP: Record<ProjectItem["previewAccent"], string> = {
  nebula: styles.accentNebula,
  aurora: styles.accentAurora,
  quasar: styles.accentQuasar,
};

interface ProjectPreviewVisualProps {
  project: ProjectItem;
}

/**
 * Renderiza a prévia visual de um projeto (imagem real ou mockup espacial).
 */
export function ProjectPreviewVisual({ project }: ProjectPreviewVisualProps) {
  if (project.previewImage) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.previewImage}
        alt={`Prévia do projeto ${project.title}`}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100"
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col justify-between p-4 ${ACCENT_CLASS_MAP[project.previewAccent]}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-pink-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-purple-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-sky-400/80" />
        </div>
        <span className="rounded-full border border-white/15 bg-slate-950/60 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-slate-200">
          {project.isTemplate ? "Prévia Modelo" : "Prévia"}
        </span>
      </div>

      {/* Mockup espacial de interface */}
      <div className="mx-auto my-2 flex w-full max-w-[88%] flex-col gap-2 rounded-xl border border-white/15 bg-slate-950/55 p-3 shadow-inner">
        <div className="flex items-center justify-between">
          <span className="h-2 w-24 rounded-full bg-gradient-to-r from-purple-400/80 to-sky-400/80" />
          <Code2 className="h-4 w-4 text-sky-300/80" aria-hidden="true" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="h-9 rounded-lg border border-white/10 bg-white/5" />
          <div className="h-9 rounded-lg border border-white/10 bg-white/5" />
          <div className="h-9 rounded-lg border border-white/10 bg-white/5" />
        </div>
      </div>

      <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] text-slate-300/90">
        <span>{project.technologies.slice(0, 2).join(" · ")}</span>
        <Layers className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
      </div>
    </div>
  );
}
