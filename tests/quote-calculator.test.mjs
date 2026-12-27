import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateQuoteBreakdown } from '../src/services/quoteCalculator.ts';

const quoteInput = {
  stayContext: 'away-travel',
  serviceAreaTier: 'core',
  baseTier: 'daily-drop-in',
  checkInDate: '2026-12-19',
  checkOutDate: '2026-12-22',
  petCount: 1,
  petSpeciesSummary: 'Dog',
  airportTrips: 0,
  includeWelcomeReset: false,
  includePreArrivalMaintenance: false,
  errandHours: 0,
  errandMiles: 0,
  selectedDayTrips: [],
  requestedSpecialistServices: [],
  consultationPreference: 'online-video',
  maintenanceNotes: '',
};

test('calculates GBP quotes using UTC calendar days and flags extended travel for review', () => {
  const coreQuote = calculateQuoteBreakdown(quoteInput);
  assert.equal(coreQuote.standardDays, 1);
  assert.equal(coreQuote.peakFestiveDays, 2);
  assert.equal(coreQuote.estimatedTotal, 70.07);
  assert.equal(coreQuote.indicativeDepositAmount, 35.04);
  assert.equal(coreQuote.requiresManualTravelReview, false);

  const extendedQuote = calculateQuoteBreakdown({
    ...quoteInput,
    serviceAreaTier: 'extended-radius',
  });
  assert.equal(extendedQuote.estimatedTotal, coreQuote.estimatedTotal);
  assert.equal(extendedQuote.requiresManualTravelReview, true);
});
