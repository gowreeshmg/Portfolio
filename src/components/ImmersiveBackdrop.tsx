import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

interface ImmersiveBackdropProps {
  isDark: boolean;
}

const LIGHT_ACCENTS: [number, number, number][] = [
  [37, 99, 235],   // Intro: Cobalt
  [109, 40, 217],  // Projects: Violet
  [5, 150, 105],   // Skills: Emerald
  [217, 119, 6],   // Internship: Amber
  [219, 39, 119],  // Education/Certs: Rose
  [2, 132, 199],   // Contact: Sky
];

const DARK_ACCENTS: [number, number, number][] = [
  [96, 165, 250],
  [167, 139, 250],
  [52, 211, 153],
  [251, 191, 36],
  [244, 114, 182],
  [56, 189, 248],
];

function lerpColor(
  palette: [number, number, number][],
  t: number
): [number, number, number] {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (palette.length - 1);
  const idx = Math.floor(scaled);
  const next = Math.min(palette.length - 1, idx + 1);
  const f = scaled - idx;
  return [
    Math.round(palette[idx][0] + (palette[next][0] - palette[idx][0]) * f),
    Math.round(palette[idx][1] + (palette[next][1] - palette[idx][1]) * f),
    Math.round(palette[idx][2] + (palette[next][2] - palette[idx][2]) * f),
  ];
}

export const ImmersiveBackdrop: React.FC<ImmersiveBackdropProps> = ({ isDark }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 26,
    mass: 0.6,
  });

  // Subtle architectural studio tones per section (never flat pure white, never loud candy pastel)
  const canvasBg = useTransform(
    smoothScroll,
    [0, 0.22, 0.48, 0.68, 0.84, 1],
    isDark
      ? ['#080A10', '#0B0B15', '#071110', '#120E0B', '#100A14', '#080F17']
      : ['#F4F6FB', '#F3F2FA', '#EFF6F4', '#FAF6EE', '#F8F2F6', '#F0F6FA']
  );

  // Subtle geometric reticle rotation tied to scroll
  const reticleRotate = useTransform(smoothScroll, [0, 1], [0, 65]);
  const reticleScale = useTransform(smoothScroll, [0, 0.5, 1], [0.95, 1.08, 0.96]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: width * 0.5, y: height * 0.35, targetX: width * 0.5, targetY: height * 0.35, active: false };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const onMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    const spacing = width < 640 ? 34 : 38;

    const render = () => {
      pointer.x += (pointer.targetX - pointer.x) * 0.12;
      pointer.y += (pointer.targetY - pointer.y) * 0.12;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const dark = isDarkRef.current;

      const [r, g, b] = lerpColor(dark ? DARK_ACCENTS : LIGHT_ACCENTS, scrollRatio);

      ctx.clearRect(0, 0, width, height);

      // Soft ambient spotlight glow directly tied to pointer + current chapter accent
      const glow = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        290
      );
      glow.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${dark ? 0.14 : 0.085})`);
      glow.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${dark ? 0.04 : 0.025})`);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Scroll-parallax grid offset
      const yOffset = -((window.scrollY * 0.18) % spacing);
      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 3;
      const influenceRadius = 185;

      const activeNodes: { x: number; y: number; strength: number }[] = [];

      for (let row = -1; row < rows; row++) {
        const baseY = row * spacing + yOffset;
        for (let col = 0; col < cols; col++) {
          const baseX = col * spacing;
          const dx = baseX - pointer.x;
          const dy = baseY - pointer.y;
          const dist = Math.hypot(dx, dy);

          let drawX = baseX;
          let drawY = baseY;
          let strength = 0;

          if (dist < influenceRadius && dist > 0.001) {
            strength = 1 - dist / influenceRadius;
            // Smooth magnetic radial bend around pointer
            const push = strength * strength * 11;
            drawX += (dx / dist) * push;
            drawY += (dy / dist) * push;
            if (strength > 0.25) {
              activeNodes.push({ x: drawX, y: drawY, strength });
            }
          }

          const radius = 1.05 + strength * 1.45;
          const baseAlpha = dark ? 0.14 : 0.16;
          const alpha = baseAlpha + strength * (dark ? 0.55 : 0.45);

          ctx.fillStyle =
            strength > 0.12
              ? `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
              : dark
              ? `rgba(255, 255, 255, ${baseAlpha})`
              : `rgba(15, 23, 42, ${baseAlpha})`;

          ctx.beginPath();
          ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw fine hairline vector edges between cursor-activated nodes
      if (activeNodes.length > 1) {
        ctx.lineWidth = 0.7;
        for (let i = 0; i < activeNodes.length; i++) {
          const a = activeNodes[i];
          for (let j = i + 1; j < activeNodes.length; j++) {
            const c = activeNodes[j];
            const d = Math.hypot(a.x - c.x, a.y - c.y);
            if (d < spacing * 1.55) {
              const lineAlpha = Math.min(a.strength, c.strength) * (dark ? 0.35 : 0.26);
              ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${lineAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(c.x, c.y);
              ctx.stroke();
            }
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <motion.div
      style={{ backgroundColor: canvasBg }}
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none transition-colors duration-500"
      aria-hidden="true"
    >
      {/* 60fps Interactive Vector Grid Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />

      {/* Crisp Architectural Coordinate Reticle (Subtle Engineering Depth) */}
      <motion.div
        style={{ rotate: reticleRotate, scale: reticleScale }}
        className="absolute inset-0 flex items-center justify-center opacity-50 dark:opacity-35"
      >
        <div className="w-[620px] h-[620px] sm:w-[880px] sm:h-[880px] rounded-full border border-slate-300/45 dark:border-white/[0.06]" />
        <div className="absolute w-[420px] h-[420px] sm:w-[600px] sm:h-[600px] rounded-full border border-dashed border-slate-300/55 dark:border-white/[0.07]" />
        <div className="absolute w-px h-[780px] bg-gradient-to-b from-transparent via-slate-300/40 dark:via-white/[0.06] to-transparent" />
        <div className="absolute h-px w-[780px] bg-gradient-to-r from-transparent via-slate-300/40 dark:via-white/[0.06] to-transparent" />
      </motion.div>
    </motion.div>
  );
};
