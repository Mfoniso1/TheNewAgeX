import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  MessageCircle,
  ShieldCheck,
  Award,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  getFreeTrialWhatsAppUrl,
  getNextCohortInfo,
} from '@/src/config/academy';

interface HeroSectionProps {
  onChoosePlan: () => void;
}

const previewSamples = {
  explorer: {
    tabLabel: 'Age 9 · Explorer',
    fileName: 'my-pet-page.html',
    badge: 'First Webpage Badge',
    codeLines: [
      '<h1>Hi, I am Chidi!</h1>',
      '<p>I built this page in YAB.</p>',
      '<button>Say Hello</button>',
    ],
    previewTitle: 'Hi, I am Chidi!',
    previewSub: 'I built this page in YAB.',
    previewButton: 'Say Hello',
    accentBg: 'from-emerald-50 to-teal-50',
    accentText: 'text-emerald-700',
  },
  innovator: {
    tabLabel: 'Age 14 · Innovator',
    fileName: 'study-timer.html',
    badge: 'Live Portfolio App',
    codeLines: [
      '<section class="timer">',
      '  <h2>Math Study Timer</h2>',
      '  <span>25:00 · Focus Mode</span>',
      '</section>',
    ],
    previewTitle: 'Math Study Timer',
    previewSub: '25:00 · Focus Mode Active',
    previewButton: 'Start Session',
    accentBg: 'from-blue-50 to-indigo-50',
    accentText: 'text-blue-700',
  },
} as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ onChoosePlan }) => {
  const [activeSample, setActiveSample] = useState<'explorer' | 'innovator'>('explorer');
  const nextCohort = getNextCohortInfo();
  const freeTrialUrl = getFreeTrialWhatsAppUrl();
  const sample = previewSamples[activeSample];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-nax-sky/60 via-white to-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 space-y-5"
          >
            {/* Single Clean Cohort Pill (Warm Amber Highlight) */}
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-amber-900">
              <Calendar className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>{nextCohort.shortLabel}</span>
            </div>

            {/* Warm, Clear Parent Headline */}
            <h1 className="text-3xl sm:text-5xl font-extrabold text-nax-navy leading-[1.12] tracking-tight">
              Turn Your Child&apos;s Screen Time Into{' '}
              <span className="text-blue-600">Real App-Building Skills.</span>
            </h1>

            {/* Concise Parent-First Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Live, instructor-led online coding classes at{' '}
              <strong className="text-nax-navy">{ACADEMY_CONFIG.brandName}</strong> for ages{' '}
              <strong>7–17</strong> on <strong className="text-nax-navy">Young App Builders</strong>{' '}
              — Fridays &amp; Saturdays (2 hrs each), with recorded replays and real apps they can
              proudly show you.
            </p>

            {/* 2 Crisp Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onChoosePlan}
                className="nax-btn-primary text-base py-3.5 px-7"
              >
                <span>Choose a Plan · ₦30k/mo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={freeTrialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nax-btn-whatsapp text-base py-3.5 px-6"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book Free 30-Min Trial</span>
              </a>
            </div>

            {/* Understated Trust Line */}
            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-500 border-t border-slate-100">
              <span className="inline-flex items-center gap-1.5 font-medium text-nax-navy">
                <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
                {ACADEMY_CONFIG.parentCompany} ({ACADEMY_CONFIG.rcNumber})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                No prior coding needed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                100% recorded classes
              </span>
            </div>
          </motion.div>

          {/* Right Realistic Young App Builders Workspace Preview */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl bg-nax-navy p-3 sm:p-4 shadow-2xl shadow-nax-navy/15 border border-slate-800">
              {/* Browser Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400">
                    Young App Builders · {sample.fileName}
                  </span>
                </div>

                {/* Toggle Student Example */}
                <div className="inline-flex rounded-lg bg-slate-900 p-0.5 border border-slate-800">
                  {(['explorer', 'innovator'] as const).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveSample(key)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                        activeSample === key
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {previewSamples[key].tabLabel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Split Workspace: Code -> Live Output */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSample}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3"
                >
                  {/* Left: Student Code */}
                  <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
                        1. Student Writes Real Code
                      </p>
                      <div className="font-mono text-xs leading-6 text-emerald-300 space-y-0.5">
                        {sample.codeLines.map((line, idx) => (
                          <div key={idx} className="flex gap-2.5">
                            <span className="text-slate-600 select-none">{idx + 1}</span>
                            <span className="break-all">{line}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-1.5 text-[11px] text-slate-400">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Guided step-by-step by live instructor</span>
                    </div>
                  </div>

                  {/* Right: Live Webpage Preview */}
                  <div
                    className={`rounded-2xl bg-gradient-to-br ${sample.accentBg} p-4 flex flex-col justify-between border border-white/60`}
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-3">
                        2. Instant Live Result
                      </p>
                      <div className="rounded-xl bg-white p-4 shadow-sm border border-slate-200/80 space-y-2">
                        <h3 className="text-base font-extrabold text-slate-950">
                          {sample.previewTitle}
                        </h3>
                        <p className="text-xs text-slate-600">{sample.previewSub}</p>
                        <span className="inline-block mt-1 rounded-lg bg-blue-600 text-white text-[11px] font-semibold px-3 py-1.5">
                          {sample.previewButton}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-xl bg-white/90 border border-slate-200/80 px-3 py-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${sample.accentText}`}
                      >
                        <Award className="w-3.5 h-3.5 shrink-0" />
                        {sample.badge}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-500">Earned!</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
