/**
 * src/lib/tax-calculator.ts
 *
 * Australian ATO Resident Individual Income Tax Calculator
 * Applies Stage 3 resident tax rates (FY 2024–25, FY 2025–26, and FY 2026–27),
 * Low Income Tax Offset (LITO), Medicare Levy (with single low-income shade-in),
 * and the marginal HECS/HELP repayment schedule (FY 2025–26+).
 */

export type TaxFinancialYear = '2025-26' | '2026-27';

export interface TaxCalculatorInputs {
  financialYear: TaxFinancialYear;
  employmentIncome: number;
  taxWithheld: number;
  otherIncome?: number;
  estimatedDeductions?: number;
  reportableSuper?: number;
  reportableFringeBenefits?: number;
  hecsDebt?: number;
}

export interface TaxCalculationResult {
  taxableIncome: number;
  repaymentIncome: number;
  incomeTax: number;
  lowIncomeOffset: number;
  medicareLevy: number;
  hecsRepayment: number;
  totalTaxPayable: number;
  taxWithheld: number;
  /** Positive = estimated refund; Negative = estimated amount payable */
  estimatedRefund: number;
  marginalRate: number;
  effectiveRate: number;
}

function clampNonNegative(value: number | undefined): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    return 0;
  }
  return value;
}

/**
 * ATO Resident Individual Tax Brackets (FY 2024–25, FY 2025–26, FY 2026–27)
 *  - $0 – $18,200: Nil
 *  - $18,201 – $45,000: 16c for each $1 over $18,200
 *  - $45,001 – $135,000: $4,288 + 30c for each $1 over $45,000
 *  - $135,001 – $190,000: $31,288 + 37c for each $1 over $135,000
 *  - $190,001 and over: $51,638 + 45c for each $1 over $190,000
 */
export function calculateIncomeTax(taxableIncome: number): { tax: number; marginalRate: number } {
  if (taxableIncome <= 18_200) {
    return { tax: 0, marginalRate: 0 };
  }
  if (taxableIncome <= 45_000) {
    return { tax: 0.16 * (taxableIncome - 18_200), marginalRate: 0.16 };
  }
  if (taxableIncome <= 135_000) {
    return { tax: 4_288 + 0.3 * (taxableIncome - 45_000), marginalRate: 0.3 };
  }
  if (taxableIncome <= 190_000) {
    return { tax: 31_288 + 0.37 * (taxableIncome - 135_000), marginalRate: 0.37 };
  }
  return { tax: 51_638 + 0.45 * (taxableIncome - 190_000), marginalRate: 0.45 };
}

/**
 * Low Income Tax Offset (LITO) — FY 2024–25 through FY 2026–27
 *  - <= $37,500: $700
 *  - $37,501 – $45,000: $700 minus 5c per $1 over $37,500
 *  - $45,001 – $66,667: $325 minus 1.5c per $1 over $45,000
 *  - > $66,667: $0
 */
export function calculateLowIncomeOffset(taxableIncome: number): number {
  if (taxableIncome <= 0) return 0;
  if (taxableIncome <= 37_500) return 700;
  if (taxableIncome <= 45_000) return Math.max(0, 700 - 0.05 * (taxableIncome - 37_500));
  if (taxableIncome <= 66_667) return Math.max(0, 325 - 0.015 * (taxableIncome - 45_000));
  return 0;
}

/**
 * Medicare Levy (2% standard rate for Australian residents, with single low-income shade-in)
 *  - <= $28,011: $0
 *  - $28,012 – $35,014: 10c for each $1 over $28,011
 *  - > $35,014: 2% of taxable income
 */
export function calculateMedicareLevy(taxableIncome: number): number {
  if (taxableIncome <= 28_011) return 0;
  if (taxableIncome <= 35_014) return 0.1 * (taxableIncome - 28_011);
  return 0.02 * taxableIncome;
}

/**
 * Marginal HECS/HELP Compulsory Repayment (effective FY 2025–26+)
 *  - <= $67,000: Nil
 *  - $67,001 – $125,000: 15c for each $1 over $67,000
 *  - $125,001 – $179,285: $8,700 + 17c for each $1 over $125,000
 *  - > $179,285: 10% of total repayment income
 * Capped at the user's remaining HECS/HELP debt balance.
 */
export function calculateHecsRepayment(repaymentIncome: number, hecsDebt: number): number {
  if (hecsDebt <= 0 || repaymentIncome <= 67_000) return 0;
  let repayment = 0;
  if (repaymentIncome <= 125_000) {
    repayment = 0.15 * (repaymentIncome - 67_000);
  } else if (repaymentIncome <= 179_285) {
    repayment = 8_700 + 0.17 * (repaymentIncome - 125_000);
  } else {
    repayment = 0.1 * repaymentIncome;
  }
  return Math.min(repayment, hecsDebt);
}

export function calculateAustralianTax(inputs: TaxCalculatorInputs): TaxCalculationResult {
  const employmentIncome = clampNonNegative(inputs.employmentIncome);
  const taxWithheld = clampNonNegative(inputs.taxWithheld);
  const otherIncome = clampNonNegative(inputs.otherIncome);
  const estimatedDeductions = clampNonNegative(inputs.estimatedDeductions);
  const reportableSuper = clampNonNegative(inputs.reportableSuper);
  const reportableFringeBenefits = clampNonNegative(inputs.reportableFringeBenefits);
  const hecsDebt = clampNonNegative(inputs.hecsDebt);

  const taxableIncome = Math.max(0, Math.round(employmentIncome + otherIncome - estimatedDeductions));
  const repaymentIncome = taxableIncome + reportableFringeBenefits + reportableSuper;

  const { tax: incomeTax, marginalRate } = calculateIncomeTax(taxableIncome);
  const lowIncomeOffset = Math.min(incomeTax, calculateLowIncomeOffset(taxableIncome));
  const medicareLevy = calculateMedicareLevy(taxableIncome);
  const hecsRepayment = calculateHecsRepayment(repaymentIncome, hecsDebt);

  const totalTaxPayable = Math.max(0, incomeTax - lowIncomeOffset + medicareLevy + hecsRepayment);
  const estimatedRefund = taxWithheld - totalTaxPayable;
  const effectiveRate = taxableIncome > 0 ? totalTaxPayable / taxableIncome : 0;

  return {
    taxableIncome,
    repaymentIncome,
    incomeTax: Math.round(incomeTax),
    lowIncomeOffset: Math.round(lowIncomeOffset),
    medicareLevy: Math.round(medicareLevy),
    hecsRepayment: Math.round(hecsRepayment),
    totalTaxPayable: Math.round(totalTaxPayable),
    taxWithheld: Math.round(taxWithheld),
    estimatedRefund: Math.round(estimatedRefund),
    marginalRate,
    effectiveRate,
  };
}
