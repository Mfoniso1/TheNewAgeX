import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Bell, ArrowRight, Users, Sparkles } from 'lucide-react';
import {
  ACADEMY_CONFIG,
  COHORTS_2027,
  MonthlyCohort,
  QuarterId,
  getActiveCohort,
} from '@/src/config/academy';
import { useAutoCarousel } from '@/src/hooks/useAutoCarousel';

interface CohortsCalendarSectionProps {
  onEnrollCohort: (cohort: MonthlyCohort) => void;
  onJoinCohortWaitlist: (cohort: MonthlyCohort) => void;
}

const quarterTabs: { id: QuarterId; label: string; months: string }[] = [
  { id: 'Q1', label: 'Q1', months: 'Jan – Mar' },
  { id: 'Q2', label: 'Q2', months: 'Apr – Jun' },
  { id: 'Q3', label: 'Q3', months: 'Jul – Sep' },
  { id: 'Q4', label: 'Q4', months: 'Oct – Dec' },
];

export const CohortsCalendarSection: React.FC<CohortsCalendarSectionProps> = ({
  onEnrollCohort,
  onJoinCohortWaitlist,
}) => {
  const activeCohort = getActiveCohort();
  const [selectedQuarter, setSelectedQuarter] = useState<QuarterId>(activeCohort.quarter);

  const visibleCohorts = COHORTS_2027.filter((c) => c.quarter === selectedQuarter);

  const carousel = useAutoCarousel({
    itemCount: visibleCohorts.length,
    intervalMs: 4200,
    resumeAfterMs: 8000,
  });

  const handleQuarterChange = (q: QuarterId) => {
    setSelectedQuarter(q);
    carousel.scrollToIndex(0, false);
  };

  return (
    <section id="cohorts" className="py-14 sm:py-20 bg-nax-surface border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-9"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-700 mb-2">
              2027 Monthly Intake Schedule
            </p>
            <h2 className="text-[1.75rem] sm:text-4xl font-extrabold text-nax-navy leading-[1.12]">
              Plan Ahead: Pick Your Preferred 2027 Cohort
            </h2>
            <p className="text-slate-600 mt-2.5 text-[15px] sm:text-base">
              A fresh Young App Builders cohort launches every month on the{' '}
              <strong>first Friday &amp; Saturday</strong>. Enroll for{' '}
              <strong className="text-nax-navy">{activeCohort.monthYear}</strong> now or reserve a
              waitlist spot for any later month.
            </p>
          </div>

          {/* Spring Quarter Filter Pills */}
          <div
            className="grid grid-cols-4 gap-1 bg-white p-1.5 rounded-2xl shadow-[0_6px_24px_rgba(11,31,58,0.06)] ring-1 ring-slate-900/5 shrink-0"
            role="tablist"
            aria-label="Filter 2027 cohorts by quarter"
          >
            {quarterTabs.map((q) => {
              const isSelected = selectedQuarter === q.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleQuarterChange(q.id)}
                  className={`relative z-10 rounded-xl px-2.5 sm:px-3.5 py-2 text-center transition-colors cursor-pointer ${
                    isSelected ? 'text-white' : 'text-slate-700 hover:text-nax-navy'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="cohortQuarterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-blue-600 shadow-sm -z-10"
                    />
                  )}
                  <span className="block text-xs font-extrabold leading-tight">{q.label}</span>
                  <span
                    className={`block text-[10px] font-medium mt-0.5 whitespace-nowrap ${
                      isSelected ? 'text-blue-100' : 'text-slate-500'
                    }`}
                  >
                    {q.months}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Mobile Carousel Header */}
        <div className="flex items-center justify-between mb-2.5 md:hidden">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {selectedQuarter} 2027 ({carousel.activeIndex + 1}/{visibleCohorts.length})
          </span>
          <span className="text-[11px] font-semibold text-blue-600">
            {carousel.isPaused ? 'Swipe months →' : 'Auto-gliding · Swipe anytime'}
          </span>
        </div>

        {/* Cohort Cards: Auto-Moving Swipe Carousel on Mobile, 3-Col Grid on Desktop */}
        <div
          ref={carousel.containerRef}
          onScroll={carousel.handleScroll}
          onTouchStart={carousel.pauseInteraction}
          onPointerDown={carousel.pauseInteraction}
          className="flex md:grid md:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-3"
        >
          {visibleCohorts.map((cohort) => {
            const isEnrollingNow = cohort.id === activeCohort.id;
            const isHighDemand = cohort.highlightNote === 'High Demand';

            return (
              <div
                key={cohort.id}
                className={`snap-center shrink-0 w-[85%] sm:w-[68%] md:w-auto rounded-3xl p-6 flex flex-col justify-between transition-all ${
                  isEnrollingNow
                    ? 'bg-white shadow-[0_16px_42px_rgba(37,99,235,0.14)] ring-2 ring-blue-600'
                    : 'nax-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    {isEnrollingNow ? (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                        Enrolling Now
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full bg-slate-100 text-slate-600">
                        Waitlist Open
                      </span>
                    )}

                    {cohort.highlightNote && (
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                          isHighDemand
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-sky-50 text-blue-700 ring-1 ring-blue-200/70'
                        }`}
                      >
                        {isHighDemand && <Sparkles className="w-3 h-3" />}
                        {cohort.highlightNote}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-extrabold text-nax-navy">{cohort.monthYear}</h3>
                  <p className="text-xs font-semibold text-teal-700 mt-0.5">
                    {cohort.schoolContext}
                  </p>

                  <div className="mt-4 space-y-2 rounded-2xl bg-nax-surface ring-1 ring-slate-900/5 p-3.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
                      <span className="font-semibold text-nax-navy">{cohort.openingWeekend}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-teal-600 shrink-0" />
                      <span>
                        Max {ACADEMY_CONFIG.schedule.maxClassSize} students/class · Fri &amp; Sat (2
                        hrs)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  {isEnrollingNow ? (
                    <button
                      type="button"
                      onClick={() => onEnrollCohort(cohort)}
                      className="nax-btn-primary w-full py-3 text-sm"
                    >
                      <span>Enroll for {cohort.monthName}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        carousel.pauseInteraction();
                        onJoinCohortWaitlist(cohort);
                      }}
                      className="nax-btn-secondary w-full py-3 text-sm"
                    >
                      <Bell className="w-4 h-4 text-blue-600" />
                      <span>Join {cohort.monthName} Waitlist</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Indicator Pills */}
        <div className="flex md:hidden items-center justify-center gap-1.5 mt-2">
          {visibleCohorts.map((cohort, idx) => {
            const active = carousel.activeIndex === idx;
            return (
              <button
                key={cohort.id}
                type="button"
                aria-label={`View ${cohort.monthYear}`}
                onClick={() => {
                  carousel.pauseInteraction();
                  carousel.scrollToIndex(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  active ? 'w-7 bg-blue-600' : 'w-2 bg-slate-300'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
