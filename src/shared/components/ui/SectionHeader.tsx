interface SectionHeaderProps {
  sectorCode: string;
  sectorLabel: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

/**
 * Cabeçalho padronizado para cada região/seção do universo digital.
 */
export function SectionHeader({
  sectorCode,
  sectorLabel,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const alignmentClasses =
    align === "center" ? "mx-auto text-center items-center" : "items-start text-left";

  return (
    <header className={`flex max-w-3xl flex-col gap-3 ${alignmentClasses}`}>
      <div className="inline-flex items-center gap-2.5 rounded-full border border-purple-400/25 bg-purple-950/35 px-3.5 py-1 font-[family-name:var(--font-mono)] text-xs tracking-widest text-purple-200 uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-pink-400 shadow-[0_0_10px_#f472b6]" />
        <span>
          Setor {sectorCode} · {sectorLabel}
        </span>
      </div>
      <h2 className="cosmic-text-gradient font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem]">
        {title}
      </h2>
      {description ? (
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          {description}
        </p>
      ) : null}
    </header>
  );
}
