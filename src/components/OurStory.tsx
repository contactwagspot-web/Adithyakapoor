import { WEDDING_CONFIG } from '../config/weddingConfig';
import { ScrollExperience } from './ScrollExperience';

/**
 * Editorial storytelling section alternating imagery derived directly from
 * the supplied animated WebP frames with refined serif narratives.
 */
export function OurStory() {
  return (
    <section
      id="story"
      className="relative py-24 md:py-32 px-6 sm:px-10 paper-texture"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollExperience className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <p className="text-xs tracking-[0.26em] uppercase text-burgundy-700 mb-3">
            Our Story
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-burgundy-900">
            Written With Quiet Grace
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ink-700 leading-relaxed">
            Every treasured chapter has led us gently to this celebration—wrapped in family warmth and timeless devotion.
          </p>
        </ScrollExperience>

        <div className="space-y-20 md:space-y-28">
          {WEDDING_CONFIG.story.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 items-center"
              >
                <ScrollExperience
                  className={`md:col-span-6 ${isReversed ? 'md:order-2' : ''}`}
                >
                  <div className="p-3 bg-ivory-50 border border-ivory-300 shadow-[0_18px_42px_rgba(42,4,9,0.1)]">
                    <div className="aspect-[4/3] w-full overflow-hidden bg-burgundy-950">
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </ScrollExperience>

                <ScrollExperience
                  delay={0.1}
                  className={`md:col-span-6 ${isReversed ? 'md:order-1 md:text-right' : ''}`}
                >
                  <p className="text-xs tracking-[0.24em] uppercase text-gold-500">
                    {item.chapter} <span aria-hidden="true">·</span> {item.period}
                  </p>
                  <h3 className="mt-3 font-display text-3xl sm:text-4xl font-medium text-burgundy-900">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-ink-700 leading-relaxed">
                    {item.narrative}
                  </p>
                </ScrollExperience>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
