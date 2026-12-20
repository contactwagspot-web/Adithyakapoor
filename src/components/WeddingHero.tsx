import { WEDDING_CONFIG } from '../config/weddingConfig';
import { ScrollExperience } from './ScrollExperience';
import { ZigzagBorderFrame } from './GoldenLightEffects';

/**
 * Editorial wedding hero pairing ivory & burgundy typography with the genuine
 * settled invitation artwork from the supplied animated WebP.
 */
export function WeddingHero() {
  return (
    <section
      id="hero"
      className="relative py-20 md:py-28 px-6 sm:px-10 paper-texture overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Editorial typography column */}
        <ScrollExperience className="lg:col-span-7 text-center lg:text-left">
          <p className="text-xs tracking-[0.28em] uppercase text-burgundy-700 mb-4">
            {WEDDING_CONFIG.hero.eyebrow}
          </p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium text-burgundy-900 leading-[1.06] tracking-tight">
            {WEDDING_CONFIG.couple.partnerOne}
            <span className="block italic text-gold-500 text-3xl sm:text-4xl lg:text-5xl my-2">
              &amp;
            </span>
            {WEDDING_CONFIG.couple.partnerTwo}
          </h1>

          <div className="mt-7 h-px w-24 bg-gold-400/70 mx-auto lg:mx-0" />

          <p className="mt-7 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-ink-700 leading-relaxed">
            {WEDDING_CONFIG.hero.lead}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-xs tracking-[0.18em] uppercase text-ink-500">
            <span>{WEDDING_CONFIG.couple.invitationSubline}</span>
            <span aria-hidden="true">·</span>
            <span>{WEDDING_CONFIG.date.displayLabel}</span>
          </div>

          <div className="mt-10 flex items-center justify-center lg:justify-start">
            <a
              href="#rsvp"
              className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-[2px] bg-burgundy-900 text-ivory-50 text-sm tracking-[0.14em] uppercase hover:bg-burgundy-800 transition-colors whitespace-nowrap shrink-0 shadow-[0_10px_28px_rgba(66,7,16,0.22)]"
            >
              Confirm Attendance
            </a>
          </div>
        </ScrollExperience>

        {/* Framed genuine invitation artwork */}
        <ScrollExperience delay={0.12} className="lg:col-span-5">
          <div className="relative mx-auto max-w-[380px] p-4 sm:p-5 bg-ivory-50 border border-ivory-300 shadow-[0_24px_60px_rgba(42,4,9,0.14)]">
            <ZigzagBorderFrame delaySeconds={0.8} durationSeconds={10} />
            <div className="relative aspect-[9/16] w-full overflow-hidden bg-burgundy-950">
              <img
                src={WEDDING_CONFIG.hero.portraitSrc}
                alt={WEDDING_CONFIG.hero.portraitAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </ScrollExperience>
      </div>
    </section>
  );
}
