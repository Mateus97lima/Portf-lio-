import { ArrowUp, Orbit } from "lucide-react";
import type { OwnerProfile } from "@/shared/types/portfolio";

interface FooterProps {
  profile: OwnerProfile;
}

/**
 * Rodapé do universo digital com identificação e retorno ao topo.
 */
export function Footer({ profile }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-slate-800/70 bg-slate-950/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-sm font-semibold text-slate-100">
            <Orbit className="h-4 w-4 text-purple-400" aria-hidden="true" />
            <span>{profile.name}</span>
          </div>
          <p className="text-xs text-slate-400">
            Desenvolvido com Next.js, TypeScript, Sass, Tailwind CSS e Lucide React.
          </p>
        </div>

        <a
          href="#inicio"
          aria-label="Voltar ao início da página"
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-950/40 px-3.5 py-1.5 text-xs font-medium text-purple-100 transition-colors hover:border-sky-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Topo</span>
        </a>
      </div>
    </footer>
  );
}
