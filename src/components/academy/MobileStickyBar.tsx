import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import {
  ACADEMY_CONFIG,
  AudienceMode,
  PricingPlan,
  PromoCodeRule,
  UniTrackId,
  calculatePlanPricing,
  formatNaira,
} from '@/src/config/academy';

interface MobileStickyBarProps {
  audience: AudienceMode;
  selectedUniTrack?: UniTrackId;
  selectedPlan: PricingPlan;
  appliedPromo: PromoCodeRule | null;
  onEnroll: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  audience,
  selectedUniTrack,
  selectedPlan,
  appliedPromo,
  onEnroll,
}) => {
  const isUni = audience === 'uni';
  const isUniBundle = isUni && selectedUniTrack === 'web-mobile-bundle';
  const isUniAnim = isUni && selectedUniTrack === 'video-animation';
  const baseRate = isUniBundle
    ? ACADEMY_CONFIG.uniBundleBaseMonthlyRate
    : isUniAnim
    ? ACADEMY_CONFIG.uniAnimationBaseMonthlyRate
    : isUni
    ? ACADEMY_CONFIG.uniBaseMonthlyRate
    : ACADEMY_CONFIG.baseMonthlyRate;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 440);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const breakdown = calculatePlanPricing(selectedPlan, appliedPromo, 1, false, baseRate);
  const whatsappUrl = `https://wa.me/${ACADEMY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${ACADEMY_CONFIG.parentCompany} / ${ACADEMY_CONFIG.brandName}! I have a quick question about enrolling my child in Young App Builders.`
  )}`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] px-4 py-3"
        >
          <div className="flex items-center justify-between gap-2.5">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-slate-500 truncate">
                {selectedPlan.label} · {isUni ? '18+ / Uni' : 'YAB'}
              </p>
              <p className="text-sm font-extrabold font-mono text-slate-950 leading-tight">
                {formatNaira(breakdown.effectiveMonthly)}
                <span className="text-[11px] font-sans font-medium text-slate-500">/mo</span>
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-10 h-10 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 flex items-center justify-center active:scale-95 transition-transform"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <button
                type="button"
                onClick={onEnroll}
                className="nax-btn-primary py-2.5 px-4 text-xs sm:text-sm"
              >
                <span>Enroll Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
