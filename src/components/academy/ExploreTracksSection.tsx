import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  ArrowRight,
  Clapperboard,
  Cpu,
  Bell,
  Code2,
} from 'lucide-react';
import {
  AgeGroupId,
  PROGRAM_TRACKS,
  TrackId,
  YAB_TIERS,
} from '@/src/config/academy';

interface ExploreTracksSectionProps {
  selectedAge: AgeGroupId;
  onSelectAge: (age: AgeGroupId) => void;
  onChoosePlanForAge: (age: AgeGroupId) => void;
  onOpenWaitlist: (trackId: TrackId, age: AgeGroupId) => void;
}

const ageTabs: { id: AgeGroupId; label: string; tierName: string }[] = [
  { id: '7-9', label: 'Ages 7–9', tierName: 'Explorers' },
  { id: '10-13', label: 'Ages 10–13', tierName: 'Builders' },
  { id: '14-17', label: 'Ages 14–17', tierName: 'Innovators' },
];

export const ExploreTracksSection: React.FC<ExploreTracksSectionProps> = ({
  selectedAge,
  onSelectAge,
  onChoosePlanForAge,
  onOpenWaitlist,
}) => {
  const tier = YAB_TIERS[selectedAge];
  const upcomingTracks = PROGRAM_TRACKS.slice(1); // Animation Studio & Buildray

  return (
    <section
      id="programs"
      className="py-14 sm:py-20 bg-nax-surface border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
            Enrolling Now · Young App Builders (YAB)
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950">
            Tap Your Child&apos;s Age to See What They Will Build
          </h2>
          <p className="text-slate-600 mt-2.5 text-sm sm:text-base">
            Every student learns in an age-matched group so younger kids stay excited and teens are
            genuinely challenged.
          </p>
        </div>

        {/* Age-Group Segmented Tabs */}
        <div
          id="track-matcher"
          className="grid grid-cols-3 gap-2 sm:gap-3 max-w-xl mb-6"
          role="tablist"
          aria-label="Select child age group"
        >
          {ageTabs.map((tab) => {
            const active = selectedAge === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectAge(tab.id)}
                className={`rounded-2xl border-2 px-3 py-3 sm:py-3.5 text-center transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-300'
                }`}
              >
                <span className="block text-sm sm:text-base font-extrabold">{tab.label}</span>
                <span
                  className={`block text-[11px] sm:text-xs font-medium mt-0.5 ${
                    active ? 'text-emerald-100' : 'text-slate-500'
                  }`}
                >
                  {tab.tierName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Young App Builders Tier Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedAge}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="rounded-3xl bg-white border border-slate-200 shadow-md shadow-slate-900/5 p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Tier Summary & Projects */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-emerald-700">
                      Coding &amp; App Building · Powered by Young App Builders
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                      {tier.name} Track ({tier.ageLabel})
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {tier.summary}
                </p>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Projects Your Child Will Create
                  </p>
                  <ul className="space-y-2.5">
                    {tier.projects.map((project) => (
                      <li
                        key={project}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                        <span>{project}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-sm text-slate-500 border-l-2 border-emerald-500 pl-3.5">
                  {tier.outcome}
                </p>
              </div>

              {/* Right: What's Included + Direct CTA */}
              <div className="lg:col-span-5 rounded-2xl bg-slate-50 border border-slate-200/80 p-5 sm:p-6 space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Included Every Month
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>2 live classes/week</strong> (Fridays &amp; Saturdays, 2 hrs each)
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>24/7 Young App Builders portal</strong> for weekly projects &amp;
                        quizzes
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>100% recorded live classes</strong> for easy rewatch anytime
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>Parent progress updates</strong> &amp; digital certificates
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium text-slate-500">Tuition</span>
                    <span className="font-mono text-lg font-extrabold text-slate-950">
                      ₦30,000<span className="text-xs font-sans font-normal text-slate-500">/mo</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onChoosePlanForAge(selectedAge)}
                    className="nax-btn-primary w-full text-sm sm:text-base py-3.5"
                  >
                    <span>See Plans for {tier.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Compact "Coming Next at NAX Academy" Strip */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Coming Next at NAX Academy (Priority Waitlist Open)
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingTracks.map((track) => {
              const isAnimation = track.id === 'animation';
              const Icon = isAnimation ? Clapperboard : Cpu;
              return (
                <div
                  key={track.id}
                  className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isAnimation
                          ? 'bg-violet-100 text-violet-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-extrabold text-slate-950">
                        {track.title}{' '}
                        <span className="text-xs font-semibold text-slate-400">
                          · {track.softwareName}
                        </span>
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{track.tagline}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenWaitlist(track.id, selectedAge)}
                    className="nax-btn-secondary py-2 px-4 text-xs sm:text-sm shrink-0"
                  >
                    <Bell className="w-3.5 h-3.5" />
                    <span>Join Waitlist</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
