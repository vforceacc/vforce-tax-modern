'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  Calculator,
  ChevronDown,
  Info,
  RotateCcw,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  calculateAustralianTax,
  TaxCalculationResult,
  TaxFinancialYear,
} from '@/lib/tax-calculator';

interface CurrencyFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  required?: boolean;
  hint?: string;
  error?: string;
}

function formatWholeCurrencyInput(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function parseCurrencyInput(formatted: string): number {
  const cleaned = formatted.replace(/,/g, '').trim();
  if (!cleaned) return 0;
  const n = Number(cleaned);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function formatAud(amount: number): string {
  const abs = Math.abs(Math.round(amount));
  return `$${abs.toLocaleString('en-AU')}`;
}

function CurrencyField({
  id,
  label,
  value,
  onChange,
  placeholder = '0',
  required = false,
  hint,
  error,
}: CurrencyFieldProps) {
  const [showHint, setShowHint] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-2">
        <label
          htmlFor={id}
          className="text-[11px] font-black text-vforce-navy uppercase tracking-[0.16em] font-heading"
        >
          {label} {required && <span className="text-vforce-emerald">*</span>}
        </label>
        {hint && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              onMouseEnter={() => setShowHint(true)}
              onMouseLeave={() => setShowHint(false)}
              aria-label={`More info about ${label}`}
              className="text-vforce-charcoal hover:text-vforce-emerald transition-colors p-1"
            >
              <Info className="w-4 h-4" />
            </button>
            {showHint && (
              <div className="absolute right-0 bottom-full mb-2 w-64 p-3.5 rounded-xl bg-vforce-navy text-white text-xs font-medium leading-relaxed shadow-xl z-20">
                {hint}
              </div>
            )}
          </div>
        )}
      </div>
      <div className="relative">
        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-vforce-charcoal font-black text-sm pointer-events-none">
          $
        </span>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(formatWholeCurrencyInput(e.target.value))}
          placeholder={placeholder}
          required={required}
          className={`w-full bg-vforce-primary border rounded-2xl py-4 pl-10 pr-5 text-[15px] font-bold text-vforce-navy focus:ring-2 focus:ring-vforce-emerald focus:border-vforce-emerald transition-all outline-none ${
            error ? 'border-red-400' : 'border-vforce-border'
          }`}
        />
      </div>
      {error && <p className="text-xs text-red-600 font-semibold mt-1.5">{error}</p>}
    </div>
  );
}

export default function TaxCalculator() {
  const [financialYear, setFinancialYear] = useState<TaxFinancialYear>('2026-27');
  const [employmentIncome, setEmploymentIncome] = useState('');
  const [taxWithheld, setTaxWithheld] = useState('');
  const [otherIncome, setOtherIncome] = useState('');
  const [estimatedDeductions, setEstimatedDeductions] = useState('');
  const [reportableSuper, setReportableSuper] = useState('');
  const [reportableFringeBenefits, setReportableFringeBenefits] = useState('');
  const [hecsDebt, setHecsDebt] = useState('');

  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [errors, setErrors] = useState<{ employmentIncome?: string; taxWithheld?: string }>({});
  const [result, setResult] = useState<TaxCalculationResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { employmentIncome?: string; taxWithheld?: string } = {};

    if (!employmentIncome.trim()) {
      nextErrors.employmentIncome = 'Please enter your gross employment income.';
    }
    if (!taxWithheld.trim()) {
      nextErrors.taxWithheld = 'Please enter the total PAYG tax withheld (enter 0 if none).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const computed = calculateAustralianTax({
      financialYear,
      employmentIncome: parseCurrencyInput(employmentIncome),
      taxWithheld: parseCurrencyInput(taxWithheld),
      otherIncome: parseCurrencyInput(otherIncome),
      estimatedDeductions: parseCurrencyInput(estimatedDeductions),
      reportableSuper: parseCurrencyInput(reportableSuper),
      reportableFringeBenefits: parseCurrencyInput(reportableFringeBenefits),
      hecsDebt: parseCurrencyInput(hecsDebt),
    });

    setResult(computed);
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  const handleReset = () => {
    setEmploymentIncome('');
    setTaxWithheld('');
    setOtherIncome('');
    setEstimatedDeductions('');
    setReportableSuper('');
    setReportableFringeBenefits('');
    setHecsDebt('');
    setErrors({});
    setResult(null);
  };

  const isRefund = result ? result.estimatedRefund >= 0 : true;

  return (
    <div className="grid lg:grid-cols-12 gap-10 items-start">
      {/* LEFT: CALCULATOR FORM */}
      <form
        onSubmit={handleCalculate}
        noValidate
        className="lg:col-span-7 bg-vforce-secondary border border-vforce-border rounded-[2.5rem] p-8 md:p-12 shadow-sm space-y-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-vforce-border">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-vforce-navy italic uppercase tracking-tight font-heading">
              Your Income Details
            </h2>
            <p className="text-sm text-vforce-charcoal font-medium mt-1">
              Australian resident individual rates (Stage 3 brackets).
            </p>
          </div>
          <div className="inline-flex rounded-xl bg-white border border-vforce-border p-1">
            {(['2025-26', '2026-27'] as TaxFinancialYear[]).map((fy) => (
              <button
                key={fy}
                type="button"
                onClick={() => setFinancialYear(fy)}
                className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all font-heading ${
                  financialYear === fy
                    ? 'bg-vforce-navy-blue text-white shadow-sm'
                    : 'text-vforce-charcoal hover:text-vforce-navy'
                }`}
              >
                FY {fy}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <CurrencyField
            id="employmentIncome"
            label="Gross Employment Income"
            value={employmentIncome}
            onChange={(val) => {
              setEmploymentIncome(val);
              if (errors.employmentIncome) setErrors((p) => ({ ...p, employmentIncome: undefined }));
            }}
            placeholder="e.g. 95,000"
            required
            hint="Total salary and wages before tax as shown on your ATO income statement."
            error={errors.employmentIncome}
          />
          <CurrencyField
            id="taxWithheld"
            label="Total Tax Withheld (PAYG)"
            value={taxWithheld}
            onChange={(val) => {
              setTaxWithheld(val);
              if (errors.taxWithheld) setErrors((p) => ({ ...p, taxWithheld: undefined }));
            }}
            placeholder="e.g. 22,500"
            required
            hint="Total PAYG tax withheld by your employer(s) during the financial year."
            error={errors.taxWithheld}
          />
        </div>

        {/* ADVANCED OPTIONS ACCORDION */}
        <div className="border border-vforce-border rounded-2xl bg-white overflow-hidden">
          <button
            type="button"
            onClick={() => setAdvancedOpen((prev) => !prev)}
            aria-expanded={advancedOpen}
            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-vforce-secondary/60 transition-colors"
          >
            <div>
              <span className="text-xs font-black uppercase tracking-[0.18em] text-vforce-navy font-heading">
                Deductions, HECS/HELP &amp; Other Income
              </span>
              <span className="block text-xs text-vforce-charcoal font-medium mt-0.5">
                Optional — refine your estimate with work deductions or study debt.
              </span>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-vforce-emerald shrink-0 transition-transform duration-300 ${
                advancedOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {advancedOpen && (
            <div className="px-6 pb-6 pt-4 border-t border-vforce-border grid sm:grid-cols-2 gap-6">
              <CurrencyField
                id="estimatedDeductions"
                label="Estimated Tax Deductions"
                value={estimatedDeductions}
                onChange={setEstimatedDeductions}
                placeholder="e.g. 2,500"
                hint="Work-related expenses, home office, tools, self-education, or charitable donations."
              />
              <CurrencyField
                id="otherIncome"
                label="Other Taxable Income"
                value={otherIncome}
                onChange={setOtherIncome}
                placeholder="e.g. 1,200"
                hint="Bank interest, dividends, net rental income, or sole trader profit."
              />
              <CurrencyField
                id="hecsDebt"
                label="Remaining HECS / HELP Debt"
                value={hecsDebt}
                onChange={setHecsDebt}
                placeholder="e.g. 18,000"
                hint="Your current ATO study loan balance. Compulsory repayments apply above $67,000 repayment income."
              />
              <CurrencyField
                id="reportableSuper"
                label="Reportable Super Contributions"
                value={reportableSuper}
                onChange={setReportableSuper}
                placeholder="0"
                hint="Salary-sacrificed super contributions (included in HECS/HELP repayment income)."
              />
              <CurrencyField
                id="reportableFringeBenefits"
                label="Reportable Fringe Benefits"
                value={reportableFringeBenefits}
                onChange={setReportableFringeBenefits}
                placeholder="0"
                hint="Reportable fringe benefits shown on your income statement (included in HECS/HELP repayment income)."
              />
            </div>
          )}
        </div>

        {/* ACTIONS */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="submit"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 bg-vforce-navy-blue text-white px-10 py-5 rounded-2xl font-black text-xs tracking-[0.2em] uppercase hover:bg-vforce-navy transition-all shadow-lg font-heading"
          >
            <Calculator className="w-4 h-4" />
            <span>Calculate Estimate</span>
          </button>
          {result && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-6 py-5 rounded-2xl border border-vforce-border bg-white text-vforce-charcoal hover:text-vforce-navy text-xs font-black uppercase tracking-widest transition-colors font-heading"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </form>

      {/* RIGHT: RESULT SUMMARY CARD */}
      <div ref={resultRef} className="lg:col-span-5 lg:sticky lg:top-40">
        {result ? (
          <div className="bg-white border border-vforce-border rounded-[2.5rem] p-8 md:p-10 shadow-xl space-y-6">
            <div
              className={`rounded-2xl p-6 border ${
                isRefund
                  ? 'bg-vforce-emerald/10 border-vforce-emerald/25'
                  : 'bg-vforce-gold/10 border-vforce-gold/25'
              }`}
            >
              <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.22em] mb-2">
                {isRefund ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-vforce-emerald" />
                    <span className="text-vforce-emerald">Estimated Tax Refund</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-vforce-gold" />
                    <span className="text-vforce-gold">Estimated Tax Payable</span>
                  </>
                )}
              </div>
              <div className="text-5xl font-black text-vforce-navy tracking-tighter italic font-heading">
                {formatAud(result.estimatedRefund)}
              </div>
              <p className="text-xs text-vforce-charcoal font-medium mt-2">
                For FY {financialYear} • Marginal rate:{' '}
                <strong className="text-vforce-navy">
                  {Math.round(result.marginalRate * 100)}%
                </strong>{' '}
                • Effective rate:{' '}
                <strong className="text-vforce-navy">
                  {(result.effectiveRate * 100).toFixed(1)}%
                </strong>
              </p>
            </div>

            {/* BREAKDOWN */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-vforce-border">
                <span className="text-vforce-charcoal font-medium">Taxable Income</span>
                <span className="font-bold text-vforce-navy">
                  {formatAud(result.taxableIncome)}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-vforce-border">
                <span className="text-vforce-charcoal font-medium">Base Income Tax</span>
                <span className="font-bold text-vforce-navy">{formatAud(result.incomeTax)}</span>
              </div>
              {result.lowIncomeOffset > 0 && (
                <div className="flex justify-between py-2 border-b border-vforce-border">
                  <span className="text-vforce-charcoal font-medium">
                    Low Income Tax Offset (LITO)
                  </span>
                  <span className="font-bold text-vforce-emerald">
                    −{formatAud(result.lowIncomeOffset)}
                  </span>
                </div>
              )}
              <div className="flex justify-between py-2 border-b border-vforce-border">
                <span className="text-vforce-charcoal font-medium">Medicare Levy (2%)</span>
                <span className="font-bold text-vforce-navy">{formatAud(result.medicareLevy)}</span>
              </div>
              {result.hecsRepayment > 0 && (
                <div className="flex justify-between py-2 border-b border-vforce-border">
                  <span className="text-vforce-charcoal font-medium">
                    HECS / HELP Compulsory Repayment
                  </span>
                  <span className="font-bold text-vforce-navy">
                    {formatAud(result.hecsRepayment)}
                  </span>
                </div>
              )}
              <div className="flex justify-between py-2 border-b border-vforce-border">
                <span className="text-vforce-navy font-bold">Total Estimated Tax</span>
                <span className="font-black text-vforce-navy">
                  {formatAud(result.totalTaxPayable)}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-vforce-charcoal font-medium">Less PAYG Tax Withheld</span>
                <span className="font-bold text-vforce-navy">{formatAud(result.taxWithheld)}</span>
              </div>
            </div>

            <Link
              href="/booking"
              className="w-full inline-flex items-center justify-center gap-2 bg-vforce-navy-blue text-white py-4 px-6 rounded-2xl font-black text-xs tracking-widest uppercase hover:bg-vforce-navy transition-all shadow-md font-heading"
            >
              <span>Maximise Your Return With a CPA</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <p className="text-[11px] text-vforce-charcoal leading-relaxed">
              <strong>V-Force Tax Estimate Disclaimer:</strong> This calculator provides a general
              estimate for Australian residents for tax purposes only and does not constitute formal
              tax advice. It excludes the Medicare Levy Surcharge, private health insurance rebate,
              and individual offsets. Book a consultation with our Townsville CPAs for an accurate
              assessment.
            </p>
          </div>
        ) : (
          <div className="bg-white border border-vforce-border rounded-[2.5rem] p-8 md:p-10 shadow-sm space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-vforce-emerald/10 border border-vforce-emerald/20 flex items-center justify-center">
              <Calculator className="w-7 h-7 text-vforce-emerald" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-vforce-navy italic uppercase tracking-tight font-heading mb-3">
                Instant ATO Breakdown
              </h3>
              <p className="text-sm text-vforce-charcoal font-medium leading-relaxed">
                Enter your gross employment income and PAYG tax withheld to see your estimated
                refund or tax payable, including Stage 3 brackets, Low Income Tax Offset, Medicare
                levy, and marginal HECS/HELP repayments.
              </p>
            </div>
            <div className="pt-4 border-t border-vforce-border space-y-2.5 text-xs font-bold text-vforce-navy uppercase tracking-wider">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-vforce-emerald shrink-0" />
                <span>Updated for FY 2025–26 &amp; FY 2026–27</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-vforce-emerald shrink-0" />
                <span>Includes Marginal HECS/HELP Thresholds</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-vforce-emerald shrink-0" />
                <span>100% Private — Calculated in Your Browser</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
