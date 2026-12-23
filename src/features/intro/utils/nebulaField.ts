export type StarLayer = "far" | "mid" | "near";

export interface IntroStar {
  id: string;
  xPct: number;
  yPct: number;
  sizePx: number;
  layer: StarLayer;
  baseOpacity: number;
  appearDelayMs: number;
  twinkleDurationMs: number;
  twinkleDelayMs: number;
  color: string;
}

export interface IntroParticle {
  id: string;
  xPct: number;
  yPct: number;
  sizePx: number;
  driftX: number;
  driftY: number;
  delayMs: number;
  durationMs: number;
  color: string;
}

export interface IntroBurstStar {
  id: string;
  sizePx: number;
  endX: string;
  endY: string;
  delayMs: number;
  durationMs: number;
  color: string;
  hasFlare: boolean;
}

export interface IntroShootingStar {
  id: string;
  topPct: number;
  leftPct: number;
  angleDeg: number;
  lengthPx: number;
  delayMs: number;
  durationMs: number;
}

const STAR_PALETTE = [
  "#f8fafc",
  "#e0e7ff",
  "#ddd6fe",
  "#bae6fd",
  "#fbcfe8",
];

const PARTICLE_PALETTE = [
  "rgba(168, 85, 247, 0.85)",
  "rgba(56, 189, 248, 0.82)",
  "rgba(236, 72, 153, 0.78)",
  "rgba(196, 181, 253, 0.85)",
];

const BURST_STAR_PALETTE = [
  "#ffffff",
  "#e9d5ff",
  "#bae6fd",
  "#fbcfe8",
  "#c4b5fd",
];

/**
 * Gerador pseudoaleatório determinístico para evitar divergências de hidratação SSR/CSR
 * mantendo distribuição visual orgânica das estrelas e partículas.
 */
function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateIntroStars(count: number, seed = 202612): IntroStar[] {
  const rand = createSeededRandom(seed);
  const stars: IntroStar[] = [];

  for (let i = 0; i < count; i += 1) {
    const roll = rand();
    const layer: StarLayer = roll < 0.5 ? "far" : roll < 0.84 ? "mid" : "near";
    const sizePx =
      layer === "far"
        ? Number((1 + rand() * 0.9).toFixed(2))
        : layer === "mid"
          ? Number((1.6 + rand() * 1.1).toFixed(2))
          : Number((2.4 + rand() * 1.3).toFixed(2));

    stars.push({
      id: `star-${i}`,
      xPct: Number((2 + rand() * 96).toFixed(2)),
      yPct: Number((2 + rand() * 96).toFixed(2)),
      sizePx,
      layer,
      baseOpacity:
        layer === "far"
          ? Number((0.35 + rand() * 0.35).toFixed(2))
          : layer === "mid"
            ? Number((0.55 + rand() * 0.35).toFixed(2))
            : Number((0.75 + rand() * 0.25).toFixed(2)),
      appearDelayMs: Math.round(120 + rand() * 1350),
      twinkleDurationMs: Math.round(1800 + rand() * 2400),
      twinkleDelayMs: Math.round(rand() * 1600),
      color: STAR_PALETTE[Math.floor(rand() * STAR_PALETTE.length)],
    });
  }

  return stars;
}

export function generateIntroParticles(
  count: number,
  seed = 90421
): IntroParticle[] {
  const rand = createSeededRandom(seed);
  const particles: IntroParticle[] = [];

  for (let i = 0; i < count; i += 1) {
    const angle = rand() * Math.PI * 2;
    const distance = 45 + rand() * 95;
    particles.push({
      id: `particle-${i}`,
      xPct: Number((24 + rand() * 52).toFixed(2)),
      yPct: Number((24 + rand() * 52).toFixed(2)),
      sizePx: Number((2.2 + rand() * 3.2).toFixed(2)),
      driftX: Math.round(Math.cos(angle) * distance),
      driftY: Math.round(Math.sin(angle) * distance),
      delayMs: Math.round(1450 + rand() * 2200),
      durationMs: Math.round(3200 + rand() * 2100),
      color: PARTICLE_PALETTE[Math.floor(rand() * PARTICLE_PALETTE.length)],
    });
  }

  return particles;
}

/**
 * Gera estrelas projetadas radialmente a partir do centro durante a explosão
 * e expansão da nebulosa, em duas ondas coordenadas.
 */
export function generateBurstStars(
  count: number,
  seed = 77135
): IntroBurstStar[] {
  const rand = createSeededRandom(seed);
  const burstStars: IntroBurstStar[] = [];

  for (let i = 0; i < count; i += 1) {
    const baseAngle = (i / Math.max(count, 1)) * Math.PI * 2;
    const angle = baseAngle + (rand() - 0.5) * 0.42;
    const radiusVmin = 18 + rand() * 38;
    const isSecondWave = i % 3 === 0;

    burstStars.push({
      id: `burst-star-${i}`,
      sizePx: Number((2.1 + rand() * 2.8).toFixed(2)),
      endX: `${(Math.cos(angle) * radiusVmin).toFixed(2)}vmin`,
      endY: `${(Math.sin(angle) * radiusVmin).toFixed(2)}vmin`,
      delayMs: isSecondWave
        ? Math.round(2450 + rand() * 900)
        : Math.round(1150 + rand() * 1150),
      durationMs: Math.round(2200 + rand() * 1600),
      color: BURST_STAR_PALETTE[Math.floor(rand() * BURST_STAR_PALETTE.length)],
      hasFlare: i % 4 === 0,
    });
  }

  return burstStars;
}

export function getIntroShootingStars(): IntroShootingStar[] {
  return [
    {
      id: "shoot-1",
      topPct: 16,
      leftPct: 74,
      angleDeg: 146,
      lengthPx: 140,
      delayMs: 3250,
      durationMs: 1050,
    },
    {
      id: "shoot-2",
      topPct: 28,
      leftPct: 86,
      angleDeg: 142,
      lengthPx: 175,
      delayMs: 3950,
      durationMs: 1150,
    },
    {
      id: "shoot-3",
      topPct: 11,
      leftPct: 48,
      angleDeg: 149,
      lengthPx: 120,
      delayMs: 4700,
      durationMs: 950,
    },
  ];
}
