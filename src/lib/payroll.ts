// Simplified paycheck estimate for a California employee with a 2020-or-later W-4, filing single,
// no adjustments. It's a teaching tool, not tax advice: real withholding follows IRS Pub 15-T and
// the employer's payroll system.

export const RATES = {
  socialSecurity: 0.062,
  medicare: 0.0145,
  caSdi: 0.013, // California State Disability Insurance, 2026 rate
  standardDeduction: 16100, // 2026, single
  bracket10Top: 12400, // 2026, single: 10% bracket ends here (taxable income)
};

export interface Paycheck {
  gross: number;
  socialSecurity: number;
  medicare: number;
  caSdi: number;
  federal: number;
  net: number;
}

const round = (n: number) => Math.round(n * 100) / 100;

/** Estimate one paycheck. `periodsPerYear` is 26 for biweekly. */
export function estimatePaycheck(rate: number, hoursPerPeriod: number, periodsPerYear = 26, exempt = false): Paycheck {
  const gross = round(rate * hoursPerPeriod);
  const socialSecurity = round(gross * RATES.socialSecurity);
  const medicare = round(gross * RATES.medicare);
  const caSdi = round(gross * RATES.caSdi);
  let federal = 0;
  if (!exempt) {
    const taxable = Math.max(0, gross * periodsPerYear - RATES.standardDeduction);
    const annual = Math.min(taxable, RATES.bracket10Top) * 0.1 + Math.max(0, taxable - RATES.bracket10Top) * 0.12;
    federal = round(annual / periodsPerYear);
  }
  const net = round(gross - socialSecurity - medicare - caSdi - federal);
  return { gross, socialSecurity, medicare, caSdi, federal, net };
}

export const usd = (n: number, cents = false) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: cents ? 2 : 0, minimumFractionDigits: cents ? 2 : 0 });
