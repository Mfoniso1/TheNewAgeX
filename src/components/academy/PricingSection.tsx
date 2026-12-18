import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  Tag,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  X,
  Users,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  PRICING_PLANS,
  PROMO_CODES,
  PricingPlan,
  PromoCodeRule,
  calculatePlanPricing,
  formatNaira,
  getNextCohortInfo,
} from '@/src/config/academy';

interface PricingSectionProps {
  selectedPlan: PricingPlan;
  onSelectPlan: (plan: PricingPlan) => void;
  appliedPromo: PromoCodeRule | null;
  onApplyPromo: (promo: PromoCodeRule | null) => void;
  onEnrollSelected: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  selectedPlan,
  onSelectPlan,
  appliedPromo,
  onApplyPromo,
  onEnrollSelected,
}) => {
  const [promoInput, setPromoInput] = useState(appliedPromo?.code || '');
  const [promoFeedback, setPromoFeedback] = useState<{
    type: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);

  const breakdown = calculatePlanPricing(selectedPlan, appliedPromo);
  const nextCohort = getNextCohortInfo();

  const handleApplyPromoCode = (rawCode?: string) => {
    const code = (rawCode ?? promoInput).trim().toUpperCase();
    if (!code) {
      setPromoFeedback({ type: 'error', message: 'Enter a promo code to apply.' });
      return;
    }

    const rule = PROMO_CODES[code];
    if (!rule) {
      setPromoFeedback({
        type: 'error',
        message: `"${code}" is not a valid promo code. Check the code or ask admissions on WhatsApp.`,
      });
      return;
    }

    if (!rule.stackable && selectedPlan.discountPercent > 0) {
      onApplyPromo(rule);
      setPromoInput(rule.code);
      setPromoFeedback({
        type: 'info',
        message: `${rule.code} applies to standard plans only (your ${selectedPlan.discountPercent}% multi-month discount applies instead).`,
      });
      return;
    }

    onApplyPromo(rule);
    setPromoInput(rule.code);
    setPromoFeedback({
      type: 'success',
      message: `${rule.code} applied — ${rule.description}`,
    });
  };

  const handleRemovePromo = () => {
    onApplyPromo(null);
    setPromoInput('');
    setPromoFeedback(null);
  };

  const handlePlanChange = (plan: PricingPlan) => {
    onSelectPlan(plan);
    if (appliedPromo && !appliedPromo.stackable && plan.discountPercent > 0) {
      setPromoFeedback({
        type: 'info',
        message: `${appliedPromo.code} applies to standard plans only (your ${plan.discountPercent}% plan discount is applied instead).`,
      });
    } else if (appliedPromo) {
      setPromoFeedback({
        type: 'success',
        message: `${appliedPromo.code} applied — ${appliedPromo.description}`,
      });
    }
  };

  return (
    <section id="pricing" className="py-14 sm:py-20 bg-nax-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl lg:mx-auto lg:text-center mb-8 sm:mb-12"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-700 mb-2">
            Simple, Transparent Tuition
          </p>
          <h2 className="text-[1.75rem] sm:text-4xl font-extrabold text-nax-navy leading-[1.12]">
            Choose Your Young App Builders Plan
          </h2>
          <p className="text-slate-600 mt-2.5 text-[15px] sm:text-base">
            Starts at <strong className="font-mono text-nax-navy">₦30,000/month</strong> for 8 live
            sessions (16 hrs/mo) + 24/7 portal &amp; recordings. Save up to <strong>20%</strong> on
            longer plans.
          </p>
          <div className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 ring-1 ring-emerald-200/80 px-3.5 py-1.5 rounded-full">
            <Users className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Enrolling 2+ children? 10% Sibling Discount auto-applies at checkout.</span>
          </div>
        </motion.div>

        {/* MOBILE ONLY: Spring-Animated Segmented Duration Bar */}
        <div className="lg:hidden mb-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Tap a Duration to See Instant Savings
          </p>
          <div className="grid grid-cols-5 gap-1 bg-white p-1.5 rounded-2xl shadow-[0_6px_24px_rgba(11,31,58,0.06)] ring-1 ring-slate-900/5">
            {PRICING_PLANS.map((plan) => {
              const isSelected = selectedPlan.id === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => handlePlanChange(plan)}
                  className={`relative z-10 rounded-xl py-2.5 px-1 text-center transition-colors cursor-pointer ${
                    isSelected ? 'text-white' : 'text-slate-700 hover:text-nax-navy'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="mobilePlanPill"
                      transition={{ type: 'spring', stiffness: 430, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-blue-600 shadow-sm shadow-blue-600/25 -z-10"
                    />
                  )}
                  <span className="block text-xs font-extrabold leading-tight">
                    {plan.shortLabel}
                  </span>
                  {plan.discountPercent > 0 ? (
                    <span
                      className={`block text-[10px] font-bold mt-0.5 ${
                        isSelected ? 'text-amber-300' : 'text-emerald-700'
                      }`}
                    >
                      -{plan.discountPercent}%
                    </span>
                  ) : (
                    <span
                      className={`block text-[10px] mt-0.5 ${
                        isSelected ? 'text-blue-100' : 'text-slate-400'
                      }`}
                    >
                      Base
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* DESKTOP ONLY: Full 5-Card Selector (Left 7 Columns) */}
          <div className="hidden lg:block lg:col-span-7 space-y-3">
            {PRICING_PLANS.map((plan) => {
              const planCalc = calculatePlanPricing(plan, null);
              const isSelected = selectedPlan.id === plan.id;

              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => handlePlanChange(plan)}
                  className={`w-full text-left rounded-3xl p-5 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white shadow-[0_12px_36px_rgba(37,99,235,0.12)] ring-2 ring-blue-600'
                      : 'bg-white/90 shadow-[0_4px_18px_rgba(11,31,58,0.04)] ring-1 ring-slate-900/5 hover:bg-white hover:ring-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 shrink-0 ${
                          isSelected
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-extrabold text-nax-navy">
                            {plan.label}
                          </span>
                          {plan.badge && (
                            <span
                              className={`text-[11px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full ${
                                plan.id === '6-months'
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-nax-navy text-white'
                              }`}
                            >
                              {plan.badge}
                            </span>
                          )}
                          {plan.discountPercent > 0 && (
                            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 ring-1 ring-emerald-200 px-2 py-0.5 rounded-full">
                              {plan.discountPercent}% Off
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-500 mt-0.5">{plan.positioning}</p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="flex justify-end items-baseline gap-2">
                        {plan.discountPercent > 0 && (
                          <span className="text-xs font-mono tabular-price text-slate-400 line-through">
                            {formatNaira(planCalc.regularTotal)}
                          </span>
                        )}
                        <span className="text-xl font-extrabold font-mono tabular-price text-nax-navy">
                          {formatNaira(planCalc.finalTotal)}
                        </span>
                      </div>
                      <p className="text-xs font-mono tabular-price text-emerald-700 font-semibold">
                        {formatNaira(planCalc.effectiveMonthly)} / mo
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Tuition Summary Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-[28px] bg-white shadow-[0_18px_50px_rgba(11,31,58,0.1)] ring-1 ring-slate-900/5 overflow-hidden">
              <div className="bg-nax-navy text-white px-6 py-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    {selectedPlan.badge || 'Selected Plan'}
                  </span>
                  <span className="text-xs font-mono bg-white/10 px-2.5 py-0.5 rounded-full text-slate-200">
                    {selectedPlan.label}
                  </span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedPlan.id + (appliedPromo?.code || '')}
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="mt-2.5 flex items-baseline justify-between gap-2"
                  >
                    <div>
                      <p className="text-3xl font-extrabold font-mono tabular-price text-white leading-none">
                        {formatNaira(breakdown.finalTotal)}
                      </p>
                      <p className="text-xs text-slate-300 mt-1.5">
                        {formatNaira(breakdown.effectiveMonthly)}/mo · {nextCohort.shortLabel}
                      </p>
                    </div>
                    {breakdown.totalSavings > 0 && (
                      <span className="rounded-full bg-emerald-500/20 ring-1 ring-emerald-400/40 text-emerald-300 text-xs font-bold px-2.5 py-1 shrink-0">
                        Save {formatNaira(breakdown.totalSavings)}
                      </span>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Plan Features */}
                <ul className="space-y-2 text-sm text-slate-700">
                  {selectedPlan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Promo Code Input */}
                <div className="pt-4 border-t border-slate-100">
                  <label
                    htmlFor="promo-code-input"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2"
                  >
                    Have a Promo Code?
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="promo-code-input"
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleApplyPromoCode();
                          }
                        }}
                        placeholder="Enter promo code"
                        className="w-full rounded-xl bg-slate-50 ring-1 ring-slate-200 pl-9 pr-3 py-2.5 text-sm font-mono uppercase text-nax-navy placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                    {appliedPromo ? (
                      <button
                        type="button"
                        onClick={handleRemovePromo}
                        className="inline-flex items-center gap-1 rounded-xl ring-1 ring-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleApplyPromoCode()}
                        className="rounded-xl bg-nax-navy text-white px-4 py-2.5 text-xs font-semibold hover:bg-slate-900 transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    )}
                  </div>

                  {promoFeedback && (
                    <div
                      className={`mt-2.5 flex items-start gap-2 rounded-xl px-3 py-2 text-xs ${
                        promoFeedback.type === 'success'
                          ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                          : promoFeedback.type === 'info'
                          ? 'bg-amber-50 text-amber-900 ring-1 ring-amber-200'
                          : 'bg-rose-50 text-rose-800 ring-1 ring-rose-200'
                      }`}
                    >
                      {promoFeedback.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                      ) : (
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      )}
                      <span>{promoFeedback.message}</span>
                    </div>
                  )}
                </div>

                {/* Compact Breakdown */}
                <div className="border-t border-slate-100 pt-4 space-y-2 text-sm">
                  <div className="flex items-center justify-between text-slate-600">
                    <span>
                      Base ({formatNaira(ACADEMY_CONFIG.baseMonthlyRate)} × {selectedPlan.months}{' '}
                      {selectedPlan.months === 1 ? 'mo' : 'mos'})
                    </span>
                    <span className="font-mono tabular-price font-medium text-nax-navy">
                      {formatNaira(breakdown.regularTotal)}
                    </span>
                  </div>

                  {breakdown.planDiscountAmount > 0 && (
                    <div className="flex items-center justify-between text-emerald-700">
                      <span>Plan Discount ({selectedPlan.discountPercent}% off)</span>
                      <span className="font-mono tabular-price font-semibold">
                        −{formatNaira(breakdown.planDiscountAmount)}
                      </span>
                    </div>
                  )}

                  {breakdown.promoDiscountAmount > 0 && appliedPromo && (
                    <div className="flex items-center justify-between text-emerald-700">
                      <span>Promo ({appliedPromo.code})</span>
                      <span className="font-mono tabular-price font-semibold">
                        −{formatNaira(breakdown.promoDiscountAmount)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Primary Enrollment CTA */}
                <button
                  type="button"
                  onClick={onEnrollSelected}
                  className="nax-btn-primary w-full py-3.5 text-base"
                >
                  <span>Enroll with {selectedPlan.label} Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Trust Footer */}
                <div className="flex items-center justify-center gap-2 text-xs text-slate-500 text-center">
                  <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>
                    Corporate transfer to{' '}
                    <strong className="text-nax-navy">{ACADEMY_CONFIG.parentCompany}</strong> ·
                    Instant WhatsApp confirmation
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
