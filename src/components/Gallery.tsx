import { useEffect, useState, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { ScrollExperience } from './ScrollExperience';

/**
 * Editorial wedding gallery showcasing curated frames from the supplied
 * animated WebP artwork, with an accessible keyboard & swipe-enabled lightbox.
 */
export function Gallery() {
  const photos = WEDDING_CONFIG.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);
  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, close, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative py-24 md:py-32 px-6 sm:px-10 paper-texture"
    >
      <div className="max-w-6xl mx-auto">
        <ScrollExperience className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs tracking-[0.26em] uppercase text-burgundy-700 mb-3">
            Moments &amp; Details
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-burgundy-900">
            The Keepsake Gallery
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ink-700 leading-relaxed">
            A visual glimpse into the pavilion, floral archways, candlelit tables, and cherished moments awaiting you.
          </p>
        </ScrollExperience>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <ScrollExperience
              key={photo.id}
              delay={(index % 3) * 0.06}
              className="group"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View ${photo.title}`}
                className="w-full text-left bg-ivory-50 p-3 border border-ivory-300 shadow-[0_12px_32px_rgba(42,4,9,0.08)] cursor-pointer transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-burgundy-800"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-burgundy-950">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="pt-3.5 pb-1 px-1">
                  <h3 className="font-display text-xl font-medium text-burgundy-900">
                    {photo.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink-500 leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </button>
            </ScrollExperience>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with touch swipe and keyboard support */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={close}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const dx = endX - touchStartX.current;
              if (dx > 50) showPrev();
              if (dx < -50) showNext();
              touchStartX.current = null;
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy-950/92 backdrop-blur-sm p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                close();
              }}
              aria-label="Close gallery view"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-gold-300/45 text-ivory-50 hover:bg-ivory-50/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="hidden sm:flex absolute left-6 min-w-[48px] min-h-[48px] items-center justify-center rounded-full border border-gold-300/45 text-ivory-50 hover:bg-ivory-50/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.figure
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-xl w-full text-center"
            >
              <div className="p-2.5 bg-ivory-50/95 border border-gold-300/60 shadow-2xl">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[68vh] object-contain mx-auto bg-burgundy-950"
                />
              </div>
              <figcaption className="mt-4 text-ivory-100">
                <p className="font-display text-2xl">{activePhoto.title}</p>
                <p className="mt-1 text-xs sm:text-sm text-ivory-200/80">
                  {activePhoto.caption}
                </p>
                <p className="mt-2 text-xs text-gold-300/80 tabular-nums">
                  {activeIndex + 1} / {photos.length}
                </p>
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="hidden sm:flex absolute right-6 min-w-[48px] min-h-[48px] items-center justify-center rounded-full border border-gold-300/45 text-ivory-50 hover:bg-ivory-50/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
