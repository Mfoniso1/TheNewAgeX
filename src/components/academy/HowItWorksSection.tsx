import React from 'react';
import {
  Video,
  Code2,
  Laptop,
  PlayCircle,
  Wifi,
  Tablet,
  Calendar,
} from 'lucide-react';
import { ACADEMY_CONFIG, getNextCohortInfo } from '@/src/config/academy';

const weeklyRhythm = [
  {
    day: 'Friday',
    duration: '2 Hours · Live Online',
    title: 'Learn a New Skill Live',
    description:
      'Your child joins a small live class (max 20 students) where our instructor introduces the week’s coding concept step-by-step.',
    icon: Video,
    badgeClass: 'bg-emerald-100 text-emerald-800',
  },
  {
    day: 'Saturday',
    duration: '2 Hours · Live Online',
    title: 'Guided Build & Q&A',
    description:
      'Students build their weekly project live with instructor guidance, fix bugs together, and share what they created.',
    icon: Code2,
    badgeClass: 'bg-blue-100 text-blue-800',
  },
  {
    day: 'Mon – Thu',
    duration: '2+ Days · Self-Paced on YAB',
    title: 'Practice & Earn Badges',
    description:
      'Between live classes, students spend at least 2 days at their own pace on Young App Builders finishing mini-projects, typing drills, and quizzes.',
    icon: Laptop,
    badgeClass: 'bg-amber-100 text-amber-800',
  },
];

const homeFeatures = [
  {
    icon: PlayCircle,
    title: 'NEPA / Network? No Problem.',
    description:
      'Every Friday & Saturday live session is 100% recorded so your child can rewatch anytime on Young App Builders.',
  },
  {
    icon: Wifi,
    title: 'Low-Data Friendly (~500MB)',
    description:
      'Live classes use roughly 500MB per session and run smoothly on standard Nigerian 4G, hotspot, or MiFi.',
  },
  {
    icon: Tablet,
    title: 'Laptop or Tablet + Keyboard',
    description:
      'Works on any Windows, Mac, or Chromebook laptop/desktop — or an iPad/tablet paired with an external keyboard.',
  },
];

export const HowItWorksSection: React.FC = () => {
  const nextCohort = getNextCohortInfo();

  return (
    <section id="how-it-works" className="py-14 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
              How a Typical Week Looks
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950">
              Fits Around School, Homework &amp; Family Time
            </h2>
            <p className="text-slate-600 mt-2.5 text-sm sm:text-base">
              No weekday evening rush — live classes hold every <strong>Friday &amp; Saturday</strong>,
              with flexible self-paced practice during the week.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-xs sm:text-sm text-slate-700 shrink-0 self-start md:self-auto">
            <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Next Cohort: <strong className="text-slate-950">{nextCohort.startDateLabel}</strong>
            </span>
          </div>
        </div>

        {/* 3-Step Weekly Rhythm */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {weeklyRhythm.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.day}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide px-3 py-1 rounded-full ${item.badgeClass}`}
                    >
                      {item.day}
                    </span>
                    <Icon className="w-5 h-5 text-slate-400" />
                  </div>
                  <p className="text-xs font-semibold text-slate-500 mb-1">{item.duration}</p>
                  <h3 className="text-lg font-extrabold text-slate-950 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Built for Nigerian Homes (Clean Light 3-Column Row) */}
        <div className="mt-10 pt-10 border-t border-slate-200/80">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-5">
            Built for Nigerian Homes · {ACADEMY_CONFIG.location}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {homeFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-950">{feat.title}</h4>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
