import React from 'react';
import Link from 'next/link';
import TaxCalculator from '@/components/TaxCalculator';
import FAQ from '@/components/FAQ';

export const metadata = {
  title: 'Australian Tax Calculator FY 2025–26 & 2026–27 | V-Force Tax',
  description:
    'Estimate your Australian income tax refund or tax payable with V-Force Tax. Includes Stage 3 ATO resident tax brackets, Medicare levy, LITO, and marginal HECS/HELP repayments.',
};

const TAX_BRACKETS = [
  { range: '$0 – $18,200', rate: 'Nil' },
  { range: '$18,201 – $45,000', rate: '16c for each $1 over $18,200' },
  { range: '$45,001 – $135,000', rate: '$4,288 plus 30c for each $1 over $45,000' },
  { range: '$135,001 – $190,000', rate: '$31,288 plus 37c for each $1 over $135,000' },
  { range: '$190,001 and over', rate: '$51,638 plus 45c for each $1 over $190,000' },
];

export default function TaxCalculatorPage() {
  return (
    <div className="bg-vforce-primary min-h-screen">
      {/* HERO */}
      <section className="pt-16 md:pt-24 pb-12 md:pb-16 bg-vforce-secondary border-b border-vforce-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="inline-flex items-center text-vforce-emerald font-black tracking-[0.35em] uppercase text-[10px] mb-6">
            <span className="w-8 h-[1px] bg-vforce-emerald mr-4" /> Free Australian Tax Tool
          </div>
          <h1 className="text-5xl lg:text-7xl font-black text-vforce-navy italic tracking-tighter uppercase leading-[0.9] font-heading mb-6">
            Tax <span className="text-vforce-emerald">Calculator.</span>
          </h1>
          <p className="text-lg md:text-xl text-vforce-charcoal font-medium max-w-2xl leading-relaxed">
            Estimate your Australian tax refund or tax payable in seconds using current ATO
            resident tax brackets, Medicare levy, and marginal HECS/HELP repayment rates.
          </p>
        </div>
      </section>

      {/* CALCULATOR SECTION */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <TaxCalculator />
        </div>
      </section>

      {/* ATO RESIDENT TAX BRACKETS TABLE */}
      <section className="py-20 bg-vforce-secondary border-y border-vforce-border">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <h2 className="text-3xl font-black text-vforce-navy italic uppercase tracking-tighter mb-4 font-heading">
            Australian Resident Tax Rates (FY 2025–26 &amp; 2026–27)
          </h2>
          <p className="text-vforce-charcoal font-medium mb-8">
            The table below shows the current ATO individual resident income tax rates (excluding
            the 2% Medicare levy).
          </p>
          <div className="bg-white border border-vforce-border rounded-3xl overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-vforce-navy text-white">
                  <th className="py-4 px-6 text-xs font-black uppercase tracking-widest font-heading">
                    Taxable Income
                  </th>
                  <th className="py-4 px-6 text-xs font-black uppercase tracking-widest font-heading">
                    Tax on This Income
                  </th>
                </tr>
              </thead>
              <tbody>
                {TAX_BRACKETS.map((row) => (
                  <tr
                    key={row.range}
                    className="border-t border-vforce-border hover:bg-vforce-secondary/60 transition-colors"
                  >
                    <td className="py-4 px-6 font-bold text-vforce-navy text-sm">{row.range}</td>
                    <td className="py-4 px-6 text-vforce-charcoal font-medium text-sm">
                      {row.rate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-white border border-vforce-border rounded-2xl p-6">
            <div>
              <p className="font-black text-vforce-navy uppercase italic font-heading">
                Want to legally reduce your taxable income?
              </p>
              <p className="text-sm text-vforce-charcoal font-medium">
                Book a session with our Townsville CPAs to review your deductions before 30 June.
              </p>
            </div>
            <Link
              href="/booking"
              className="bg-vforce-navy-blue text-white px-7 py-3.5 rounded-xl font-black text-xs tracking-widest uppercase hover:bg-vforce-navy transition-colors font-heading"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>

      <FAQ />
    </div>
  );
}
