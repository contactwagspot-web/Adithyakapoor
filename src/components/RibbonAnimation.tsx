import { motion } from 'framer-motion';

interface RibbonAnimationProps {
  stage: 'sealed' | 'releasing' | 'open';
}

const SILK_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Satin burgundy ribbon with gold-stitched edges that naturally loosens,
 * unties, and drapes gracefully away as the envelope opens.
 */
export function RibbonAnimation({ stage }: RibbonAnimationProps) {
  const isReleasing = stage === 'releasing' || stage === 'open';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 overflow-visible"
    >
      {/* Left satin ribbon band */}
      <motion.svg
        viewBox="0 0 260 120"
        initial={false}
        animate={
          isReleasing
            ? {
                x: -72,
                y: 44,
                rotate: -18,
                scaleX: 0.88,
                opacity: stage === 'open' ? 0.3 : 0.92,
              }
            : { x: 0, y: 0, rotate: 0, scaleX: 1, opacity: 1 }
        }
        transition={{ duration: 1.15, ease: SILK_EASE }}
        className="absolute left-[-4%] top-[41%] w-[54%] h-auto origin-left drop-shadow-[0_6px_12px_rgba(24,3,7,0.45)]"
      >
        <defs>
          <linearGradient id="satinLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8F1629" />
            <stop offset="32%" stopColor="#B8253A" />
            <stop offset="52%" stopColor="#6E0B1A" />
            <stop offset="80%" stopColor="#4B0610" />
            <stop offset="100%" stopColor="#7C1121" />
          </linearGradient>
        </defs>
        <path
          d="M0,34 C80,30 165,44 256,56 L256,74 C165,84 80,96 0,90 Z"
          fill="url(#satinLeft)"
        />
        <path
          d="M0,38 C80,34 165,48 256,59"
          fill="none"
          stroke="#E7CB8A"
          strokeWidth="1.2"
          strokeOpacity="0.82"
        />
        <path
          d="M0,86 C80,92 165,80 256,71"
          fill="none"
          stroke="#E7CB8A"
          strokeWidth="1.2"
          strokeOpacity="0.72"
        />
      </motion.svg>

      {/* Right satin ribbon band */}
      <motion.svg
        viewBox="0 0 260 120"
        initial={false}
        animate={
          isReleasing
            ? {
                x: 72,
                y: 48,
                rotate: 19,
                scaleX: 0.88,
                opacity: stage === 'open' ? 0.3 : 0.92,
              }
            : { x: 0, y: 0, rotate: 0, scaleX: 1, opacity: 1 }
        }
        transition={{ duration: 1.2, ease: SILK_EASE }}
        className="absolute right-[-4%] top-[41%] w-[54%] h-auto origin-right drop-shadow-[0_6px_12px_rgba(24,3,7,0.45)]"
      >
        <defs>
          <linearGradient id="satinRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7C1121" />
            <stop offset="30%" stopColor="#B8253A" />
            <stop offset="56%" stopColor="#6B0A18" />
            <stop offset="84%" stopColor="#46050F" />
            <stop offset="100%" stopColor="#881426" />
          </linearGradient>
        </defs>
        <path
          d="M4,56 C95,44 180,30 260,34 L260,90 C180,96 95,84 4,74 Z"
          fill="url(#satinRight)"
        />
        <path
          d="M4,59 C95,48 180,34 260,38"
          fill="none"
          stroke="#E7CB8A"
          strokeWidth="1.2"
          strokeOpacity="0.82"
        />
        <path
          d="M4,71 C95,80 180,92 260,86"
          fill="none"
          stroke="#E7CB8A"
          strokeWidth="1.2"
          strokeOpacity="0.72"
        />
      </motion.svg>
    </div>
  );
}
