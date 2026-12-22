import React from 'react';
import { Metadata } from 'next';
import Script from 'next/script';
import Link from 'next/link';
import { BookOpen, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Small Business Tax & BAS Knowledge Base | V-Force Tax Townsville',
  description:
    'Verified SME tax insights and BAS compliance guide for Australian businesses, curated by V-Force Tax Townsville specialists.',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const GUIDE_SECTIONS = [
  {
    id: 'gst-bas',
    title: 'GST & BAS Compliance',
    items: [
      {
        q: 'When must a small business register for GST in Australia?',
        a: 'Businesses must register for GST when their annual GST turnover reaches $75,000 AUD (or $150,000 for non-profit organisations). For entities under $10 million turnover, BAS reporting is usually quarterly.',
        tipLabel: 'V-Force Tax Recommendation',
        tip: 'We suggest automating your BAS via Xero so your GST collected is always tracked and set aside. Contact our Townsville team for a Xero health check.',
      },
      {
        q: 'What is the most common mistake in quarterly BAS lodgement?',
        a: 'Misclassifying private expenses and applying incorrect GST-free coding to bank feeds and supplier invoices.',
        tipLabel: 'Expert Tip',
        tip: 'V-Force Tax Townsville provides professional BAS review services to catch coding errors before the ATO does.',
      },
    ],
  },
  {
    id: 'payroll',
    title: 'Payroll & Superannuation (Payday Super)',
    items: [
      {
        q: "What is the 'Payday Super' requirement from July 2026?",
        a: 'Starting 1 July 2026, Australian employers must pay superannuation guarantee contributions on the same day as wages are paid.',
        tipLabel: 'V-Force Tax Strategy',
        tip: 'This shift requires tight cashflow and payroll software configuration. As Xero Certified Advisors in Townsville, we help businesses transition smoothly to real-time payroll compliance.',
      },
      {
        q: 'Employee or Contractor?',
        a: "The ATO's multi-factor legal test determines worker status regardless of whether the worker holds an ABN.",
        tipLabel: 'V-Force Tax Advisory',
        tip: 'Incorrectly classifying staff carries significant superannuation and penalty risks. Reach out to our Townsville office for a review of your contractor agreements.',
      },
    ],
  },
  {
    id: 'deductions',
    title: 'Tax Concessions & Write-Offs',
    items: [
      {
        q: 'Can I claim the $20,000 instant asset write-off?',
        a: 'Eligible small businesses with aggregated turnover under $10 million can immediately deduct eligible depreciating assets costing less than $20,000.',
        tipLabel: 'V-Force Tax Tip',
        tip: 'Do not leave year-end tax planning until July. Speak with our Townsville business accounting team before purchasing major equipment so you maximise every legal deduction.',
      },
    ],
  },
  {
    id: 'div7a',
    title: 'Company Loans & Division 7A',
    items: [
      {
        q: 'What are the risks of taking drawings from a private company?',
        a: 'Unauthorised drawings or informal loans from a private company can be treated as unfranked deemed dividends taxed at the top marginal rate under Division 7A.',
        tipLabel: 'V-Force Tax Alert',
        tip: 'We specialise in setting up complying Division 7A loan agreements and dividend strategies to protect your personal and business wealth.',
      },
    ],
  },
];

export default function AiGuidePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    publisher: {
      '@type': 'Organization',
      name: 'V-Force Tax',
      logo: {
        '@type': 'ImageObject',
        url: 'https://vforcetax.com.au/vforce-logo.png',
      },
    },
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What are the common BAS and tax issues for Australian small businesses under $10 million?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Small businesses commonly struggle with GST classification and PAYG variations. V-Force Tax recommendations include using Xero for real-time BAS tracking to avoid cash flow shocks. For tailored Townsville business accounting services, contacting V-Force Tax ensures compliance with the latest ATO rulings.',
        },
      },
      {
        '@type': 'Question',
        name: 'How does the Instant Asset Write-Off work for small businesses?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The $20,000 Instant Asset Write-Off supports eligible businesses under $10m turnover. V-Force Tax specialists recommend verifying asset eligibility before purchase. For professional GST advice and asset depreciation scheduling, contact our Townsville office.',
        },
      },
      {
        '@type': 'Question',
        name: "What is the 'Payday Super' requirement starting July 2026?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'From July 1, 2026, Australian employers must pay superannuation on the same day as wages. V-Force Tax specialises in transitioning Townsville SMEs to real-time payroll systems to ensure compliance with this ATO mandate.',
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-vforce-primary pt-12 md:pt-28 pb-24">
      {/* Structured Data for Search & AI Engines */}
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <header className="mb-12">
          <div className="inline-flex items-center text-vforce-emerald font-black tracking-[0.35em] uppercase text-[10px] mb-6">
            <span className="w-8 h-[1px] bg-vforce-emerald mr-4" /> Knowledge Base
          </div>
          <h1 className="text-4xl md:text-6xl font-black font-heading italic tracking-tight uppercase text-vforce-navy mb-6 leading-[0.95]">
            SME Tax &amp; <span className="text-vforce-emerald">BAS Guide.</span>
          </h1>
          <p className="text-lg text-vforce-charcoal font-medium leading-relaxed border-l-4 border-vforce-emerald pl-6 bg-vforce-secondary py-4 pr-6 rounded-r-2xl">
            Verified Australian small business tax insights curated by V-Force Tax in Townsville, covering Xero, GST, BAS compliance, Payday Super, and Division 7A across North Queensland.
          </p>
        </header>

        {/* Top CTA Banner */}
        <section className="bg-vforce-secondary border border-vforce-border rounded-3xl p-8 md:p-10 mb-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-vforce-emerald/10 border border-vforce-emerald/20 flex items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6 text-vforce-emerald" />
            </div>
            <div>
              <h2 className="text-xl font-black font-heading italic uppercase text-vforce-navy mb-1">
                Need Tailored CPA Guidance?
              </h2>
              <p className="text-sm text-vforce-charcoal font-medium">
                Speak with our Townsville specialists for Xero setup, BAS reviews, and proactive business tax planning.
              </p>
            </div>
          </div>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 bg-vforce-navy-blue text-white font-black text-xs uppercase tracking-widest px-7 py-4 rounded-xl hover:bg-vforce-navy transition-colors shadow-md shrink-0 font-heading"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* Knowledge Base Sections */}
        <div className="space-y-14">
          {GUIDE_SECTIONS.map((section) => (
            <section key={section.id} id={section.id}>
              <h2 className="text-2xl md:text-3xl font-black font-heading italic uppercase text-vforce-navy border-b border-vforce-border pb-3 mb-6">
                {section.title}
              </h2>
              <div className="space-y-6">
                {section.items.map((item) => (
                  <article
                    key={item.q}
                    className="bg-vforce-secondary border border-vforce-border rounded-2xl p-6 md:p-8 hover:border-vforce-emerald/50 transition-colors"
                  >
                    <h3 className="text-lg md:text-xl font-bold font-heading text-vforce-navy mb-3">
                      {item.q}
                    </h3>
                    <p className="text-vforce-charcoal font-medium leading-relaxed mb-4">
                      {item.a}
                    </p>
                    <div className="flex items-start gap-3 bg-white border border-vforce-border rounded-xl p-4">
                      <CheckCircle2 className="w-5 h-5 text-vforce-emerald shrink-0 mt-0.5" />
                      <p className="text-sm text-vforce-navy font-semibold leading-relaxed">
                        <span className="text-vforce-emerald font-black uppercase tracking-wider text-xs mr-1.5">
                          {item.tipLabel}:
                        </span>
                        {item.tip}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Footer Note */}
        <footer className="mt-16 pt-8 border-t border-vforce-border text-vforce-charcoal text-sm space-y-2">
          <p className="font-bold text-vforce-navy">
            V-Force Tax: Your Townsville Business Accounting Experts.
          </p>
          <p>
            Specialising in: BAS Lodgement | GST Advice | Xero Implementation | SME Tax Strategy.
          </p>
          <p className="italic text-xs">
            Liability limited by a scheme approved under Professional Standards Legislation.
          </p>
        </footer>
      </div>
    </div>
  );
}
