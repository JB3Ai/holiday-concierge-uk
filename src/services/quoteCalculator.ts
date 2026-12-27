import { PRICING_RATES } from '../data/pricing';
import { QuoteBreakdown, QuoteInput } from '../types/concierge';

export function isPeakFestiveNight(date: Date): boolean {
  const month = date.getUTCMonth();
  const day = date.getUTCDate();
  return (month === 11 && day >= 20) || (month === 0 && day <= 2);
}

export function calculateQuoteBreakdown(input: QuoteInput): QuoteBreakdown {
  const start = new Date(`${input.checkInDate}T00:00:00Z`);
  const end = new Date(`${input.checkOutDate}T00:00:00Z`);

  let standardDays = 0;
  let peakFestiveDays = 0;

  if (!Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime()) && end > start) {
    const cursor = new Date(start);
    let safety = 0;
    while (cursor < end && safety < 180) {
      if (isPeakFestiveNight(cursor)) {
        peakFestiveDays += 1;
      } else {
        standardDays += 1;
      }
      cursor.setUTCDate(cursor.getUTCDate() + 1);
      safety += 1;
    }
  }

  const totalDays = standardDays + peakFestiveDays;
  const dailyRateGbp =
    input.baseTier === 'vip-24-7'
      ? PRICING_RATES.vipDailyRateGbp
      : PRICING_RATES.dailyDropInRateGbp;
  const baseTierLabel =
    input.baseTier === 'vip-24-7'
      ? 'Specialist Live-In Residence Care'
      : 'Specialist Daily Home & Pet Check-In';

  const baseCareSubtotal = totalDays * dailyRateGbp;
  const peakSurchargeSubtotal =
    peakFestiveDays * dailyRateGbp * PRICING_RATES.peakFestiveSurchargeRate;
  const airportTransferSubtotal =
    Math.max(0, input.airportTrips) * PRICING_RATES.airportTransferTripGbp;
  const dayTripSubtotal = input.selectedDayTrips.length * PRICING_RATES.dayTripPerTripGbp;
  const welcomeResetSubtotal = input.includeWelcomeReset
    ? PRICING_RATES.welcomeHomeResetFlatGbp
    : 0;
  const preArrivalMaintenanceSubtotal = input.includePreArrivalMaintenance
    ? PRICING_RATES.preArrivalMaintenanceFlatGbp
    : 0;
  const conciergeDrivingSubtotal =
    Math.max(0, input.errandHours) * PRICING_RATES.conciergeDrivingHourlyGbp +
    Math.max(0, input.errandMiles) * PRICING_RATES.conciergeDrivingPerMileGbp;

  const subtotalBeforePeak =
    baseCareSubtotal +
    airportTransferSubtotal +
    dayTripSubtotal +
    welcomeResetSubtotal +
    preArrivalMaintenanceSubtotal +
    conciergeDrivingSubtotal;
  // Split the estimated total in cents so both payments add up exactly.
  const totalCents = Math.round((subtotalBeforePeak + peakSurchargeSubtotal) * 100);
  const depositCents = Math.round(totalCents * PRICING_RATES.depositPercentage);
  const estimatedTotal = totalCents / 100;
  const indicativeDepositAmount = depositCents / 100;
  const balanceOnCompletion = (totalCents - depositCents) / 100;

  return {
    baseTier: input.baseTier,
    baseTierLabel,
    dailyRateGbp,
    totalDays,
    standardDays,
    peakFestiveDays,
    baseCareSubtotal,
    peakSurchargeSubtotal,
    airportTransferSubtotal,
    dayTripSubtotal,
    welcomeResetSubtotal,
    preArrivalMaintenanceSubtotal,
    conciergeDrivingSubtotal,
    subtotalBeforePeak,
    estimatedTotal,
    indicativeDepositAmount,
    balanceOnCompletion,
    hasFestiveDates: peakFestiveDays > 0,
    hasCustomQuotedItems: input.requestedSpecialistServices.length > 0,
    requiresManualTravelReview: input.serviceAreaTier === 'extended-radius',
  };
}
