"use client";

import { useEffect, useMemo, useState } from "react";
import { Compass, Menu, Sparkles, X } from "lucide-react";
import { useScrollParallax } from "@/shared/hooks/useScrollParallax";
import type { GalaxySectorNavItem } from "@/shared/types/portfolio";
import { useActiveSector } from "../hooks/useActiveSector";
import styles from "./Navbar.module.scss";

interface NavbarProps {
  sectors: readonly GalaxySectorNavItem[];
}

/**
 * Navegação espacial responsiva com rastreamento do setor ativo na galáxia
 * e menu móvel acessível por teclado.
 */
export function Navbar({ sectors }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectorIds = useMemo(() => sectors.map((sector) => sector.id), [sectors]);
  const activeSector = useActiveSector(sectorIds, "inicio");
  const scrollY = useScrollParallax(true);
  const isScrolled = scrollY > 28;

  const activeSectorMeta =
    sectors.find((sector) => sector.id === activeSector) ?? sectors[0];

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none"
      >
        Pular para o conteúdo principal
      </a>

      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
        <nav
          aria-label="Navegação principal do portfólio"
          className={`mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-5 ${
            styles.navShell
          } ${isScrolled ? styles.navShellScrolled : ""}`}
        >
          <a
            href="#inicio"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-2.5 rounded-full py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-purple-400/40 bg-gradient-to-br from-indigo-600/50 via-violet-600/40 to-pink-500/40 text-purple-100 shadow-[0_0_20px_-4px_rgba(168,85,247,0.7)] transition-transform duration-300 group-hover:scale-105">
              <Sparkles className="h-4 w-4 text-sky-300" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-wide text-slate-50">
                UNIVERSO<span className="text-pink-400">.DEV</span>
              </span>
              {activeSectorMeta ? (
                <span className="hidden items-center gap-1 font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-slate-400 uppercase sm:inline-flex">
                  <Compass className="h-2.5 w-2.5 text-purple-300" aria-hidden="true" />
                  Setor {activeSectorMeta.sectorCode} · {activeSectorMeta.subtitle}
                </span>
              ) : null}
            </span>
          </a>

          {/* Navegação desktop */}
          <ul className="hidden items-center gap-1 md:flex">
            {sectors.map((sector) => {
              const isActive = sector.id === activeSector;
              return (
                <li key={sector.id}>
                  <a
                    href={`#${sector.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                      isActive
                        ? `${styles.activePill} text-white`
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-purple-300/80">
                      {sector.sectorCode}
                    </span>
                    <span>{sector.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Botão menu mobile */}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="menu-navegacao-mobile"
            aria-label={mobileOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-400/20 bg-slate-900/60 text-slate-100 transition-colors hover:border-purple-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Drawer mobile */}
        {mobileOpen ? (
          <div
            id="menu-navegacao-mobile"
            className={`mx-auto mt-3 max-w-6xl p-4 md:hidden ${styles.mobileDrawer}`}
          >
            <ul className="flex flex-col gap-1.5">
              {sectors.map((sector) => {
                const isActive = sector.id === activeSector;
                return (
                  <li key={sector.id}>
                    <a
                      href={`#${sector.id}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? `${styles.activePill} text-white`
                          : "text-slate-200 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-[family-name:var(--font-mono)] text-xs text-purple-300">
                          {sector.sectorCode}
                        </span>
                        <span>{sector.label}</span>
                      </span>
                      <span className="text-xs text-slate-400">{sector.subtitle}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </header>
    </>
  );
}
