import { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { WEDDING_CONFIG } from './config/weddingConfig';
import { OpeningAnimation } from './components/OpeningAnimation';
import { FallingPetals } from './components/FallingPetals';
import { HangingLights } from './components/HangingLights';
import { ZigzagDivider } from './components/GoldenLightEffects';
import { EnvelopeReveal } from './components/EnvelopeReveal';
import { ScratchReveal } from './components/ScratchReveal';
import { WeddingHero } from './components/WeddingHero';
import { Countdown } from './components/Countdown';
import { OurStory } from './components/OurStory';
import { Events } from './components/Events';
import { Venue } from './components/Venue';
import { Gallery } from './components/Gallery';
import { RSVP } from './components/RSVP';
import { WeddingWishes } from './components/WeddingWishes';
import { Footer } from './components/Footer';

export default function App() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [skipIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  });
  const [openingCompleted, setOpeningCompleted] = useState<boolean>(skipIntro);
  const [openingPassed, setOpeningPassed] = useState<boolean>(skipIntro);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setPrefersReducedMotion(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const handleOpeningProgress = useCallback((progress: number) => {
    setOpeningPassed(progress >= 0.96);
  }, []);

  const handleOpeningComplete = useCallback(() => {
    setOpeningCompleted(true);
    setOpeningPassed(true);
  }, []);

  // Navigation bar and falling petals stay completely hidden during the entire
  // opening animation so zero UI ever overlaps the supplied animated WebP frames.
  const showChrome = skipIntro || openingPassed || prefersReducedMotion;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative min-h-screen w-full bg-ivory-100 text-ink-900 overflow-x-clip"
        data-opening-complete={showChrome ? 'true' : 'false'}
      >
        {/* Minimalist sticky header revealed strictly AFTER the opening animation finishes */}
        {showChrome && (
          <header className="fixed top-0 left-0 right-0 z-40 h-14 pt-safe bg-ivory-100/94 backdrop-blur-md border-b border-ivory-300/80 transition-opacity duration-500">
            <div className="max-w-6xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-6">
              <a
                href="#hero"
                className="font-display text-xl sm:text-2xl font-medium tracking-tight text-burgundy-900 whitespace-nowrap shrink-0"
              >
                {WEDDING_CONFIG.couple.shortNames}
              </a>

              <nav
                aria-label="Primary navigation"
                className="hidden md:flex items-center gap-7 text-xs tracking-[0.16em] uppercase text-ink-700"
              >
                <a
                  href="#invitation"
                  className="hover:text-burgundy-900 transition-colors whitespace-nowrap shrink-0"
                >
                  Invitation
                </a>
                <a
                  href="#story"
                  className="hover:text-burgundy-900 transition-colors whitespace-nowrap shrink-0"
                >
                  Story
                </a>
                <a
                  href="#events"
                  className="hover:text-burgundy-900 transition-colors whitespace-nowrap shrink-0"
                >
                  Events
                </a>
                <a
                  href="#gallery"
                  className="hover:text-burgundy-900 transition-colors whitespace-nowrap shrink-0"
                >
                  Gallery
                </a>
                <a
                  href="#wishes"
                  className="hover:text-burgundy-900 transition-colors whitespace-nowrap shrink-0"
                >
                  Wishes
                </a>
              </nav>

              <a
                href="#rsvp"
                className="inline-flex items-center justify-center min-h-[38px] px-5 py-1.5 rounded-[2px] bg-burgundy-900 text-ivory-50 text-xs tracking-[0.14em] uppercase hover:bg-burgundy-800 transition-colors whitespace-nowrap shrink-0"
              >
                RSVP
              </a>
            </div>
          </header>
        )}

        {/* Ambient 3D swaying hanging lights & falling flowers (only after opening finishes) */}
        <HangingLights active={showChrome} prefersReducedMotion={prefersReducedMotion} />
        <FallingPetals active={showChrome} prefersReducedMotion={prefersReducedMotion} />

        <main className="relative w-full">
          {/* 1. Zero-UI Full-Screen Scroll-Controlled Opening Animation */}
          {!skipIntro && (
            <OpeningAnimation
              onProgressChange={handleOpeningProgress}
              onComplete={handleOpeningComplete}
              hasCompleted={openingCompleted}
              prefersReducedMotion={prefersReducedMotion}
            />
          )}

          {/* 2. Interactive 3D Envelope, Ribbon, Thread & Golden Light Reveal */}
          <EnvelopeReveal />

          <div className="paper-texture py-4">
            <ZigzagDivider tone="light" delaySeconds={0} durationSeconds={7.2} />
          </div>

          {/* 3. Interactive Scratch-to-Reveal Keepsake */}
          <ScratchReveal />

          <div className="paper-texture py-2">
            <ZigzagDivider tone="light" delaySeconds={2.1} durationSeconds={8.4} />
          </div>

          {/* 4. Wedding Hero Section */}
          <WeddingHero />

          {/* 5. Live Wedding Countdown */}
          <Countdown />

          {/* 6. Our Story */}
          <OurStory />

          <div className="paper-texture py-2">
            <ZigzagDivider tone="light" delaySeconds={1.2} durationSeconds={7.9} />
          </div>

          {/* 7. Wedding Events */}
          <Events />

          {/* 8. Venue & Arrival */}
          <Venue />

          {/* 9. Keepsake Gallery + Lightbox */}
          <Gallery />

          <div className="paper-texture py-2">
            <ZigzagDivider tone="light" delaySeconds={3.0} durationSeconds={8.6} />
          </div>

          {/* 10. RSVP Form */}
          <RSVP />

          {/* 11. Wedding Wishes Guestbook */}
          <WeddingWishes />
        </main>

        {/* 12. Final Thank-You Section */}
        <Footer />
      </div>
    </MotionConfig>
  );
}
