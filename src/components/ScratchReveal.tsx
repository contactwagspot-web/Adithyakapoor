import { useEffect, useRef, useState, useCallback } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { RotateCcw, Eye } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { getScratchRevealPercent, shouldCompleteScratch } from '../utils/weddingLogic';
import { ScrollExperience } from './ScrollExperience';

/**
 * Interactive luxury crimson-and-gold scratch-to-reveal experience.
 * Uses Pointer Events (touch + mouse + pen) without blocking page scroll.
 */
export function ScratchReveal() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);

  const [revealPercent, setRevealPercent] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  const paintFoilLayer = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect.width));
    const h = Math.max(360, Math.round(rect.height));

    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';

    // Deep burgundy velvet base gradient
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#5A0B17');
    bg.addColorStop(0.5, '#721020');
    bg.addColorStop(1, '#3D050D');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle metallic brushed sheen
    const sheen = ctx.createLinearGradient(0, 0, w, h * 0.7);
    sheen.addColorStop(0, 'rgba(231, 203, 138, 0.08)');
    sheen.addColorStop(0.45, 'rgba(255, 242, 194, 0.22)');
    sheen.addColorStop(0.55, 'rgba(202, 160, 75, 0.06)');
    sheen.addColorStop(1, 'rgba(42, 4, 9, 0.24)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // Double ornamental antique-gold frame border
    ctx.strokeStyle = 'rgba(231, 203, 138, 0.72)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(18, 18, w - 36, h - 36);

    ctx.strokeStyle = 'rgba(231, 203, 138, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(26, 26, w - 52, h - 52);

    // Corner filigree accents
    const corners = [
      [18, 18, 1, 1],
      [w - 18, 18, -1, 1],
      [18, h - 18, 1, -1],
      [w - 18, h - 18, -1, -1],
    ];
    ctx.strokeStyle = 'rgba(255, 242, 194, 0.7)';
    ctx.lineWidth = 1.25;
    corners.forEach(([cx, cy, dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * 28);
      ctx.quadraticCurveTo(cx + dx * 12, cy + dy * 12, cx + dx * 28, cy);
      ctx.stroke();
    });

    // Centered delicate monogram invitation cue
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = 'rgba(231, 203, 138, 0.88)';
    ctx.font = '500 13px Lora, Georgia, serif';
    ctx.fillText('A & D', w / 2, h / 2 - 42);

    ctx.fillStyle = '#FCF9F3';
    ctx.font = '500 32px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Scratch to Reveal', w / 2, h / 2);

    ctx.fillStyle = 'rgba(255, 242, 194, 0.78)';
    ctx.font = 'italic 16px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Glide your finger or cursor across the velvet seal', w / 2, h / 2 + 38);

    strokeCountRef.current = 0;
  }, []);

  useEffect(() => {
    paintFoilLayer();
  }, [paintFoilLayer]);

  const measureCoverage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pct = getScratchRevealPercent(img.data, 18);
    setRevealPercent(pct);
    if (shouldCompleteScratch(pct, 42)) {
      setIsRevealed(true);
    }
  }, []);

  const getLocalPoint = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const eraseAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 54;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 27, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 6 === 0) {
      measureCoverage();
    }
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (isRevealed) return;
    isDrawingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getLocalPoint(e);
    if (pt) {
      lastPointRef.current = pt;
      eraseAt(pt.x, pt.y);
    }
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isRevealed) return;
    const pt = getLocalPoint(e);
    if (pt) {
      eraseAt(pt.x, pt.y);
    }
  };

  const handlePointerEnd = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
    measureCoverage();
  };

  const handleReset = () => {
    setIsRevealed(false);
    setRevealPercent(0);
    window.requestAnimationFrame(paintFoilLayer);
  };

  const handleInstantReveal = () => {
    setRevealPercent(100);
    setIsRevealed(true);
  };

  return (
    <section
      id="scratch-reveal"
      className="relative py-24 md:py-32 px-6 sm:px-10 paper-texture"
    >
      <div className="max-w-4xl mx-auto text-center">
        <ScrollExperience>
          <p className="text-xs tracking-[0.26em] uppercase text-burgundy-700 mb-3">
            Interactive Keepsake
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-burgundy-900">
            Reveal The Golden Card
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-sm sm:text-base text-ink-700 leading-relaxed">
            Gently brush away the crimson velvet foil below to uncover the full invitation beneath a warm golden glow.
          </p>
        </ScrollExperience>

        <div className="mt-12 mx-auto w-full max-w-[360px] sm:max-w-[390px]">
          <div
            ref={containerRef}
            data-testid="scratch-container"
            data-revealed={isRevealed ? 'true' : 'false'}
            className={`relative aspect-[9/13] w-full rounded-[4px] overflow-hidden border border-gold-400/55 bg-ivory-50 transition-shadow duration-700 ${
              isRevealed
                ? 'shadow-[0_0_48px_rgba(231,203,138,0.6),0_20px_50px_rgba(42,4,9,0.2)]'
                : 'shadow-[0_20px_48px_rgba(42,4,9,0.24)]'
            }`}
          >
            {/* Revealed invitation artwork underneath with warm golden glow */}
            <div className="absolute inset-0">
              <img
                src="/assets/wedding/card_settled.webp"
                alt={`${WEDDING_CONFIG.couple.partnerOne} and ${WEDDING_CONFIG.couple.partnerTwo} illuminated wedding invitation card`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,242,194,0.28),transparent_62%)]"
              />
            </div>

            {/* Interactive burgundy & gold foil scratch canvas */}
            <canvas
              ref={canvasRef}
              data-testid="scratch-canvas"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              className={`absolute inset-0 w-full h-full cursor-crosshair transition-opacity duration-700 touch-none ${
                isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            />
          </div>

          {/* Unboxed status + accessible action controls */}
          <div className="mt-6 flex flex-col items-center gap-4">
            <p className="text-xs tracking-[0.18em] uppercase text-ink-500 tabular-nums">
              {isRevealed
                ? 'Invitation Revealed'
                : revealPercent > 0
                  ? `${revealPercent}% Uncovered`
                  : 'Use Finger or Mouse to Scratch'}
            </p>

            <div className="flex items-center gap-3">
              {!isRevealed ? (
                <button
                  type="button"
                  onClick={handleInstantReveal}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-[2px] border border-burgundy-800/35 text-burgundy-900 text-xs tracking-[0.14em] uppercase hover:bg-burgundy-900 hover:text-ivory-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Reveal Card
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-[2px] border border-burgundy-800/35 text-burgundy-900 text-xs tracking-[0.14em] uppercase hover:bg-burgundy-900 hover:text-ivory-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Scratch Again
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
