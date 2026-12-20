import { Calendar, Clock, MapPin } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { ScrollExperience } from './ScrollExperience';

/**
 * Wedding celebration event cards with ornamental hairline borders,
 * clean unboxed metadata, and subtle hover poise.
 */
export function Events() {
  return (
    <section
      id="events"
      className="relative py-24 md:py-32 px-6 sm:px-10 bg-ivory-200/55"
    >
      <div className="max-w-6xl mx-auto">
        <ScrollExperience className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs tracking-[0.26em] uppercase text-burgundy-700 mb-3">
            The Celebrations
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-burgundy-900">
            Schedule of Events
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ink-700 leading-relaxed">
            Three thoughtfully curated gatherings uniting family traditions, candlelight, and shared joy.
          </p>
        </ScrollExperience>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {WEDDING_CONFIG.events.map((event, idx) => (
            <ScrollExperience
              key={event.id}
              delay={idx * 0.08}
              className="flex flex-col bg-ivory-50 border border-ivory-300 shadow-[0_14px_38px_rgba(42,4,9,0.08)] overflow-hidden transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-burgundy-950">
                <img
                  src={event.imageSrc}
                  alt={event.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-col flex-1 p-7">
                <p className="text-xs tracking-[0.22em] uppercase text-gold-500">
                  {event.dayLabel}
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium text-burgundy-900">
                  {event.title}
                </h3>

                <div className="mt-4 h-px w-12 bg-gold-400/60" />

                <p className="mt-4 text-sm text-ink-700 leading-relaxed flex-1">
                  {event.description}
                </p>

                <dl className="mt-6 pt-5 border-t border-ivory-300/80 space-y-2.5 text-xs text-ink-700">
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-3.5 h-3.5 text-burgundy-700 shrink-0 mt-0.5" />
                    <dd>{event.dateDisplay}</dd>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-3.5 h-3.5 text-burgundy-700 shrink-0 mt-0.5" />
                    <dd>{event.timeDisplay}</dd>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-3.5 h-3.5 text-burgundy-700 shrink-0 mt-0.5" />
                    <dd>{event.location}</dd>
                  </div>
                </dl>

                <p className="mt-4 pt-3 border-t border-ivory-200 text-xs text-ink-500">
                  Attire <span aria-hidden="true">·</span> {event.attire}
                </p>
              </div>
            </ScrollExperience>
          ))}
        </div>
      </div>
    </section>
  );
}
