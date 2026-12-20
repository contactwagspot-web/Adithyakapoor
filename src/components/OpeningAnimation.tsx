import { useEffect, useRef, useState } from 'react';
import { OPENING_SEQUENCE } from '../config/weddingConfig';
import { getOpeningProgress, getScrollFrameIndex } from '../utils/weddingLogic';

interface OpeningAnimationProps {
  onProgressChange?: (progress: number) => void;
  onComplete: () => void;
  hasCompleted: boolean;
  prefersReducedMotion: boolean;
}

/**
 * Full-screen scroll-controlled opening animation built directly from the
 * supplied animated WebP frame sequence (Das_wedding_7f0b418a.webp).
 * Intentionally renders ZERO UI, text, buttons, or indicators inside the frame.
 */
export function OpeningAnimation({
  onProgressChange,
  onComplete,
  hasCompleted,
  prefersReducedMotion,
}: OpeningAnimationProps) {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: OPENING_SEQUENCE.totalFrames }, () => null)
  );
  const loadedFlagsRef = useRef<boolean[]>(
    Array.from({ length: OPENING_SEQUENCE.totalFrames }, () => false)
  );
  const targetFrameRef = useRef<number>(
    hasCompleted || prefersReducedMotion ? OPENING_SEQUENCE.totalFrames : 1
  );
  const renderedFrameRef = useRef<number>(0);
  const completedRef = useRef<boolean>(hasCompleted || prefersReducedMotion);
  const onCompleteRef = useRef(onComplete);
  const onProgressChangeRef = useRef(onProgressChange);
  const [posterReady, setPosterReady] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    onProgressChangeRef.current = onProgressChange;
  }, [onProgressChange]);

  // Helper to paint the nearest loaded frame onto the high-DPI canvas with aspect-ratio fidelity.
  const drawFrame = (frameOneBased: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const clamped = Math.max(1, Math.min(OPENING_SEQUENCE.totalFrames, frameOneBased));
    let img: HTMLImageElement | null = null;
    if (loadedFlagsRef.current[clamped - 1]) {
      img = imagesRef.current[clamped - 1];
    } else {
      // Fall back to nearest already-loaded frame so scrubbing never flashes blank
      for (let delta = 1; delta < OPENING_SEQUENCE.totalFrames; delta++) {
        const lower = clamped - 1 - delta;
        const upper = clamped - 1 + delta;
        if (lower >= 0 && loadedFlagsRef.current[lower] && imagesRef.current[lower]) {
          img = imagesRef.current[lower];
          break;
        }
        if (upper < OPENING_SEQUENCE.totalFrames && loadedFlagsRef.current[upper] && imagesRef.current[upper]) {
          img = imagesRef.current[upper];
          break;
        }
      }
    }

    if (!img || img.naturalWidth === 0) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.max(1, Math.round(rect.width * dpr));
    const ch = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;

    ctx.clearRect(0, 0, cw, ch);

    // On portrait/mobile screens, cover smoothly so zero white margins show.
    // On wide desktop screens, draw a soft ambient fill from the exact same frame
    // behind the crisp centered uncropped 9:16 artwork so nothing gets distorted or cropped.
    if (canvasRatio <= imgRatio * 1.38) {
      let drawW = cw;
      let drawH = cw / imgRatio;
      if (drawH < ch) {
        drawH = ch;
        drawW = ch * imgRatio;
      }
      const offsetX = (cw - drawW) * 0.5;
      const offsetY = (ch - drawH) * 0.5;
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    } else {
      // Ambient blurred full-bleed background matching the exact frame tones
      ctx.save();
      const bgW = cw * 1.08;
      const bgH = bgW / imgRatio;
      const bgX = (cw - bgW) * 0.5;
      const bgY = (ch - bgH) * 0.5;
      ctx.filter = 'blur(26px) brightness(0.62) saturate(1.12)';
      ctx.drawImage(img, bgX, bgY, bgW, bgH);
      ctx.restore();

      // Subtle dark burgundy silk vignette for seamless gallery framing on desktop
      const vignette = ctx.createRadialGradient(
        cw * 0.5,
        ch * 0.5,
        ch * 0.25,
        cw * 0.5,
        ch * 0.5,
        cw * 0.72
      );
      vignette.addColorStop(0, 'rgba(42, 4, 9, 0)');
      vignette.addColorStop(1, 'rgba(30, 3, 7, 0.58)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, cw, ch);

      // Sharp centered full artwork preserving exact 9:16 composition
      const drawH = ch;
      const drawW = ch * imgRatio;
      const offsetX = (cw - drawW) * 0.5;
      ctx.save();
      ctx.shadowColor = 'rgba(20, 2, 5, 0.55)';
      ctx.shadowBlur = 44 * dpr;
      ctx.drawImage(img, offsetX, 0, drawW, drawH);
      ctx.restore();
    }

    renderedFrameRef.current = clamped;
  };

  // Preload frame 1 (and final frame) immediately, then stream the rest with bounded concurrency
  useEffect(() => {
    let cancelled = false;
    const total = OPENING_SEQUENCE.totalFrames;

    const loadSingle = (indexOneBased: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled || loadedFlagsRef.current[indexOneBased - 1]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.src = OPENING_SEQUENCE.framePath(indexOneBased);
        img.onload = () => {
          if (cancelled) {
            resolve();
            return;
          }
          imagesRef.current[indexOneBased - 1] = img;
          loadedFlagsRef.current[indexOneBased - 1] = true;
          if (indexOneBased === 1) {
            setPosterReady(true);
            if (!completedRef.current) {
              drawFrame(targetFrameRef.current);
            }
          } else if (indexOneBased === total && completedRef.current) {
            setPosterReady(true);
            drawFrame(total);
          } else if (Math.abs(indexOneBased - targetFrameRef.current) <= 2) {
            drawFrame(targetFrameRef.current);
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    const boot = async () => {
      // Prioritize exact current frame (1 or final) first so first paint is crisp
      await Promise.all([loadSingle(1), loadSingle(total)]);
      if (cancelled || prefersReducedMotion) return;

      // Coarse stride first so quick scrollers immediately get smooth intermediate frames
      const queue: number[] = [];
      for (let i = 1; i <= total; i += 6) {
        if (i !== 1 && i !== total) queue.push(i);
      }
      for (let i = 2; i < total; i++) {
        if ((i - 1) % 6 !== 0) queue.push(i);
      }

      const concurrency = 6;
      let cursor = 0;
      const worker = async () => {
        while (!cancelled && cursor < queue.length) {
          const next = queue[cursor++];
          await loadSingle(next);
        }
      };
      await Promise.all(Array.from({ length: concurrency }, worker));
    };

    void boot();
    return () => {
      cancelled = true;
    };
  }, [prefersReducedMotion]);

  // Smooth scroll listener + resize redraw
  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      const runway = runwayRef.current;
      if (!runway) return;
      const rect = runway.getBoundingClientRect();
      const viewportH = window.innerHeight || document.documentElement.clientHeight || 800;

      if (prefersReducedMotion) {
        completedRef.current = true;
        targetFrameRef.current = OPENING_SEQUENCE.totalFrames;
        drawFrame(OPENING_SEQUENCE.totalFrames);
        onProgressChangeRef.current?.(1);
        onCompleteRef.current();
        return;
      }

      const progress = getOpeningProgress(rect.top, rect.height, viewportH);
      onProgressChangeRef.current?.(progress);

      if (progress >= 0.985 && !completedRef.current) {
        completedRef.current = true;
        onCompleteRef.current();
      }

      const nextFrame = getScrollFrameIndex(
        progress,
        OPENING_SEQUENCE.totalFrames,
        true,
        completedRef.current
      );
      targetFrameRef.current = nextFrame;

      if (nextFrame !== renderedFrameRef.current) {
        drawFrame(nextFrame);
      }
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateFromScroll();
      });
    };

    const handleResize = () => {
      drawFrame(targetFrameRef.current);
      schedule();
    };

    updateFromScroll();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  // Once reduced-motion or already completed, show concise single viewport resting frame
  const runwayHeightClass = prefersReducedMotion
    ? 'h-[100dvh]'
    : 'h-[260dvh] md:h-[310vh]';

  return (
    <section
      ref={runwayRef}
      aria-label="Opening wedding invitation animation"
      data-testid="opening-animation-section"
      data-completed={hasCompleted || completedRef.current ? 'true' : 'false'}
      className={`relative w-full bg-[#2A0409] ${runwayHeightClass}`}
    >
      <div className="sticky top-0 left-0 w-full opening-viewport overflow-hidden bg-[#2A0409]">
        {/* Immediate static poster backing while canvas decodes first frame */}
        <img
          src={
            hasCompleted || prefersReducedMotion
              ? OPENING_SEQUENCE.finalFrameSrc
              : OPENING_SEQUENCE.posterSrc
          }
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover md:object-contain transition-opacity duration-300 ${
            posterReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />
        <canvas
          ref={canvasRef}
          data-testid="opening-sequence-canvas"
          className="absolute inset-0 w-full h-full block"
        />
      </div>
    </section>
  );
}
