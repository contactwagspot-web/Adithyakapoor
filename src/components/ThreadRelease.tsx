import { motion } from 'framer-motion';

interface ThreadReleaseProps {
  stage: 'sealed' | 'releasing' | 'open';
}

const RELEASE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Decorative antique-gold closure thread and sculpted heart wax seal
 * that visibly loosen, slide free, and drift gently downward when opened.
 */
export function ThreadRelease({ stage }: ThreadReleaseProps) {
  const isReleasing = stage === 'releasing' || stage === 'open';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-40">
      {/* Fine gold holding thread curling away as tension releases */}
      <motion.svg
        viewBox="0 0 420 120"
        initial={false}
        animate={
          isReleasing
            ? { y: 38, scaleY: 1.35, opacity: stage === 'open' ? 0 : 0.85 }
            : { y: 0, scaleY: 1, opacity: 0.92 }
        }
        transition={{ duration: 1.05, ease: RELEASE_EASE }}
        className="absolute inset-x-0 top-[44%] w-full h-auto"
      >
        <motion.path
          d="M16,44 Q110,16 210,48 T404,44"
          fill="none"
          stroke="#E7CB8A"
          strokeWidth="1.35"
          strokeLinecap="round"
          initial={false}
          animate={{
            pathLength: isReleasing ? 0.6 : 1,
            d: isReleasing
              ? 'M12,72 Q120,108 210,64 T408,92'
              : 'M16,44 Q110,16 210,48 T404,44',
          }}
          transition={{ duration: 1.1, ease: RELEASE_EASE }}
        />
      </motion.svg>

      {/* Burgundy heart wax seal */}
      <motion.div
        initial={false}
        animate={
          stage === 'sealed'
            ? { y: 0, scale: 1, rotate: 0, opacity: 1 }
            : stage === 'releasing'
              ? { y: 54, scale: 0.94, rotate: 10, opacity: 0.96 }
              : { y: 112, scale: 0.86, rotate: 0, opacity: 0.98 }
        }
        transition={{ duration: 0.95, ease: RELEASE_EASE }}
        className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[72px] h-[72px] sm:w-[82px] sm:h-[82px]"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_10px_18px_rgba(24,3,7,0.58)]"
        >
          <defs>
            <radialGradient id="waxSealGrad" cx="38%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#9A1B2E" />
              <stop offset="48%" stopColor="#6D0B19" />
              <stop offset="100%" stopColor="#3B040C" />
            </radialGradient>
          </defs>
          <path
            d="M50,6 C62,4 74,10 82,20 C91,31 94,44 91,58 C88,71 79,82 67,89 C55,95 40,95 28,87 C16,79 8,66 8,52 C8,38 14,24 25,15 C32,9 41,7 50,6 Z"
            fill="url(#waxSealGrad)"
            stroke="#41060F"
            strokeWidth="1.5"
          />
          <circle
            cx="50"
            cy="50"
            r="34"
            fill="none"
            stroke="#C99F4B"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          <path
            d="M50,68 C36,57 29,48 29,39 C29,32 34,27 40,27 C44,27 48,30 50,34 C52,30 56,27 60,27 C66,27 71,32 71,39 C71,48 64,57 50,68 Z"
            fill="none"
            stroke="#EED394"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
