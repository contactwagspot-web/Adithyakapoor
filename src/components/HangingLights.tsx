import type { CSSProperties } from 'react';

interface HangingLightsProps {
  active: boolean;
  prefersReducedMotion: boolean;
}

interface PendantFixture {
  id: string;
  leftPercent: number;
  cordHeight: number;
  size: number;
  style: 'lantern' | 'orb' | 'teardrop';
  duration: number;
  delay: number;
  variant: 'a' | 'b';
  depthScale: number;
  mobileVisible: boolean;
}

const FIXTURES: PendantFixture[] = [
  { id: 'hl-1', leftPercent: 5, cordHeight: 92, size: 24, style: 'lantern', duration: 6.2, delay: -0.8, variant: 'a', depthScale: 0.96, mobileVisible: true },
  { id: 'hl-2', leftPercent: 13, cordHeight: 118, size: 28, style: 'orb', duration: 7.4, delay: -2.1, variant: 'b', depthScale: 1.0, mobileVisible: false },
  { id: 'hl-3', leftPercent: 21, cordHeight: 58, size: 20, style: 'teardrop', duration: 5.5, delay: -1.4, variant: 'a', depthScale: 0.88, mobileVisible: true },
  { id: 'hl-4', leftPercent: 31, cordHeight: 38, size: 18, style: 'orb', duration: 6.8, delay: -3.2, variant: 'b', depthScale: 0.84, mobileVisible: false },
  { id: 'hl-5', leftPercent: 50, cordHeight: 28, size: 16, style: 'teardrop', duration: 7.1, delay: -0.4, variant: 'a', depthScale: 0.82, mobileVisible: false },
  { id: 'hl-6', leftPercent: 69, cordHeight: 38, size: 18, style: 'orb', duration: 5.9, delay: -2.7, variant: 'b', depthScale: 0.84, mobileVisible: false },
  { id: 'hl-7', leftPercent: 79, cordHeight: 58, size: 20, style: 'teardrop', duration: 6.4, delay: -1.1, variant: 'a', depthScale: 0.88, mobileVisible: true },
  { id: 'hl-8', leftPercent: 87, cordHeight: 116, size: 28, style: 'orb', duration: 7.6, delay: -3.5, variant: 'b', depthScale: 1.0, mobileVisible: false },
  { id: 'hl-9', leftPercent: 95, cordHeight: 90, size: 24, style: 'lantern', duration: 5.7, delay: -1.9, variant: 'a', depthScale: 0.96, mobileVisible: true },
];

/**
 * Suspended 3D warm golden wedding lanterns and glass pendant lights
 * gently swaying side-to-side across the top edge after the opening animation finishes.
 */
export function HangingLights({ active, prefersReducedMotion }: HangingLightsProps) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="hanging-lights-layer"
      className="fixed top-14 left-0 right-0 z-30 h-[170px] pointer-events-none select-none overflow-visible"
      style={{ perspective: '900px' }}
    >
      {/* Subtle draped antique-gold fairy wire along top edge */}
      <svg
        viewBox="0 0 1440 46"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-11 opacity-65"
      >
        <path
          d="M0,4 Q180,32 360,8 T720,10 T1080,8 T1440,4"
          fill="none"
          stroke="rgba(202, 160, 75, 0.55)"
          strokeWidth="1.2"
        />
        <path
          d="M0,10 Q240,38 480,14 T960,14 T1440,10"
          fill="none"
          stroke="rgba(255, 242, 194, 0.35)"
          strokeWidth="0.9"
        />
      </svg>

      {FIXTURES.map((item) => {
        const motionStyle = {
          left: `${item.leftPercent}%`,
          '--pendulum-duration': `${item.duration}s`,
          '--pendulum-delay': `${item.delay}s`,
          transformOrigin: 'top center',
          transform: prefersReducedMotion ? `translateX(-50%) scale(${item.depthScale})` : undefined,
        } as CSSProperties;

        return (
          <div
            key={item.id}
            style={motionStyle}
            className={`absolute top-0 -translate-x-1/2 flex flex-col items-center preserve-3d ${
              item.mobileVisible ? 'flex' : 'hidden md:flex'
            } ${
              prefersReducedMotion
                ? ''
                : item.variant === 'a'
                  ? 'hanging-pendulum-a'
                  : 'hanging-pendulum-b'
            }`}
          >
            {/* Delicate antique-gold suspension cord */}
            <div
              className="w-px bg-gradient-to-b from-gold-400/80 via-gold-300/65 to-gold-200/90"
              style={{ height: `${item.cordHeight}px` }}
            />

            {/* Pendant fixture with soft feathered warm radial halo (zero expensive blur) */}
            <div
              className="relative flex items-center justify-center"
              style={{
                width: `${item.size * 3.1}px`,
                height: `${item.size * 3.1}px`,
                marginTop: `${-item.size * 1.05}px`,
              }}
            >
              {/* Soft warm golden illumination halo */}
              <div
                className={`absolute inset-0 rounded-full ${
                  prefersReducedMotion ? 'opacity-70' : 'lantern-halo'
                }`}
                style={{
                  background:
                    'radial-gradient(circle, rgba(255, 244, 198, 0.65) 0%, rgba(231, 203, 138, 0.28) 32%, rgba(202, 160, 75, 0.08) 56%, transparent 74%)',
                }}
              />

              {/* Rendered 3D-shaded fixture SVG */}
              {item.style === 'lantern' ? (
                <svg
                  width={item.size}
                  height={item.size * 1.4}
                  viewBox="0 0 32 46"
                  className="relative z-10 drop-shadow-[0_4px_10px_rgba(42,4,9,0.28)]"
                >
                  <defs>
                    <radialGradient id={`lg-${item.id}`} cx="50%" cy="48%" r="55%">
                      <stop offset="0%" stopColor="#FFFBE6" />
                      <stop offset="55%" stopColor="#FFE094" />
                      <stop offset="100%" stopColor="#C9963A" />
                    </radialGradient>
                  </defs>
                  {/* Top cap & ring */}
                  <circle cx="16" cy="4" r="2.2" fill="none" stroke="#C99F4B" strokeWidth="1.2" />
                  <path d="M9,12 L16,6 L23,12 Z" fill="#A87F2E" />
                  {/* Glowing glass chamber */}
                  <path d="M10,13 L22,13 L20,34 L12,34 Z" fill={`url(#lg-${item.id})`} />
                  {/* Ornate brass ribs */}
                  <path
                    d="M10,13 L12,34 M16,13 L16,34 M22,13 L20,34"
                    stroke="#8F6722"
                    strokeWidth="1.1"
                    strokeOpacity="0.82"
                  />
                  {/* Bottom finial */}
                  <path d="M11,34 L21,34 L16,42 Z" fill="#A87F2E" />
                </svg>
              ) : item.style === 'teardrop' ? (
                <svg
                  width={item.size * 0.9}
                  height={item.size * 1.35}
                  viewBox="0 0 26 40"
                  className="relative z-10 drop-shadow-[0_3px_8px_rgba(42,4,9,0.25)]"
                >
                  <defs>
                    <radialGradient id={`td-${item.id}`} cx="46%" cy="56%" r="52%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="45%" stopColor="#FFF0B8" />
                      <stop offset="100%" stopColor="#D3A64D" />
                    </radialGradient>
                  </defs>
                  <rect x="10.5" y="1" width="5" height="6" rx="1" fill="#A87F2E" />
                  <path
                    d="M13,7 C17,15 22,22 22,28 C22,33.5 18,37 13,37 C8,37 4,33.5 4,28 C4,22 9,15 13,7 Z"
                    fill={`url(#td-${item.id})`}
                    stroke="rgba(202, 160, 75, 0.75)"
                    strokeWidth="0.9"
                  />
                </svg>
              ) : (
                <svg
                  width={item.size}
                  height={item.size * 1.15}
                  viewBox="0 0 28 32"
                  className="relative z-10 drop-shadow-[0_3px_8px_rgba(42,4,9,0.25)]"
                >
                  <defs>
                    <radialGradient id={`ob-${item.id}`} cx="42%" cy="40%" r="58%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="50%" stopColor="#FFECB0" />
                      <stop offset="100%" stopColor="#C8953B" />
                    </radialGradient>
                  </defs>
                  <rect x="11" y="1" width="6" height="5" rx="1" fill="#A87F2E" />
                  <circle
                    cx="14"
                    cy="17"
                    r="10.5"
                    fill={`url(#ob-${item.id})`}
                    stroke="rgba(231, 203, 138, 0.85)"
                    strokeWidth="0.9"
                  />
                </svg>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
