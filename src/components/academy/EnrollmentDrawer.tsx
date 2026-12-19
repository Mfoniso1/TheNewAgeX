import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Plus,
  Trash2,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  Building2,
  Calendar,
  Sparkles,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  AgeGroupId,
  AudienceMode,
  COHORTS_2027,
  MonthlyCohort,
  PRICING_PLANS,
  PricingPlan,
  PromoCodeRule,
  UNI_ANIMATION_PRICING_PLANS,
  UNI_BUNDLE_PRICING_PLANS,
  UNI_PRICING_PLANS,
  UNI_TRACKS,
  UniTrackId,
  calculatePlanPricing,
  formatNaira,
} from '@/src/config/academy';
import { academyService } from '@/src/services/academyService';

interface StudentEntry {
  name: string;
  age: string;
}

interface EnrollmentDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  audience: AudienceMode;
  selectedUniTrack: UniTrackId;
  onSelectUniTrack: (track: UniTrackId) => void;
  selectedPlan: PricingPlan;
  onSelectPlan: (plan: PricingPlan) => void;
  selectedCohort: MonthlyCohort;
  onSelectCohort: (cohort: MonthlyCohort) => void;
  appliedPromo: PromoCodeRule | null;
  defaultAgeGroup: AgeGroupId;
}

function defaultAgeFromGroup(group: AgeGroupId): string {
  if (group === '7-9') return '8';
  if (group === '10-13') return '11';
  return '15';
}

export const EnrollmentDrawer: React.FC<EnrollmentDrawerProps> = ({
  isOpen,
  onClose,
  audience,
  selectedUniTrack,
  onSelectUniTrack,
  selectedPlan,
  onSelectPlan,
  selectedCohort,
  onSelectCohort,
  appliedPromo,
  defaultAgeGroup,
}) => {
  const isUni = audience === 'uni';
  const isUniBundle = isUni && selectedUniTrack === 'web-mobile-bundle';
  const isUniAnim = isUni && selectedUniTrack === 'video-animation';
  const activePlans = isUniBundle
    ? UNI_BUNDLE_PRICING_PLANS
    : isUniAnim
    ? UNI_ANIMATION_PRICING_PLANS
    : isUni
    ? UNI_PRICING_PLANS
    : PRICING_PLANS;
  const activeBaseRate = isUniBundle
    ? ACADEMY_CONFIG.uniBundleBaseMonthlyRate
    : isUniAnim
    ? ACADEMY_CONFIG.uniAnimationBaseMonthlyRate
    : isUni
    ? ACADEMY_CONFIG.uniBaseMonthlyRate
    : ACADEMY_CONFIG.baseMonthlyRate;
  const activeProgramName = isUni
    ? `${UNI_TRACKS[selectedUniTrack].title} (18+ / Uni)`
    : 'Young App Builders (YAB)';

  const nextCohort = selectedCohort;

  const [parentName, setParentName] = useState('');
  const [parentWhatsapp, setParentWhatsapp] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [uniInstitution, setUniInstitution] = useState('');
  const [students, setStudents] = useState<StudentEntry[]>([
    { name: '', age: defaultAgeFromGroup(defaultAgeGroup) },
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState<'details' | 'payment'>('details');
  const [enrollmentRef, setEnrollmentRef] = useState('');
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [copiedAmount, setCopiedAmount] = useState(false);

  // Body scroll lock & Escape key handler
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    setStep('details');
    setStudents((prev) =>
      prev.length === 1 && !prev[0].name
        ? [{ name: '', age: defaultAgeFromGroup(defaultAgeGroup) }]
        : prev
    );

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, defaultAgeGroup, onClose]);

  const studentCount = isUni ? 1 : students.length;
  const breakdown = calculatePlanPricing(
    selectedPlan,
    appliedPromo,
    studentCount,
    !isUni,
    activeBaseRate
  );
  const hasAutoSiblingDiscount = !isUni && breakdown.siblingDiscountAmount > 0;

  const addSibling = () => {
    if (students.length >= 4) return;
    setStudents([...students, { name: '', age: '' }]);
  };

  const removeSibling = (index: number) => {
    if (students.length <= 1) return;
    setStudents(students.filter((_, i) => i !== index));
  };

  const updateStudent = (index: number, field: keyof StudentEntry, value: string) => {
    setStudents(students.map((s, i) => (i === index ? { ...s, [field]: value } : s)));
  };

  const buildProofWhatsAppText = () => {
    if (isUni) {
      return [
        `Hello ${ACADEMY_CONFIG.parentCompany} / ${ACADEMY_CONFIG.brandName} Admissions!`,
        `I have just completed my bank transfer for ${activeProgramName} and I am attaching my payment proof below:`,
        ``,
        `Reference: ${enrollmentRef}`,
        `Amount Paid: ${formatNaira(breakdown.finalTotal)} (${selectedPlan.label})`,
        `Cohort: ${nextCohort.monthYear} (Resumes ${nextCohort.startDateLabel})`,
        `Student: ${parentName}`,
        uniInstitution.trim() ? `University / Level: ${uniInstitution.trim()}` : null,
        `WhatsApp: ${parentWhatsapp}`,
        `Email: ${parentEmail}`,
        `Promo Code: ${appliedPromo ? appliedPromo.code : 'None'}`,
      ]
        .filter(Boolean)
        .join('\n');
    }

    const studentLines = students
      .map((s, idx) => `  ${idx + 1}. ${s.name || 'Student'} (Age ${s.age || 'N/A'})`)
      .join('\n');

    return [
      `Hello ${ACADEMY_CONFIG.parentCompany} / ${ACADEMY_CONFIG.brandName} Admissions!`,
      `I have just completed my bank transfer for Young App Builders (YAB) and I am attaching my payment proof below:`,
      ``,
      `Reference: ${enrollmentRef}`,
      `Amount Paid: ${formatNaira(breakdown.finalTotal)} (${selectedPlan.label}${students.length > 1 ? ` · ${students.length} students` : ''})`,
      `Cohort: ${nextCohort.monthYear} (Resumes ${nextCohort.startDateLabel})`,
      `Parent: ${parentName}`,
      `WhatsApp: ${parentWhatsapp}`,
      `Email: ${parentEmail}`,
      `Student(s):`,
      studentLines,
      hasAutoSiblingDiscount ? `Sibling Discount: 10% Auto-Applied` : null,
      `Promo Code: ${appliedPromo ? appliedPromo.code : 'None'}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildHelpWhatsAppText = () =>
    `Hello ${ACADEMY_CONFIG.parentCompany} / ${ACADEMY_CONFIG.brandName} Admissions! I am on the payment page (Ref: ${enrollmentRef}) for ${activeProgramName} (${selectedPlan.label}, ${formatNaira(breakdown.finalTotal)}) and have a quick question before making my transfer.`;

  const handleProceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName.trim() || !parentWhatsapp.trim() || !parentEmail.trim()) return;
    if (!isUni && !students[0]?.name.trim()) return;

    const generatedRef = `NAX-${Math.floor(1000 + Math.random() * 9000)}`;
    setEnrollmentRef(generatedRef);
    setSubmitting(true);
    await academyService.submitEnrollment({
      parent_name: parentName.trim(),
      parent_whatsapp: parentWhatsapp.trim(),
      parent_email: parentEmail.trim(),
      students: isUni
        ? [{ name: parentName.trim(), age: uniInstitution.trim() || '18+ / Uni' }]
        : students,
      student_count: studentCount,
      cohort_label: `${nextCohort.monthYear} (${nextCohort.startDateLabel})`,
      schedule_preference: isUni
        ? 'Flexible mentor booking on custom learning platform (commences 1st Fri/Sat)'
        : `${ACADEMY_CONFIG.schedule.liveDays} · ${ACADEMY_CONFIG.schedule.classDuration}`,
      program_name: activeProgramName,
      plan_id: selectedPlan.id,
      plan_label: selectedPlan.label,
      months: selectedPlan.months,
      promo_code: appliedPromo?.code || null,
      sibling_discount_applied: hasAutoSiblingDiscount,
      total_payable: breakdown.finalTotal,
    });
    setSubmitting(false);
    // Stay in-app and move to Step 2: Payment Page (do NOT redirect to WhatsApp yet!)
    setStep('payment');
  };

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(ACADEMY_CONFIG.bankTransfer.accountNumber);
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleCopyAmount = async () => {
    try {
      await navigator.clipboard.writeText(String(Math.round(breakdown.finalTotal)));
      setCopiedAmount(true);
      setTimeout(() => setCopiedAmount(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-end md:items-stretch md:justify-end"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-nax-navy/60 backdrop-blur-xs"
          />

          {/* Native Bottom Sheet on Mobile, Right Slide-Over Drawer on Desktop */}
          <motion.div
            initial={{ y: '100%', opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.9 }}
            transition={{ type: 'spring', damping: 32, stiffness: 340 }}
            className="relative w-full md:max-w-lg bg-white max-h-[92vh] md:max-h-full md:h-full rounded-t-[28px] md:rounded-none shadow-2xl flex flex-col z-10 overflow-hidden"
          >
            {/* Mobile Bottom-Sheet Drag Handle */}
            <div className="md:hidden flex justify-center pt-3 pb-1 shrink-0">
              <div className="w-11 h-1.5 rounded-full bg-slate-200" />
            </div>

            {/* Header */}
            <div className="px-6 py-4 md:py-5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                  {step === 'payment'
                    ? `Step 2 of 2 · Complete Bank Transfer (${enrollmentRef})`
                    : isUni
                    ? 'Step 1 of 2 · 18+ Self-Enrollment'
                    : 'Step 1 of 2 · Parent Enrollment'}
                </p>
                <h2 className="text-xl font-extrabold text-nax-navy">
                  {step === 'payment'
                    ? 'Make Tuition Payment'
                    : isUni
                    ? `Enroll in ${UNI_TRACKS[selectedUniTrack].title}`
                    : 'Enroll in Young App Builders'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enrollment drawer"
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-5">
              {/* Pre-filled Plan Summary + Quick Plan Switcher */}
              <div className="rounded-2xl bg-nax-navy text-white p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
                  <span className="truncate">{activeProgramName}</span>
                  <select
                    aria-label="Change plan duration"
                    value={selectedPlan.id}
                    onChange={(e) => {
                      const next = activePlans.find((p) => p.id === e.target.value);
                      if (next) onSelectPlan(next);
                    }}
                    className="rounded-lg bg-slate-800 border border-slate-700 text-emerald-400 font-mono font-semibold px-2.5 py-1 text-xs focus:outline-none focus:border-emerald-500 cursor-pointer shrink-0"
                  >
                    {activePlans.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label} {p.discountPercent > 0 ? `(${p.discountPercent}% off)` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <div className="space-y-0.5">
                    <p className="text-xs text-slate-400">
                      {isUni
                        ? `${formatNaira(breakdown.effectiveMonthly)}/mo effective rate`
                        : `${students.length} ${students.length === 1 ? 'student' : 'students'}`}
                      {appliedPromo ? ` · Promo: ${appliedPromo.code}` : ''}
                    </p>
                    {hasAutoSiblingDiscount && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300">
                        <Sparkles className="w-3 h-3" />
                        10% Sibling Discount auto-applied (−{formatNaira(breakdown.siblingDiscountAmount)})
                      </span>
                    )}
                  </div>
                  <p className="text-2xl font-extrabold font-mono text-white shrink-0">
                    {formatNaira(breakdown.finalTotal)}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    {nextCohort.shortLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    {ACADEMY_CONFIG.parentCompany} ({ACADEMY_CONFIG.rcNumber})
                  </span>
                </div>
              </div>

              {step === 'payment' ? (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm text-slate-700">
                      <p className="font-bold text-nax-navy">
                        Details saved! Transfer the exact amount below to lock your seat.
                      </p>
                      <p className="mt-1">
                        Your learning portal access activates on your cohort resumption day (
                        <strong>{nextCohort.startDateLabel}</strong>).
                      </p>
                    </div>
                  </div>

                  {/* Corporate Bank Transfer Card */}
                  <div className="rounded-2xl border-2 border-blue-200 bg-white p-5 space-y-3 shadow-xs">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-nax-navy">
                        <Building2 className="w-4 h-4 text-blue-600" />
                        <span>Corporate Bank Transfer</span>
                      </div>
                      <span className="font-mono text-[11px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
                        Ref: {enrollmentRef}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-sm pt-1">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Bank Name</span>
                        <span className="font-bold text-nax-navy">
                          {ACADEMY_CONFIG.bankTransfer.bankName}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Account Name</span>
                        <span className="font-bold text-nax-navy">
                          {ACADEMY_CONFIG.bankTransfer.accountName}
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-slate-500">Account Number</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-extrabold text-base text-nax-navy">
                            {ACADEMY_CONFIG.bankTransfer.accountNumber}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyAccount}
                            className="inline-flex items-center gap-1 rounded-lg bg-slate-50 border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            {copiedAccount ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
                        <span className="text-slate-500 font-medium">Exact Amount</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-extrabold text-lg text-emerald-700">
                            {formatNaira(breakdown.finalTotal)}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyAmount}
                            className="inline-flex items-center gap-1 rounded-lg bg-slate-50 border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            {copiedAmount ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2 Actions: Send Proof AFTER Paying, or Optional Help Chat */}
                  <div className="space-y-2.5 pt-1">
                    <a
                      href={`https://wa.me/${ACADEMY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                        buildProofWhatsAppText()
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nax-btn-whatsapp w-full py-3.5 text-sm sm:text-base"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>I Have Paid — Send Proof on WhatsApp</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </a>

                    <a
                      href={`https://wa.me/${ACADEMY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                        buildHelpWhatsAppText()
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nax-btn-secondary w-full py-2.5 text-xs sm:text-sm"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Need help before paying? Chat on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setStep('details')}
                      className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-nax-navy py-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back to edit my details</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleProceedToPayment} className="space-y-4">
                  {/* Contact Name (Parent for 7-17, Student for 18+) */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      {isUni ? 'Your Full Name *' : 'Parent / Guardian Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder={isUni ? 'e.g. Chinedu Okonkwo' : 'e.g. Mrs. Adaobi Okafor'}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={parentWhatsapp}
                        onChange={(e) => setParentWhatsapp(e.target.value)}
                        placeholder="+234 801 234 5678"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        {isUni ? 'Your Email *' : 'Parent Email *'}
                      </label>
                      <input
                        type="email"
                        required
                        value={parentEmail}
                        onChange={(e) => setParentEmail(e.target.value)}
                        placeholder={isUni ? 'you@university.edu.ng' : 'parent@example.com'}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </div>

                  {isUni ? (
                    <div className="space-y-3.5 pt-1">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                          Selected 18+ Track *
                        </label>
                        <select
                          value={selectedUniTrack}
                          onChange={(e) => onSelectUniTrack(e.target.value as UniTrackId)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-nax-navy focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        >
                          <option value="web-dev">Full-Stack Web Development (₦40k/mo · ₦35k/mo 1 Yr)</option>
                          <option value="mobile-dev">Mobile App Development (₦40k/mo · ₦35k/mo 1 Yr)</option>
                          <option value="video-animation">Video Animation &amp; Motion (₦30k/mo · ₦25k/mo 1 Yr)</option>
                          <option value="web-mobile-bundle">Web + Mobile App 1-Year Bundle (₦60k/mo = ₦720k)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                          University / Occupation (Optional)
                        </label>
                        <input
                          type="text"
                          value={uniInstitution}
                          onChange={(e) => setUniInstitution(e.target.value)}
                          placeholder="e.g. UNIPORT 200L, NYSC, or Working Adult"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                      </div>
                    </div>
                  ) : (
                    /* Students + Add Sibling (Auto 10% Off) */
                    <div className="pt-1">
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                          Student Details *
                        </label>
                        {students.length < 4 && (
                          <button
                            type="button"
                            onClick={addSibling}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Add Sibling (Auto 10% Off)
                          </button>
                        )}
                      </div>

                      <div className="space-y-2.5">
                        {students.map((student, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 p-2.5"
                          >
                            <input
                              type="text"
                              required
                              value={student.name}
                              onChange={(e) => updateStudent(idx, 'name', e.target.value)}
                              placeholder={`Student ${idx + 1} Name`}
                              className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                            />
                            <input
                              type="number"
                              min={7}
                              max={17}
                              required
                              value={student.age}
                              onChange={(e) => updateStudent(idx, 'age', e.target.value)}
                              placeholder="Age"
                              className="w-20 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                            />
                            {students.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeSibling(idx)}
                                aria-label="Remove sibling"
                                className="p-2 text-slate-400 hover:text-rose-600 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Preferred Start Cohort Picker */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Start Cohort (2027)
                    </label>
                    <select
                      value={selectedCohort.id}
                      onChange={(e) => {
                        const found = COHORTS_2027.find((c) => c.id === e.target.value);
                        if (found) onSelectCohort(found);
                      }}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-nax-navy focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    >
                      {COHORTS_2027.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.monthYear} — {c.openingWeekend}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Fixed Cohort & Schedule Note */}
                  <div className="rounded-xl bg-nax-sky/60 border border-blue-200/80 px-3.5 py-3 text-xs text-nax-navy space-y-1">
                    <p className="font-bold">
                      {isUni
                        ? 'Flexible Mentor Booking on Custom Learning Platform'
                        : `Live Schedule: ${ACADEMY_CONFIG.schedule.liveDays} (${ACADEMY_CONFIG.schedule.classDuration})`}
                    </p>
                    <p className="text-slate-600">
                      Cohort resumes <strong>{nextCohort.startDateLabel}</strong> — your portal
                      login activates on your cohort resumption day.{' '}
                      {isUni
                        ? 'Book live mentor sessions flexibly around work, lectures & NYSC.'
                        : 'All live classes are 100% recorded.'}
                    </p>
                  </div>

                  {/* Primary Submit CTA -> Step 2 Payment Page (No Premature WhatsApp Redirect!) */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="nax-btn-primary w-full py-3.5 text-sm sm:text-base"
                    >
                      <span>{submitting ? 'Saving Details...' : 'Proceed to Payment'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <p className="text-[11px] text-center text-slate-500 mt-2">
                      Next step shows {ACADEMY_CONFIG.bankTransfer.bankName} ({ACADEMY_CONFIG.bankTransfer.accountName}) transfer details &amp; optional WhatsApp help.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
