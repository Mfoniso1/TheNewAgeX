import React, { useState } from 'react';
import { ChevronDown, ShieldCheck, MessageCircle, Phone } from 'lucide-react';
import {
  ACADEMY_CONFIG,
  FAQ_ITEMS,
  getFreeTrialWhatsAppUrl,
} from '@/src/config/academy';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const freeTrialUrl = getFreeTrialWhatsAppUrl();

  return (
    <section id="faq" className="py-16 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            Parent Trust &amp; FAQ
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950">
            Questions Parents Ask Most
          </h2>
          <p className="text-slate-600 mt-3 text-base">
            Clear answers about registration, schedules, recorded classes, devices, and sibling
            discounts.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-emerald-300 bg-emerald-50/30'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
                >
                  <span className="font-bold text-slate-900 text-sm sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Parent Support & Free Trial Callout */}
        <div className="mt-10 rounded-2xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Want to try before paying?
            </p>
            <h3 className="text-lg sm:text-xl font-extrabold text-white mt-1">
              Book a Free 30-Min Trial / Assessment Class
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Or call us directly on{' '}
              <a
                href={`tel:${ACADEMY_CONFIG.callPhoneDisplay}`}
                className="text-emerald-400 font-semibold hover:underline"
              >
                {ACADEMY_CONFIG.callPhoneDisplay}
              </a>{' '}
              ({ACADEMY_CONFIG.parentCompany} · {ACADEMY_CONFIG.location}).
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={freeTrialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nax-btn-primary text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book Free Trial on WhatsApp</span>
            </a>
            <a
              href={`tel:${ACADEMY_CONFIG.callPhoneDisplay}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold px-4 py-3 text-sm transition-colors"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Call Admissions</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
