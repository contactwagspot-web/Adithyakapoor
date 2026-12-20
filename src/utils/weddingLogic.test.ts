import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getOpeningProgress,
  getScrollFrameIndex,
  getCountdownParts,
  padTwo,
  validateRsvpForm,
  getScratchRevealPercent,
  shouldCompleteScratch,
} from './weddingLogic';

test('getOpeningProgress clamps cleanly between 0 and 1', () => {
  assert.equal(getOpeningProgress(120, 3000, 1000), 0);
  assert.equal(getOpeningProgress(0, 3000, 1000), 0);
  assert.equal(getOpeningProgress(-1000, 3000, 1000), 0.5);
  assert.equal(getOpeningProgress(-2000, 3000, 1000), 1);
  assert.equal(getOpeningProgress(-2800, 3000, 1000), 1);
});

test('getScrollFrameIndex maps progress and prevents replay when locked after completion', () => {
  assert.equal(getScrollFrameIndex(0, 90, true, false), 1);
  assert.equal(getScrollFrameIndex(0.5, 90, true, false), 46);
  assert.equal(getScrollFrameIndex(1, 90, true, false), 90);
  // Once completed and locked, scrolling back up stays on final frame
  assert.equal(getScrollFrameIndex(0.15, 90, true, true), 90);
  // When unlocked, scrolling scrubs normally
  assert.equal(getScrollFrameIndex(0.25, 90, false, true), 23);
});

test('getCountdownParts calculates exact days, hours, minutes, seconds and handles past dates', () => {
  const target = '2027-02-14T18:00:00Z';
  const twoDaysLaterOffset = Date.parse(target) - (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000;
  const parts = getCountdownParts(target, twoDaysLaterOffset);
  assert.deepEqual(parts, {
    days: 2,
    hours: 3,
    minutes: 4,
    seconds: 5,
    isPast: false,
  });

  assert.deepEqual(getCountdownParts(target, Date.parse(target) + 5000), {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: true,
  });

  assert.equal(padTwo(5), '05');
  assert.equal(padTwo(12), '12');
});

test('validateRsvpForm enforces required name, attendance, guest count bounds, and contact format', () => {
  const emptyRes = validateRsvpForm({
    guestName: '  ',
    attendance: '',
    guestCount: 1,
    emailOrPhone: '',
    message: '',
  });
  assert.equal(emptyRes.valid, false);
  assert.ok(emptyRes.errors.guestName);
  assert.ok(emptyRes.errors.attendance);

  const badContact = validateRsvpForm({
    guestName: 'Meera Patel',
    attendance: 'attending',
    guestCount: 2,
    emailOrPhone: 'not-valid',
    message: 'Excited!',
  });
  assert.equal(badContact.valid, false);
  assert.ok(badContact.errors.emailOrPhone);

  const validRes = validateRsvpForm({
    guestName: 'Meera Patel',
    attendance: 'attending',
    guestCount: 3,
    emailOrPhone: 'meera@example.com',
    message: 'See you there!',
  });
  assert.equal(validRes.valid, true);
  assert.deepEqual(validRes.errors, {});
});

test('getScratchRevealPercent and shouldCompleteScratch measure cleared alpha accurately', () => {
  // 4 pixels: 2 transparent (alpha=0), 2 opaque (alpha=255)
  const buffer = new Uint8ClampedArray([
    100, 10, 20, 0,
    100, 10, 20, 0,
    100, 10, 20, 255,
    100, 10, 20, 255,
  ]);
  const pct = getScratchRevealPercent(buffer, 1);
  assert.equal(pct, 50);
  assert.equal(shouldCompleteScratch(pct, 42), true);
  assert.equal(shouldCompleteScratch(30, 42), false);
});
