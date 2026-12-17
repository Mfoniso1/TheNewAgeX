import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Clapperboard,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Bell,
  Sparkles,
} from 'lucide-react';
import {
  AgeGroupId,
  GoalId,
  PROGRAM_TRACKS,
  TrackId,
  YAB_TIERS,
} from '@/src/config/academy';

interface TrackMatcherSectionProps {
  selectedAge: AgeGroupId;
  onSelectAge: (age: AgeGroupId) => void;
  selectedGoal: GoalId;
  onSelectGoal: (goal: GoalId) => void;
  onStartYabEnrollment: (age: AgeGroupId) => void;
  onOpenWaitlist: (trackId: TrackId, age: AgeGroupId) => void;
}

const ageOptions: { id: AgeGroupId; label: string; tag: string }[] = [
  { id: '7-9', label: 'Ages 7–9', tag: 'Explorers' },
  { id: '10-13', label: 'Ages 10–13', tag: 'Builders' },
  { id: '14-17', label: 'Ages 14–17', tag: 'Innovators' },
];

const goalOptions: { id: GoalId; label: string; sub: string; icon: React.ElementType }[] = [
  {
    id: 'coding',
    label: 'Build Websites & Apps',
    sub: 'Young App Builders · Enrolling Now',
    icon: Code2,
  },
  {
    id: 'animation',
    label: 'Create Animations',
    sub: 'NAX Animation Studio · Coming Soon',
    icon: Clapperboard,
  },
  {
    id: 'robotics',
    label: 'Learn Robotics',
    sub: 'Buildray · Coming Soon',
    icon: Cpu,
  },
];

export const TrackMatcherSection: React.FC<TrackMatcherSectionProps> = ({
  selectedAge,
  onSelectAge,
  selectedGoal,
  onSelectGoal,
  onStartYabEnrollment,
  onOpenWaitlist,
}) => {
  const matchedTier = YAB_TIERS[selectedAge];
  const matchedTrack =
    PROGRAM_TRACKS.find((t) => t.goalId === selectedGoal) || PROGRAM_TRACKS[0];

  return (
    <section id="track-matcher" className="py-16 sm:py-20 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Step 1 · Discover &amp; Match
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950">
            Which Track Fits Your Child?
          </h2>
          <p className="text-slate-600 mt-3 text-base">
            Select your child&apos;s age group and learning interest to see the exact tier and
            projects waiting for them.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-5 space-y-6 bg-slate-50 border border-slate-200/90 rounded-2xl p-5 sm:p-6">
            {/* Age Group */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                1. Child&apos;s Age Group
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {ageOptions.map((age) => {
                  const active = selectedAge === age.id;
                  return (
                    <button
                      key={age.id}
                      type="button"
                      onClick={() => onSelectAge(age.id)}
                      className={`rounded-xl border px-3 py-3 text-center transition-all cursor-pointer ${
                        active
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-300'
                      }`}
                    >
                      <span className="block text-sm font-bold">{age.label}</span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          active ? 'text-emerald-100' : 'text-slate-500'
                        }`}
                      >
                        {age.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Goal */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                2. What Would They Love to Create?
              </p>
              <div className="space-y-2.5">
                {goalOptions.map((goal) => {
                  const Icon = goal.icon;
                  const active = selectedGoal === goal.id;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => onSelectGoal(goal.id)}
                      className={`w-full flex items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold">{goal.label}</p>
                        <p
                          className={`text-xs mt-0.5 ${
                            active ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {goal.sub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Instant Result Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {selectedGoal === 'coding' ? (
                <motion.div
                  key={`coding-${selectedAge}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-2xl border-2 border-emerald-500/30 bg-gradient-to-br from-emerald-50/60 via-white to-white p-6 sm:p-8 shadow-md shadow-emerald-900/5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                      Recommended Match · Enrolling Now
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      Powered by <strong className="text-slate-800">Young App Builders</strong>
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                    {matchedTier.name}{' '}
                    <span className="text-emerald-600">({matchedTier.ageLabel})</span>
                  </h3>
                  <p className="text-slate-600 mt-2 text-base">{matchedTier.summary}</p>

                  <div className="mt-6 bg-white border border-slate-200/80 rounded-xl p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      What Your Child Will Build
                    </p>
                    <ul className="space-y-2.5">
                      {matchedTier.projects.map((project) => (
                        <li key={project} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{project}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-sm text-slate-600 mt-4 italic">{matchedTier.outcome}</p>

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-slate-200/80">
                    <div>
                      <p className="text-xs text-slate-500">Tuition starts at</p>
                      <p className="text-lg font-extrabold text-slate-950 font-mono">
                        ₦30,000<span className="text-xs font-sans font-medium text-slate-500">/mo (up to 20% off longer plans)</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onStartYabEnrollment(selectedAge)}
                      className="nax-btn-primary text-sm sm:text-base"
                    >
                      <span>Choose Plan for {matchedTier.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={`${selectedGoal}-${selectedAge}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className={`rounded-2xl border-2 p-6 sm:p-8 shadow-md ${
                    selectedGoal === 'animation'
                      ? 'border-violet-200 bg-gradient-to-br from-violet-50/70 via-white to-white'
                      : 'border-amber-200 bg-gradient-to-br from-amber-50/70 via-white to-white'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                        selectedGoal === 'animation'
                          ? 'bg-violet-100 text-violet-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      Coming Soon · Waitlist Open
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      Powered by <strong className="text-slate-800">{matchedTrack.softwareName}</strong>
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                    {matchedTrack.title}
                  </h3>
                  <p className="text-slate-600 mt-2 text-base">{matchedTrack.description}</p>

                  <div className="mt-6 bg-white border border-slate-200/80 rounded-xl p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Planned Student Focus ({matchedTier.ageLabel})
                    </p>
                    <ul className="space-y-2.5">
                      {matchedTrack.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              selectedGoal === 'animation' ? 'text-violet-600' : 'text-amber-600'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-5 border-t border-slate-200/80">
                    <button
                      type="button"
                      onClick={() => onOpenWaitlist(matchedTrack.id, selectedAge)}
                      className="nax-btn-dark text-sm sm:text-base"
                    >
                      <Bell className="w-4 h-4" />
                      <span>Join {matchedTrack.softwareName} Waitlist</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectGoal('coding')}
                      className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-4 cursor-pointer text-left sm:text-right"
                    >
                      Or start now with Young App Builders →
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
