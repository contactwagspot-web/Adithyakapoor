import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { Check, Edit3 } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { validateRsvpForm } from '../utils/weddingLogic';
import type { RsvpInput } from '../utils/weddingLogic';
import { ScrollExperience } from './ScrollExperience';

interface SavedRsvp extends RsvpInput {
  submittedAt: string;
}

/**
 * Validated RSVP experience with clear inline feedback and local browser
 * persistence (explicitly noted so responses are never falsely reported as server-synced).
 */
export function RSVP() {
  const [form, setForm] = useState<RsvpInput>({
    guestName: '',
    attendance: '',
    guestCount: 1,
    emailOrPhone: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof RsvpInput, string>>>({});
  const [savedRsvp, setSavedRsvp] = useState<SavedRsvp | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(WEDDING_CONFIG.storageKeys.rsvp);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedRsvp;
        if (parsed && parsed.guestName && parsed.attendance) {
          setSavedRsvp(parsed);
        }
      }
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateRsvpForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const entry: SavedRsvp = {
      ...form,
      guestName: form.guestName.trim(),
      emailOrPhone: form.emailOrPhone.trim(),
      message: form.message.trim(),
      guestCount: form.attendance === 'attending' ? form.guestCount : 0,
      submittedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(
        WEDDING_CONFIG.storageKeys.rsvp,
        JSON.stringify(entry)
      );
    } catch {
      // Ignore quota errors
    }

    setErrors({});
    setSavedRsvp(entry);
  };

  const handleEdit = () => {
    if (savedRsvp) {
      setForm({
        guestName: savedRsvp.guestName,
        attendance: savedRsvp.attendance,
        guestCount: savedRsvp.guestCount || 1,
        emailOrPhone: savedRsvp.emailOrPhone,
        message: savedRsvp.message,
      });
    }
    setSavedRsvp(null);
  };

  return (
    <section
      id="rsvp"
      className="relative py-24 md:py-32 px-6 sm:px-10 bg-ivory-200/60"
    >
      <div className="max-w-2xl mx-auto">
        <ScrollExperience className="text-center mb-12">
          <p className="text-xs tracking-[0.26em] uppercase text-burgundy-700 mb-3">
            Kindly Respond
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-burgundy-900">
            RSVP
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ink-700 leading-relaxed">
            Your presence means the world to us. Please share your attendance details below.
          </p>
        </ScrollExperience>

        <ScrollExperience delay={0.08}>
          <div className="bg-ivory-50 border border-ivory-300 shadow-[0_20px_50px_rgba(42,4,9,0.09)] p-7 sm:p-10">
            {savedRsvp ? (
              <div className="text-center py-6" data-testid="rsvp-confirmation">
                <div className="w-12 h-12 mx-auto rounded-full bg-burgundy-900 text-gold-200 flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="mt-5 font-display text-3xl text-burgundy-900">
                  Thank You, {savedRsvp.guestName}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-ink-700 leading-relaxed max-w-md mx-auto">
                  {savedRsvp.attendance === 'attending'
                    ? `We look forward to celebrating with you (${savedRsvp.guestCount} ${
                        savedRsvp.guestCount === 1 ? 'guest' : 'guests'
                      }).`
                    : 'We will miss celebrating together and appreciate you letting us know.'}
                </p>
                {savedRsvp.message && (
                  <p className="mt-4 italic text-sm text-ink-500">
                    “{savedRsvp.message}”
                  </p>
                )}
                <p className="mt-6 text-xs text-ink-500 border-t border-ivory-200 pt-4">
                  Saved on this device only. Connect a backend service before sharing publicly to collect guest responses centrally.
                </p>
                <button
                  type="button"
                  onClick={handleEdit}
                  className="mt-6 inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 border border-burgundy-800/35 text-burgundy-900 text-xs tracking-[0.14em] uppercase hover:bg-burgundy-900 hover:text-ivory-50 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Update Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs tracking-[0.16em] uppercase text-ink-700 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="rsvp-name"
                    name="guestName"
                    type="text"
                    value={form.guestName}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, guestName: e.target.value }));
                      if (errors.guestName) setErrors((prev) => ({ ...prev, guestName: undefined }));
                    }}
                    placeholder="Enter your full name"
                    className="w-full min-h-[46px] px-4 py-2.5 bg-ivory-100 border border-ivory-300 text-ink-900 text-sm focus:outline-none focus:border-burgundy-800 transition-colors"
                  />
                  {errors.guestName && (
                    <p role="alert" className="mt-1.5 text-xs text-burgundy-700 font-medium">
                      {errors.guestName}
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-xs tracking-[0.16em] uppercase text-ink-700 mb-2">
                    Attendance
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setForm((prev) => ({ ...prev, attendance: 'attending' }));
                        if (errors.attendance) setErrors((prev) => ({ ...prev, attendance: undefined }));
                      }}
                      className={`min-h-[46px] px-4 py-2.5 text-sm border transition-colors cursor-pointer ${
                        form.attendance === 'attending'
                          ? 'bg-burgundy-900 text-ivory-50 border-burgundy-900'
                          : 'bg-ivory-100 text-ink-900 border-ivory-300 hover:border-burgundy-700'
                      }`}
                    >
                      Joyfully Attending
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setForm((prev) => ({ ...prev, attendance: 'declining' }));
                        if (errors.attendance) setErrors((prev) => ({ ...prev, attendance: undefined }));
                      }}
                      className={`min-h-[46px] px-4 py-2.5 text-sm border transition-colors cursor-pointer ${
                        form.attendance === 'declining'
                          ? 'bg-burgundy-900 text-ivory-50 border-burgundy-900'
                          : 'bg-ivory-100 text-ink-900 border-ivory-300 hover:border-burgundy-700'
                      }`}
                    >
                      Regretfully Declining
                    </button>
                  </div>
                  {errors.attendance && (
                    <p role="alert" className="mt-1.5 text-xs text-burgundy-700 font-medium">
                      {errors.attendance}
                    </p>
                  )}
                </div>

                {form.attendance === 'attending' && (
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block text-xs tracking-[0.16em] uppercase text-ink-700 mb-2"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="rsvp-guests"
                      name="guestCount"
                      value={form.guestCount}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          guestCount: Number(e.target.value),
                        }))
                      }
                      className="w-full min-h-[46px] px-4 py-2.5 bg-ivory-100 border border-ivory-300 text-ink-900 text-sm focus:outline-none focus:border-burgundy-800 transition-colors"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                    {errors.guestCount && (
                      <p role="alert" className="mt-1.5 text-xs text-burgundy-700 font-medium">
                        {errors.guestCount}
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="rsvp-contact"
                    className="block text-xs tracking-[0.16em] uppercase text-ink-700 mb-2"
                  >
                    Email or Phone (Optional)
                  </label>
                  <input
                    id="rsvp-contact"
                    name="emailOrPhone"
                    type="text"
                    value={form.emailOrPhone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, emailOrPhone: e.target.value }));
                      if (errors.emailOrPhone) setErrors((prev) => ({ ...prev, emailOrPhone: undefined }));
                    }}
                    placeholder="you@example.com or phone number"
                    className="w-full min-h-[46px] px-4 py-2.5 bg-ivory-100 border border-ivory-300 text-ink-900 text-sm focus:outline-none focus:border-burgundy-800 transition-colors"
                  />
                  {errors.emailOrPhone && (
                    <p role="alert" className="mt-1.5 text-xs text-burgundy-700 font-medium">
                      {errors.emailOrPhone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block text-xs tracking-[0.16em] uppercase text-ink-700 mb-2"
                  >
                    Personal Note (Optional)
                  </label>
                  <textarea
                    id="rsvp-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share dietary preferences or a warm note for the couple"
                    className="w-full px-4 py-3 bg-ivory-100 border border-ivory-300 text-ink-900 text-sm focus:outline-none focus:border-burgundy-800 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[50px] px-8 py-3 rounded-[2px] bg-burgundy-900 text-ivory-50 text-xs tracking-[0.2em] uppercase hover:bg-burgundy-800 transition-colors cursor-pointer"
                >
                  Submit RSVP
                </button>

                <p className="text-center text-xs text-ink-500">
                  Preview mode: RSVP entries are stored locally in your browser rather than sent to a remote server.
                </p>
              </form>
            )}
          </div>
        </ScrollExperience>
      </div>
    </section>
  );
}
