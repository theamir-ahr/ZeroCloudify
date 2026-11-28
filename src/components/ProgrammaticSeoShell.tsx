import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { ConversionPair } from '../types';
import { SUPPORTED_FORMATS } from '../data/convertersRegistry';

interface ProgrammaticSeoShellProps {
  pair: ConversionPair;
  onSelectPair: (from: string, to: string) => void;
}

export const ProgrammaticSeoShell: React.FC<ProgrammaticSeoShellProps> = ({
  pair,
  onSelectPair,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const fromMeta = SUPPORTED_FORMATS[pair.from];
  const toMeta = SUPPORTED_FORMATS[pair.to];

  // Dynamically update document title and head JSON-LD for AI Web Crawlers
  useEffect(() => {
    document.title = `${pair.title} | ZeroCloudify`;

    // Dynamic Schema.org injection
    const scriptId = 'dynamic-conversion-schema';
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: pair.title,
          url: window.location.href,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'All web browsers',
          description: pair.metaDescription,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
          featureList: pair.benefits,
        },
        {
          '@type': 'HowTo',
          name: `How to convert ${pair.fromLabel} to ${pair.toLabel} privately`,
          step: pair.steps.map((s, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            name: s.title,
            text: s.desc,
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: pair.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a,
            },
          })),
        },
      ],
    };

    scriptTag.textContent = JSON.stringify(schemaData);

    return () => {
      // Clean up dynamic schema if needed
    };
  }, [pair]);

  return (
    <article className="w-full max-w-4xl mx-auto mt-12 space-y-12 text-slate-800">
      {/* Breadcrumb Bar */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <button
          onClick={() => onSelectPair('png', 'webp')}
          className="hover:text-emerald-700 transition cursor-pointer font-medium"
        >
          Home
        </button>
        <span>/</span>
        <span className="capitalize">{pair.category}</span>
        <span>/</span>
        <span className="text-emerald-700 font-semibold">{pair.from.toUpperCase()} to {pair.to.toUpperCase()}</span>
      </nav>

      {/* Overview & Key Architectural Benefits */}
      <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Programmatic Engine • {pair.fromLabel} → {pair.toLabel}</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {pair.heroHeadline}
        </h2>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {pair.overview}
        </p>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100">
          {pair.benefits.map((benefit, i) => (
            <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Step Instant Conversion Guide */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
            How to Convert {pair.fromLabel} to {pair.toLabel} in 3 Simple Steps
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
            Zero cloud uploads. Zero software installation. Real-time conversion directly in your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pair.steps.map((step, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5 transition hover:border-slate-300 shadow-sm"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 font-mono font-bold text-sm border border-emerald-200">
                0{idx + 1}
              </div>
              <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Specifications Comparison Table */}
      {pair.comparison.length > 0 && (
        <section className="space-y-4">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileCheck2 className="h-5 w-5 text-teal-600" />
              <span>Format Comparison: {pair.fromLabel} vs {pair.toLabel}</span>
            </h3>
            <p className="text-xs text-slate-500">
              Technical specifications, compression standards, and runtime performance
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[480px] sm:min-w-0 text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 uppercase tracking-wider font-semibold">
                  <th className="py-3 px-4">Feature / Specification</th>
                  <th className="py-3 px-4 text-emerald-700 font-bold">{pair.fromLabel} (Source)</th>
                  <th className="py-3 px-4 text-teal-700 font-bold">{pair.toLabel} (Target)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {pair.comparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-medium text-slate-900">{row.feature}</td>
                    <td className="py-3 px-4 text-slate-600">{row.fromVal}</td>
                    <td className="py-3 px-4 text-emerald-700 font-semibold">{row.toVal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* AI Model Optimization (AIO) & Semantic FAQs */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-emerald-600" />
            <span>Frequently Asked Questions & AI Search Answers</span>
          </h3>
          <p className="text-xs text-slate-500">
            Semantic answers indexed for AI models (ChatGPT, Gemini, Claude) and privacy researchers
          </p>
        </div>

        <div className="space-y-2.5">
          {pair.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-300 shadow-sm"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left font-semibold text-sm text-slate-900 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </article>
  );
};
