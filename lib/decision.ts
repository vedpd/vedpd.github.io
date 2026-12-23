/**
 * Synthetic lending example behind the cutoff curve.
 *
 * Out of 100 applicants, 80 would repay and 20 would default. Scores are
 * normally distributed in each group. A repaid loan earns 1 unit and a default
 * loses `cost` units. Applicants scoring at or above the cutoff are approved.
 */
export const MIN = 10;
export const MAX = 90;

function normalCdf(z: number) {
  // Abramowitz and Stegun 7.1.26, accurate to about 1e-7.
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const poly =
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  const erf = 1 - poly * Math.exp(-x * x);
  return z < 0 ? (1 - erf) / 2 : (1 + erf) / 2;
}

const shareAbove = (cutoff: number, mean: number, sd: number) => 1 - normalCdf((cutoff - mean) / sd);

export function outcome(cutoff: number, cost: number) {
  const repaid = 80 * shareAbove(cutoff, 64, 15);
  const defaulted = 20 * shareAbove(cutoff, 40, 13);
  const approved = repaid + defaulted;
  return { approved, defaultRate: defaulted / approved, profit: repaid - cost * defaulted };
}

export function curve(cost: number) {
  const points = Array.from({ length: MAX - MIN + 1 }, (_, i) => ({
    cutoff: MIN + i,
    profit: outcome(MIN + i, cost).profit,
  }));
  const best = points.reduce((a, b) => (b.profit > a.profit ? b : a));
  return { points, best };
}
