import type { CSSProperties } from 'react';

interface ZigzagDividerProps {
  tone?: 'light' | 'dark';
  delaySeconds?: number;
  durationSeconds?: number;
  className?: string;
}

/**
 * Signature continuous zigzag golden-white light effect traveling smoothly
 * across an ornamental wedding divider without flashing or neon harshness.
 */
export function ZigzagDivider({
  tone = 'light',
  delaySeconds = 0,
  durationSeconds = 7.8,
  className = '',
}: ZigzagDividerProps) {
  const baseStroke = tone === 'dark' ? 'rgba(231, 203, 138, 0.28)' : 'rgba(168, 127, 46, 0.26)';
  const style = {
    '--zigzag-delay': `${delaySeconds}s`,
    '--zigzag-duration': `${durationSeconds}s`,
  } as CSSProperties;

  const zigzagPath =
    'M0,18 L70,18 L86,8 L102,28 L118,8 L134,28 L150,18 L270,18 L286,8 L302,28 L318,8 L334,28 L350,18 L470,18 L486,8 L502,28 L518,8 L534,28 L550,18 L670,18 L686,8 L702,28 L718,8 L734,28 L750,18 L800,18';

  const gradientId = tone === 'dark' ? 'zz-grad-dark' : 'zz-grad-light';
  const glowId = tone === 'dark' ? 'zz-glow-dark' : 'zz-glow-light';

  return (
    <div
      aria-hidden="true"
      className={`w-full max-w-3xl mx-auto px-6 pointer-events-none select-none ${className}`}
      style={style}
    >
      <svg
        viewBox="0 0 800 36"
        className="w-full h-9 overflow-visible"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#CAA04B" stopOpacity="0" />
            <stop offset="35%" stopColor="#E7CB8A" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#FFF7D6" stopOpacity="1" />
            <stop offset="65%" stopColor="#E7CB8A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#CAA04B" stopOpacity="0" />
          </linearGradient>
          <filter id={glowId} x="-20%" y="-80%" width="140%" height="260%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Base etched gold line */}
        <path
          d={zigzagPath}
          stroke={baseStroke}
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Soft trailing golden glow */}
        <path
          d={zigzagPath}
          className="zigzag-glow"
          stroke={`url(#${gradientId})`}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#${glowId})`}
        />

        {/* Crisp luminous central highlight */}
        <path
          d={zigzagPath}
          className="zigzag-head"
          stroke="#FFF9DF"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Subtle center floral diamond */}
        <path
          d="M400 10 L407 18 L400 26 L393 18 Z"
          fill={tone === 'dark' ? '#E7CB8A' : '#8E1A2B'}
          fillOpacity={tone === 'dark' ? '0.68' : '0.45'}
        />
      </svg>
    </div>
  );
}

interface ZigzagBorderFrameProps {
  delaySeconds?: number;
  durationSeconds?: number;
}

/**
 * Delicate travelling light ribbon tracing an editorial frame perimeter.
 */
export function ZigzagBorderFrame({
  delaySeconds = 1.4,
  durationSeconds = 9.5,
}: ZigzagBorderFrameProps) {
  const style = {
    '--zigzag-delay': `${delaySeconds}s`,
    '--zigzag-duration': `${durationSeconds}s`,
  } as CSSProperties;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 400"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 w-full h-full"
      style={style}
    >
      <path
        d="M12,24 L24,12 L576,12 L588,24 L588,376 L576,388 L24,388 L12,376 Z"
        fill="none"
        stroke="rgba(202, 160, 75, 0.25)"
        strokeWidth="1"
      />
      <path
        d="M12,24 L24,12 L576,12 L588,24 L588,376 L576,388 L24,388 L12,376 Z"
        fill="none"
        stroke="#FFF2C2"
        strokeWidth="1.5"
        className="zigzag-head"
      />
    </svg>
  );
}
