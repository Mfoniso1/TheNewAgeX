import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  ArrowRight,
  Clapperboard,
  Cpu,
  Bell,
  Code2,
  Keyboard,
  Star,
  LayoutGrid,
  ExternalLink,
  Globe,
  Smartphone,
  GraduationCap,
  Users,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  AgeGroupId,
  AudienceMode,
  PROGRAM_TRACKS,
  TrackId,
  UNI_TRACKS,
  UniTrackId,
  YAB_PORTAL_PILLARS,
  YAB_TIERS,
} from '@/src/config/academy';
import { useAutoCarousel } from '@/src/hooks/useAutoCarousel';

interface ExploreTracksSectionProps {
  audience: AudienceMode;
  onSelectAudience: (mode: AudienceMode) => void;
  selectedAge: AgeGroupId;
  onSelectAge: (age: AgeGroupId) => void;
  selectedUniTrack: UniTrackId;
  onSelectUniTrack: (track: UniTrackId) => void;
  onChoosePlanForAge: (age: AgeGroupId) => void;
  onChoosePlanForUni: (track: UniTrackId) => void;
  onOpenWaitlist: (trackId: TrackId, age: AgeGroupId) => void;
}

const ageTabs: { id: AgeGroupId; label: string; tierName: string }[] = [
  { id: '7-9', label: 'Ages 7–9', tierName: 'Explorers' },
  { id: '10-13', label: 'Ages 10–13', tierName: 'Builders' },
  { id: '14-17', label: 'Ages 14–17', tierName: 'Innovators' },
];

export const ExploreTracksSection: React.FC<ExploreTracksSectionProps> = ({
  audience,
  onSelectAudience,
  selectedAge,
  onSelectAge,
  selectedUniTrack,
  onSelectUniTrack,
  onChoosePlanForAge,
  onChoosePlanForUni,
  onOpenWaitlist,
}) => {
  const isUni = audience === 'uni';
  const tier = YAB_TIERS[selectedAge];
  const uniTrack = UNI_TRACKS[selectedUniTrack];
  const upcomingTracks = PROGRAM_TRACKS.slice(1);
  const upcomingCarousel = useAutoCarousel({
    itemCount: upcomingTracks.length,
    intervalMs: 4500,
    resumeAfterMs: 8000,
  });

  return (
    <section id="programs" className="py-14 sm:py-20 bg-nax-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Quick Audience Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-9"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-700 mb-2">
              {isUni
                ? 'Enrolling Now · University & Adults (18+) · Flexible Schedule'
                : 'Enrolling Now · Young App Builders (Ages 7–17)'}
            </p>
            <h2 className="text-[1.75rem] sm:text-4xl font-extrabold text-nax-navy leading-[1.12]">
              {isUni
                ? 'Choose Your 18+ Career Track'
                : "Tap Your Child's Age to See What They Will Build"}
            </h2>
            <p className="text-slate-600 mt-2.5 text-[15px] sm:text-base">
              {isUni
                ? 'Commence on the first Friday or Saturday of your cohort, then book flexible mentor sessions on your custom learning platform around work, lectures, or NYSC.'
                : 'Every student learns in an age-matched group so younger kids stay excited and teens are genuinely challenged.'}
            </p>
          </div>

          <div className="inline-flex rounded-2xl bg-white p-1 ring-1 ring-slate-900/5 shadow-xs self-start shrink-0">
            <button
              type="button"
              onClick={() => onSelectAudience('kids')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                !isUni ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-nax-navy'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>7–17 Kids</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectAudience('uni')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                isUni ? 'bg-nax-navy text-white' : 'text-slate-600 hover:text-nax-navy'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>18+ Uni &amp; Adults</span>
            </button>
          </div>
        </motion.div>

        {isUni ? (
          /* ===================== UNIVERSITY & 18+ TRACKS ===================== */
          <div className="space-y-6">
            {/* Track Switcher: Web Dev | Mobile Dev | Video Animation | Web + Mobile ★ */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 max-w-3xl bg-white p-1.5 rounded-2xl shadow-[0_6px_24px_rgba(11,31,58,0.06)] ring-1 ring-slate-900/5">
              {(
                ['web-dev', 'mobile-dev', 'video-animation', 'web-mobile-bundle'] as UniTrackId[]
              ).map((trackId) => {
                const active = selectedUniTrack === trackId;
                const Icon =
                  trackId === 'web-dev'
                    ? Globe
                    : trackId === 'mobile-dev'
                    ? Smartphone
                    : trackId === 'video-animation'
                    ? Clapperboard
                    : Star;
                const label =
                  trackId === 'web-dev'
                    ? 'Web Dev'
                    : trackId === 'mobile-dev'
                    ? 'Mobile Dev'
                    : trackId === 'video-animation'
                    ? 'Video Animation'
                    : 'Web + Mobile ★';
                return (
                  <button
                    key={trackId}
                    type="button"
                    onClick={() => onSelectUniTrack(trackId)}
                    className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-3 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-slate-700 hover:text-nax-navy'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="uniTrackPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className={`absolute inset-0 rounded-xl shadow-sm -z-10 ${
                          trackId === 'web-mobile-bundle'
                            ? 'bg-nax-navy'
                            : trackId === 'video-animation'
                            ? 'bg-violet-600'
                            : 'bg-blue-600'
                        }`}
                      />
                    )}
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedUniTrack}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
                className="nax-card p-5 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
                  {/* Left: Track Details & Stack */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-blue-50 ring-1 ring-blue-200/80 text-blue-700 flex items-center justify-center shrink-0">
                        {selectedUniTrack === 'web-dev' ? (
                          <Globe className="w-5 h-5" />
                        ) : selectedUniTrack === 'mobile-dev' ? (
                          <Smartphone className="w-5 h-5" />
                        ) : selectedUniTrack === 'video-animation' ? (
                          <Clapperboard className="w-5 h-5 text-violet-600" />
                        ) : (
                          <Star className="w-5 h-5 text-amber-500" />
                        )}
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                          {uniTrack.badge}
                        </p>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-nax-navy">
                          {uniTrack.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
                      {uniTrack.description}
                    </p>

                    {/* Tech Stack Chips */}
                    <div className="flex flex-wrap gap-2">
                      {uniTrack.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-nax-sky/80 ring-1 ring-blue-200/60 px-3 py-1 text-xs font-semibold text-nax-navy"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 mb-3">
                        Real Projects You Will Build &amp; Ship
                      </p>
                      <ul className="space-y-2.5">
                        {uniTrack.projects.map((proj) => (
                          <li
                            key={proj}
                            className="flex items-start gap-2.5 text-[15px] sm:text-base text-slate-800"
                          >
                            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-1" />
                            <span>{proj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-sm text-slate-500 border-l-2 border-amber-400 pl-3.5">
                      {uniTrack.outcome}
                    </p>
                  </div>

                  {/* Right: 18+ Learning Model & Tuition CTA */}
                  <div className="lg:col-span-5 rounded-2xl bg-nax-surface ring-1 ring-slate-900/5 p-5 sm:p-6 space-y-5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500 mb-3">
                        Built Around Work, Lectures &amp; NYSC
                      </p>
                      <ul className="space-y-2.5 text-sm text-slate-700">
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>Portal access activates on your cohort resumption day</strong>{' '}
                            (first Friday or Saturday of your chosen month)
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>Flexible mentor booking</strong> on your custom learning
                            platform (never clashes with lectures or exams)
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>24/7 custom portal access</strong> with guided milestones &amp;
                            code reviews
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>Verified certificate</strong> &amp; production portfolio
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-200/70 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs font-medium text-slate-500">
                          {selectedUniTrack === 'web-mobile-bundle' ? '1-Year Dual Bundle' : '18+ Tuition'}
                        </span>
                        <div className="text-right">
                          {selectedUniTrack === 'web-mobile-bundle' ? (
                            <>
                              <span className="font-mono tabular-price text-lg font-extrabold text-nax-navy">
                                ₦60,000
                                <span className="text-xs font-sans font-normal text-slate-500">/mo</span>
                              </span>
                              <p className="text-[11px] font-bold text-emerald-700">
                                1-Year Plan (₦720k · Save ₦240k)
                              </p>
                            </>
                          ) : selectedUniTrack === 'video-animation' ? (
                            <>
                              <span className="font-mono tabular-price text-lg font-extrabold text-nax-navy">
                                ₦30,000
                                <span className="text-xs font-sans font-normal text-slate-500">/mo</span>
                              </span>
                              <p className="text-[11px] font-bold text-emerald-700">
                                ₦25,000/mo on 1-Year Plan (₦300k)
                              </p>
                            </>
                          ) : (
                            <>
                              <span className="font-mono tabular-price text-lg font-extrabold text-nax-navy">
                                ₦40,000
                                <span className="text-xs font-sans font-normal text-slate-500">/mo</span>
                              </span>
                              <p className="text-[11px] font-bold text-emerald-700">
                                ₦35,000/mo on 1-Year Plan
                              </p>
                            </>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onChoosePlanForUni(selectedUniTrack)}
                        className="nax-btn-primary w-full text-sm sm:text-base py-3.5"
                      >
                        <span>
                          {selectedUniTrack === 'web-mobile-bundle'
                            ? 'See 1-Year Dual Bundle (₦60k/mo)'
                            : selectedUniTrack === 'video-animation'
                            ? 'See Video Animation Plans (₦30k/mo)'
                            : `Choose Plan for ${selectedUniTrack === 'web-dev' ? 'Web Dev' : 'Mobile Dev'}`}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          /* ===================== KIDS & TEENS (7–17) TRACKS ===================== */
          <>
            {/* Spring-Animated Age-Group Segmented Tabs */}
            <div
              id="track-matcher"
              className="grid grid-cols-3 gap-1.5 max-w-xl mb-6 bg-white p-1.5 rounded-2xl shadow-[0_6px_24px_rgba(11,31,58,0.06)] ring-1 ring-slate-900/5"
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
                    className={`relative z-10 rounded-xl px-2 py-2.5 sm:py-3 text-center transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-slate-700 hover:text-nax-navy'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="ageTabPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-blue-600 shadow-sm shadow-blue-600/25 -z-10"
                      />
                    )}
                    <span className="block text-xs sm:text-base font-extrabold leading-tight">
                      {tab.label}
                    </span>
                    <span
                      className={`block text-[10px] sm:text-xs font-medium mt-0.5 ${
                        active ? 'text-blue-100' : 'text-slate-500'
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
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="nax-card p-5 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-teal-50 ring-1 ring-teal-200/70 text-teal-700 flex items-center justify-center shrink-0">
                        <Code2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                          Coding &amp; App Building · Young App Builders
                        </p>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-nax-navy">
                          {tier.name} Track ({tier.ageLabel})
                        </h3>
                      </div>
                    </div>

                    <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
                      {tier.summary}
                    </p>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 mb-3">
                        Projects Your Child Will Create
                      </p>
                      <ul className="space-y-2.5">
                        {tier.projects.map((project) => (
                          <li
                            key={project}
                            className="flex items-start gap-2.5 text-[15px] sm:text-base text-slate-800"
                          >
                            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-1" />
                            <span>{project}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-sm text-slate-500 border-l-2 border-amber-400 pl-3.5">
                      {tier.outcome}
                    </p>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl bg-nax-surface ring-1 ring-slate-900/5 p-5 sm:p-6 space-y-5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500 mb-3">
                        Included Every Month
                      </p>
                      <ul className="space-y-2.5 text-sm text-slate-700">
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>2 live classes/week</strong> (Fridays &amp; Saturdays, 2 hrs
                            each)
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>24/7 Typing &amp; Coding Lab</strong> + 10 progressive
                            real-world projects on YAB
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>Memory Stars Recall Mode</strong> — kids code without peeking
                            (zero copy-paste)
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>100% recorded live classes</strong> for easy rewatch anytime
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-200/70 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs font-medium text-slate-500">Monthly Tuition</span>
                        <span className="font-mono tabular-price text-lg font-extrabold text-nax-navy">
                          ₦30,000
                          <span className="text-xs font-sans font-normal text-slate-500">/mo</span>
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

            {/* Inside Young App Builders: 3 Portal Pillars */}
            <div className="mt-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-700">
                  Included 24/7 · Inside the Young App Builders Learning Portal
                </p>
                <a
                  href={ACADEMY_CONFIG.studentPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
                >
                  <span>Preview Young App Builders Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {YAB_PORTAL_PILLARS.map((pillar, idx) => {
                  const PillarIcon = idx === 0 ? Keyboard : idx === 1 ? Star : LayoutGrid;
                  const badgeStyles =
                    idx === 0
                      ? 'bg-blue-50 text-blue-700 ring-blue-200/70'
                      : idx === 1
                      ? 'bg-amber-50 text-amber-800 ring-amber-200/70'
                      : 'bg-teal-50 text-teal-700 ring-teal-200/70';

                  return (
                    <div
                      key={pillar.title}
                      className="nax-card p-5 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="w-10 h-10 rounded-2xl bg-nax-surface ring-1 ring-slate-900/5 text-nax-navy flex items-center justify-center">
                            <PillarIcon className="w-5 h-5 text-blue-600" />
                          </div>
                          <span
                            className={`text-[10px] font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-full ring-1 ${badgeStyles}`}
                          >
                            {pillar.badge}
                          </span>
                        </div>
                        <h4 className="text-base font-extrabold text-nax-navy">{pillar.title}</h4>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Coming Next Auto-Carousel */}
            <div className="mt-9">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                  Coming Next at NAX Tech Academy
                </p>
                <span className="md:hidden text-[11px] font-semibold text-blue-600">
                  {upcomingCarousel.isPaused ? 'Swipe →' : 'Auto-gliding · Swipe'}
                </span>
              </div>

              <div
                ref={upcomingCarousel.containerRef}
                onScroll={upcomingCarousel.handleScroll}
                onTouchStart={upcomingCarousel.pauseInteraction}
                onPointerDown={upcomingCarousel.pauseInteraction}
                className="flex md:grid md:grid-cols-2 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-2"
              >
                {upcomingTracks.map((track) => {
                  const isAnimation = track.id === 'animation';
                  const Icon = isAnimation ? Clapperboard : Cpu;
                  return (
                    <div
                      key={track.id}
                      className="snap-center shrink-0 w-[85%] sm:w-[70%] md:w-auto nax-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                            isAnimation
                              ? 'bg-violet-100 text-violet-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-base font-extrabold text-nax-navy">
                            {track.title}{' '}
                            <span className="text-xs font-semibold text-slate-400">
                              · {track.softwareName}
                            </span>
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                            {track.tagline}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          upcomingCarousel.pauseInteraction();
                          onOpenWaitlist(track.id, selectedAge);
                        }}
                        className="nax-btn-secondary py-2.5 px-4 text-xs sm:text-sm shrink-0"
                      >
                        <Bell className="w-3.5 h-3.5" />
                        <span>Join Waitlist</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="flex md:hidden items-center justify-center gap-1.5 mt-2">
                {upcomingTracks.map((track, idx) => {
                  const active = upcomingCarousel.activeIndex === idx;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      aria-label={`View ${track.title}`}
                      onClick={() => {
                        upcomingCarousel.pauseInteraction();
                        upcomingCarousel.scrollToIndex(idx);
                      }}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        active ? 'w-7 bg-blue-600' : 'w-2 bg-slate-300'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
