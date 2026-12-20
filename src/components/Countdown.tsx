import { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { getCountdownParts, padTwo } from '../utils/weddingLogic';
import { ScrollExperience } from './ScrollExperience';

/**
 * Live wedding countdown with tabular numerals updating every second.
 * Uses the configurable date stored in WEDDING_CONFIG.
 */
export function Countdown() {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const parts = getCountdownParts(WEDDING_CONFIG.date.targetIso, nowMs);

  const units = [
    { label: 'Days', value: String(parts.days) },
    { label: 'Hours', value: padTwo(parts.hours) },
    { label: 'Minutes', value: padTwo(parts.minutes) },
    { label: 'Seconds', value: padTwo(parts.seconds) },
  ];

  return (
    <section
      id="countdown"
      aria-label="Wedding countdown"
      className="relative py-20 md:py-24 px-6 sm:px-10 velvet-texture text-ivory-50"
    >
      <div className="max-w-4xl mx-auto text-center">
        <ScrollExperience>
          <p className="text-xs tracking-[0.26em] uppercase text-gold-300 mb-3">
            Counting Every Moment
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-ivory-50">
            {parts.isPast ? 'Celebrating Forever' : 'Until We Say Forever'}
          </h2>
        </ScrollExperience>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 max-w-3xl mx-auto">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="py-6 px-4 border border-gold-400/35 bg-burgundy-950/45 rounded-[2px]"
            >
              <div className="font-display text-5xl sm:text-6xl font-medium text-gold-200 tabular-nums leading-none">
                {unit.value}
              </div>
              <div className="mt-3 text-xs tracking-[0.22em] uppercase text-ivory-200/80">
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs tracking-[0.14em] text-ivory-200/70">
          {WEDDING_CONFIG.date.seasonNote}
        </p>
      </div>
    </section>
  );
}
