import React, { useState, useEffect } from 'react';
import {
  AgeGroupId,
  AudienceMode,
  COHORTS_2027,
  MonthlyCohort,
  PRICING_PLANS,
  PricingPlan,
  PromoCodeRule,
  TrackId,
  UNI_ANIMATION_PRICING_PLANS,
  UNI_BUNDLE_PRICING_PLANS,
  UNI_PRICING_PLANS,
  UniTrackId,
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
import { AudienceGateModal } from '@/src/components/academy/AudienceGateModal';

function getInitialTrackFromUrl(): AudienceMode | null {
  if (typeof window === 'undefined') return null;
  const param = new URLSearchParams(window.location.search).get('track')?.toLowerCase();
  if (param === 'uni' || param === '18plus' || param === 'adults' || param === 'adult') {
    return 'uni';
  }
  if (param === 'kids' || param === 'teens' || param === 'yab') {
    return 'kids';
  }
  return null;
}

export const Home = () => {
  const urlTrack = getInitialTrackFromUrl();

  // Dual Audience state: Kids & Teens (7-17) | University & Adults (18+)
  const [audience, setAudience] = useState<AudienceMode>(urlTrack || 'kids');
  const [showAudienceGate, setShowAudienceGate] = useState<boolean>(() => {
    if (urlTrack) return false;
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem('nax_audience_chosen') !== '1';
  });
  const [selectedAge, setSelectedAge] = useState<AgeGroupId>('10-13');
  const [selectedUniTrack, setSelectedUniTrack] = useState<UniTrackId>('web-dev');

  // Interactive Pricing & Promo state
  const [kidsPlan, setKidsPlan] = useState<PricingPlan>(PRICING_PLANS[0]);
  const [uniPlan, setUniPlan] = useState<PricingPlan>(UNI_PRICING_PLANS[0]);
  const [uniAnimPlan, setUniAnimPlan] = useState<PricingPlan>(UNI_ANIMATION_PRICING_PLANS[0]);
  const [appliedPromo, setAppliedPromo] = useState<PromoCodeRule | null>(null);

  const selectedPlan =
    audience === 'uni'
      ? selectedUniTrack === 'web-mobile-bundle'
        ? UNI_BUNDLE_PRICING_PLANS[0]
        : selectedUniTrack === 'video-animation'
        ? uniAnimPlan
        : uniPlan
      : kidsPlan;
  const setSelectedPlan = (plan: PricingPlan) => {
    if (audience === 'uni') {
      if (selectedUniTrack === 'video-animation') setUniAnimPlan(plan);
      else if (selectedUniTrack !== 'web-mobile-bundle') setUniPlan(plan);
    } else {
      setKidsPlan(plan);
    }
  };

  // Selected 2027 Cohort state
  const [selectedCohort, setSelectedCohort] = useState<MonthlyCohort>(() => getActiveCohort());

  // Enrollment Drawer & Waitlist Modal state
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);
  const [waitlistTarget, setWaitlistTarget] = useState<WaitlistTarget | null>(null);

  const handleAudienceChoice = (mode: AudienceMode) => {
    setAudience(mode);
    setShowAudienceGate(false);
    try {
      window.sessionStorage.setItem('nax_audience_chosen', '1');
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    if (urlTrack) {
      try {
        window.sessionStorage.setItem('nax_audience_chosen', '1');
      } catch {
        // Ignore
      }
    }
  }, [urlTrack]);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleChoosePlanForAge = (age: AgeGroupId) => {
    setAudience('kids');
    setSelectedAge(age);
    scrollToSection('#pricing');
  };

  const handleChoosePlanForUni = (track: UniTrackId) => {
    setAudience('uni');
    setSelectedUniTrack(track);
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
          setAudience('kids');
          setSelectedAge(age);
          scrollToSection('#programs');
          return `Switched to ${YAB_TIERS[age].name} (${YAB_TIERS[age].ageLabel})`;
        }
        return null;
      }
      case 'select_uni_track': {
        const track: UniTrackId =
          action.target === 'web-mobile-bundle'
            ? 'web-mobile-bundle'
            : action.target === 'video-animation'
            ? 'video-animation'
            : action.target === 'mobile-dev'
            ? 'mobile-dev'
            : 'web-dev';
        setAudience('uni');
        setSelectedUniTrack(track);
        scrollToSection('#programs');
        return `Switched to 18+ ${
          track === 'web-mobile-bundle'
            ? 'Web + Mobile 1-Yr Bundle'
            : track === 'video-animation'
            ? 'Video Animation (₦30k/mo)'
            : track === 'mobile-dev'
            ? 'Mobile App Dev'
            : 'Web Development'
        }`;
      }
      case 'select_plan': {
        if (action.target === 'uni-bundle-12-months') {
          setAudience('uni');
          setSelectedUniTrack('web-mobile-bundle');
          scrollToSection('#pricing');
          return 'Selected Web + Mobile 1-Yr Bundle (₦60k/mo)';
        }
        const foundUniAnim = UNI_ANIMATION_PRICING_PLANS.find((p) => p.id === action.target);
        if (foundUniAnim) {
          setAudience('uni');
          setSelectedUniTrack('video-animation');
          setUniAnimPlan(foundUniAnim);
          scrollToSection('#pricing');
          return `Selected 18+ Video Animation ${foundUniAnim.label}`;
        }
        const foundUni = UNI_PRICING_PLANS.find((p) => p.id === action.target);
        if (foundUni) {
          setAudience('uni');
          if (selectedUniTrack === 'web-mobile-bundle' || selectedUniTrack === 'video-animation') {
            setSelectedUniTrack('web-dev');
          }
          setUniPlan(foundUni);
          scrollToSection('#pricing');
          return `Selected 18+ ${foundUni.label} Plan`;
        }
        const foundKids = PRICING_PLANS.find((p) => p.id === action.target);
        if (foundKids) {
          setAudience('kids');
          setKidsPlan(foundKids);
          scrollToSection('#pricing');
          return `Selected ${foundKids.label} Plan`;
        }
        return null;
      }
      case 'open_enrollment': {
        if (action.target && action.target !== 'current') {
          const foundUni = UNI_PRICING_PLANS.find((p) => p.id === action.target);
          if (foundUni) {
            setAudience('uni');
            setUniPlan(foundUni);
          } else {
            const foundKids = PRICING_PLANS.find((p) => p.id === action.target);
            if (foundKids) {
              setAudience('kids');
              setKidsPlan(foundKids);
            }
          }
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
      {/* 1. Dual-Audience Hero + Interactive Workspace Preview */}
      <HeroSection
        audience={audience}
        onSelectAudience={setAudience}
        onChoosePlan={() => scrollToSection('#pricing')}
      />

      {/* 2. Unified Interactive Program Explorer (7-17 YAB + 18+ Web & Mobile Dev) */}
      <ExploreTracksSection
        audience={audience}
        onSelectAudience={setAudience}
        selectedAge={selectedAge}
        onSelectAge={setSelectedAge}
        selectedUniTrack={selectedUniTrack}
        onSelectUniTrack={setSelectedUniTrack}
        onChoosePlanForAge={handleChoosePlanForAge}
        onChoosePlanForUni={handleChoosePlanForUni}
        onOpenWaitlist={handleOpenTrackWaitlist}
      />

      {/* 3. Weekly Rhythm (Kids Fri/Sat OR Uni Flexible Mentor Booking) + Nigerian Home Strip */}
      <HowItWorksSection audience={audience} />

      {/* 4. 2027 Monthly Cohort Calendar (Q1-Q4 + Per-Month Waitlist) */}
      <CohortsCalendarSection
        onEnrollCohort={handleEnrollCohort}
        onJoinCohortWaitlist={handleOpenCohortWaitlist}
      />

      {/* 5. Dual-Audience Pricing Calculator (Kids ₦30k/mo | Uni 18+ ₦40k/mo, ₦35k/mo 1 Yr, ₦60k/mo Dual Bundle) */}
      <PricingSection
        audience={audience}
        onSelectAudience={setAudience}
        selectedUniTrack={selectedUniTrack}
        onSelectUniTrack={setSelectedUniTrack}
        selectedPlan={selectedPlan}
        onSelectPlan={setSelectedPlan}
        appliedPromo={appliedPromo}
        onApplyPromo={setAppliedPromo}
        onEnrollSelected={() => setIsEnrollmentOpen(true)}
        isEnrollmentOpen={isEnrollmentOpen}
      />

      {/* 6. CMS-Driven Social Proof (Projects, Testimonials, Instructors) */}
      <SocialProofSection />

      {/* 7. Audience-Aware Parent & University Trust FAQ */}
      <FaqSection audience={audience} onSelectAudience={setAudience} />

      {/* NAX Guided Audio Tour + OpenRouter AI Advisor */}
      <VoiceAdvisorWidget
        onExecuteAction={handleVoiceAction}
        suppressInvite={showAudienceGate}
      />

      {/* 1-Tap First-Visit Welcome Chooser (Kids 7-17 vs University & Adults 18+) */}
      <AudienceGateModal isOpen={showAudienceGate} onSelect={handleAudienceChoice} />

      {/* Desktop Floating WhatsApp Button */}
      <FloatingWhatsAppButton />

      {/* Mobile Sticky Bottom Action Bar */}
      <MobileStickyBar
        audience={audience}
        selectedUniTrack={selectedUniTrack}
        selectedPlan={selectedPlan}
        appliedPromo={appliedPromo}
        onEnroll={() => setIsEnrollmentOpen(true)}
      />

      {/* Smart Enrollment Bottom Sheet (Parent + Sibling for 7-17 | Self-Signup for 18+) */}
      <EnrollmentDrawer
        isOpen={isEnrollmentOpen}
        onClose={() => setIsEnrollmentOpen(false)}
        audience={audience}
        selectedUniTrack={selectedUniTrack}
        onSelectUniTrack={setSelectedUniTrack}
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
