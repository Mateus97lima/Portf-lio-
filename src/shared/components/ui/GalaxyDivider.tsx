/**
 * Divisor estelar sutil entre regiões da galáxia para reforçar
 * a sensação de transição fluida ao longo da jornada.
 */
export function GalaxyDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 mx-auto flex max-w-5xl items-center justify-center px-6"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-400/35 to-sky-400/20" />
      <span className="mx-4 h-2 w-2 rounded-full bg-purple-300/80 shadow-[0_0_16px_3px_rgba(168,85,247,0.75)]" />
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-pink-400/35 to-sky-400/20" />
    </div>
  );
}
