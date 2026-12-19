import React from 'react';
import { motion } from 'motion/react';
import {
  Video,
  Code2,
  Laptop,
  PlayCircle,
  Wifi,
  Tablet,
  Calendar,
} from 'lucide-react';
import { ACADEMY_CONFIG, AudienceMode, getNextCohortInfo } from '@/src/config/academy';
import { useAutoCarousel } from '@/src/hooks/useAutoCarousel';

interface HowItWorksSectionProps {
  audience: AudienceMode;
}

const weeklyRhythm = [
  {
    day: 'Friday',
    duration: '2 Hours · Live Online',
    title: 'Learn a New Skill Live',
    description:
      'Your child joins a small live class (max 20 students) where our instructor introduces the week’s coding concept step-by-step.',
    icon: Video,
    badgeClass: 'bg-teal-100 text-teal-800',
    tint: 'from-teal-50/70 to-white',
  },
  {
    day: 'Saturday',
    duration: '2 Hours · Live Online',
    title: 'Guided Build & Q&A',
    description:
      'Students build their weekly project live with instructor guidance, fix bugs together, and share what they created.',
    icon: Code2,
    badgeClass: 'bg-blue-100 text-blue-800',
    tint: 'from-blue-50/70 to-white',
  },
  {
    day: 'Mon – Thu',
    duration: '2+ Days · Self-Paced on YAB',
    title: 'Practice & Earn Badges',
    description:
      'Between live classes, students spend at least 2 days at their own pace on Young App Builders finishing mini-projects and quizzes.',
    icon: Laptop,
    badgeClass: 'bg-amber-100 text-amber-900',
    tint: 'from-amber-50/70 to-white',
  },
];

const homeFeatures = [
  {
    icon: PlayCircle,
    title: 'NEPA / Network? Covered.',
    description:
      'Every live class is 100% recorded so your child can rewatch anytime on Young App Builders.',
    iconClass: 'bg-teal-100 text-teal-700',
    cardClass: 'bg-teal-50/45 ring-teal-200/60',
  },
  {
    icon: Wifi,
    title: 'Low-Data Friendly (~500MB)',
    description:
      'Uses roughly 500MB per session and runs smoothly on standard Nigerian 4G, hotspot, or MiFi.',
    iconClass: 'bg-blue-100 text-blue-700',
    cardClass: 'bg-blue-50/45 ring-blue-200/60',
  },
  {
    icon: Tablet,
    title: 'Laptop or Tablet + Keyboard',
    description:
      'Works on Windows, Mac, Chromebook, or an iPad/tablet paired with an external keyboard.',
    iconClass: 'bg-amber-100 text-amber-800',
    cardClass: 'bg-amber-50/45 ring-amber-200/60',
  },
];

const uniWeeklyRhythm = [
  {
    day: 'First Fri / Sat',
    duration: 'Cohort Kickoff',
    title: 'Onboarding & Roadmap',
    description:
      'Your cohort commences on the first Friday or Saturday of the month with custom learning platform access and your Web or Mobile project roadmap.',
    icon: Video,
    badgeClass: 'bg-teal-100 text-teal-800',
    tint: 'from-teal-50/70 to-white',
  },
  {
    day: 'Flexible Booking',
    duration: 'Custom Learning Platform',
    title: 'Book Mentors Around Work & Lectures',
    description:
      'Book live 1-on-1 or small-group mentor sessions directly on your custom platform at times that fit your university timetable, job, or NYSC schedule.',
    icon: Code2,
    badgeClass: 'bg-blue-100 text-blue-800',
    tint: 'from-blue-50/70 to-white',
  },
  {
    day: '24/7 Portal',
    duration: 'Self-Paced Production Builds',
    title: 'Build, Review & Deploy Live',
    description:
      'Work through structured coding milestones anytime, submit code for mentor reviews, and ship real Web or Mobile apps to your portfolio.',
    icon: Laptop,
    badgeClass: 'bg-amber-100 text-amber-900',
    tint: 'from-amber-50/70 to-white',
  },
];

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ audience }) => {
  const isUni = audience === 'uni';
  const activeRhythm = isUni ? uniWeeklyRhythm : weeklyRhythm;
  const nextCohort = getNextCohortInfo();
  const weeklyCarousel = useAutoCarousel({
    itemCount: activeRhythm.length,
    intervalMs: 4000,
    resumeAfterMs: 8000,
  });

  return (
    <section id="how-it-works" className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-700 mb-2">
              How a Typical Week Looks
            </p>
            <h2 className="text-[1.75rem] sm:text-4xl font-extrabold text-nax-navy leading-[1.12]">
              {isUni
                ? 'Flexible Mentor Booking Built Around Work & Lectures'
                : 'Fits Around School, Homework & Family Time'}
            </h2>
            <p className="text-slate-600 mt-2.5 text-[15px] sm:text-base">
              {isUni ? (
                <>
                  Commence on the <strong>first Friday or Saturday</strong> of your cohort, then
                  book mentors flexibly on your custom learning platform around work, lectures,
                  NYSC &amp; exams.
                </>
              ) : (
                <>
                  No weekday evening rush — live classes hold every{' '}
                  <strong>Friday &amp; Saturday</strong>, with flexible self-paced practice during
                  the week.
                </>
              )}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-2xl bg-amber-50/90 ring-1 ring-amber-200/80 px-4 py-2.5 text-xs sm:text-sm text-amber-950 shrink-0 self-start md:self-auto">
            <Calendar className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              Next Cohort: <strong className="text-nax-navy">{nextCohort.startDateLabel}</strong>
            </span>
          </div>
        </motion.div>

        {/* Mobile Swipe Hint */}
        <div className="flex items-center justify-between mb-2.5 md:hidden">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Weekly Rhythm ({weeklyCarousel.activeIndex + 1}/{weeklyRhythm.length})
          </span>
          <span className="text-[11px] font-semibold text-blue-600">
            {weeklyCarousel.isPaused ? 'Swipe cards →' : 'Auto-gliding · Swipe anytime'}
          </span>
        </div>

        {/* 3-Step Weekly Rhythm: Auto-Moving Swipeable Snap Carousel on Mobile, 3-Column Grid on Desktop */}
        <div
          ref={weeklyCarousel.containerRef}
          onScroll={weeklyCarousel.handleScroll}
          onTouchStart={weeklyCarousel.pauseInteraction}
          onPointerDown={weeklyCarousel.pauseInteraction}
          className="flex md:grid md:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-3"
        >
          {activeRhythm.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.day}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className={`snap-center shrink-0 w-[84%] sm:w-[68%] md:w-auto rounded-3xl bg-gradient-to-b ${item.tint} shadow-[0_8px_30px_rgb(11,31,58,0.06)] ring-1 ring-slate-900/5 p-6 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center text-xs font-extrabold uppercase tracking-wide px-3 py-1 rounded-full ${item.badgeClass}`}
                    >
                      {item.day}
                    </span>
                    <Icon className="w-5 h-5 text-slate-400" />
                  </div>
                  <p className="text-xs font-semibold text-slate-500 mb-1">{item.duration}</p>
                  <h3 className="text-lg font-extrabold text-nax-navy mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Indicator Dots */}
        <div className="flex md:hidden items-center justify-center gap-1.5 mt-2">
          {activeRhythm.map((item, idx) => {
            const active = weeklyCarousel.activeIndex === idx;
            return (
              <button
                key={item.day}
                type="button"
                aria-label={`View ${item.day}`}
                onClick={() => {
                  weeklyCarousel.pauseInteraction();
                  weeklyCarousel.scrollToIndex(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  active ? 'w-7 bg-blue-600' : 'w-2 bg-slate-300'
                }`}
              />
            );
          })}
        </div>

        {/* Bento-Style "Built for Nigerian Homes" Tiles */}
        <div className="mt-10 pt-8 border-t border-slate-100">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400 mb-4">
            Built for Nigerian Homes · {ACADEMY_CONFIG.location}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {homeFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.07 }}
                  className={`rounded-2xl p-4 sm:p-5 ring-1 flex items-start gap-3.5 ${feat.cardClass}`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${feat.iconClass}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[15px] font-bold text-nax-navy">{feat.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
