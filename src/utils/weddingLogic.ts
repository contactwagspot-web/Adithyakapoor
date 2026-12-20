export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export interface RsvpInput {
  guestName: string;
  attendance: 'attending' | 'declining' | '';
  guestCount: number;
  emailOrPhone: string;
  message: string;
}

export interface RsvpValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof RsvpInput, string>>;
}

/**
 * Computes normalized vertical scroll progress (0..1) through a tall pinned runway.
 */
export function getOpeningProgress(
  containerTop: number,
  containerHeight: number,
  viewportHeight: number
): number {
  const scrollableDistance = Math.max(1, containerHeight - viewportHeight);
  const traveled = -containerTop;
  if (traveled <= 0) return 0;
  if (traveled >= scrollableDistance) return 1;
  return traveled / scrollableDistance;
}

/**
 * Maps normalized progress (0..1) to a 1-based frame index.
 * When `lockCompleted` is true and the intro has already finished once,
 * returns the final frame index so scrolling back up never replays the intro unexpectedly.
 */
export function getScrollFrameIndex(
  progress: number,
  totalFrames: number,
  lockCompleted: boolean,
  hasCompletedOnce: boolean
): number {
  const safeTotal = Math.max(1, Math.floor(totalFrames));
  if (lockCompleted && hasCompletedOnce) {
    return safeTotal;
  }
  const clamped = Math.max(0, Math.min(1, progress));
  // Ease slightly toward the end so the revealed invitation settles gently.
  return Math.max(1, Math.min(safeTotal, Math.round(clamped * (safeTotal - 1)) + 1));
}

/**
 * Computes calendar countdown components from a target ISO timestamp and current ms.
 */
export function getCountdownParts(targetIso: string, nowMs: number): CountdownParts {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isPast: false };
}

/**
 * Formats a numeric countdown value to at least 2 digits for tabular display.
 */
export function padTwo(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

/**
 * Validates RSVP submission strictly without silently substituting empty fields.
 */
export function validateRsvpForm(input: RsvpInput): RsvpValidationResult {
  const errors: Partial<Record<keyof RsvpInput, string>> = {};
  const trimmedName = input.guestName.trim();
  const trimmedContact = input.emailOrPhone.trim();

  if (!trimmedName) {
    errors.guestName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.guestName = 'Name must be at least 2 characters.';
  }

  if (input.attendance !== 'attending' && input.attendance !== 'declining') {
    errors.attendance = 'Please select whether you will be attending.';
  }

  if (input.attendance === 'attending') {
    if (!Number.isFinite(input.guestCount) || input.guestCount < 1 || input.guestCount > 10) {
      errors.guestCount = 'Guest count must be between 1 and 10.';
    }
  }

  if (trimmedContact.length > 0) {
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const looksLikePhone = /^\+?[\d\s\-()]{7,20}$/.test(trimmedContact);
    if (!looksLikeEmail && !looksLikePhone) {
      errors.emailOrPhone = 'Enter a valid email address or phone number.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Computes the percentage (0..100) of transparent pixels on a scratch canvas ImageData buffer.
 */
export function getScratchRevealPercent(rgbaData: Uint8ClampedArray, sampleStride = 16): number {
  const step = Math.max(1, Math.floor(sampleStride)) * 4;
  let totalSamples = 0;
  let clearedSamples = 0;
  for (let i = 3; i < rgbaData.length; i += step) {
    totalSamples += 1;
    if (rgbaData[i] < 128) {
      clearedSamples += 1;
    }
  }
  if (totalSamples === 0) return 0;
  return Math.round((clearedSamples / totalSamples) * 100);
}

/**
 * Returns true once scratched surface reaches the smooth auto-completion threshold.
 */
export function shouldCompleteScratch(percent: number, threshold = 42): boolean {
  return percent >= threshold;
}

/**
 * Formats an ISO timestamp for display on guest wishes.
 */
export function formatWishDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
