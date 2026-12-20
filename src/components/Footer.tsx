import { WEDDING_CONFIG } from '../config/weddingConfig';
import { ZigzagDivider } from './GoldenLightEffects';

/**
 * Memorable deep burgundy velvet thank-you closing section.
 */
export function Footer() {
  return (
    <footer className="relative py-24 md:py-28 px-6 sm:px-10 velvet-texture text-ivory-100 text-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-[520px] h-[280px] rounded-full bg-[radial-gradient(ellipse_at_bottom,rgba(255,242,194,0.14)_0%,transparent_70%)]"
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        <ZigzagDivider tone="dark" delaySeconds={0.4} durationSeconds={8.8} className="mb-12" />

        <p className="text-xs tracking-[0.26em] uppercase text-gold-300">
          {WEDDING_CONFIG.footer.closingNote}
        </p>

        <h2 className="mt-4 font-display text-4xl sm:text-6xl font-medium text-ivory-50">
          {WEDDING_CONFIG.couple.partnerOne}{' '}
          <span className="italic text-gold-300 mx-1">&amp;</span>{' '}
          {WEDDING_CONFIG.couple.partnerTwo}
        </h2>

        <p className="mt-6 text-sm sm:text-base italic text-ivory-200/82 max-w-lg mx-auto leading-relaxed">
          “{WEDDING_CONFIG.footer.quote}”
        </p>

        <nav
          aria-label="Footer navigation"
          className="mt-12 pt-8 border-t border-gold-400/25 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs tracking-[0.18em] uppercase text-ivory-200/75"
        >
          <a href="#invitation" className="hover:text-gold-200 transition-colors whitespace-nowrap">
            Invitation
          </a>
          <a href="#story" className="hover:text-gold-200 transition-colors whitespace-nowrap">
            Our Story
          </a>
          <a href="#events" className="hover:text-gold-200 transition-colors whitespace-nowrap">
            Events
          </a>
          <a href="#gallery" className="hover:text-gold-200 transition-colors whitespace-nowrap">
            Gallery
          </a>
          <a href="#rsvp" className="hover:text-gold-200 transition-colors whitespace-nowrap">
            RSVP
          </a>
        </nav>

        <p className="mt-8 text-xs text-ivory-200/50">
          {WEDDING_CONFIG.couple.shortNames} Wedding Celebration
        </p>
      </div>
    </footer>
  );
}
