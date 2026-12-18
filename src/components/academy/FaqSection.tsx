import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
    <section id="faq" className="py-14 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-teal-700 bg-teal-50 ring-1 ring-teal-200/80 px-3.5 py-1 rounded-full mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            Parent Trust &amp; FAQ
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl font-extrabold text-nax-navy leading-[1.12]">
            Questions Parents Ask Most
          </h2>
          <p className="text-slate-600 mt-2.5 text-[15px] sm:text-base">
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
                className={`rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-nax-sky/40 ring-1 ring-blue-300/80 shadow-xs'
                    : 'bg-white ring-1 ring-slate-900/5 shadow-[0_4px_18px_rgba(11,31,58,0.04)] hover:ring-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
                >
                  <span className="font-bold text-nax-navy text-[15px] sm:text-base leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-250 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Parent Support & Free Trial Callout */}
        <div className="mt-10 rounded-[28px] bg-nax-navy text-white p-6 sm:p-8 shadow-[0_18px_50px_rgba(11,31,58,0.16)] flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Want to try before paying?
            </p>
            <h3 className="text-lg sm:text-xl font-extrabold text-white mt-1">
              Book a Free 30-Min Trial / Assessment Class
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Or call us directly on{' '}
              <a
                href={`tel:${ACADEMY_CONFIG.callPhoneDisplay}`}
                className="text-sky-400 font-semibold hover:underline"
              >
                {ACADEMY_CONFIG.callPhoneDisplay}
              </a>{' '}
              ({ACADEMY_CONFIG.parentCompany} · {ACADEMY_CONFIG.location}).
            </p>
          </div>
          <div className="flex flex-col sm:flex-row w-full md:w-auto gap-2.5 shrink-0">
            <a
              href={freeTrialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nax-btn-whatsapp text-sm w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book Free Trial on WhatsApp</span>
            </a>
            <a
              href={`tel:${ACADEMY_CONFIG.callPhoneDisplay}`}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-semibold px-4 py-3 text-sm transition-colors w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              <span>Call Admissions</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
