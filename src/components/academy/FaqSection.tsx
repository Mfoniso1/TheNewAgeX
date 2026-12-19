import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  ShieldCheck,
  MessageCircle,
  Phone,
  Users,
  GraduationCap,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  AudienceMode,
  FAQ_ITEMS,
  UNI_FAQ_ITEMS,
  getFreeTrialWhatsAppUrl,
} from '@/src/config/academy';

interface FaqSectionProps {
  audience: AudienceMode;
  onSelectAudience: (mode: AudienceMode) => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  audience,
  onSelectAudience,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isUni = audience === 'uni';
  const items = isUni ? UNI_FAQ_ITEMS : FAQ_ITEMS;

  useEffect(() => {
    setOpenIndex(0);
  }, [audience]);

  const freeTrialUrl = isUni
    ? `https://wa.me/${ACADEMY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        `Hello ${ACADEMY_CONFIG.parentCompany} / ${ACADEMY_CONFIG.brandName}! I am an 18+ / University student and have a question about Web Development, Mobile App Development, or the 1-Year Dual Bundle.`
      )}`
    : getFreeTrialWhatsAppUrl();

  return (
    <section id="faq" className="py-14 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-9 sm:mb-11">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-teal-700 bg-teal-50 ring-1 ring-teal-200/80 px-3.5 py-1 rounded-full mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            {isUni ? 'University & Adults (18+) FAQ' : 'Parent Trust & FAQ'}
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl font-extrabold text-nax-navy leading-[1.12]">
            {isUni ? 'Questions 18+ Students & Adults Ask Most' : 'Questions Parents Ask Most'}
          </h2>
          <p className="text-slate-600 mt-2.5 text-[15px] sm:text-base">
            {isUni
              ? 'Clear answers about flexible mentor booking, portal resumption dates, and Web + Mobile pricing.'
              : 'Clear answers about registration, schedules, recorded classes, devices, and sibling discounts.'}
          </p>

          {/* Audience FAQ Toggle */}
          <div className="mt-5 inline-grid grid-cols-2 gap-1 bg-nax-surface p-1 rounded-2xl ring-1 ring-slate-900/10">
            <button
              type="button"
              onClick={() => onSelectAudience('kids')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                !isUni ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-nax-navy'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Kids 7–17 FAQ</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectAudience('uni')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                isUni ? 'bg-nax-navy text-white shadow-xs' : 'text-slate-600 hover:text-nax-navy'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>18+ Adults FAQ</span>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => {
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

        {/* Bottom Support Callout */}
        <div className="mt-10 rounded-[28px] bg-nax-navy text-white p-6 sm:p-8 shadow-[0_18px_50px_rgba(11,31,58,0.16)] flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
              {isUni ? 'Need guidance choosing Web or Mobile?' : 'Want to try before paying?'}
            </p>
            <h3 className="text-lg sm:text-xl font-extrabold text-white mt-1">
              {isUni
                ? 'Speak With a NAX Tech Mentor on WhatsApp'
                : 'Book a Free 30-Min Trial / Assessment Class'}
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
              <span>{isUni ? 'Chat With a Mentor' : 'Book Free Trial on WhatsApp'}</span>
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
