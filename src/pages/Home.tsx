import React, { useState } from 'react';
import {
  AgeGroupId,
  COHORTS_2027,
  MonthlyCohort,
  PRICING_PLANS,
  PricingPlan,
  PromoCodeRule,
  TrackId,
  YAB_TIERS,
  getActiveCohort,
} from '@/src/config/academy';
import { HeroSection } from '@/src/components/academy/HeroSection';
import { ExploreTracksSection } from '@/src/components/academy/ExploreTracksSection';
import { HowItWorksSection } from '@/src/components/academy/HowItWorksSection';
import { CohortsCalendarSection } from '@/src/components/academy/CohortsCalendarSection';
import { PricingSection } from '@/src/components/academy/PricingSection';
import { SocialProofSection } from '@/src/components/academy/SocialProofSection';
import { FaqSection } from '@/src/components/academy/FaqSection';
import { EnrollmentDrawer } from '@/src/components/academy/EnrollmentDrawer';
import { WaitlistModal, WaitlistTarget } from '@/src/components/academy/WaitlistModal';
import { FloatingWhatsAppButton } from '@/src/components/academy/FloatingWhatsAppButton';
import { MobileStickyBar } from '@/src/components/academy/MobileStickyBar';
import {
  VoiceAdvisorWidget,
  VoiceAgentAction,
} from '@/src/components/academy/VoiceAdvisorWidget';

export const Home = () => {
  // Interactive Age Tier state
  const [selectedAge, setSelectedAge] = useState<AgeGroupId>('10-13');

  // Interactive Pricing & Promo state (starts at 1 Month for mobile carousel glide -> 3, 4, 6, 12 Mo)
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan>(PRICING_PLANS[0]);
  const [appliedPromo, setAppliedPromo] = useState<PromoCodeRule | null>(null);

  // Selected 2027 Cohort state
  const [selectedCohort, setSelectedCohort] = useState<MonthlyCohort>(() => getActiveCohort());

  // Enrollment Drawer & Waitlist Modal state
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);
  const [waitlistTarget, setWaitlistTarget] = useState<WaitlistTarget | null>(null);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleChoosePlanForAge = (age: AgeGroupId) => {
    setSelectedAge(age);
    scrollToSection('#pricing');
  };

  const handleOpenTrackWaitlist = (trackId: TrackId, age?: AgeGroupId) => {
    if (age) setSelectedAge(age);
    setWaitlistTarget({ kind: 'track', trackId });
  };

  const handleEnrollCohort = (cohort: MonthlyCohort) => {
    setSelectedCohort(cohort);
    scrollToSection('#pricing');
  };

  const handleOpenCohortWaitlist = (cohort: MonthlyCohort) => {
    setWaitlistTarget({ kind: 'cohort', cohort });
  };

  // Real-time page navigation & deal-closing actions triggered by NAX Voice Advisor
  const handleVoiceAction = (action: VoiceAgentAction): string | null => {
    switch (action.type) {
      case 'scroll_to_section': {
        const target = action.target || '#programs';
        scrollToSection(target);
        return `Scrolled to ${target.replace('#', '').replace('-', ' ')}`;
      }
      case 'select_age_tier': {
        const age = action.target as AgeGroupId;
        if (age && YAB_TIERS[age]) {
          setSelectedAge(age);
          scrollToSection('#programs');
          return `Switched to ${YAB_TIERS[age].name} (${YAB_TIERS[age].ageLabel})`;
        }
        return null;
      }
      case 'select_plan': {
        const found = PRICING_PLANS.find((p) => p.id === action.target);
        if (found) {
          setSelectedPlan(found);
          scrollToSection('#pricing');
          return `Selected ${found.label} Plan`;
        }
        return null;
      }
      case 'open_enrollment': {
        if (action.target && action.target !== 'current') {
          const found = PRICING_PLANS.find((p) => p.id === action.target);
          if (found) setSelectedPlan(found);
        }
        setIsEnrollmentOpen(true);
        return 'Opened Enrollment Sheet';
      }
      case 'open_cohort_waitlist': {
        const foundCohort = COHORTS_2027.find((c) => c.id === action.target);
        if (foundCohort) {
          setWaitlistTarget({ kind: 'cohort', cohort: foundCohort });
          return `Opened ${foundCohort.monthYear} Waitlist`;
        }
        scrollToSection('#cohorts');
        return 'Opened 2027 Cohort Calendar';
      }
      case 'open_track_waitlist': {
        const trackId = action.target === 'robotics' ? 'robotics' : 'animation';
        setWaitlistTarget({ kind: 'track', trackId });
        return `Opened ${trackId === 'robotics' ? 'Buildray' : 'NAX Animation Studio'} Waitlist`;
      }
      default:
        return null;
    }
  };

  return (
    <div className="bg-nax-surface pb-16 md:pb-0">
      {/* 1. Calm, High-Trust Hero + Interactive Young App Builders Workspace Preview */}
      <HeroSection onChoosePlan={() => scrollToSection('#pricing')} />

      {/* 2. Unified Interactive Age Explorer (YAB) + Compact Coming-Next Waitlist Strip */}
      <ExploreTracksSection
        selectedAge={selectedAge}
        onSelectAge={setSelectedAge}
        onChoosePlanForAge={handleChoosePlanForAge}
        onOpenWaitlist={handleOpenTrackWaitlist}
      />

      {/* 3. Typical Week Rhythm (Fri / Sat / Mon-Thu) + Built for Nigerian Homes */}
      <HowItWorksSection />

      {/* 4. 2027 Monthly Cohort Calendar (Q1-Q4 + Per-Month Waitlist) */}
      <CohortsCalendarSection
        onEnrollCohort={handleEnrollCohort}
        onJoinCohortWaitlist={handleOpenCohortWaitlist}
      />

      {/* 5. Instant Mobile Auto-Carousel & Desktop Pricing Calculator */}
      <PricingSection
        selectedPlan={selectedPlan}
        onSelectPlan={setSelectedPlan}
        appliedPromo={appliedPromo}
        onApplyPromo={setAppliedPromo}
        onEnrollSelected={() => setIsEnrollmentOpen(true)}
        isEnrollmentOpen={isEnrollmentOpen}
      />

      {/* 6. CMS-Driven Social Proof (Projects, Testimonials, Instructors) */}
      <SocialProofSection />

      {/* 7. Parent Trust & FAQ */}
      <FaqSection />

      {/* NAX Voice Advisor (OpenRouter + Live Page Navigation) */}
      <VoiceAdvisorWidget onExecuteAction={handleVoiceAction} />

      {/* Desktop Floating WhatsApp Button */}
      <FloatingWhatsAppButton />

      {/* Mobile Sticky Bottom Action Bar */}
      <MobileStickyBar
        selectedPlan={selectedPlan}
        appliedPromo={appliedPromo}
        onEnroll={() => setIsEnrollmentOpen(true)}
      />

      {/* Parent Enrollment Drawer / Mobile Bottom Sheet */}
      <EnrollmentDrawer
        isOpen={isEnrollmentOpen}
        onClose={() => setIsEnrollmentOpen(false)}
        selectedPlan={selectedPlan}
        onSelectPlan={setSelectedPlan}
        selectedCohort={selectedCohort}
        onSelectCohort={setSelectedCohort}
        appliedPromo={appliedPromo}
        defaultAgeGroup={selectedAge}
      />

      {/* Track & Monthly Cohort Waitlist Modal */}
      <WaitlistModal
        isOpen={waitlistTarget !== null}
        target={waitlistTarget}
        defaultAgeGroup={selectedAge}
        onClose={() => setWaitlistTarget(null)}
      />
    </div>
  );
};
