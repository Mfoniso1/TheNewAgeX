import React, { useState, useEffect } from 'react';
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

const rotatingSkills = [
  { text: 'Real Apps.', color: 'text-blue-600' },
  { text: 'Live Websites.', color: 'text-teal-600' },
  { text: 'Animations.', color: 'text-violet-600' },
  { text: 'Smart Tech.', color: 'text-amber-600' },
];

const previewSamples = {
  explorer: {
    tabLabel: 'Age 9 · Starter',
    fileName: 'homework-timetable.html',
    badge: 'Memory Star Earned',
    codeLines: [
      '<header><h1>Homework Board</h1></header>',
      '<ul>',
      '  <li>Thu: Math Worksheet</li>',
      '  <li>Fri: Science Quiz ★</li>',
      '</ul>',
    ],
    previewTitle: 'Homework & Exam Board',
    previewSub: 'Thu: Math Worksheet · Fri: Science Quiz',
    previewButton: 'Mark Done ✓',
    accentBg: 'from-sky-50 via-white to-teal-50/70',
    accentText: 'text-teal-700',
  },
  innovator: {
    tabLabel: 'Age 13 · Builder',
    fileName: 'rainy-day-safety.html',
    badge: 'Project 5 · Community',
    codeLines: [
      '<section class="alert">',
      '  <h2>Rainy-Day Road Board</h2>',
      '  <span class="safe">Main Rd: Dry</span>',
      '</section>',
    ],
    previewTitle: 'Rainy-Day Road Safety',
    previewSub: 'Port Harcourt / Lagos · Main Rd: Clear & Dry',
    previewButton: 'Check Safe Route',
    accentBg: 'from-blue-50 via-white to-indigo-50/70',
    accentText: 'text-blue-700',
  },
} as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ onChoosePlan }) => {
  const [activeSample, setActiveSample] = useState<'explorer' | 'innovator'>('explorer');
  const [skillIndex, setSkillIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSkillIndex((prev) => (prev + 1) % rotatingSkills.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const nextCohort = getNextCohortInfo();
  const freeTrialUrl = getFreeTrialWhatsAppUrl();
  const sample = previewSamples[activeSample];
  const currentSkill = rotatingSkills[skillIndex];

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Subtle Ambient Mesh Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-sky-200/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-amber-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-72 h-72 rounded-full bg-teal-200/25 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-5"
          >
            {/* Single Clean Cohort Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50/90 ring-1 ring-amber-200/80 px-3.5 py-1.5 text-xs font-semibold text-amber-900 shadow-2xs">
              <Calendar className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>{nextCohort.shortLabel}</span>
            </div>

            {/* Expressive Headline with Smooth Rotating Skill Phrase */}
            <h1 className="text-[2.1rem] sm:text-5xl lg:text-[3.35rem] font-extrabold text-nax-navy leading-[1.07] tracking-[-0.03em]">
              Turn Your Child&apos;s Screen Time Into Building{' '}
              <span className="inline-block relative h-[1.18em] align-bottom overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentSkill.text}
                    initial={{ y: '100%', opacity: 0, filter: 'blur(4px)' }}
                    animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: '-100%', opacity: 0, filter: 'blur(4px)' }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    className={`inline-block ${currentSkill.color}`}
                  >
                    {currentSkill.text}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            {/* Crisp Parent-First Subheadline */}
            <p className="text-[15px] sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Live, instructor-led online classes at{' '}
              <strong className="text-nax-navy">{ACADEMY_CONFIG.brandName}</strong> for ages{' '}
              <strong>7–17</strong> on <strong className="text-nax-navy">Young App Builders</strong>{' '}
              — Fridays &amp; Saturdays (2 hrs each), with recorded replays and real projects they
              can proudly show you.
            </p>

            {/* 2 Tactile Mobile-Ready CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onChoosePlan}
                className="nax-btn-primary text-[15px] sm:text-base py-3.5 px-7"
              >
                <span>Choose a Plan · ₦30k/mo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={freeTrialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nax-btn-whatsapp text-[15px] sm:text-base py-3.5 px-6"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book Free 30-Min Trial</span>
              </a>
            </div>

            {/* Understated Trust Line */}
            <div className="pt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-500 border-t border-slate-100">
              <span className="inline-flex items-center gap-1.5 font-semibold text-nax-navy">
                <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
                {ACADEMY_CONFIG.parentCompany} ({ACADEMY_CONFIG.rcNumber})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                No prior coding needed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                100% recorded
              </span>
            </div>
          </motion.div>

          {/* Right Elevated Young App Builders Workspace Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="rounded-[28px] bg-nax-navy p-3 sm:p-4 shadow-[0_24px_60px_rgba(11,31,58,0.22)] ring-1 ring-white/10">
              {/* Browser Top Bar with Spring Sliding Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-1.5 text-[11px] sm:text-xs font-mono text-slate-300/80">
                    YAB · {sample.fileName}
                  </span>
                </div>

                {/* Spring Sliding Pill Toggle */}
                <div className="relative inline-flex rounded-xl bg-white/10 p-1">
                  {(['explorer', 'innovator'] as const).map((key) => {
                    const isActive = activeSample === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveSample(key)}
                        className={`relative z-10 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                          isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="heroPreviewTab"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-blue-600 shadow-sm -z-10"
                          />
                        )}
                        {previewSamples[key].tabLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Split Workspace: Code -> Live Output */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSample}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3"
                >
                  {/* Left: Student Code */}
                  <div className="rounded-2xl bg-slate-950/70 ring-1 ring-white/10 p-4 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                        1. Student Writes Real Code
                      </p>
                      <div className="font-mono text-xs leading-6 text-sky-300 space-y-0.5">
                        {sample.codeLines.map((line, idx) => (
                          <div key={idx} className="flex gap-2.5">
                            <span className="text-slate-600 select-none">{idx + 1}</span>
                            <span className="break-all">{line}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-slate-300">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>Guided step-by-step live</span>
                    </div>
                  </div>

                  {/* Right: Live Webpage Preview */}
                  <div
                    className={`rounded-2xl bg-gradient-to-br ${sample.accentBg} p-4 flex flex-col justify-between`}
                  >
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                        2. Instant Live Result
                      </p>
                      <div className="rounded-2xl bg-white p-4 shadow-[0_8px_24px_rgba(11,31,58,0.08)] ring-1 ring-slate-900/5 space-y-2">
                        <h3 className="text-base font-extrabold text-nax-navy">
                          {sample.previewTitle}
                        </h3>
                        <p className="text-xs text-slate-600">{sample.previewSub}</p>
                        <span className="inline-block mt-1 rounded-xl bg-blue-600 text-white text-[11px] font-semibold px-3 py-1.5 shadow-xs">
                          {sample.previewButton}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-xl bg-white/95 ring-1 ring-slate-900/5 px-3 py-2 shadow-2xs">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${sample.accentText}`}
                      >
                        <Award className="w-3.5 h-3.5 shrink-0" />
                        {sample.badge}
                      </span>
                      <span className="text-[10px] font-bold text-amber-600">Earned ★</span>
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
