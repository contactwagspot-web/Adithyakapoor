import { useEffect, useRef } from 'react';

interface FallingPetalsProps {
  active: boolean;
  prefersReducedMotion: boolean;
}

type FloralKind = 'petal' | 'whiteBlossom' | 'crimsonBloom';

interface PetalParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  swayPhase: number;
  swayAmp: number;
  rotation: number;
  rotSpeed: number;
  depth: number;
  kind: FloralKind;
  opacity: number;
}

/**
 * Lush falling crimson rose petals, full mini red blossoms, and delicate
 * white ivory flowers drifting softly across the wedding experience.
 * Rendered on a single fixed GPU-friendly canvas with zero DOM thrash.
 */
export function FallingPetals({ active, prefersReducedMotion }: FallingPetalsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active || prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const count = isMobile ? 28 : 44;

    const createPetal = (scatterY: boolean): PetalParticle => {
      const depth = 0.45 + Math.random() * 0.8;
      const roll = Math.random();
      const kind: FloralKind =
        roll < 0.24 ? 'whiteBlossom' : roll < 0.4 ? 'crimsonBloom' : 'petal';
      const baseSize = kind === 'whiteBlossom' ? 7 : kind === 'crimsonBloom' ? 8.5 : 11.5;

      return {
        x: Math.random() * width,
        y: scatterY ? Math.random() * height : -36 - Math.random() * 100,
        size: baseSize * depth + Math.random() * 4,
        speedY: (0.48 + Math.random() * 0.72) * depth,
        driftX: (Math.random() - 0.5) * 0.42,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.45 + Math.random() * 0.75,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        depth,
        kind,
        opacity: kind === 'whiteBlossom' ? 0.62 + depth * 0.25 : 0.48 + depth * 0.36,
      };
    };

    const particles = Array.from({ length: count }, () => createPetal(true));

    let time = 0;
    const drawParticle = (p: PetalParticle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      const tilt = Math.sin(time * 0.016 + p.swayPhase) * 0.42 + 0.74;
      ctx.scale(1, tilt);
      ctx.globalAlpha = p.opacity;

      if (p.kind === 'whiteBlossom') {
        // Delicate 5-petal ivory flower with antique gold center
        ctx.fillStyle = '#FCF8F0';
        for (let i = 0; i < 5; i++) {
          const ang = (Math.PI * 2 * i) / 5;
          ctx.beginPath();
          ctx.ellipse(
            Math.cos(ang) * p.size * 0.46,
            Math.sin(ang) * p.size * 0.46,
            p.size * 0.44,
            p.size * 0.28,
            ang,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        ctx.fillStyle = '#E5C375';
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'crimsonBloom') {
        // Full delicate crimson rose blossom
        ctx.fillStyle = '#7E1224';
        for (let i = 0; i < 5; i++) {
          const ang = (Math.PI * 2 * i) / 5;
          ctx.beginPath();
          ctx.ellipse(
            Math.cos(ang) * p.size * 0.42,
            Math.sin(ang) * p.size * 0.42,
            p.size * 0.46,
            p.size * 0.32,
            ang,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        ctx.fillStyle = '#4B0711';
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E7CB8A';
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.11, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Sculpted crimson velvet rose petal
        const grad = ctx.createRadialGradient(
          -p.size * 0.2,
          -p.size * 0.2,
          p.size * 0.1,
          0,
          0,
          p.size * 1.15
        );
        grad.addColorStop(0, '#A81E33');
        grad.addColorStop(0.65, '#6C0B19');
        grad.addColorStop(1, '#3D050D');
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(
          p.size * 0.96,
          -p.size * 0.72,
          p.size * 0.86,
          p.size * 0.56,
          0,
          p.size * 0.92
        );
        ctx.bezierCurveTo(
          -p.size * 0.86,
          p.size * 0.56,
          -p.size * 0.96,
          -p.size * 0.72,
          0,
          -p.size
        );
        ctx.fill();
      }
      ctx.restore();
    };

    const tick = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += p.driftX + Math.sin(time * 0.013 + p.swayPhase) * p.swayAmp;
        p.rotation += p.rotSpeed;

        if (p.y > height + 44 || p.x < -54 || p.x > width + 54) {
          particles[i] = createPetal(false);
        } else {
          drawParticle(p);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active, prefersReducedMotion]);

  if (!active || prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-20 pointer-events-none w-full h-full"
    />
  );
}
