import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, MailOpen } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { RibbonAnimation } from './RibbonAnimation';
import { ThreadRelease } from './ThreadRelease';
import { ScrollExperience } from './ScrollExperience';

const PAPER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Interactive 3D paper-engineered envelope reveal with thread release,
 * satin ribbon untying, layered 3D flaps, and warm pale-yellow inner illumination.
 */
export function EnvelopeReveal() {
  const [stage, setStage] = useState<'sealed' | 'releasing' | 'open'>('sealed');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const handleOpen = () => {
    clearTimers();
    if (stage === 'open') return;
    setStage('releasing');
    const id = window.setTimeout(() => {
      setStage('open');
    }, 680);
    timersRef.current.push(id);
  };

  const handleReset = () => {
    clearTimers();
    setStage('sealed');
  };

  const isOpen = stage === 'open';
  const isReleasing = stage === 'releasing' || isOpen;

  return (
    <section
      id="invitation"
      className="relative py-24 md:py-32 px-5 sm:px-8 velvet-texture text-ivory-100 overflow-hidden"
    >
      {/* Subtle ambient warm champagne light behind the envelope */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,242,194,0.12)_0%,transparent_66%)]"
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center pt-12 sm:pt-14">
        <ScrollExperience>
          <p className="text-xs tracking-[0.26em] uppercase text-gold-300 mb-3">
            The Royal Invitation
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium text-ivory-50 tracking-tight">
            Unfold Your Invitation
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-ivory-200/85 leading-relaxed">
            Release the satin tie and heart wax seal to lift the velvet flap and draw forth the illuminated invitation card.
          </p>
        </ScrollExperience>

        {/* 3D Paper Stage with generous headroom so open flap & rising card never touch heading copy */}
        <div className="relative mt-16 sm:mt-20 mx-auto w-full max-w-[440px] perspective-stage select-none pt-36 sm:pt-48 pb-12">
          {/* Warm volumetric pale-yellow inner glow blooming as the card rises */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={
              isOpen
                ? { opacity: 0.96, scale: 1.32, y: -74 }
                : isReleasing
                  ? { opacity: 0.45, scale: 1.0, y: -16 }
                  : { opacity: 0, scale: 0.72, y: 12 }
            }
            transition={{ duration: 1.25, ease: PAPER_EASE }}
            className="pointer-events-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[420px] sm:w-[540px] h-[390px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,246,208,0.68)_0%,rgba(231,203,138,0.34)_28%,rgba(202,160,75,0.12)_52%,transparent_72%)] z-0"
          />

          <div
            className="relative mx-auto w-full aspect-[4/2.95]"
            data-testid="envelope-stage"
            data-stage={stage}
          >
            {/* 3D Hinged Top Flap — placed outside card stacking context when open so it always sits behind the rising card */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                rotateX: isOpen ? 172 : isReleasing ? 44 : 0,
              }}
              transition={{ duration: 1.0, ease: PAPER_EASE }}
              className="absolute inset-x-0 top-0 h-[56%] origin-top preserve-3d pointer-events-none"
              style={{ zIndex: isOpen ? 4 : 32 }}
            >
              {/* Outer burgundy flap face */}
              <div
                className="absolute inset-0 backface-hidden"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background:
                    'linear-gradient(180deg, #550914 0%, #761221 72%, #5A0A16 100%)',
                }}
              >
                <svg
                  viewBox="0 0 400 165"
                  className="w-full h-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,0 L200,165 L400,0"
                    fill="none"
                    stroke="#E7CB8A"
                    strokeOpacity="0.62"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>
              {/* Inner illuminated silk lining face */}
              <div
                className="absolute inset-0 backface-hidden"
                style={{
                  transform: 'rotateX(180deg)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background:
                    'linear-gradient(180deg, #3A050C 0%, #680E1C 58%, #821728 100%)',
                }}
              >
                <svg
                  viewBox="0 0 400 165"
                  className="w-full h-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,0 L200,165 L400,0"
                    fill="none"
                    stroke="#FFF2C2"
                    strokeOpacity="0.38"
                    strokeWidth="1.4"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Envelope inner back wall */}
            <div
              className="absolute inset-0 rounded-[4px] bg-[#36050C] shadow-[0_28px_65px_rgba(12,1,4,0.68)] border border-gold-400/25 overflow-hidden"
              style={{ zIndex: 8 }}
            >
              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  isOpen ? 'opacity-100' : 'opacity-25'
                } bg-[radial-gradient(circle_at_50%_18%,rgba(255,242,194,0.48),rgba(142,26,43,0.18)_48%,transparent_75%)]`}
              />
            </div>

            {/* Rising Invitation Card — tucked completely inside when sealed so bottom never peeks out */}
            <motion.div
              initial={false}
              animate={
                isOpen
                  ? { y: '-84%', scale: 1.06, opacity: 1 }
                  : isReleasing
                    ? { y: '-22%', scale: 0.96, opacity: 1 }
                    : { y: '0%', scale: 0.92, opacity: 0 }
              }
              transition={{ duration: 1.15, delay: isOpen ? 0.14 : 0, ease: PAPER_EASE }}
              className={`absolute left-[10%] right-[10%] bottom-[4%] h-[92%] rounded-[3px] overflow-hidden bg-ivory-100 border border-gold-300/85 ${
                isOpen ? 'card-sheen' : ''
              }`}
              style={{
                zIndex: isOpen ? 16 : 10,
                boxShadow: isOpen
                  ? '0 0 42px rgba(255, 241, 184, 0.5), 0 22px 48px rgba(18, 2, 5, 0.5)'
                  : '0 10px 26px rgba(18, 2, 5, 0.4)',
              }}
            >
              <img
                src="/assets/wedding/detail_invitation_card.jpg"
                alt={`${WEDDING_CONFIG.couple.partnerOne} and ${WEDDING_CONFIG.couple.partnerTwo} wedding invitation card`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              {/* Delicate golden edge illumination */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 border border-gold-200/80 transition-opacity duration-1000 ${
                  isOpen ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </motion.div>

            {/* Left side flap */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ rotateY: isReleasing ? -6 : 0 }}
              transition={{ duration: 0.85, ease: PAPER_EASE }}
              className="absolute inset-0 origin-left pointer-events-none"
              style={{
                zIndex: 20,
                clipPath: 'polygon(0 0, 50% 52%, 0 100%)',
                background: 'linear-gradient(135deg, #650C18 0%, #46060F 100%)',
                boxShadow: 'inset -1px 0 0 rgba(231,203,138,0.28)',
              }}
            />

            {/* Right side flap */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ rotateY: isReleasing ? 6 : 0 }}
              transition={{ duration: 0.85, ease: PAPER_EASE }}
              className="absolute inset-0 origin-right pointer-events-none"
              style={{
                zIndex: 20,
                clipPath: 'polygon(100% 0, 50% 52%, 100% 100%)',
                background: 'linear-gradient(225deg, #650C18 0%, #43060E 100%)',
                boxShadow: 'inset 1px 0 0 rgba(231,203,138,0.28)',
              }}
            />

            {/* Bottom front pocket flap with fine gold edge */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                zIndex: 24,
                clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
                background:
                  'linear-gradient(180deg, #741020 0%, #4B0711 55%, #37040B 100%)',
              }}
            >
              <svg
                viewBox="0 0 400 295"
                className="w-full h-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,295 L200,141 L400,295"
                  fill="none"
                  stroke="#E7CB8A"
                  strokeOpacity="0.48"
                  strokeWidth="1.5"
                />
                {/* Ornate antique gold corner filigree */}
                <path
                  d="M18,280 Q46,274 52,248 M26,282 Q44,264 42,240"
                  fill="none"
                  stroke="#DFBF77"
                  strokeOpacity="0.52"
                  strokeWidth="1.2"
                />
                <path
                  d="M382,280 Q354,274 348,248 M374,282 Q356,264 358,240"
                  fill="none"
                  stroke="#DFBF77"
                  strokeOpacity="0.52"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            {/* Satin ribbon & thread release layers */}
            <RibbonAnimation stage={stage} />
            <ThreadRelease stage={stage} />
          </div>
        </div>

        {/* Clean single primary interaction control */}
        <div className="mt-10 flex items-center justify-center gap-4">
          {!isOpen ? (
            <button
              type="button"
              onClick={handleOpen}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-3 rounded-[2px] bg-gold-300 text-burgundy-950 font-body text-sm font-medium tracking-[0.14em] uppercase hover:bg-gold-200 active:scale-[0.99] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-[0_8px_24px_rgba(12,1,4,0.35)]"
            >
              <MailOpen className="w-4 h-4" />
              Open Envelope
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-[2px] border border-gold-300/70 text-gold-200 font-body text-sm tracking-[0.14em] uppercase hover:bg-gold-300/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              Close Envelope
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
