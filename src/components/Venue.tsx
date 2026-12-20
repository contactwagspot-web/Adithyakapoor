import { MapPin, Navigation } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { ScrollExperience } from './ScrollExperience';

/**
 * Venue and arrival section displaying supplied artwork and configurable
 * directions without inventing placeholder street addresses.
 */
export function Venue() {
  const { venue } = WEDDING_CONFIG;
  const hasRealMap = venue.mapUrl.trim().length > 0;

  return (
    <section
      id="venue"
      className="relative py-24 md:py-32 px-6 sm:px-10 velvet-texture text-ivory-50"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
        <ScrollExperience className="md:col-span-5">
          <div className="p-3 border border-gold-400/40 bg-burgundy-950/60 shadow-[0_24px_60px_rgba(12,1,4,0.48)]">
            <div className="aspect-[9/14] w-full overflow-hidden">
              <img
                src={venue.showcaseImageSrc}
                alt={venue.showcaseImageAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </ScrollExperience>

        <ScrollExperience delay={0.1} className="md:col-span-7 text-center md:text-left">
          <p className="text-xs tracking-[0.26em] uppercase text-gold-300 mb-3">
            {venue.heading}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-ivory-50">
            {venue.name}
          </h2>

          <div className="mt-6 h-px w-20 bg-gold-400/60 mx-auto md:mx-0" />

          <div className="mt-6 space-y-1.5 text-base text-ivory-200/90 leading-relaxed">
            {venue.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <p className="mt-5 text-sm text-ivory-200/72 leading-relaxed max-w-lg mx-auto md:mx-0">
            {venue.hospitalityNote}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center md:justify-start gap-4">
            {hasRealMap ? (
              <a
                href={venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-[2px] bg-gold-300 text-burgundy-950 text-xs tracking-[0.16em] uppercase font-medium hover:bg-gold-200 transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-4 h-4" />
                Open Directions
              </a>
            ) : (
              <a
                href="#rsvp"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-[2px] border border-gold-300/65 text-gold-200 text-xs tracking-[0.16em] uppercase hover:bg-gold-300/10 transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4" />
                Request Venue Update via RSVP
              </a>
            )}
          </div>
        </ScrollExperience>
      </div>
    </section>
  );
}
