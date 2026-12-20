import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { Send } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import type { WeddingWish } from '../config/weddingConfig';
import { formatWishDate } from '../utils/weddingLogic';
import { ScrollExperience } from './ScrollExperience';

/**
 * Guestbook / Wedding Wishes section allowing guests to compose blessings.
 * Persists locally in the browser and is cleanly typed for future backend sync.
 */
export function WeddingWishes() {
  const [wishes, setWishes] = useState<WeddingWish[]>([]);
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(WEDDING_CONFIG.storageKeys.wishes);
      if (raw) {
        const parsed = JSON.parse(raw) as WeddingWish[];
        if (Array.isArray(parsed)) {
          setWishes(parsed);
        }
      }
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (!cleanName) {
      setError('Please enter your name before posting a wish.');
      return;
    }
    if (cleanMessage.length < 5) {
      setError('Please write a short blessing or message (at least 5 characters).');
      return;
    }

    const newWish: WeddingWish = {
      id: `wish_${Date.now()}`,
      name: cleanName,
      relationship: relationship.trim(),
      message: cleanMessage,
      createdAt: new Date().toISOString(),
    };

    const next = [newWish, ...wishes];
    setWishes(next);
    setName('');
    setRelationship('');
    setMessage('');
    setError('');

    try {
      window.localStorage.setItem(
        WEDDING_CONFIG.storageKeys.wishes,
        JSON.stringify(next)
      );
    } catch {
      // Ignore quota errors
    }
  };

  return (
    <section
      id="wishes"
      className="relative py-24 md:py-32 px-6 sm:px-10 paper-texture"
    >
      <div className="max-w-4xl mx-auto">
        <ScrollExperience className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs tracking-[0.26em] uppercase text-burgundy-700 mb-3">
            Blessings &amp; Notes
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-burgundy-900">
            Wedding Wishes
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ink-700 leading-relaxed">
            Leave a heartfelt wish for {WEDDING_CONFIG.couple.partnerOne} &amp; {WEDDING_CONFIG.couple.partnerTwo} to cherish forever.
          </p>
        </ScrollExperience>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Wish composer */}
          <ScrollExperience className="md:col-span-5">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-ivory-50 border border-ivory-300 p-6 sm:p-7 shadow-[0_14px_38px_rgba(42,4,9,0.07)] space-y-4"
            >
              <div>
                <label
                  htmlFor="wish-name"
                  className="block text-xs tracking-[0.16em] uppercase text-ink-700 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="wish-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Your name"
                  className="w-full min-h-[44px] px-3.5 py-2 bg-ivory-100 border border-ivory-300 text-sm focus:outline-none focus:border-burgundy-800"
                />
              </div>

              <div>
                <label
                  htmlFor="wish-relation"
                  className="block text-xs tracking-[0.16em] uppercase text-ink-700 mb-1.5"
                >
                  From (Optional)
                </label>
                <input
                  id="wish-relation"
                  type="text"
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  placeholder="Family, close friend, colleague"
                  className="w-full min-h-[44px] px-3.5 py-2 bg-ivory-100 border border-ivory-300 text-sm focus:outline-none focus:border-burgundy-800"
                />
              </div>

              <div>
                <label
                  htmlFor="wish-message"
                  className="block text-xs tracking-[0.16em] uppercase text-ink-700 mb-1.5"
                >
                  Your Blessing
                </label>
                <textarea
                  id="wish-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Write your wishes for the couple..."
                  className="w-full px-3.5 py-2.5 bg-ivory-100 border border-ivory-300 text-sm focus:outline-none focus:border-burgundy-800 resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-burgundy-700 font-medium">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[2px] bg-burgundy-900 text-ivory-50 text-xs tracking-[0.16em] uppercase hover:bg-burgundy-800 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Send Wish
              </button>

              <p className="text-[11px] text-ink-500 text-center">
                Stored locally in this browser until a backend guestbook is connected.
              </p>
            </form>
          </ScrollExperience>

          {/* Wishes list */}
          <ScrollExperience delay={0.1} className="md:col-span-7">
            {wishes.length === 0 ? (
              <div className="border border-dashed border-ivory-300 bg-ivory-50/60 p-10 text-center">
                <p className="font-display text-2xl text-burgundy-900">
                  Be the first to share a blessing
                </p>
                <p className="mt-2 text-sm text-ink-500">
                  Your note will appear here immediately for {WEDDING_CONFIG.couple.shortNames}.
                </p>
              </div>
            ) : (
              <div className="space-y-4" data-testid="wishes-list">
                {wishes.map((wish) => (
                  <article
                    key={wish.id}
                    className="bg-ivory-50 border border-ivory-300 p-6 shadow-[0_8px_24px_rgba(42,4,9,0.05)]"
                  >
                    <p className="font-display text-xl italic text-ink-900 leading-relaxed">
                      “{wish.message}”
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-2.5 text-xs text-ink-500">
                      <span className="font-medium text-burgundy-900">
                        {wish.name}
                      </span>
                      {wish.relationship && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{wish.relationship}</span>
                        </>
                      )}
                      {wish.createdAt && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{formatWishDate(wish.createdAt)}</span>
                        </>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </ScrollExperience>
        </div>
      </div>
    </section>
  );
}
