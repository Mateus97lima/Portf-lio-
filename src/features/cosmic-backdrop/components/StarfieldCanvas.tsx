"use client";

import { useEffect, useRef } from "react";
import { useMotionCapability, type PerformanceTier } from "@/shared/hooks/useMotionCapability";

interface Star {
  x: number;
  y: number;
  radius: number;
  depth: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  phase: number;
}

interface NebulaWisp {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  innerColor: string;
  outerColor: string;
  phase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  color: string;
}

const STAR_COLORS = ["#f8fafc", "#e0e7ff", "#ddd6fe", "#bae6fd", "#fbcfe8"];
const PARTICLE_COLORS = [
  "rgba(168, 85, 247, 0.75)",
  "rgba(56, 189, 248, 0.72)",
  "rgba(236, 72, 153, 0.68)",
  "rgba(129, 140, 248, 0.72)",
];
const NEBULA_WISP_PALETTES = [
  { inner: "rgba(124, 58, 237, 0.14)", outer: "rgba(124, 58, 237, 0)" },
  { inner: "rgba(236, 72, 153, 0.11)", outer: "rgba(236, 72, 153, 0)" },
  { inner: "rgba(56, 189, 248, 0.11)", outer: "rgba(56, 189, 248, 0)" },
];

function getCountsForTier(tier: PerformanceTier) {
  switch (tier) {
    case "reduced":
      return { stars: 75, particles: 0, wisps: 0, maxShooting: 0, dprCap: 1.5 };
    case "low":
      return { stars: 65, particles: 14, wisps: 2, maxShooting: 1, dprCap: 1.25 };
    case "medium":
    case "high":
    default:
      return { stars: 140, particles: 28, wisps: 4, maxShooting: 2, dprCap: 2 };
  }
}

/**
 * Canvas 2D performático para estrelas com cintilação, nuvens de nebulosa
 * flutuantes, partículas luminosas e estrelas cadentes.
 */
export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { tier, prefersReducedMotion } = useMotionCapability();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const {
      stars: starCount,
      particles: particleCount,
      wisps: wispCount,
      maxShooting,
      dprCap,
    } = getCountsForTier(tier);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, dprCap);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const stars: Star[] = Array.from({ length: starCount }, () => {
      const depth = 0.25 + Math.random() * 0.75;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.5 + depth * 1.45,
        depth,
        alpha: 0.3 + Math.random() * 0.65,
        twinkleSpeed: 0.008 + Math.random() * 0.022,
        phase: Math.random() * Math.PI * 2,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      };
    });

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.26,
      vy: (Math.random() - 0.5) * 0.22 - 0.05,
      radius: 1.4 + Math.random() * 2.4,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
      alpha: 0.22 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));

    const wisps: NebulaWisp[] = Array.from({ length: wispCount }, (_, idx) => {
      const palette = NEBULA_WISP_PALETTES[idx % NEBULA_WISP_PALETTES.length];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.14,
        radius: 160 + Math.random() * 140,
        innerColor: palette.inner,
        outerColor: palette.outer,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const shootingStars: ShootingStar[] = [];
    let scrollOffset = window.scrollY;
    let frameId = 0;
    let nextShootAt = performance.now() + 1800 + Math.random() * 2800;

    const handleScroll = () => {
      scrollOffset = window.scrollY;
    };

    const spawnShootingStar = () => {
      const startX = width * (0.15 + Math.random() * 0.8);
      const startY = height * (0.04 + Math.random() * 0.35);
      const angle = (Math.PI / 180) * (132 + Math.random() * 18);
      const speed = 11 + Math.random() * 6;
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 95 + Math.random() * 75,
        life: 0,
        maxLife: 38 + Math.random() * 20,
        color: Math.random() > 0.45 ? "#e9d5ff" : "#bae6fd",
      });
    };

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    if (prefersReducedMotion) {
      drawStaticFrame();
      const handleReducedResize = () => {
        resize();
        drawStaticFrame();
      };
      window.addEventListener("resize", handleReducedResize, { passive: true });
      return () => window.removeEventListener("resize", handleReducedResize);
    }

    const renderFrame = (now: number) => {
      if (document.hidden) {
        frameId = window.requestAnimationFrame(renderFrame);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Nuvens sutis de nebulosa flutuando no espaço profundo
      for (const wisp of wisps) {
        wisp.x += wisp.vx;
        wisp.y += wisp.vy;
        wisp.phase += 0.008;

        if (wisp.x < -wisp.radius) wisp.x = width + wisp.radius;
        if (wisp.x > width + wisp.radius) wisp.x = -wisp.radius;
        if (wisp.y < -wisp.radius) wisp.y = height + wisp.radius;
        if (wisp.y > height + wisp.radius) wisp.y = -wisp.radius;

        const yWrapped =
          ((wisp.y - scrollOffset * 0.05) % (height + wisp.radius * 2) +
            (height + wisp.radius * 2)) %
            (height + wisp.radius * 2) -
          wisp.radius;

        const pulseRadius = wisp.radius * (0.94 + 0.08 * Math.sin(wisp.phase));
        const grad = ctx.createRadialGradient(
          wisp.x,
          yWrapped,
          0,
          wisp.x,
          yWrapped,
          pulseRadius
        );
        grad.addColorStop(0, wisp.innerColor);
        grad.addColorStop(1, wisp.outerColor);

        ctx.globalAlpha = 0.75 + 0.25 * Math.sin(wisp.phase);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(wisp.x, yWrapped, pulseRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Estrelas com parallax suave por camada de profundidade
      for (const star of stars) {
        star.phase += star.twinkleSpeed;
        const twinkle = 0.55 + 0.45 * Math.sin(star.phase);
        const yWrapped =
          ((star.y - scrollOffset * star.depth * 0.14) % height + height) % height;

        ctx.globalAlpha = star.alpha * twinkle;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, yWrapped, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Partículas luminosas com movimento aleatório contínuo
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.018;

        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;
        if (p.y > height + 12) p.y = -12;

        const glowAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
        const yWrapped = ((p.y - scrollOffset * 0.08) % height + height) % height;

        ctx.globalAlpha = glowAlpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, yWrapped, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Estrelas cadentes periódicas
      if (maxShooting > 0 && now >= nextShootAt && shootingStars.length < maxShooting) {
        spawnShootingStar();
        nextShootAt = now + 2600 + Math.random() * 4400;
      }

      for (let i = shootingStars.length - 1; i >= 0; i -= 1) {
        const s = shootingStars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;

        const progress = s.life / s.maxLife;
        const opacity = progress < 0.25 ? progress / 0.25 : 1 - (progress - 0.25) / 0.75;

        const mag = Math.hypot(s.vx, s.vy) || 1;
        const tailX = s.x - (s.vx / mag) * s.length;
        const tailY = s.y - (s.vy / mag) * s.length;

        const gradient = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        gradient.addColorStop(0, s.color);
        gradient.addColorStop(0.35, "rgba(192, 132, 252, 0.55)");
        gradient.addColorStop(1, "rgba(56, 189, 248, 0)");

        ctx.globalAlpha = Math.max(0, opacity);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Ponto luminoso frontal
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
        ctx.fill();

        if (s.life >= s.maxLife) {
          shootingStars.splice(i, 1);
        }
      }

      ctx.globalAlpha = 1;
      frameId = window.requestAnimationFrame(renderFrame);
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    frameId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(frameId);
    };
  }, [prefersReducedMotion, tier]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
