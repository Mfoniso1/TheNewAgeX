import React from 'react';
import {
  Code2,
  Clapperboard,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Bell,
  Layers,
} from 'lucide-react';
import {
  AgeGroupId,
  PROGRAM_TRACKS,
  TrackId,
  YAB_TIERS,
} from '@/src/config/academy';

interface ProgramsSectionProps {
  onEnrollYab: (age?: AgeGroupId) => void;
  onJoinWaitlist: (trackId: TrackId) => void;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({
  onEnrollYab,
  onJoinWaitlist,
}) => {
  const yabTrack = PROGRAM_TRACKS[0];
  const upcomingTracks = PROGRAM_TRACKS.slice(1);
  const tiers = Object.values(YAB_TIERS);

  return (
    <section id="programs" className="py-16 sm:py-20 bg-nax-surface border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
            <Layers className="w-3.5 h-3.5" />
            Step 2 · Software-Powered Tracks
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950">
            A Multi-Year Tech Academy Built on Dedicated Learning Platforms
          </h2>
          <p className="text-slate-600 mt-3 text-base sm:text-lg">
            Every NAX Academy program is framed around what your child will create, powered by its
            own student software platform. Enroll in <strong>Young App Builders</strong> today and
            join the waitlist for upcoming tracks.
          </p>
        </div>

        {/* Flagship Track 1: Young App Builders */}
        <div className="rounded-3xl bg-white border-2 border-emerald-500/40 shadow-lg shadow-emerald-950/5 overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-white">
            <div className="flex items-center gap-2.5">
              <Code2 className="w-5 h-5" />
              <span className="font-bold text-sm sm:text-base">
                Track 1: {yabTrack.title}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white text-emerald-800 text-xs font-extrabold uppercase tracking-wide px-3 py-1">
                Enrolling Now · Flagship
              </span>
              <span className="rounded-full bg-white/15 text-white text-xs font-semibold px-3 py-1">
                {yabTrack.ageRange}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Overview & What's Included */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    Powered by {yabTrack.softwareName} ({yabTrack.softwareShort})
                  </p>
                  <h3 className="text-2xl font-extrabold text-slate-950 mt-1">
                    {yabTrack.tagline}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                    {yabTrack.description}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    What&apos;s Included
                  </p>
                  <ul className="space-y-2.5">
                    {yabTrack.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onEnrollYab()}
                  className="nax-btn-primary w-full sm:w-auto text-base py-3.5 px-7"
                >
                  <span>{yabTrack.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* 3 Age-Matched Learning Tiers */}
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Age-Matched Learning Tiers (No Prior Coding Experience Required)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {tiers.map((tier, index) => (
                    <div
                      key={tier.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-emerald-300 hover:shadow-md transition-all p-5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                            Tier {index + 1}
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            {tier.ageLabel}
                          </span>
                        </div>
                        <h4 className="text-lg font-extrabold text-slate-950">{tier.name}</h4>
                        <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                          {tier.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onEnrollYab(tier.id)}
                        className="mt-5 text-xs font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Enroll for {tier.ageLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Tracks 2 & 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {upcomingTracks.map((track, idx) => {
            const isAnimation = track.id === 'animation';
            const Icon = isAnimation ? Clapperboard : Cpu;
            return (
              <div
                key={track.id}
                className="nax-card p-6 sm:p-7 flex flex-col justify-between hover:border-slate-300"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isAnimation
                            ? 'bg-violet-100 text-violet-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-500">
                          Track {idx + 2} · Powered by{' '}
                          <strong className="text-slate-800">{track.softwareName}</strong>
                        </p>
                        <h3 className="text-xl font-extrabold text-slate-950">{track.title}</h3>
                      </div>
                    </div>

                    <span
                      className={`text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full ${
                        isAnimation
                          ? 'bg-violet-50 text-violet-700 border border-violet-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      Coming Soon · Waitlist Open
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {track.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {track.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            isAnimation ? 'text-violet-600' : 'text-amber-600'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-500">{track.ageRange}</span>
                  <button
                    type="button"
                    onClick={() => onJoinWaitlist(track.id)}
                    className="nax-btn-secondary py-2.5 px-5 text-sm"
                  >
                    <Bell className="w-4 h-4" />
                    <span>{track.ctaLabel}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
