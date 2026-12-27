export const PRICING_RATES = {
  vipDailyRateGbp: 41.58,
  dailyDropInRateGbp: 20.02,
  peakFestiveSurchargeRate: 0.25,
  airportTransferTripGbp: 19.8,
  dayTripPerTripGbp: 36.96,
  conciergeDrivingHourlyGbp: 7.7,
  conciergeDrivingPerMileGbp: 0.25,
  welcomeHomeResetFlatGbp: 18.48,
  preArrivalMaintenanceFlatGbp: 26.18,
  depositPercentage: 0.5,
} as const;

export function formatGbpRate(amount: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
