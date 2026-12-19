import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, GraduationCap, ArrowRight, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import { ACADEMY_CONFIG, AudienceMode } from '@/src/config/academy';

interface AudienceGateModalProps {
  isOpen: boolean;
  onSelect: (mode: AudienceMode) => void;
}

export const AudienceGateModal: React.FC<AudienceGateModalProps> = ({
  isOpen,
  onSelect,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="audience-gate-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-nax-navy/70 backdrop-blur-sm"
          />

          {/* Modal / Mobile Bottom Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: 'spring', damping: 30, stiffness: 340 }}
            className="relative w-full sm:max-w-xl rounded-t-[28px] sm:rounded-3xl bg-white shadow-2xl ring-1 ring-slate-900/10 overflow-hidden z-10"
          >
            {/* Mobile Drag Indicator */}
            <div className="sm:hidden flex justify-center pt-3 pb-1">
              <div className="w-11 h-1.5 rounded-full bg-slate-200" />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              {/* Brand Trust Pill */}
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-nax-sky px-3 py-1 text-[11px] font-bold text-nax-navy ring-1 ring-blue-200/70">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>
                    {ACADEMY_CONFIG.brandName} · {ACADEMY_CONFIG.parentCompany} (
                    {ACADEMY_CONFIG.rcNumber})
                  </span>
                </div>
                <h2
                  id="audience-gate-title"
                  className="text-2xl sm:text-3xl font-extrabold text-nax-navy leading-tight"
                >
                  Who are you exploring programs for?
                </h2>
                <p className="text-sm text-slate-500">
                  Tap one option below to see the exact courses, schedule, and tuition for you.
                </p>
              </div>

              {/* 2 Tactile Audience Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Option 1: Kids & Teens (7-17) */}
                <button
                  type="button"
                  onClick={() => onSelect('kids')}
                  className="group text-left rounded-2xl border-2 border-slate-200 hover:border-blue-600 bg-nax-surface hover:bg-white p-5 transition-all shadow-xs hover:shadow-md active:scale-[0.98] cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-extrabold font-mono text-emerald-700 bg-emerald-50 ring-1 ring-emerald-200 px-2.5 py-0.5 rounded-full">
                        ₦30k/mo
                      </span>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                        For Parents &amp; Guardians
                      </p>
                      <h3 className="text-lg font-extrabold text-nax-navy mt-0.5">
                        Kids &amp; Teens (7–17)
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Young App Builders coding, 24/7 Typing Lab &amp; Fri/Sat live classes (100%
                        recorded).
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-200/70 text-xs font-bold text-blue-600 group-hover:text-blue-700">
                    <span>Explore Kids &amp; Teens</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>

                {/* Option 2: University & Adults (18+) */}
                <button
                  type="button"
                  onClick={() => onSelect('uni')}
                  className="group text-left rounded-2xl border-2 border-slate-200 hover:border-nax-navy bg-nax-surface hover:bg-white p-5 transition-all shadow-xs hover:shadow-md active:scale-[0.98] cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-nax-navy text-amber-400 flex items-center justify-center shrink-0">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-extrabold font-mono text-nax-navy bg-amber-100 px-2.5 py-0.5 rounded-full">
                        From ₦30k/mo
                      </span>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Flexible Schedule
                      </p>
                      <h3 className="text-lg font-extrabold text-nax-navy mt-0.5">
                        University &amp; Adults (18+)
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Web Dev, Mobile App Dev &amp; Video Animation — book mentors flexibly around
                        work, lectures &amp; NYSC.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-200/70 text-xs font-bold text-nax-navy">
                    <span>Explore 18+ Programs</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              </div>

              <p className="text-[11px] text-center text-slate-400 inline-flex items-center justify-center gap-1 w-full">
                <Sparkles className="w-3 h-3 text-amber-500" />
                You can switch between 7–17 and 18+ anytime at the top of the page.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
