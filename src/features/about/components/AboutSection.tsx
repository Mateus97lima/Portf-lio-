import { CheckCircle2, Compass, Sparkles } from "lucide-react";
import { RevealSection, SectionHeader } from "@/shared/components/ui";
import type { AboutContent, GalaxySectorNavItem } from "@/shared/types/portfolio";
import styles from "./AboutSection.module.scss";

interface AboutSectionProps {
  about: AboutContent;
  sector: GalaxySectorNavItem;
}

/**
 * Seção "Sobre mim" apresentando trajetória na programação, habilidades
 * e capítulos da evolução como desenvolvedor.
 */
export function AboutSection({ about, sector }: AboutSectionProps) {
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
          title={about.title}
          description={about.lead}
        />
      </RevealSection>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
        {/* Narrativa e habilidades */}
        <RevealSection delayMs={90}>
          <article className={`${styles.storyCard} cosmic-border-glow p-6 sm:p-8`}>
            <div className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs tracking-wider text-sky-300 uppercase">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Diário de Bordo · Trajetória</span>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-200 sm:text-base">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-slate-700/60 pt-6">
              <h3 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-base font-semibold text-white">
                <Sparkles className="h-4 w-4 text-pink-400" aria-hidden="true" />
                <span>Pilares e conhecimentos</span>
              </h3>

              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {about.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-700/50 bg-slate-900/45 px-3.5 py-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-purple-300"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </RevealSection>

        {/* Linha do tempo estelar */}
        <RevealSection delayMs={180}>
          <div className={`${styles.timelineTrack} space-y-5 pl-10`}>
            {about.chapters.map((chapter, index) => (
              <article
                key={chapter.id}
                className={`${styles.chapterCard} relative p-5 sm:p-6`}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[2.55rem] flex h-5 w-5 items-center justify-center rounded-full border border-purple-300/60 bg-slate-950 shadow-[0_0_16px_rgba(168,85,247,0.7)]"
                >
                  <span className="h-2 w-2 rounded-full bg-sky-300" />
                </span>

                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-wider text-purple-300 uppercase">
                    {chapter.phase}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-slate-50">
                  {chapter.title}
                </h3>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-300">
                  {chapter.description}
                </p>
              </article>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
